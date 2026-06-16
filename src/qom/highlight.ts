// Per-line QOM syntax highlighter for react-simple-code-editor.
// Classification order mirrors src/qom/parser.ts so colors match parsing.
const COLORS = {
  entity: '#3A96DD',
  type: '#3A96DD',
  relation: '#3A96DD',
  inferred: '#808080',
  tag: '#3A96DD',
  important: '#F9F1A5',
  question: '#F9F1A5',
  decision: '#13A10E',
  task: '#CCCCCC',
  done: '#666666',
  note: '#808080',
  propKey: '#808080',
  text: '#CCCCCC',
};

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function span(color: string, text: string, extra = ''): string {
  return `<span style="color:${color}${extra}">${text}</span>`;
}

export function highlightQom(code: string): string {
  return code
    .split('\n')
    .map((raw) => {
      const line = raw.trim();
      const esc = escapeHtml(raw);
      if (!line) return esc;

      if (line.startsWith('~~')) return span(COLORS.inferred, esc, ';font-style:italic');
      if (line.startsWith('@@')) return span(COLORS.type, esc, ';font-weight:700');
      if (line.startsWith('::')) return span(COLORS.decision, esc);
      if (line.startsWith('!!')) return span(COLORS.important, esc);
      if (line.startsWith('??')) return span(COLORS.question, esc);
      if (line.startsWith('//')) return span(COLORS.note, esc);
      if (line.startsWith('>')) {
        const rest = line.slice(1).trim();
        return span(rest.startsWith('>') ? COLORS.done : COLORS.task, esc);
      }
      if (line.startsWith('#')) return span(COLORS.tag, esc);
      if (line.includes('-->')) return span(COLORS.relation, esc);
      if (line.startsWith('@')) return span(COLORS.entity, esc);

      const prop = line.match(/^([^:]+):\s*(.+)$/);
      if (prop) {
        const idx = raw.indexOf(':');
        return span(COLORS.propKey, escapeHtml(raw.slice(0, idx + 1))) +
               span(COLORS.text, escapeHtml(raw.slice(idx + 1)));
      }
      return span(COLORS.text, esc);
    })
    .join('\n');
}
