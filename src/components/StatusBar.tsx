interface Props {
  total: number;
  folder: string;
  lastSaved: number | null;
}

export function StatusBar({ total, folder, lastSaved }: Props) {
  return (
    <footer className="h-7 bg-term-panel border-t border-term-border flex items-center gap-4 px-3
                       font-mono text-xs text-term-sub">
      <span>{total} notes</span>
      <span>{folder}</span>
      <span className="ml-auto text-term-success">
        {lastSaved ? `Saved ${new Date(lastSaved).toLocaleTimeString()}` : 'Ready'}
      </span>
    </footer>
  );
}
