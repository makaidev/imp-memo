/** Build a safe download filename from a note title, preserving Unicode letters/numbers. */
export function safeFilename(title: string, fallback = 'note'): string {
  const cleaned = title
    .replace(/[^\p{L}\p{N}.-]+/gu, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
  return cleaned || fallback;
}
