export class SearchIndex {
  private map = new Map<string, string>();

  set(id: string, title: string, body: string): void {
    this.map.set(id, (title + '\n' + body).toLowerCase());
  }

  remove(id: string): void {
    this.map.delete(id);
  }

  query(q: string): Set<string> {
    const needle = q.trim().toLowerCase();
    if (!needle) return new Set(this.map.keys());
    const out = new Set<string>();
    for (const [id, hay] of this.map) {
      if (hay.includes(needle)) out.add(id);
    }
    return out;
  }
}
