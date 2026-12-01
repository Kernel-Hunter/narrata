import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/app.css', import.meta.url), 'utf8');

/** The body of the first @media block whose condition contains `query`. */
function media(query: string): string {
  const start = css.indexOf(`@media ${query}`);
  expect(start, `@media ${query} is missing`).toBeGreaterThan(-1);
  let depth = 0;
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(css.indexOf('{', start) + 1, i);
  }
  throw new Error('unbalanced CSS');
}

describe('phone layout', () => {
  it('shrinks the player when the phone is held sideways', () => {
    const block = media('(max-height: 500px) and (orientation: landscape)');
    expect(block).toMatch(/\.player\s*{[^}]*padding: 4px/);
    expect(block).toMatch(/\.play-btn\s*{[^}]*width: 40px/);
    expect(block).toMatch(/\.stage\s*{[^}]*padding-bottom: 110px/);
  });

  it('keeps the page clear of a notch on both sides', () => {
    const stage = css.match(/^\.stage\s*{([^}]*)}/m)![1];
    expect(stage).toContain('env(safe-area-inset-left)');
    expect(stage).toContain('env(safe-area-inset-right)');
    expect(media('(max-width: 600px)')).toMatch(/\.stage\s*{[^}]*safe-area-inset-left/);
  });
});
