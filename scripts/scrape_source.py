#!/usr/bin/env python3
"""SSRF-hardened zero-dependency HTML-to-Markdown scraper for DreamBigDream Learning OS.

Uses only Python 3.12 standard library modules so GitHub Actions executes in ~2-3 seconds
without pip installs. Outputs:
  1. public/data/scraped/<slug>.md
  2. Upserted CuratedSource entry in public/data/custom-sources.json
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
from html.parser import HTMLParser
import ipaddress
import json
from pathlib import Path
import re
import socket
import sys
import urllib.error
import urllib.parse
import urllib.request

MAX_RESPONSE_BYTES = 2 * 1024 * 1024  # 2 MB hard cap
REQUEST_TIMEOUT_SECONDS = 15
MAX_MARKDOWN_CHARS = 6000
MAX_REDIRECTS = 4

VALID_BOARDS = {"BOARD-01", "BOARD-02", "BOARD-03", "BOARD-04", "BOARD-05"}
VALID_PRIORITIES = {"P0", "P1", "P2", "P3"}

BLOCKED_NETWORKS = (
    ipaddress.ip_network("0.0.0.0/8"),
    ipaddress.ip_network("10.0.0.0/8"),
    ipaddress.ip_network("100.64.0.0/10"),
    ipaddress.ip_network("127.0.0.0/8"),
    ipaddress.ip_network("169.254.0.0/16"),
    ipaddress.ip_network("172.16.0.0/12"),
    ipaddress.ip_network("192.168.0.0/16"),
    ipaddress.ip_network("::1/128"),
    ipaddress.ip_network("fc00::/7"),
    ipaddress.ip_network("fe80::/10"),
)

BLOCKED_HOSTNAMES = {
    "localhost",
    "metadata.google.internal",
    "metadata",
}


class SSRFBlockedError(ValueError):
    """Raised when a target URL or redirect resolves to a non-public destination."""


def _assert_public_ip(ip_text: str) -> None:
    addr = ipaddress.ip_address(ip_text)
    candidates = [addr]
    if isinstance(addr, ipaddress.IPv6Address) and addr.ipv4_mapped is not None:
        candidates.append(addr.ipv4_mapped)

    for candidate in candidates:
        for net in BLOCKED_NETWORKS:
            if candidate in net:
                raise SSRFBlockedError(
                    f"Blocked private/internal IP range ({candidate} in {net})."
                )
        if (
            candidate.is_private
            or candidate.is_loopback
            or candidate.is_link_local
            or candidate.is_multicast
            or candidate.is_reserved
            or candidate.is_unspecified
        ):
            raise SSRFBlockedError(f"Blocked non-public IP address: {candidate}.")


def validate_public_url(raw_url: str) -> str:
    """Validate URL syntax, scheme, hostname, and DNS-resolved IP addresses against SSRF."""
    cleaned = raw_url.strip()
    if not cleaned:
        raise SSRFBlockedError("URL must not be empty.")

    parsed = urllib.parse.urlsplit(cleaned)
    if parsed.scheme not in ("http", "https"):
        raise SSRFBlockedError(
            f"Unsupported URL scheme '{parsed.scheme}'. Only http and https are allowed."
        )

    if parsed.username or parsed.password:
        raise SSRFBlockedError("Embedded credentials in URL are prohibited.")

    hostname = (parsed.hostname or "").strip().lower()
    if not hostname:
        raise SSRFBlockedError("URL is missing a valid hostname.")

    if (
        hostname in BLOCKED_HOSTNAMES
        or hostname.endswith(".localhost")
        or hostname.endswith(".local")
        or hostname.endswith(".internal")
    ):
        raise SSRFBlockedError(f"Blocked internal hostname: {hostname}.")

    # Direct IP literal check before DNS lookup
    try:
        ipaddress.ip_address(hostname)
    except ValueError:
        pass
    else:
        _assert_public_ip(hostname)

    port = parsed.port or (443 if parsed.scheme == "https" else 80)
    try:
        addr_infos = socket.getaddrinfo(hostname, port, type=socket.SOCK_STREAM)
    except socket.gaierror as exc:
        raise ValueError(f"DNS resolution failed for '{hostname}': {exc}") from exc

    if not addr_infos:
        raise ValueError(f"No DNS records returned for '{hostname}'.")

    for info in addr_infos:
        sockaddr = info[4]
        resolved_ip = sockaddr[0]
        # Strip IPv6 scope zone suffix if present (e.g. fe80::1%eth0)
        resolved_ip = resolved_ip.split("%", 1)[0]
        _assert_public_ip(resolved_ip)

    return urllib.parse.urlunsplit(parsed)


class SafeRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Re-validates every HTTP redirect target against SSRF rules."""

    def __init__(self) -> None:
        super().__init__()
        self.redirect_count = 0

    def redirect_request(self, req, fp, code, msg, headers, newurl):  # type: ignore[override]
        self.redirect_count += 1
        if self.redirect_count > MAX_REDIRECTS:
            raise urllib.error.HTTPError(
                newurl, code, "Too many redirects", headers, fp
            )
        absolute_target = urllib.parse.urljoin(req.full_url, newurl)
        validate_public_url(absolute_target)
        return super().redirect_request(req, fp, code, msg, headers, absolute_target)


