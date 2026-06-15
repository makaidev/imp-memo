import type { QomParseResult, QomRelation } from './types';

const RELATION_RE = /^(.+?)\s*--(.+?)-->\s*(.+?)$/;

function stripAt(s: string): string {
  return s.trim().replace(/^@/, '').trim();
}

function parseRelation(line: string, inferred: boolean): QomRelation | null {
  const m = line.match(RELATION_RE);
  if (!m) return null;
  const source = stripAt(m[1]);
  const relation = m[2].trim();
  const target = stripAt(m[3]);
  if (!source || !relation || !target) return null;
  return { source, relation, target, inferred };
}

export function parseQom(text: string): QomParseResult {
  const r: QomParseResult = {
    entities: [], types: [], properties: [], relations: [], tasks: [],
    questions: [], decisions: [], important: [], tags: [], notes: [],
  };

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;

    // Inferred relation: ~~ @A --rel--> @B
    if (line.startsWith('~~')) {
      const rel = parseRelation(line.slice(2).trim(), true);
      if (rel) { r.relations.push(rel); } else { r.notes.push(line); }
      continue;
    }

    // Human relation (must be checked before @ entity)
    if (line.includes('-->')) {
      const rel = parseRelation(line, false);
      if (rel) { r.relations.push(rel); } else { r.notes.push(line); }
      continue;
    }

    if (line.startsWith('@@')) { r.types.push(line.slice(2).trim()); continue; }
    if (line.startsWith('@')) { r.entities.push(line.slice(1).trim()); continue; }
    if (line.startsWith('::')) { r.decisions.push(line.slice(2).trim()); continue; }
    if (line.startsWith('!!')) { r.important.push(line.slice(2).trim()); continue; }
    if (line.startsWith('??')) { r.questions.push(line.slice(2).trim()); continue; }
    if (line.startsWith('//')) { r.notes.push(line.slice(2).trim()); continue; }

    if (line.startsWith('>')) {
      const rest = line.slice(1).trim();
      if (rest.startsWith('>')) {
        r.tasks.push({ text: rest.slice(1).trim(), done: true });
      } else {
        r.tasks.push({ text: rest, done: false });
      }
      continue;
    }

    if (line.startsWith('#')) {
      for (const tok of line.split(/\s+/)) {
        if (tok.startsWith('#') && tok.length > 1) {
          const tag = tok.slice(1);
          if (!r.tags.includes(tag)) r.tags.push(tag);
        }
      }
      continue;
    }

    // property: key: value
    const prop = line.match(/^([^:]+):\s*(.+)$/);
    if (prop) { r.properties.push({ key: prop[1].trim(), value: prop[2].trim() }); continue; }

    // fallback: plain note
    r.notes.push(line);
  }

  return r;
}
