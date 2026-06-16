import CodeEditor from 'react-simple-code-editor';
import { highlightQom } from '../qom/highlight';

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function Editor({ value, onChange }: Props) {
  return (
    <div className="h-full overflow-auto" style={{ maxWidth: 900, margin: '0 auto' }}>
      <CodeEditor
        value={value}
        onValueChange={onChange}
        highlight={highlightQom}
        placeholder="@Entity  @@Type  // note  !! important  ?? question  :: decision  > task  #tag"
        padding={24}
        spellCheck={false}
        style={{
          fontFamily: 'inherit',
          fontSize: 16,
          lineHeight: 1.8,
          color: '#CCCCCC',
          minHeight: '100%',
          caretColor: '#CCCCCC',
        }}
      />
    </div>
  );
}
