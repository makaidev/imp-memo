import { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { Note } from '../types';

interface Props {
  notes: Note[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

function preview(body: string): string {
  const lines = body.split('\n').map((l) => l.trim()).filter(Boolean);
  return lines[1] ?? '';
}

export function NoteList({ notes, activeId, onSelect }: Props) {
  const parentRef = useRef<HTMLDivElement>(null);
  const rows = useVirtualizer({
    count: notes.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 56,
    overscan: 8,
  });

  return (
    <div ref={parentRef} className="h-full overflow-auto border-r border-term-border">
      <div style={{ height: rows.getTotalSize(), position: 'relative' }}>
        {rows.getVirtualItems().map((vi) => {
          const note = notes[vi.index];
          const active = note.id === activeId;
          return (
            <button
              key={note.id}
              onClick={() => onSelect(note.id)}
              className={`absolute left-0 w-full text-left px-3 border-b border-term-subborder font-mono
                          ${active ? 'bg-term-selbg text-term-sel' : 'text-term-text'}`}
              style={{ top: vi.start, height: 56 }}
            >
              <div className="text-sm truncate">{note.title || 'Untitled'}</div>
              <div className="text-xs text-term-muted truncate">
                {new Date(note.updatedAt).toLocaleString()} · {preview(note.body)}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
