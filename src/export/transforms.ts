import type { Note } from '../types';
import { parseQom } from '../qom/parser';

export function toQOM(note: Note): string {
  return note.body;
}

export function toJSON(note: Note): string {
  const parsed = parseQom(note.body);
  return JSON.stringify({ id: note.id, title: note.title, ...parsed }, null, 2);
}

export function toMarkdown(note: Note): string {
  const p = parseQom(note.body);
  const out: string[] = [`# ${note.title}`, ''];
  const section = (h: string, lines: string[]) => {
    if (lines.length === 0) return;
    out.push(`## ${h}`);
    for (const l of lines) out.push(`- ${l}`);
    out.push('');
  };
  section('Entities', p.entities);
  section('Types', p.types);
  section('Properties', p.properties.map((x) => `${x.key}: ${x.value}`));
  section('Relations', p.relations.map((x) => `${x.source} --${x.relation}--> ${x.target}${x.inferred ? ' (inferred)' : ''}`));
  section('Tasks', p.tasks.map((x) => `[${x.done ? 'x' : ' '}] ${x.text}`));
  section('Questions', p.questions);
  section('Decisions', p.decisions);
  section('Important', p.important);
  section('Tags', p.tags.map((t) => `#${t}`));
  section('Notes', p.notes);
  return out.join('\n').trimEnd() + '\n';
}

function csvField(s: string): string {
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function toCSV(note: Note): string {
  const p = parseQom(note.body);
  const rows: [string, string, string, string][] = [];
  for (const e of p.entities) rows.push(['entity', e, '', '']);
  for (const t of p.types) rows.push(['type', t, '', '']);
  for (const x of p.properties) rows.push(['property', x.key, x.value, '']);
  for (const x of p.relations) rows.push([x.inferred ? 'relation_inferred' : 'relation', x.source, x.relation, x.target]);
  for (const x of p.tasks) rows.push(['task', x.text, x.done ? 'done' : 'open', '']);
  for (const x of p.questions) rows.push(['question', x, '', '']);
  for (const x of p.decisions) rows.push(['decision', x, '', '']);
  for (const x of p.important) rows.push(['important', x, '', '']);
  for (const x of p.tags) rows.push(['tag', x, '', '']);
  for (const x of p.notes) rows.push(['note', x, '', '']);
  const header = 'category,a,b,c';
  const body = rows.map((r) => r.map(csvField).join(',')).join('\n');
  return header + '\n' + body + '\n';
}
