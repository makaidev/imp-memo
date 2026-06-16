interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function Editor({ value, onChange }: Props) {
  return (
    <textarea
      className="w-full h-full bg-term-bg text-term-text font-mono text-base leading-[1.8]
                 px-6 py-6 resize-none outline-none border-none"
      style={{ maxWidth: 900, margin: '0 auto', display: 'block' }}
      placeholder="@Entity  @@Type  // note  !! important  ?? question  :: decision  > task  #tag"
      value={value}
      spellCheck={false}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
