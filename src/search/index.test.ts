import { describe, it, expect } from 'vitest';
import { SearchIndex } from './index';

describe('SearchIndex', () => {
  it('matches case-insensitively across title and body', () => {
    const idx = new SearchIndex();
    idx.set('1', 'FlyingArms', 'AR zombie shooter');
    idx.set('2', 'Notes', 'shopping list');
    expect(idx.query('zombie')).toEqual(new Set(['1']));
    expect(idx.query('FLYING')).toEqual(new Set(['1']));
  });

  it('empty query returns all ids', () => {
    const idx = new SearchIndex();
    idx.set('1', 'a', 'b');
    idx.set('2', 'c', 'd');
    expect(idx.query('  ')).toEqual(new Set(['1', '2']));
  });

  it('updates and removes entries incrementally', () => {
    const idx = new SearchIndex();
    idx.set('1', 'old', 'text');
    idx.set('1', 'new', 'value');
    expect(idx.query('old')).toEqual(new Set());
    expect(idx.query('value')).toEqual(new Set(['1']));
    idx.remove('1');
    expect(idx.query('value')).toEqual(new Set());
  });
});
