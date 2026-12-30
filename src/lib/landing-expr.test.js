import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { compile } from '../../landing/expr.js';
import { rowsFromLink } from '../utils/link.js';

describe('landing equation reader', () => {
  it.each([
    ['y = 2sin(x)', 1, 2 * Math.sin(1)],
    ['-x^2', 3, -9],
    ['2^3^2', 0, 512],
    ['x²/4 − 2', 4, 2],
    ['3sin(3x)/x', 2, (3 * Math.sin(6)) / 2],
    ['e^-x', 1, Math.exp(-1)],
    ['2(x+1)(x-1)', 3, 16],
    ['tanh(x)+pi', 0, Math.PI],
    ['1-2-3', 0, -4],
  ])('%s at %d', (text, x, want) => expect(compile(text)(x)).toBeCloseTo(want, 10));

  it.each(['', 'y =', 'sin(', '2+', 'x)', 'alert(1)', 'x;x', 'constructor'])('rejects %j', (t) => expect(compile(t)).toBeNull());
});

describe('links into the app', () => {
  it('opens an equation or a pattern', () => {
    expect(rowsFromLink('?q=' + encodeURIComponent('y = 2sin(x)'))).toEqual(['y = 2sin(x)']);
    expect(rowsFromLink('?pattern=Heart')).toHaveLength(1);
  });
  it('drops anything the small reader does not know', () => {
    for (const q of ['import({})', 'cos.constructor("alert(1)")()', 'f(x)=x;1']) expect(rowsFromLink('?q=' + encodeURIComponent(q))).toBeNull();
    expect(rowsFromLink('')).toBeNull();
  });
  it('every pattern link on the landing page exists', () => {
    const names = [...readFileSync('landing/index.html', 'utf8').matchAll(/\?pattern=([^"]+)"/g)].map((m) => decodeURIComponent(m[1]));
    expect(names.length).toBeGreaterThan(5);
    for (const n of names) expect(rowsFromLink('?pattern=' + encodeURIComponent(n)), n).not.toBeNull();
  });
});
