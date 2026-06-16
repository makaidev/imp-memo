export interface QomProperty { key: string; value: string; }
export interface QomRelation { source: string; relation: string; target: string; inferred: boolean; }
export interface QomTask { text: string; done: boolean; }

export interface QomParseResult {
  entities: string[];
  types: string[];
  properties: QomProperty[];
  relations: QomRelation[];
  tasks: QomTask[];
  questions: string[];
  decisions: string[];
  important: string[];
  tags: string[];
  notes: string[];
}
