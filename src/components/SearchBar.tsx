interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function SearchBar({ value, onChange }: Props) {
  return (
    <input
      className="h-10 w-full bg-term-search text-term-text font-mono text-sm px-3
                 border border-term-border outline-none focus:border-term-accent"
      placeholder="Search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
