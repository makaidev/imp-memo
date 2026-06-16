import { SearchBar } from './SearchBar';

interface Props {
  folder: string;
  query: string;
  onQuery: (v: string) => void;
  onToggleSidebar: () => void;
  onNewNote: () => void;
}

export function Header({ folder, query, onQuery, onToggleSidebar, onNewNote }: Props) {
  return (
    <header className="h-12 bg-term-panel border-b border-term-border flex items-center gap-3 px-3">
      <button
        className="text-term-text px-2 py-1 hover:text-term-accent"
        onClick={onToggleSidebar}
        aria-label="Menu"
      >
        ≡
      </button>
      <span className="text-term-sub text-sm flex-1 truncate">{folder}</span>
      <div className="w-40 sm:w-64">
        <SearchBar value={query} onChange={onQuery} />
      </div>
      <button
        className="text-term-accent px-2 py-1 hover:text-term-sel"
        onClick={onNewNote}
        aria-label="New note"
      >
        + New
      </button>
    </header>
  );
}
