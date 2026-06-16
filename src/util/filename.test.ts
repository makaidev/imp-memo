import { describe, it, expect } from 'vitest';
import { safeFilename } from './filename';

describe('safeFilename', () => {
  it('keeps unicode (Korean) letters and numbers', () => {
    expect(safeFilename('가나다 노트')).toBe('가나다_노트');
  });
  it('strips leading symbols from QOM titles', () => {
    expect(safeFilename('@FlyingArms')).toBe('FlyingArms');
  });
  it('falls back when nothing usable remains', () => {
    expect(safeFilename('@@@ !!!')).toBe('note');
  });
  it('truncates to 40 chars', () => {
    expect(safeFilename('a'.repeat(100)).length).toBe(40);
  });
});
