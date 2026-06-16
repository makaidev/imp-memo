import { describe, it, expect, beforeEach } from 'vitest';
import { getAllNotes, putNote, getNote, deleteNote, __resetDbForTests } from './db';
import type { Note } from '../types';

function makeNote(id: string, updatedAt: number): Note {
  return { id, title: id, body: id, createdAt: updatedAt, updatedAt, pinned: false, tags: [] };
}

describe('storage/db', () => {
  beforeEach(async () => {
    __resetDbForTests();
    indexedDB.deleteDatabase('imp-memo');
  });

  it('puts and reads a note', async () => {
    await putNote(makeNote('a', 10));
    expect(await getNote('a')).toMatchObject({ id: 'a' });
  });

  it('returns all notes newest-first by updatedAt', async () => {
    await putNote(makeNote('old', 1));
    await putNote(makeNote('new', 100));
    const all = await getAllNotes();
    expect(all.map((n) => n.id)).toEqual(['new', 'old']);
  });

  it('deletes a note', async () => {
    await putNote(makeNote('a', 1));
    await deleteNote('a');
    expect(await getNote('a')).toBeUndefined();
  });
});
