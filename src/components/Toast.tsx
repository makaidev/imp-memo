interface Props {
  message: string | null;
  type?: 'info' | 'error';
}

export function Toast({ message, type = 'info' }: Props) {
  if (!message) return null;
  const color = type === 'error' ? 'text-term-error' : 'text-term-text';
  return (
    <div className={`fixed bottom-16 left-1/2 -translate-x-1/2 z-30 bg-term-panel border border-term-border
                     px-4 py-2 font-mono text-sm ${color}`}>
      {message}
    </div>
  );
}
