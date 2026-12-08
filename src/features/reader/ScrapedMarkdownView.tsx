import { useMemo, useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { parseScrapedMarkdown } from './markdownParser';

function renderInlineTokens(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((segment, idx) => {
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      return (
        <code
          key={idx}
          className="rounded px-1.5 py-0.5 text-xs font-mono-code"
          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent-primary)' }}
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={idx} className="font-semibold" style={{ color: 'var(--fg-primary)' }}>
          {segment.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{segment}</span>;
  });
}

function CodeFenceBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="overflow-hidden rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)' }}>
      <div
        className="flex items-center justify-between border-b px-3.5 py-1.5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <span className="text-xs font-semibold font-mono-code" style={{ color: 'var(--fg-muted)' }}>
          {lang}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Sao chép đoạn code"
          className="interactive-lift inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold"
          style={{
            backgroundColor: copied ? 'var(--status-mastered-soft)' : 'var(--bg-surface)',
            color: copied ? 'var(--status-mastered)' : 'var(--fg-secondary)',
          }}
        >
          {copied ? <Check size={16} strokeWidth={1.75} /> : <Copy size={16} strokeWidth={1.75} />}
          <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
        </button>
      </div>
      <pre
        className="overflow-x-auto p-3.5 text-xs leading-relaxed font-mono-code"
        style={{ color: 'var(--fg-primary)' }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function ScrapedMarkdownView({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => parseScrapedMarkdown(markdown), [markdown]);

  if (blocks.length === 0) {
    return (
      <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
        Nguồn này chưa có bản trích xuất Markdown cục bộ. Bạn có thể mở trang gốc bên ngoài để đọc trực tiếp.
      </p>
    );
  }

  return (
    <article className="reading-measure space-y-4">
      {blocks.map((block, idx) => {
        if (block.kind === 'h1') {
          return (
            <h2
              key={idx}
              className="border-b pb-1.5 pt-2 text-xl font-semibold font-display-editorial"
              style={{ color: 'var(--fg-primary)', borderColor: 'var(--border-subtle)' }}
            >
              {renderInlineTokens(block.text)}
            </h2>
          );
        }
        if (block.kind === 'h2') {
          return (
            <h3 key={idx} className="pt-2 text-lg font-semibold font-display-editorial" style={{ color: 'var(--fg-primary)' }}>
              {renderInlineTokens(block.text)}
            </h3>
          );
        }
        if (block.kind === 'h3') {
          return (
            <h4 key={idx} className="pt-1 text-base font-semibold font-display-editorial" style={{ color: 'var(--fg-primary)' }}>
              {renderInlineTokens(block.text)}
            </h4>
          );
        }
        if (block.kind === 'h4') {
          return (
            <h5 key={idx} className="pt-1 text-sm font-semibold" style={{ color: 'var(--fg-primary)' }}>
              {renderInlineTokens(block.text)}
            </h5>
          );
        }
        if (block.kind === 'hr') {
          return <hr key={idx} className="border-t" style={{ borderColor: 'var(--border-subtle)' }} />;
        }
        if (block.kind === 'code') {
          return <CodeFenceBlock key={idx} lang={block.lang} code={block.code} />;
        }
        if (block.kind === 'quote') {
          return (
            <blockquote
              key={idx}
              className="rounded-xl px-4 py-3 text-sm italic leading-relaxed"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-secondary)' }}
            >
              {renderInlineTokens(block.text)}
            </blockquote>
          );
        }
        if (block.kind === 'ul') {
          return (
            <ul key={idx} className="list-disc space-y-1.5 pl-5 text-sm" style={{ color: 'var(--fg-secondary)' }}>
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-relaxed">
                  {renderInlineTokens(item)}
                </li>
              ))}
            </ul>
          );
        }
        if (block.kind === 'ol') {
          return (
            <ol key={idx} className="list-decimal space-y-1.5 pl-5 text-sm" style={{ color: 'var(--fg-secondary)' }}>
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-relaxed">
                  {renderInlineTokens(item)}
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p key={idx} className="text-sm leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
            {renderInlineTokens(block.text)}
          </p>
        );
      })}
    </article>
  );
}