class CleanMarkdownHTMLParser(HTMLParser):
    """Extracts clean technical Markdown from HTML while stripping noise tags."""

    IGNORED_TAGS = {
        "script",
        "style",
        "nav",
        "footer",
        "svg",
        "noscript",
        "iframe",
        "form",
        "button",
        "aside",
    }
    HEADING_LEVELS = {"h1": 1, "h2": 2, "h3": 3, "h4": 4}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self._ignore_depth = 0
        self._in_title = False
        self._in_pre = False
        self._in_inline_code = False
        self._current_block_tag: str | None = None
        self._current_buffer: list[str] = []
        self._pre_buffer: list[str] = []

        self.page_title: str = ""
        self.headings: list[str] = []
        self.blocks: list[str] = []

    def _flush_block(self) -> None:
        if not self._current_buffer:
            self._current_block_tag = None
            return

        raw_text = "".join(self._current_buffer)
        normalized = re.sub(r"[ \t\r\n]+", " ", raw_text).strip()
        self._current_buffer.clear()
        tag = self._current_block_tag
        self._current_block_tag = None

        if not normalized:
            return

        if tag in self.HEADING_LEVELS:
            level = self.HEADING_LEVELS[tag]
            prefix = "#" * level
            self.headings.append(normalized)
            self.blocks.append(f"{prefix} {normalized}")
        elif tag == "li":
            self.blocks.append(f"- {normalized}")
        else:
            self.blocks.append(normalized)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        _ = attrs
        lower = tag.lower()

        if lower in self.IGNORED_TAGS:
            self._ignore_depth += 1
            return

        if self._ignore_depth > 0:
            return

        if lower == "title":
            self._in_title = True
            return

        if lower == "pre":
            self._flush_block()
            self._in_pre = True
            self._pre_buffer.clear()
            return

        if lower == "code":
            if not self._in_pre:
                self._in_inline_code = True
                self._current_buffer.append("`")
            return

        if lower in ("h1", "h2", "h3", "h4", "p", "li"):
            self._flush_block()
            self._current_block_tag = lower
            return

        if lower == "br":
            if self._in_pre:
                self._pre_buffer.append("\n")
            else:
                self._current_buffer.append(" ")

    def handle_endtag(self, tag: str) -> None:
        lower = tag.lower()

        if lower in self.IGNORED_TAGS:
            if self._ignore_depth > 0:
                self._ignore_depth -= 1
            return

        if self._ignore_depth > 0:
            return

        if lower == "title":
            self._in_title = False
            return

        if lower == "pre":
            if self._in_pre:
                code_body = "".join(self._pre_buffer).strip("\r\n")
                self._pre_buffer.clear()
                self._in_pre = False
                if code_body.strip():
                    self.blocks.append(f"```\n{code_body}\n```")
            return

        if lower == "code":
            if not self._in_pre and self._in_inline_code:
                self._current_buffer.append("`")
                self._in_inline_code = False
            return

        if lower in ("h1", "h2", "h3", "h4", "p", "li"):
            self._flush_block()

    def handle_data(self, data: str) -> None:
        if self._ignore_depth > 0:
            return

        if self._in_title:
            if not self.page_title:
                self.page_title = re.sub(r"\s+", " ", data).strip()
            return

        if self._in_pre:
            self._pre_buffer.append(data)
            return

        if self._current_block_tag is not None:
            self._current_buffer.append(data)

    def render_markdown(self, max_chars: int = MAX_MARKDOWN_CHARS) -> str:
        self._flush_block()
        deduped_blocks: list[str] = []
        for block in self.blocks:
            if deduped_blocks and deduped_blocks[-1] == block:
                continue
            deduped_blocks.append(block)

        assembled: list[str] = []
        current_len = 0
        for block in deduped_blocks:
            addition = len(block) + (2 if assembled else 0)
            if current_len + addition > max_chars:
                remaining = max_chars - current_len
                if remaining > 160 and not block.startswith("```"):
                    snippet = block[: remaining - 4].rsplit(" ", 1)[0].strip()
                    if snippet:
                        assembled.append(f"{snippet} ...")
                break
            assembled.append(block)
            current_len += addition

        return "\n\n".join(assembled).strip()


