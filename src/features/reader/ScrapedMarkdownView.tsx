import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { showToast } from '../../ui/primitives';
import { parseScrapedMarkdown } from './markdownParser';

const INLINE_CODE_STYLE: CSSProperties = {
  fontFamily: 'var(--mono)',
  fontSize: '0.9em',
  background: 'var(--sunken)',
  color: 'var(--fg)',
  padding: '1px 5px',
  borderRadius: 4,
};

const PRE_STYLE: CSSProperties = {
  position: 'relative',
  margin: '0.8em 0',
  padding: 'var(--s-4)',
  paddingRight: 'var(--s-7)',
  borderRadius: 'var(--r-md)',
  border: '1px solid var(--line)',
  background: 'var(--sunken)',
  color: 'var(--fg)',
  overflowX: 'auto',
  font: '400 var(--t-xs) / 1.6 var(--mono)',
};

const HEADING_SIZE: Record<'h1' | 'h2' | 'h3' | 'h4', string> = {
  h1: 'var(--t-lg)',
  h2: 'var(--t-md)',
  h3: 'var(--t-md)',
  h4: 'var(--t-sm)',
};

function renderInlineTokens(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((segment, idx) => {
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      return (
        <code key={idx} style={INLINE_CODE_STYLE}>
          {segment.slice(1, -1)}
        </code>
      );
    }
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={idx} style={{ fontWeight: 600, color: 'var(--fg)' }}>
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
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore clipboard denial
      }
      ta.remove();
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    showToast('Đã sao chép');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <pre data-lang={lang} style={PRE_STYLE}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Sao chép đoạn code"
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          fontSize: 11,
          fontFamily: 'var(--font)',
          fontWeight: 500,
          padding: '2px 8px',
          borderRadius: 6,
          border: '1px solid var(--line)',
          background: copied ? 'var(--ok-soft)' : 'var(--surface)',
          color: copied ? 'var(--ok)' : 'var(--fg-2)',
        }}
      >
        {copied ? 'Đã sao chép' : 'Sao chép'}
      </button>
      <code>{code}</code>
    </pre>
  );
}

export function ScrapedMarkdownView({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => parseScrapedMarkdown(markdown), [markdown]);

  if (blocks.length === 0) {
    return (
      <div className="prose">
        <p className="muted" style={{ margin: 0 }}>
          Nguồn này chưa có nội dung Markdown cục bộ. Mở trang gốc ở cột Hướng dẫn để đọc trực tiếp.
        </p>
      </div>
    );
  }

  return (
    <div className="prose">
      {blocks.map((block, idx) => {
        if (
          block.kind === 'h1' ||
          block.kind === 'h2' ||
          block.kind === 'h3' ||
          block.kind === 'h4'
        ) {
          const Tag = block.kind === 'h1' ? 'h2' : block.kind === 'h4' ? 'h4' : 'h3';
          return (
            <Tag
              key={idx}
              style={{
                margin: idx === 0 ? '0 0 0.5em' : '1.6em 0 0.5em',
                fontSize: HEADING_SIZE[block.kind],
                color: 'var(--fg)',
              }}
            >
              {renderInlineTokens(block.text)}
            </Tag>
          );
        }
        if (block.kind === 'hr') {
          return (
            <hr
              key={idx}
              style={{ border: 0, borderTop: '1px solid var(--line)', margin: '1.5em 0' }}
            />
          );
        }
        if (block.kind === 'code') {
          return <CodeFenceBlock key={idx} lang={block.lang} code={block.code} />;
        }
        if (block.kind === 'quote') {
          return (
            <blockquote
              key={idx}
              style={{
                margin: '1em 0',
                paddingLeft: 'var(--s-4)',
                borderLeft: '1.5px solid var(--line-strong)',
                color: 'var(--fg-2)',
              }}
            >
              {renderInlineTokens(block.text)}
            </blockquote>
          );
        }
        if (block.kind === 'ul' || block.kind === 'ol') {
          const ListTag = block.kind;
          return (
            <ListTag
              key={idx}
              style={{
                margin: '0.8em 0',
                paddingLeft: '1.4em',
                listStyleType: block.kind === 'ul' ? 'disc' : 'decimal',
                color: 'var(--fg)',
              }}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} style={{ marginTop: itemIdx > 0 ? 'var(--s-2)' : 0 }}>
                  {renderInlineTokens(item)}
                </li>
              ))}
            </ListTag>
          );
        }
        return (
          <p key={idx} style={{ margin: '0.8em 0', color: 'var(--fg)' }}>
            {renderInlineTokens(block.text)}
          </p>
        );
      })}
    </div>
  );
}
