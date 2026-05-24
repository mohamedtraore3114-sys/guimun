import { useEffect } from 'react';

function Hero({ goTo }) {
  useEffect(() => {
    const c = document.getElementById('particles');
    if (!c) return;
    const colors = ['#2563EB','#3B82F6','#ffffff','#1E4D8C','#60A5FA'];
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const s = Math.random() * 6 + 3;
      p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*5)]};animation-duration:${Math.random()*10+8}s;animation-delay:${Math.random()*10}s;opacity:${Math.random()*.3+.1}`;
      c.appendChild(p);
    }
  }, []);

  return (
    <section id="home">
      <div className="hero-bg"></div>
      <div className="hero-particles" id="particles"></div>
      <div className="hero-grid"></div>
      <div className="hero-overlay"></div>

      {/* Laurier décoratif */}
      <div className="hero-laurel">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1"/>
          <circle cx="100" cy="100" r="60" stroke="white" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="hero-content">
        {/* Badge */}
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Simulation en cours &nbsp;·&nbsp; 8–16 Mai 2026
        </div>

        {/* Logo officiel */}
        <div style={{
          width:'110px',height:'110px',borderRadius:'50%',
          background:'#fff',border:'3px solid rgba(37,99,235,.3)',
          display:'flex',alignItems:'center',justifyContent:'center',
          margin:'0 auto 28px',
          boxShadow:'0 0 40px rgba(37,99,235,.3)',
          animation:'fadeUp .8s .3s both',
          overflow:'hidden'
        }}>
          <img src="/logo-guimun.png" alt="GUIMUN" style={{width:'90px',height:'90px',objectFit:'contain'}}/>
        </div>

        {/* Titre */}
        <h1 className="hero-title">
          <span className="t-white">GUI</span><span className="t-red">MUN</span>
          <span className="t-year">2026</span>
        </h1>

        <p className="hero-full">Modèle des Nations Unies en Guinée</p>
        <p className="hero-slogan">"La jeunesse au cœur du leadership et de la diplomatie."</p>

        <div className="hero-location">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          ISIC de Kountia, Conakry, Guinée
        </div>

        <div className="hero-btns">
          <button className="btn btn-blue" onClick={() => goTo('commissions')}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            Voir les Commissions
          </button>
          <button className="btn btn-red" onClick={() => goTo('participants')}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
            </svg>
            213 Délégués
          </button>
          <button className="btn btn-ghost" onClick={() => goTo('galerie')}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            Galerie
          </button>
        </div>
      </div>

      {/* Partenaires */}
      <div style={{
        position:'absolute',bottom:0,left:0,right:0,
        background:'rgba(255,255,255,.03)',
        borderTop:'1px solid rgba(255,255,255,.06)',
        padding:'12px 24px',
        display:'flex',alignItems:'center',justifyContent:'center',
        gap:'10px',flexWrap:'wrap',zIndex:2
      }}>
        <span style={{fontSize:'.62rem',color:'rgba(255,255,255,.25)',letterSpacing:'.12em',textTransform:'uppercase',marginRight:'8px'}}>Partenaires</span>
        {['ONU Guinée','PNUD','France Volontaires','ISSEG','ISIC Kountia','Green224 TV','ONU Droits de l\'Homme'].map((p,i) => (
          <span key={i} style={{fontSize:'.68rem',padding:'3px 10px',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.08)',borderRadius:'99px',color:'rgba(255,255,255,.35)',fontWeight:'500'}}>
            {p}
          </span>
        ))}
      </div>

      <div className="hero-scroll">
        <span>Défiler</span>
        <svg width="24" height="24" viewBox="0 0 24 24">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </section>
  );
}

export default Hero;