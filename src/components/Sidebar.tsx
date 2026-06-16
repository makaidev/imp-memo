interface Props {
  open: boolean;
  onClose: () => void;
  tags: string[];
  activeTag: string | null;
  onSelectTag: (t: string | null) => void;
  total: number;
}

export function Sidebar({ open, onClose, tags, activeTag, onSelectTag, total }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-20" onClick={onClose}>
      <aside
        className="absolute left-0 top-0 h-full w-[85vw] sm:w-80 bg-term-panel border-r border-term-border
                   p-4 font-mono text-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-term-sub mb-4">IMP-MEMO</div>
        <button
          className={`block w-full text-left py-1 ${activeTag === null ? 'text-term-accent' : 'text-term-text'}`}
          onClick={() => { onSelectTag(null); onClose(); }}
        >
          All Notes ({total})
        </button>
        <div className="text-term-muted mt-4 mb-1">Tags</div>
        {tags.length === 0 && <div className="text-term-muted">— none —</div>}
        {tags.map((t) => (
          <button
            key={t}
            className={`block w-full text-left py-1 ${activeTag === t ? 'text-term-accent' : 'text-term-text'}`}
            onClick={() => { onSelectTag(t); onClose(); }}
          >
            #{t}
          </button>
        ))}
      </aside>
    </div>
  );
}
