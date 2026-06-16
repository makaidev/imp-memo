import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Note } from '../types';
import * as db from '../storage/db';
import { newId } from '../util/id';
import { deriveTitle, deriveTags } from '../qom/derive';
import { SearchIndex } from '../search/index';
import { debounce } from '../util/debounce';

export interface UseNotes {
  notes: Note[];
  visibleNotes: Note[];
  activeNote: Note | null;
  activeId: string | null;
  query: string;
  activeTag: string | null;
  allTags: string[];
  lastSaved: number | null;
  setActiveId: (id: string | null) => void;
  setQuery: (q: string) => void;
  setActiveTag: (t: string | null) => void;
  createNote: (body?: string) => string;
  updateActiveBody: (body: string) => void;
  removeNote: (id: string) => void;
}

export function useNotes(): UseNotes {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<number | null>(null);
  const indexRef = useRef(new SearchIndex());

  // Load notes once.
  useEffect(() => {
    db.getAllNotes().then((loaded) => {
      for (const n of loaded) indexRef.current.set(n.id, n.title, n.body);
      setNotes(loaded);
    });
  }, []);

  const persist = useMemo(
    () =>
      debounce((note: Note) => {
        db.putNote(note).then(() => setLastSaved(Date.now()));
      }, 80),
    [],
  );

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeId) ?? null,
    [notes, activeId],
  );

  const createNote = useCallback((body = ''): string => {
    const now = Date.now();
    const note: Note = {
      id: newId(),
      title: deriveTitle(body),
      body,
      createdAt: now,
      updatedAt: now,
      pinned: false,
      tags: deriveTags(body),
    };
    indexRef.current.set(note.id, note.title, note.body);
    setNotes((prev) => [note, ...prev]);
    setActiveId(note.id);
    db.putNote(note).then(() => setLastSaved(Date.now()));
    return note.id;
  }, []);

  const updateActiveBody = useCallback(
    (body: string) => {
      if (!activeId) return;
      setNotes((prev) =>
        prev.map((n) => {
          if (n.id !== activeId) return n;
          const updated: Note = {
            ...n,
            body,
            title: deriveTitle(body),
            tags: deriveTags(body),
            updatedAt: Date.now(),
          };
          indexRef.current.set(updated.id, updated.title, updated.body);
          persist(updated);
          return updated;
        }),
      );
    },
    [activeId, persist],
  );

  const removeNote = useCallback(
    (id: string) => {
      indexRef.current.remove(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      setActiveId((cur) => (cur === id ? null : cur));
      db.deleteNote(id);
    },
    [],
  );

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const n of notes) for (const t of n.tags) set.add(t);
    return [...set].sort();
  }, [notes]);

  const visibleNotes = useMemo(() => {
    // eslint-disable-next-line react-hooks/refs -- SearchIndex is kept in sync with `notes`, which is a dependency of this memo, so reading the ref here is intentional and safe.
    const matchIds = indexRef.current.query(query);
    return notes.filter(
      (n) => matchIds.has(n.id) && (!activeTag || n.tags.includes(activeTag)),
    );
  }, [notes, query, activeTag]);

  return {
    notes, visibleNotes, activeNote, activeId, query, activeTag, allTags, lastSaved,
    setActiveId, setQuery, setActiveTag, createNote, updateActiveBody, removeNote,
  };
}
