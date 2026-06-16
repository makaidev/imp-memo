import { describe, it, expect } from 'vitest';
import { importQom } from './importQom';

describe('importQom', () => {
  it('reads a file into title and body', async () => {
    const file = new File(['@FlyingArms\n@@Game'], 'fa.qom', { type: 'text/plain' });
    const res = await importQom(file);
    expect(res.body).toBe('@FlyingArms\n@@Game');
    expect(res.title).toBe('@FlyingArms');
  });

  it('rejects an empty file', async () => {
    const file = new File(['   '], 'empty.qom', { type: 'text/plain' });
    await expect(importQom(file)).rejects.toThrow();
  });
});
