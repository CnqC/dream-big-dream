import { describe, expect, it } from 'vitest';
import { CURATED_SOURCES } from '../../src/data/curated-sources';
import { parseScrapedMarkdown } from '../../src/features/reader/markdownParser';

describe('parseScrapedMarkdown regression suite (Split-Reader freeze fix)', () => {
  it(
    'parses all 36 CURATED_SOURCES containing #### headings cleanly without hanging',
    () => {
      expect(CURATED_SOURCES.length).toBeGreaterThanOrEqual(36);
      for (const source of CURATED_SOURCES) {
        const blocks = parseScrapedMarkdown(source.scrapedMarkdown);
        expect(blocks.length, `Source ${source.id} produced no blocks`).toBeGreaterThan(0);
      }
    },
    1500,
  );

  it(
    'terminates linearly on edge-case markdown tokens (####..######, #hashtag, bare >, ---, unclosed fence)',
    () => {
      const tricky = [
        '# Main Title',
        '#### Sub-section Level 4',
        '##### Sub-section Level 5',
        '###### Sub-section Level 6',
        '#hashtag-without-space should be treated as paragraph text',
        '>',
        '> Quoted line after bare >',
        '---',
        '- Bullet item 1',
        '1. Numbered item 1',
        '```python',
        'def unclosed_fence():',
        '    return 42',
      ].join('\n');

      const blocks = parseScrapedMarkdown(tricky);
      expect(blocks.some((b) => b.kind === 'h4' && b.text === 'Sub-section Level 4')).toBe(true);
      expect(
        blocks.some((b) => b.kind === 'p' && b.text.includes('#hashtag-without-space')),
      ).toBe(true);
      expect(blocks.some((b) => b.kind === 'code' && b.lang === 'python')).toBe(true);
    },
    1000,
  );
});
