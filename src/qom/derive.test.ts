import { describe, it, expect } from 'vitest';
import { deriveTitle, deriveTags } from './derive';

describe('deriveTitle', () => {
  it('uses the first non-empty line', () => {
    expect(deriveTitle('\n\n@FlyingArms\n@@Game')).toBe('@FlyingArms');
  });
  it('returns Untitled for empty body', () => {
    expect(deriveTitle('   \n  ')).toBe('Untitled');
  });
});

describe('deriveTags', () => {
  it('collects deduped tags from the body', () => {
    expect(deriveTags('#fps #zombie\nbody\n#fps')).toEqual(['fps', 'zombie']);
  });
  it('returns empty array when no tags', () => {
    expect(deriveTags('no tags here')).toEqual([]);
  });
});
