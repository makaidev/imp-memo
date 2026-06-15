import { describe, it, expect } from 'vitest';
import { toQOM, toJSON, toMarkdown, toCSV } from './transforms';
import type { Note } from '../types';

const note: Note = {
  id: 'n1',
  title: '@FlyingArms',
  body: '@FlyingArms\n@@Game\ngenre: FPS\n#fps\n> do thing\n@FlyingArms --uses--> @Unity',
  createdAt: 1, updatedAt: 2, pinned: false, tags: ['fps'],
};

describe('exports', () => {
  it('toQOM returns the raw body', () => {
    expect(toQOM(note)).toBe(note.body);
  });

  it('toJSON returns structured parse with title and id', () => {
    const obj = JSON.parse(toJSON(note));
    expect(obj.id).toBe('n1');
    expect(obj.title).toBe('@FlyingArms');
    expect(obj.entities).toEqual(['FlyingArms']);
    expect(obj.types).toEqual(['Game']);
    expect(obj.relations[0]).toMatchObject({ source: 'FlyingArms', relation: 'uses', target: 'Unity' });
  });

  it('toMarkdown includes section headers and content', () => {
    const md = toMarkdown(note);
    expect(md).toContain('# @FlyingArms');
    expect(md).toContain('## Entities');
    expect(md).toContain('- FlyingArms');
    expect(md).toContain('## Relations');
    expect(md).toContain('FlyingArms --uses--> Unity');
  });

  it('toCSV has a header and a row per item, escaping commas', () => {
    const csv = toCSV(note);
    const lines = csv.trim().split('\n');
    expect(lines[0]).toBe('category,a,b,c');
    expect(lines).toContain('entity,FlyingArms,,');
    expect(lines).toContain('property,genre,FPS,');
    expect(lines).toContain('relation,FlyingArms,uses,Unity');
  });

  it('toCSV quotes fields containing commas', () => {
    const n2: Note = { ...note, body: 'note: a, b, c' };
    const csv = toCSV(n2);
    expect(csv).toContain('property,note,"a, b, c",');
  });
});
