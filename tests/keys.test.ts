// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { spaceTogglesPlay } from '../src/ui/dom';

describe('Space key', () => {
  const play = document.createElement('button');
  const other = document.createElement('button');
  const slider = Object.assign(document.createElement('input'), { type: 'range' });
  const box = Object.assign(document.createElement('input'), { type: 'checkbox' });

  it('plays from the play button, a position slider and the page', () => {
    expect(spaceTogglesPlay(play, play)).toBe(true);
    expect(spaceTogglesPlay(slider, play)).toBe(true);
    expect(spaceTogglesPlay(document.body, play)).toBe(true);
  });

  it('leaves other buttons and checkboxes to their own click', () => {
    expect(spaceTogglesPlay(other, play)).toBe(false);
    expect(spaceTogglesPlay(box, play)).toBe(false);
  });
});
