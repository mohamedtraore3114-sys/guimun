import { useState } from 'react';
import { DAYS } from '../data/data';

const PHOTOS = {
  0: [
    '/photos/j1-ecofin-1.webp',
    '/photos/j1-ecofin-2.webp',
    '/photos/j1-ecofin-3.webp',
    '/photos/j1-ecofin-4.webp',
    '/photos/j1-ecofin-5.webp',
    '/photos/j1-ecofin-6.webp',
  ],
  1: [
    '/photos/j2-ecofin-1.webp',
    '/photos/j2-ecofin-2.webp',
    '/photos/j2-ecofin-3.webp',
    '/photos/j2-ecofin-4.webp',
    '/photos/j2-ecofin-5.webp',
    '/photos/j2-ecofin-6.webp',
    '/photos/j2-ecofin-7.webp',
  ],
  2: [
    '/photos/j1-sochum-1.webp',
    '/photos/j1-sochum-2.webp',
    '/photos/j1-sochum-3.webp',
    '/photos/j1-sochum-4.webp',
    '/photos/j1-sochum-5.webp',
    '/photos/j1-sochum-6.webp',
    '/photos/j1-sochum-7.webp',
    '/photos/j1-sochum-8.webp',
    '/photos/j1-sochum-9.webp',
  ],
  3: [
    '/photos/j2-sochum-1.webp',
    '/photos/j2-sochum-2.webp',
    '/photos/j2-sochum-3.webp',
    '/photos/j2-sochum-4.webp',
    '/photos/j2-sochum-5.webp',
    '/photos/j2-sochum-6.webp',
    '/photos/j2-sochum-8.webp',
  ],
};

const VIDEOS = {
  0: 'https://www.youtube.com/embed/Gq4Le_3aBLo?rel=0&showinfo=0',
  1: '/photos/j2-ecofin-video.mp4',
  2: '',
  3: '',
};

function Galerie() {
  const [activeDay, setActiveDay] = useState(0);
  const [activePhoto, setActivePhoto] = useState(null);
  const d = DAYS[activeDay];
  const photos = PHOTOS[activeDay];
  const video = VIDEOS[activeDay];

  const labels = [
    '📅 Session 1 — Jour 1',
    '⚡ Session 1 — Jour 2',
    '🌍 Session 2 — Jour 1',
    '🏆 Session 2 — Jour 2'
  ];

  return (
    <section id="galerie">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">📸 Galerie</div>
          <h2 className="sec-title">Galerie par Session</h2>
          <p className="sec-desc">Revivez chaque moment de GUIMUN 2026 — ISIC de Kountia</p>
          <div className="gold-line"></div>
        </div>

        <div className="tab-pills">
          {labels.map((label, i) => (
            <button
              key={i}
              className={`tab-pill${activeDay===i?' active':''}`}
              onClick={() => setActiveDay(i)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="galerie-card">
          <div className="galerie-header">
            <div className="galerie-day-icon">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div>
              <div className="galerie-title">{d.title}</div>
              <div className="galerie-date">📍 ISIC de Kountia &nbsp;·&nbsp; {d.date}</div>
            </div>
          </div>

          <p className="galerie-desc">{d.desc}</p>

          {/* PHOTOS */}
          {photos.length > 0 ? (
            <div style={{padding:'0 32px 28px'}}>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'12px',arginBottom:'16px'}}>
                {photos.map((photoSrc, photoIndex) => (
                  <div
                    key={photoIndex}
                    onClick={() => setActivePhoto(photoSrc)}
                    style={{aspectRatio:'4/3',borderRadius:'12px',overflow:'hidden',cursor:'pointer',border:'1px solid var(--border)',transition:'.3s'}}
                    onMouseOver={e => e.currentTarget.style.transform='scale(1.03)'}
                    onMouseOut={e => e.currentTarget.style.transform='scale(1)'}
                  >
                    <img
                      src={photoSrc}
                      alt={`Moment ${photoIndex+1}`}
                      loading="lazy"
                      style={{width:'100%',height:'100%',objectFit:'cover'}}
                    />
                  </div>
                ))}
              </div>
              <div style={{textAlign:'center',fontSize:'.78rem',color:'var(--muted)'}}>
                {photos.length} photo{photos.length>1?'s':''} — Cliquez pour agrandir
              </div>
            </div>
          ) : (
            <div className="galerie-media">
              <div className="media-ph" style={{background:'linear-gradient(135deg,rgba(37,99,235,.08),rgba(37,99,235,.03))',border:'1px solid rgba(37,99,235,.15)'}}>
                <svg viewBox="0 0 24 24" stroke="var(--blue-light)" fill="none" strokeWidth="1.5" width="36" height="36">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                <p style={{color:'var(--blue-light)'}}>Photos — {d.date}</p>
                <span style={{color:'var(--muted)'}}>À venir</span>
              </div>

              {/* VIDEO */}
              {video ? (
                <div style={{borderRadius:'14px',overflow:'hidden',border:'1px solid var(--border)',aspectRatio:'16/9'}}>
                  <iframe
                    width="100%"
                    height="100%"
                    src={video}
                    title="GUIMUN Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{display:'block'}}
                  ></iframe>
                </div>
              ) : (
                <div className="media-ph" style={{background:'linear-gradient(135deg,rgba(139,92,246,.08),rgba(139,92,246,.03))',border:'1px solid rgba(139,92,246,.15)'}}>
                  <svg viewBox="0 0 24 24" stroke="#8b5cf6" fill="none" strokeWidth="1.5" width="36" height="36">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                  <p style={{color:'#8b5cf6'}}>Vidéos — {d.date}</p>
                  <span style={{color:'var(--muted)'}}>À venir</span>
                </div>
              )}
            </div>
          )}

          {photos.length > 0 && video && (
  <div style={{padding:'0 32px 28px'}}>
    <div style={{fontSize:'.82rem',color:'var(--muted)',marginBottom:'12px',fontWeight:'600'}}>🎬 Vidéo</div>
    <video
      controls
      style={{width:'100%',borderRadius:'14px',border:'1px solid var(--border)'}}
    >
      <source src={video} type="video/mp4"/>
    </video>
  </div>
)}

          {/* CITATIONS */}
          <div className="galerie-quotes">
            <div className="quotes-label">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              Citations Marquantes
            </div>
            {d.quotes.map((q, qi) => (
              <div className="quote-card" key={qi}>
                <div className="quote-text">"{q.t}"</div>
                <div className="quote-author">— {q.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          style={{position:'fixed',inset:0,background:'rgba(0,0,0,.92)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center',padding:'20px',cursor:'pointer'}}
        >
          <img
            src={activePhoto}
            alt="Agrandissement"
            style={{maxWidth:'90vw',maxHeight:'90vh',borderRadius:'12px',objectFit:'contain'}}
          />
          <button
            style={{position:'absolute',top:'20px',right:'20px',background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.2)',borderRadius:'50%',width:'40px',height:'40px',color:'#fff',fontSize:'1.2rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}
          >✕</button>
        </div>
      )}
    </section>
  );
}

export default Galerie;