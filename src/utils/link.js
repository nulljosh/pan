import { compile } from '../../landing/expr.js';
import { PATTERNS } from './patterns.js';

// Rows from a link on the landing page: ?q=y = sin(x) or ?pattern=Heart. Null when there is nothing usable.
// Anyone can write a link, and mathjs here has no fence, so ?q only passes what the small landing reader understands.
export function rowsFromLink(search) {
  const p = new URLSearchParams(search);
  const q = p.get('q');
  if (q && compile(q)) return [q];
  return PATTERNS.find((x) => x.name === p.get('pattern'))?.rows ?? null;
}
