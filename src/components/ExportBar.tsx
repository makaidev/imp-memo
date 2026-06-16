export type ExportFormat = 'qom' | 'json' | 'md' | 'csv';

interface Props {
  disabled: boolean;
  onExport: (fmt: ExportFormat) => void;
  onImportClick: () => void;
}

export function ExportBar({ disabled, onExport, onImportClick }: Props) {
  const fmts: ExportFormat[] = ['qom', 'json', 'md', 'csv'];
  return (
    <div className="h-9 bg-term-panel border-t border-term-border flex items-center gap-2 px-3
                    font-mono text-xs">
      <span className="text-term-muted">Export:</span>
      {fmts.map((f) => (
        <button
          key={f}
          disabled={disabled}
          onClick={() => onExport(f)}
          className="text-term-accent disabled:text-term-muted hover:text-term-sel uppercase"
        >
          {f}
        </button>
      ))}
      <button onClick={onImportClick} className="ml-auto text-term-accent hover:text-term-sel">
        Import .qom
      </button>
    </div>
  );
}