def fetch_html_safely(url: str) -> str:
    safe_url = validate_public_url(url)
    opener = urllib.request.build_opener(SafeRedirectHandler())
    request = urllib.request.Request(
        safe_url,
        headers={
            "User-Agent": (
                "DreamBigDream-LearningOS-Scraper/1.0 "
                "(+https://github.com/CnqC/dream-big-dream)"
            ),
            "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5",
        },
        method="GET",
    )

    chunks: list[bytes] = []
    downloaded = 0
    charset = "utf-8"

    with opener.open(request, timeout=REQUEST_TIMEOUT_SECONDS) as response:
        content_type = response.headers.get("Content-Type", "")
        charset_match = re.search(r"charset=([A-Za-z0-9._-]+)", content_type, re.I)
        if charset_match:
            charset = charset_match.group(1)

        while True:
            piece = response.read(65536)
            if not piece:
                break
            downloaded += len(piece)
            if downloaded > MAX_RESPONSE_BYTES:
                raise ValueError(
                    f"Response exceeded {MAX_RESPONSE_BYTES} bytes limit; aborting download."
                )
            chunks.append(piece)

    raw_bytes = b"".join(chunks)
    try:
        return raw_bytes.decode(charset, errors="replace")
    except LookupError:
        return raw_bytes.decode("utf-8", errors="replace")


