import { describe, it, expect } from 'vitest';
import { highlightQom } from './highlight';

describe('highlightQom', () => {
  it('wraps an entity line in the accent color', () => {
    const out = highlightQom('@FlyingArms');
    expect(out).toContain('#3A96DD');
    expect(out).toContain('@FlyingArms');
  });
  it('escapes HTML special characters (no injection)', () => {
    const out = highlightQom('// <script>alert(1)</script>');
    expect(out).toContain('&lt;script&gt;');
    expect(out).not.toContain('<script>');
  });
  it('colors important and decision lines distinctly', () => {
    expect(highlightQom('!! review BM')).toContain('#F9F1A5');
    expect(highlightQom(':: use Unity')).toContain('#13A10E');
  });
  it('preserves blank lines and line count', () => {
    expect(highlightQom('@A\n\n@B').split('\n').length).toBe(3);
  });
  it('marks done tasks differently from open tasks', () => {
    expect(highlightQom('> do it')).toContain('#CCCCCC');
    expect(highlightQom('> > done it')).toContain('#666666');
  });
});
