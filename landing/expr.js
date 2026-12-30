// A small equation reader for the landing page: numbers, x, + - * / ^, brackets, implicit multiplication and the usual
// functions. compile('2sin(x)') gives a function of x, or null while the text is not finished.
// ponytail: y = f(x) only. The app at /app/ reads everything else with mathjs.
const FN = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, tanh: Math.tanh, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp,
  ln: Math.log, log: Math.log10, floor: Math.floor, ceil: Math.ceil
};
const NAMES = Object.keys(FN).sort((a, b) => b.length - a.length);

export function compile(text) {
  const s = text.toLowerCase().replace(/\s+/g, '').replace(/^(y|f\(x\))=/, '').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi');
  if (!s || s.length > 80) return null;
  let i = 0;
  const eat = (c) => s.startsWith(c, i) && (i += c.length, true);
  const fail = () => { throw new Error('unfinished'); };

  function sum() {
    let a = product();
    for (;;) {
      if (eat('+')) { const l = a, r = product(); a = (x) => l(x) + r(x); }
      else if (eat('-')) { const l = a, r = product(); a = (x) => l(x) - r(x); }
      else return a;
    }
  }
  function product() {
    let a = signed();
    for (;;) {
      if (eat('*')) { const l = a, r = signed(); a = (x) => l(x) * r(x); }
      else if (eat('/')) { const l = a, r = signed(); a = (x) => l(x) / r(x); }
      else if (i < s.length && /[a-z0-9.(]/.test(s[i])) { const l = a, r = power(); a = (x) => l(x) * r(x); }
      else return a;
    }
  }
  function signed() {
    if (eat('-')) { const a = signed(); return (x) => -a(x); }
    eat('+');
    return power();
  }
  // Binds tighter than a minus sign and groups to the right: -x^2 is -(x^2), 2^3^2 is 2^9.
  function power() {
    const a = atom();
    if (!eat('^')) return a;
    const r = signed();
    return (x) => Math.pow(a(x), r(x));
  }
  function atom() {
    if (eat('(')) { const a = sum(); if (!eat(')')) fail(); return a; }
    const n = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (n) { i += n[0].length; const v = parseFloat(n[0]); return () => v; }
    for (const name of NAMES) if (s.startsWith(name + '(', i)) { i += name.length; const a = atom(); return (x) => FN[name](a(x)); }
    if (eat('pi')) return () => Math.PI;
    if (eat('e')) return () => Math.E;
    if (eat('x')) return (x) => x;
    return fail();
  }
  try {
    const f = sum();
    return i === s.length ? f : null;
  } catch { return null; }
}
