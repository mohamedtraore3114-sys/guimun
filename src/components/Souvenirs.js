import { useState } from 'react';
import { MEMS } from '../data/data';

function Souvenirs() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? MEMS : MEMS.filter(m => m.type === filter);

  return (
    <section id="souvenirs">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">💛 Souvenirs</div>
          <h2 className="sec-title">Hall of Memories</h2>
          <p className="sec-desc">Les moments qui ont marqué GUIMUN 2026</p>
        </div>

        <div className="tab-pills">
          {[
            { key: 'all', label: 'Tout' },
            { key: 'quote', label: '💬 Citations' },
            { key: 'moment', label: '⭐ Moments' },
            { key: 'award', label: '🏅 Awards' },
          ].map(f => (
            <button
              key={f.key}
              className={`tab-pill${filter===f.key?' active':''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mem-grid">
          {filtered.map((m, i) => (
            <div className={`mem-card ${m.type}`} key={i}>
              <div className="mem-top">
                <span className="mem-emoji">{m.emoji}</span>
                <span className="mem-type-tag">
                  {m.type==='quote' ? 'Citation' : m.type==='moment' ? 'Moment' : 'Award'}
                </span>
              </div>
              <div className="mem-text">{m.text}</div>
              {m.author && <div className="mem-author">— {m.author}</div>}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Souvenirs;