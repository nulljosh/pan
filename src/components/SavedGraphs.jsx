import { useState } from 'react';
import { loadGraphs, storeGraphs } from '../utils/saved.js';

// Your graphs. Opening one replaces the rows on screen. The web app is free, so there is no limit.
export default function SavedGraphs({ rows, onOpen }) {
  const [graphs, setGraphs] = useState(loadGraphs);

  // Change what is in storage, not what this tab last read, so two tabs do not undo each other.
  const update = (change) => {
    const next = change(loadGraphs());
    if (storeGraphs(next)) setGraphs(next);
    else window.alert('This browser would not save the graph.');
  };

  const save = () => {
    const name = window.prompt('Name this graph');
    if (name === null) return;
    update((all) => [...all, { id: Date.now().toString(36), name: name.trim() || `Graph ${all.length + 1}`, rows: rows() }]);
  };

  return (
    <div className="glass-card" style={{ marginTop: 12 }}>
      <div className="card-title">Your graphs</div>
      {graphs.map((g) => (
        <span key={g.id} style={{ display: 'inline-flex', alignItems: 'center', marginRight: 4 }}>
          <button type="button" className="chip" onClick={() => onOpen(g.rows)}>{g.name}</button>
          <button
            type="button"
            className="rm-btn"
            aria-label={`Delete ${g.name}`}
            onClick={() => { if (window.confirm(`Delete ${g.name}?`)) update((all) => all.filter((x) => x.id !== g.id)); }}
          >×</button>
        </span>
      ))}
      <button type="button" className="chip" onClick={save}>Save this graph</button>
    </div>
  );
}
