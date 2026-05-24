import { DOCS } from '../data/data';

function Documents() {
  return (
    <section id="documents">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">📄 Documents</div>
          <h2 className="sec-title">Documents Officiels</h2>
          <p className="sec-desc">Téléchargez les ressources de GUIMUN 2026</p>
        </div>
        <div className="docs-grid">
          {DOCS.map((d, i) => (
            <div className="doc-card" key={i}>
              <div className="doc-icon">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
              </div>
              <div style={{flex:1, minWidth:0}}>
                <div className="doc-name">{d.name}</div>
                <div className="doc-meta">
                  <span className="doc-type">{d.type}</span>
                  <span className="doc-size">{d.size}</span>
                </div>
              </div>
              <div className="doc-dl">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Documents;