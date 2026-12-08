export type MarkdownBlock =
  | { kind: 'h1' | 'h2' | 'h3' | 'h4'; text: string }
  | { kind: 'hr' }
  | { kind: 'p'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'code'; lang: string; code: string };

const HEADING_RE = /^(#{1,6})\s+(.+)$/;
const HR_RE = /^(?:---|\*\*\*|___)\s*$/;
const QUOTE_RE = /^>(?:\s?(.*))?$/;
const UL_RE = /^[-*]\s+(.+)$/;
const OL_RE = /^\d+\.\s+(.+)$/;

function isBlockBoundary(trimmedLine: string): boolean {
  if (trimmedLine === '') return true;
  if (trimmedLine.startsWith('```')) return true;
  if (HR_RE.test(trimmedLine)) return true;
  if (HEADING_RE.test(trimmedLine)) return true;
  if (QUOTE_RE.test(trimmedLine)) return true;
  if (UL_RE.test(trimmedLine)) return true;
  if (OL_RE.test(trimmedLine)) return true;
  return false;
}

export function parseScrapedMarkdown(raw: string): MarkdownBlock[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const startIndex = i;
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim() || 'code';
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ kind: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    if (HR_RE.test(trimmed)) {
      blocks.push({ kind: 'hr' });
      i += 1;
      continue;
    }

    const headingMatch = HEADING_RE.exec(trimmed);
    if (headingMatch) {
      const depth = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const kind: 'h1' | 'h2' | 'h3' | 'h4' =
        depth === 1 ? 'h1' : depth === 2 ? 'h2' : depth === 3 ? 'h3' : 'h4';
      blocks.push({ kind, text });
      i += 1;
      continue;
    }

    if (QUOTE_RE.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length) {
        const qm = QUOTE_RE.exec(lines[i].trim());
        if (!qm) break;
        if (qm[1] && qm[1].trim().length > 0) {
          quoteLines.push(qm[1].trim());
        }
        i += 1;
      }
      if (quoteLines.length > 0) {
        blocks.push({ kind: 'quote', text: quoteLines.join(' ') });
      }
      continue;
    }

    if (UL_RE.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const um = UL_RE.exec(lines[i].trim());
        if (!um) break;
        items.push(um[1].trim());
        i += 1;
      }
      blocks.push({ kind: 'ul', items });
      continue;
    }

    if (OL_RE.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const om = OL_RE.exec(lines[i].trim());
        if (!om) break;
        items.push(om[1].trim());
        i += 1;
      }
      blocks.push({ kind: 'ol', items });
      continue;
    }

    const paraLines: string[] = [];
    while (i < lines.length && !isBlockBoundary(lines[i].trim())) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    // Strict progress invariant: guarantee i always advances even on unexpected input
    if (i === startIndex) {
      paraLines.push(trimmed);
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push({ kind: 'p', text: paraLines.join(' ') });
    }
  }

  return blocks;
}
