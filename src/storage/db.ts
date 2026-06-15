import { openDB, type IDBPDatabase, type DBSchema } from 'idb';
import type { Note } from '../types';

interface ImpMemoDB extends DBSchema {
  notes: {
    key: string;
    value: Note;
    indexes: { 'by-updated': number };
  };
}

let dbp: Promise<IDBPDatabase<ImpMemoDB>> | null = null;

function getDB(): Promise<IDBPDatabase<ImpMemoDB>> {
  if (!dbp) {
    dbp = openDB<ImpMemoDB>('imp-memo', 1, {
      upgrade(db) {
        const store = db.createObjectStore('notes', { keyPath: 'id' });
        store.createIndex('by-updated', 'updatedAt');
      },
    });
  }
  return dbp;
}

/** Test-only: close and drop the cached connection so a fresh DB can be opened. */
export function __resetDbForTests(): void {
  if (dbp) {
    dbp.then((db) => db.close()).catch(() => {});
  }
  dbp = null;
}

export async function getAllNotes(): Promise<Note[]> {
  const db = await getDB();
  const all = await db.getAllFromIndex('notes', 'by-updated');
  return all.reverse(); // newest first
}

export async function getNote(id: string): Promise<Note | undefined> {
  const db = await getDB();
  return db.get('notes', id);
}

export async function putNote(note: Note): Promise<void> {
  const db = await getDB();
  await db.put('notes', note);
}

export async function deleteNote(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('notes', id);
}

