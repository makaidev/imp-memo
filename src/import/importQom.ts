import { deriveTitle } from '../qom/derive';

export interface ImportedNote { title: string; body: string; }

export async function importQom(file: File): Promise<ImportedNote> {
  const text = await file.text();
  if (!text.trim()) throw new Error('Empty file');
  return { title: deriveTitle(text), body: text };
}
