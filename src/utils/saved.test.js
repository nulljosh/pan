import { describe, it, expect, afterEach, vi } from 'vitest';
import { toRows, loadGraphs, storeGraphs } from './saved.js';

describe('saved graphs', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps each row, its colour and whether it is hidden', () => {
    expect(toRows([{ id: 1, expr: 'x^2', color: '#0074D9', hidden: true, fn: () => 0 }], {}))
      .toEqual([{ expr: 'x^2', color: '#0074D9', hidden: true }]);
  });
  it('writes a dragged slider value into its row, keeping the range', () => {
    const rows = toRows([{ expr: 'a = 1 {0 < a < 10}', color: 'red' }], { a: 3.14159 });
    expect(rows[0].expr).toBe('a = 3.14 {0 < a < 10}');
  });
  it('reads back what it stored', () => {
    const data = {};
    vi.stubGlobal('localStorage', { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } });
    const graphs = [{ id: 'a', name: 'Rose', rows: [] }];
    expect(loadGraphs()).toEqual([]);
    expect(storeGraphs(graphs)).toBe(true);
    expect(loadGraphs()).toEqual(graphs);
  });
  it('survives blocked storage', () => {
    vi.stubGlobal('localStorage', undefined);
    expect(loadGraphs()).toEqual([]);
    expect(storeGraphs([])).toBe(false);
  });
});
