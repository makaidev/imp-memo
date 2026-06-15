import { describe, it, expect } from 'vitest';
import { parseQom } from './parser';

describe('parseQom', () => {
  it('parses entities and types', () => {
    const r = parseQom('@FlyingArms\n@@Game');
    expect(r.entities).toEqual(['FlyingArms']);
    expect(r.types).toEqual(['Game']);
  });

  it('parses properties as key/value', () => {
    const r = parseQom('genre: FPS\nplatform: Mobile');
    expect(r.properties).toEqual([
      { key: 'genre', value: 'FPS' },
      { key: 'platform', value: 'Mobile' },
    ]);
  });

  it('parses human relations', () => {
    const r = parseQom('@FlyingArms --uses--> @Unity');
    expect(r.relations).toEqual([
      { source: 'FlyingArms', relation: 'uses', target: 'Unity', inferred: false },
    ]);
  });

  it('parses AI-inferred relations with ~~ flagged separately', () => {
    const r = parseQom('~~ @FlyingArms --depends_on--> @Unity');
    expect(r.relations).toEqual([
      { source: 'FlyingArms', relation: 'depends_on', target: 'Unity', inferred: true },
    ]);
  });

  it('parses notes, important, questions, decisions', () => {
    const r = parseQom('// free note\n!! important thing\n?? a question\n:: a decision');
    expect(r.notes).toEqual(['free note']);
    expect(r.important).toEqual(['important thing']);
    expect(r.questions).toEqual(['a question']);
    expect(r.decisions).toEqual(['a decision']);
  });

  it('parses tasks and completed tasks', () => {
    const r = parseQom('> do thing\n> > done thing');
    expect(r.tasks).toEqual([
      { text: 'do thing', done: false },
      { text: 'done thing', done: true },
    ]);
  });

  it('parses tags, possibly multiple per line, deduped', () => {
    const r = parseQom('#fps #zombie\n#fps');
    expect(r.tags).toEqual(['fps', 'zombie']);
  });

  it('treats unrecognized lines as plain notes (tolerant)', () => {
    const r = parseQom('just some text');
    expect(r.notes).toEqual(['just some text']);
  });

  it('ignores blank lines', () => {
    const r = parseQom('@A\n\n\n@B');
    expect(r.entities).toEqual(['A', 'B']);
  });

  it('keeps a malformed relation line as a note rather than dropping it', () => {
    const r = parseQom('@A --uses--> ');
    expect(r.relations).toEqual([]);
    expect(r.notes).toContain('@A --uses-->');
  });

  it('classifies sigil lines containing --> by their sigil, not as relations', () => {
    const q = parseQom('?? why does @A --leads--> @B');
    expect(q.questions).toEqual(['why does @A --leads--> @B']);
    expect(q.relations).toEqual([]);

    const imp = parseQom('!! ship @A --uses--> @B');
    expect(imp.important).toEqual(['ship @A --uses--> @B']);
    expect(imp.relations).toEqual([]);
  });

  it('strips all leading @ from relation source/target', () => {
    const r = parseQom('@A --uses--> @@Unity');
    expect(r.relations).toEqual([
      { source: 'A', relation: 'uses', target: 'Unity', inferred: false },
    ]);
  });
});
