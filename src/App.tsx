import { useRef, useState } from 'react';
import { useNotes } from './hooks/useNotes';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { NoteList } from './components/NoteList';
import { Editor } from './components/Editor';
import { StatusBar } from './components/StatusBar';
import { ExportBar, type ExportFormat } from './components/ExportBar';
import { Toast } from './components/Toast';
import { toQOM, toJSON, toMarkdown, toCSV } from './export/transforms';
import { download } from './util/download';
import { importQom } from './import/importQom';
import { safeFilename } from './util/filename';

export default function App() {
  const n = useNotes();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'info' | 'error' } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const flash = (msg: string, type: 'info' | 'error' = 'info') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, type });
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  };

  const handleExport = (fmt: ExportFormat) => {
    if (!n.activeNote) return;
    const note = n.activeNote;
    const safe = safeFilename(note.title);
    if (fmt === 'qom') download(`${safe}.qom`, toQOM(note), 'text/plain');
    else if (fmt === 'json') download(`${safe}.json`, toJSON(note), 'application/json');
    else if (fmt === 'md') download(`${safe}.md`, toMarkdown(note), 'text/markdown');
    else download(`${safe}.csv`, toCSV(note), 'text/csv');
    flash(`Exported ${fmt.toUpperCase()}`);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { body } = await importQom(file);
      n.createNote(body);
      flash('Imported .qom');
    } catch {
      flash('Could not import file', 'error');
    }
  };

  const handleDelete = () => {
    if (!n.activeNote) return;
    if (window.confirm('Delete this note? This cannot be undone.')) {
      n.removeNote(n.activeNote.id);
      flash('Note deleted');
    }
  };

  return (
    <div className="h-full flex flex-col bg-term-bg">
      <Header
        folder={n.activeTag ? `#${n.activeTag}` : 'All Notes'}
        query={n.query}
        onQuery={n.setQuery}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        onNewNote={() => n.createNote('')}
      />

      <div className="flex-1 min-h-0 flex">
        {/* note list column: hidden on mobile when a note is open */}
        <div className={`w-full sm:w-72 ${n.activeId ? 'hidden sm:block' : 'block'}`}>
          <NoteList notes={n.visibleNotes} activeId={n.activeId} onSelect={n.setActiveId} />
        </div>

        {/* editor column */}
        <div className={`flex-1 min-w-0 ${n.activeId ? 'block' : 'hidden sm:block'}`}>
          {n.activeNote ? (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between px-3 py-1 border-b border-term-border">
                <button
                  className="sm:hidden text-term-accent text-sm"
                  onClick={() => n.setActiveId(null)}
                >
                  ‹ Notes
                </button>
                <span className="hidden sm:block text-term-muted text-xs truncate">
                  {n.activeNote.title || 'Untitled'}
                </span>
                <button
                  className="text-term-error text-sm hover:text-term-sel"
                  onClick={handleDelete}
                  aria-label="Delete note"
                >
                  Delete
                </button>
              </div>
              <div className="flex-1 min-h-0">
                <Editor value={n.activeNote.body} onChange={n.updateActiveBody} />
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-term-muted font-mono text-sm">
              Select or create a note
            </div>
          )}
        </div>
      </div>

      <ExportBar
        disabled={!n.activeNote}
        onExport={handleExport}
        onImportClick={() => fileRef.current?.click()}
      />
      <StatusBar total={n.notes.length} folder={n.activeTag ? `#${n.activeTag}` : 'All Notes'} lastSaved={n.lastSaved} />

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        tags={n.allTags}
        activeTag={n.activeTag}
        onSelectTag={n.setActiveTag}
        total={n.notes.length}
      />

      <input ref={fileRef} type="file" accept=".qom,text/plain" className="hidden" onChange={handleImport} />
      <Toast message={toast?.msg ?? null} type={toast?.type} />
    </div>
  );
}
