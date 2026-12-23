// Named graphs kept in this browser: their rows, colours and hidden flags, like SavedGraph on iOS.
import { parseSlider } from './evaluate.js';

const KEY = 'pan.graphs';

// A dragged slider lives outside its row's text, so write it back in, keeping any `{0 < a < 10}`.
export function toRows(equations, sliderValues) {
  return equations.map(({ expr, color, hidden }) => {
    const name = parseSlider(expr)?.name;
    const value = sliderValues[name];
    if (value === undefined) return { expr, color, hidden: !!hidden };
    const bounds = expr.match(/\{[^{}]*\}/)?.[0];
    return { expr: `${name} = ${Math.round(value * 100) / 100}${bounds ? ` ${bounds}` : ''}`, color, hidden: !!hidden };
  });
}

// Storage can be blocked or hold junk; either way the app still opens, with no graphs.
export function loadGraphs() {
  try {
    const graphs = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(graphs) ? graphs : [];
  } catch {
    return [];
  }
}

export function storeGraphs(graphs) {
  try {
    localStorage.setItem(KEY, JSON.stringify(graphs));
    return true;
  } catch {
    return false;
  }
}
