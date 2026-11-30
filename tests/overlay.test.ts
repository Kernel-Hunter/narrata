import { describe, expect, it } from 'vitest';
import { revealOffset } from '../src/ui/overlay';

const box = (top: number, height: number) => ({ top, bottom: top + height, height });

describe('revealOffset', () => {
  it('does not scroll when the item is in view', () => {
    expect(revealOffset(box(100, 500), box(200, 40))).toBe(0);
  });
  it('centres an item below the visible part', () => {
    expect(revealOffset(box(100, 500), box(900, 40))).toBe(800 - 230);
  });
  it('scrolls back up for an item above the visible part', () => {
    expect(revealOffset(box(100, 500), box(-300, 40))).toBeLessThan(0);
  });
});