def build_safe_slug(title: str, url: str) -> tuple[str, str]:
    url_hash = hashlib.sha256(url.encode("utf-8")).hexdigest()[:8]
    ascii_base = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    if not ascii_base:
        parsed = urllib.parse.urlsplit(url)
        path_hint = f"{parsed.hostname or 'source'}-{parsed.path}"
        ascii_base = re.sub(r"[^a-z0-9]+", "-", path_hint.lower()).strip("-")
    ascii_base = (ascii_base[:48].rstrip("-")) or "source"
    return f"{ascii_base}-{url_hash}", url_hash.upper()


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Scrape technical article to clean Markdown and update custom-sources.json."
    )
    parser.add_argument("--url", required=True, help="Public http/https URL to scrape")
    parser.add_argument("--title", default="", help="Custom source title override")
    parser.add_argument("--board-id", default="BOARD-01", help="Board ID (BOARD-01..BOARD-05)")
    parser.add_argument("--task-id", default="B1-T01", help="Comma-separated Task IDs")
    parser.add_argument("--week", default="1", help="Week number (1..24)")
    parser.add_argument("--priority", default="P1", help="Priority (P0..P3)")
    parser.add_argument("--guided-note", default="", help="Guided Vietnamese reading pointer")
    parser.add_argument(
        "--output-json",
        default="public/data/custom-sources.json",
        help="Path to custom-sources.json",
    )
    parser.add_argument(
        "--output-md-dir",
        default="public/data/scraped",
        help="Directory to write scraped .md file",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    safe_url = validate_public_url(args.url)
    html_content = fetch_html_safely(safe_url)

    md_parser = CleanMarkdownHTMLParser()
    md_parser.feed(html_content)
    md_parser.close()

    markdown_body = md_parser.render_markdown(MAX_MARKDOWN_CHARS)
    resolved_title = (
        args.title.strip()
        or md_parser.page_title
        or (md_parser.headings[0] if md_parser.headings else "")
        or safe_url
    )

    if not markdown_body:
        markdown_body = f"# {resolved_title}\n\nNguồn gốc: {safe_url}"

    board_id = args.board_id.strip().upper()
    if board_id not in VALID_BOARDS:
        board_id = "BOARD-01"

    priority = args.priority.strip().upper()
    if priority not in VALID_PRIORITIES:
        priority = "P1"

    try:
        week_num = max(1, min(24, int(str(args.week).strip() or "1")))
    except ValueError:
        week_num = 1

    task_ids = [
        part.strip()
        for part in str(args.task_id).split(",")
        if part.strip()
    ] or ["B1-T01"]

    slug, hash_id = build_safe_slug(resolved_title, safe_url)
    source_id = f"CUSTOM-{hash_id}"
    scraped_at = datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")

    parsed_url = urllib.parse.urlsplit(safe_url)
    provider = (parsed_url.hostname or "web").lower().removeprefix("www.")

    word_count = max(1, len(re.findall(r"\S+", markdown_body)))
    estimated_minutes = max(5, min(180, round(word_count / 180)))

    takeaways = [h for h in md_parser.headings[:4] if h]
    if not takeaways:
        takeaways = [
            f"Tài liệu thực chiến trích xuất từ {provider} gắn với {', '.join(task_ids)}."
        ]

    guided_note = (
        args.guided_note.strip()
        or f"Đọc tập trung các mục liên quan tới {', '.join(task_ids)} (Tuần {week_num})."
    )

    md_dir = Path(args.output_md_dir)
    md_dir.mkdir(parents=True, exist_ok=True)
    md_file_path = md_dir / f"{slug}.md"
    md_header = (
        f"<!-- id: {source_id} | url: {safe_url} | scrapedAt: {scraped_at} -->\n\n"
    )
    md_file_path.write_text(f"{md_header}{markdown_body}\n", encoding="utf-8")

    record = {
        "id": source_id,
        "title": resolved_title,
        "url": safe_url,
        "provider": provider,
        "boardId": board_id,
        "taskIds": task_ids,
        "weekNumbers": [week_num],
        "priority": priority,
        "estimatedReadMinutes": estimated_minutes,
        "guidedPointerVi": guided_note,
        "skipNoteVi": "Bỏ qua các phần điều hướng trang hoặc cấu hình ngoài phạm vi bài tập tuần hiện tại.",
        "coreTakeawaysVi": takeaways,
        "scrapedMarkdown": markdown_body,
        "glossary": [],
        "scrapedAt": scraped_at,
        "isCustom": True,
    }

    output_json_path = Path(args.output_json)
    output_json_path.parent.mkdir(parents=True, exist_ok=True)

    existing_items: list[dict[str, object]] = []
    if output_json_path.exists():
        try:
            loaded = json.loads(output_json_path.read_text(encoding="utf-8"))
            if isinstance(loaded, list):
                existing_items = [item for item in loaded if isinstance(item, dict)]
        except json.JSONDecodeError:
            existing_items = []

    updated_items = [record] + [
        item for item in existing_items if item.get("id") != source_id
    ]
    output_json_path.write_text(
        json.dumps(updated_items, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(
        f"[scrape_source] Saved {md_file_path.as_posix()} and updated {output_json_path.as_posix()} ({source_id})"
    )
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except SSRFBlockedError as err:
        print(f"[scrape_source] SECURITY BLOCK: {err}", file=sys.stderr)
        raise SystemExit(2) from err
    except Exception as err:  # noqa: BLE001
        print(f"[scrape_source] ERROR: {err}", file=sys.stderr)
        raise SystemExit(1) from err
