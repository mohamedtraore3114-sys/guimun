import { useState } from 'react';
import { COMMS } from '../data/data';

function Commissions() {
  const [activeComm, setActiveComm] = useState(0);
  const [activeSousTheme, setActiveSousTheme] = useState(0);
  const c = COMMS[activeComm];

  return (
    <section id="commissions">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">🏛️ Commissions</div>
          <h2 className="sec-title">Les Commissions</h2>
          <p className="sec-desc">2 commissions, 7 sous-thèmes, 213 délégués</p>
          <div className="gold-line"></div>
        </div>

        {/* ONGLETS COMMISSIONS */}
        <div className="comm-tabs" style={{gridTemplateColumns:'repeat(2,1fr)'}}>
          {COMMS.map((comm, i) => (
            <div
              key={i}
              className={`comm-tab${activeComm===i?' active':''}`}
              onClick={() => { setActiveComm(i); setActiveSousTheme(0); }}
              style={activeComm===i ? {background:`linear-gradient(135deg,${comm.color},${comm.color}cc)`,color:'#fff',borderColor:'transparent'} : {}}
            >
              <div className="comm-tab-icon">
                {i===0 && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="26" height="26"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>}
                {i===1 && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="26" height="26"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
              </div>
              <div className="comm-tab-name">{comm.name}</div>
              <div className="comm-tab-full">{comm.num}</div>
            </div>
          ))}
        </div>

        {/* DETAIL COMMISSION */}
        <div className="comm-detail" style={{gridTemplateColumns:'1fr 1fr'}}>

          {/* COLONNE GAUCHE */}
          <div>
            {/* STATS COMMISSION */}
            <div className="comm-info-block" style={{marginBottom:'16px'}}>
              <div className="comm-info-label">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                Délégués Sélectionnés
              </div>
              <div style={{display:'flex',gap:'20px',marginTop:'8px',flexWrap:'wrap'}}>
                <div style={{textAlign:'center'}}>
                  <div style={{fontSize:'2rem',fontWeight:'900',color:'var(--white)',fontFamily:'Playfair Display,serif'}}>{c.delegates}</div>
                  <div style={{fontSize:'.7rem',color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.05em'}}>Total</div>
                </div>
                <div style={{textAlign:'center'}}>
                  <div style={{fontSize:'2rem',fontWeight:'900',color:c.color,fontFamily:'Playfair Display,serif'}}>{c.femmes}</div>
                  <div style={{fontSize:'.7rem',color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.05em'}}>Femmes</div>
                </div>
                <div style={{textAlign:'center'}}>
                  <div style={{fontSize:'2rem',fontWeight:'900',color:'var(--white)',fontFamily:'Playfair Display,serif'}}>{c.states}</div>
                  <div style={{fontSize:'.7rem',color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.05em'}}>États</div>
                </div>
                <div style={{textAlign:'center'}}>
                  <div style={{fontSize:'2rem',fontWeight:'900',color:'var(--white)',fontFamily:'Playfair Display,serif'}}>{c.orgs}</div>
                  <div style={{fontSize:'.7rem',color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.05em'}}>Orgs Int.</div>
                </div>
              </div>
              <div style={{marginTop:'12px',padding:'8px 12px',background:'rgba(255,255,255,.03)',borderRadius:'8px',border:'1px solid var(--border)'}}>
                <span style={{fontSize:'.75rem',color:c.color,fontWeight:'700'}}>{c.tauxFemmes} de participation féminine</span>
              </div>
            </div>

            {/* THEME PRINCIPAL */}
            <div className="comm-info-block">
              <div className="comm-info-label">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                Thème Principal
              </div>
              <div className="comm-info-text" style={{fontStyle:'italic',lineHeight:'1.7'}}>"{c.subject}"</div>
            </div>

            {/* FORMATEUR */}
            <div className="comm-info-block">
              <div className="comm-info-label">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 8 0v2"/></svg>
                Formateur ONU
              </div>
              <div className="comm-info-text">{c.formateur}</div>
            </div>

            {/* PARTENAIRES */}
            <div className="comm-info-block">
              <div className="comm-info-label">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                Partenaires
              </div>
              <div className="best-badges">
                {c.partenaires.map((p, i) => (
                  <span className="best-badge" key={i}>{p}</span>
                ))}
              </div>
            </div>
          </div>

          {/* COLONNE DROITE — SOUS-THEMES */}
          <div>
            <div className="comm-sec-label">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              Sous-thèmes ({c.sousThemes.length})
            </div>

            {/* ONGLETS SOUS-THEMES */}
            <div style={{display:'flex',flexDirection:'column',gap:'8px',marginBottom:'16px'}}>
              {c.sousThemes.map((st, i) => (
                <div
                  key={i}
                  onClick={() => setActiveSousTheme(i)}
                  style={{
                    padding:'12px 16px',
                    borderRadius:'10px',
                    border:`1px solid ${activeSousTheme===i ? c.color : 'var(--border)'}`,
                    background: activeSousTheme===i ? `rgba(${c.color === '#D4A843' ? '212,168,67' : '16,185,129'},.08)` : 'var(--bg2)',
                    cursor:'pointer',
                    transition:'.25s',
                    display:'flex',
                    alignItems:'flex-start',
                    gap:'10px'
                  }}
                >
                  <span style={{
                    width:'24px',height:'24px',borderRadius:'50%',
                    background: activeSousTheme===i ? c.color : 'rgba(255,255,255,.05)',
                    color: activeSousTheme===i ? '#0A0E1A' : 'var(--muted)',
                    display:'flex',alignItems:'center',justifyContent:'center',
                    fontSize:'.72rem',fontWeight:'700',flexShrink:0
                  }}>{st.num}</span>
                  <span style={{
                    fontSize:'.82rem',
                    fontWeight: activeSousTheme===i ? '700' : '500',
                    color: activeSousTheme===i ? 'var(--white)' : 'var(--muted)',
                    lineHeight:'1.4'
                  }}>{st.title}</span>
                </div>
              ))}
            </div>

            {/* DETAIL SOUS-THEME ACTIF */}
            <div style={{
              background:'var(--bg2)',
              borderRadius:'12px',
              padding:'20px',
              border:`1px solid ${c.color}33`,
              borderLeft:`3px solid ${c.color}`
            }}>
              <div style={{fontSize:'.7rem',fontWeight:'700',color:c.color,textTransform:'uppercase',letterSpacing:'.1em',marginBottom:'10px'}}>
                Sous-thème {c.sousThemes[activeSousTheme].num}
              </div>
              <div style={{fontSize:'.88rem',color:'var(--ink)',fontWeight:'600',lineHeight:'1.5',marginBottom:'12px'}}>
                {c.sousThemes[activeSousTheme].title}
              </div>
              <div style={{fontSize:'.84rem',color:'var(--muted)',lineHeight:'1.7'}}>
                {c.sousThemes[activeSousTheme].desc}
              </div>
              <div style={{marginTop:'14px',fontSize:'.72rem',color:'var(--muted)',display:'flex',alignItems:'center',gap:'6px'}}>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                08–09 Mai 2026 · ISIC de Kountia
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Commissions;