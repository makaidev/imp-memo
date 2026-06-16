import { parseQom } from './parser';

export function deriveTitle(body: string): string {
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (line) return line;
  }
  return 'Untitled';
}

export function deriveTags(body: string): string[] {
  return parseQom(body).tags;
}
