const fs = require('fs');
const code = `import { useState, useEffect } from 'react';

function Navbar({ goTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const secs = ['home','galerie','commissions','timeline-sec','participants','documents','souvenirs'];
      let cur = 'home';
      secs.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a className="nav-logo" href="#home" onClick={() => goTo('home')}>
          <img src="/logo-guimun.png" alt="GUIMUN" style={{width:'36px',height:'36px',borderRadius:'8px',objectFit:'contain',background:'#fff',padding:'2px'}}/>
          <span className="nav-logo-text">GUIMUN</span>
          <span className="nav-logo-year">2026</span>
        </a>
        <ul className="nav-links">
          <li><a href="#home" className={active==='home'?'active':''} onClick={()=>goTo('home')}>Accueil</a></li>
          <li><a href="#galerie" className={active==='galerie'?'active':''} onClick={()=>goTo('galerie')}>Galerie</a></li>
          <li><a href="#commissions" className={active==='commissions'?'active':''} onClick={()=>goTo('commissions')}>Commissions</a></li>
          <li><a href="#timeline-sec" className={active==='timeline-sec'?'active':''} onClick={()=>goTo('timeline-sec')}>Chronologie</a></li>
          <li><a href="#participants" className={active==='participants'?'active':''} onClick={()=>goTo('participants')}>Delegues</a></li>
          <li><a href="#documents" className={active==='documents'?'active':''} onClick={()=>goTo('documents')}>Documents</a></li>
          <li><a href="#souvenirs" className={active==='souvenirs'?'active':''} onClick={()=>goTo('souvenirs')}>Souvenirs</a></li>
        </ul>
        <button className="nav-burger" onClick={()=>setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div id="mobile-menu" className={menuOpen?'open':''}>
        <a href="#home" onClick={()=>{goTo('home');setMenuOpen(false);}}>Accueil</a>
        <a href="#galerie" onClick={()=>{goTo('galerie');setMenuOpen(false);}}>Galerie</a>
        <a href="#commissions" onClick={()=>{goTo('commissions');setMenuOpen(false);}}>Commissions</a>
        <a href="#timeline-sec" onClick={()=>{goTo('timeline-sec');setMenuOpen(false);}}>Chronologie</a>
        <a href="#participants" onClick={()=>{goTo('participants');setMenuOpen(false);}}>Delegues</a>
        <a href="#documents" onClick={()=>{goTo('documents');setMenuOpen(false);}}>Documents</a>
        <a href="#souvenirs" onClick={()=>{goTo('souvenirs');setMenuOpen(false);}}>Souvenirs</a>
      </div>
    </div>
  );
}

export default Navbar;
`;
fs.writeFileSync('src/components/Navbar.js', code);
console.log('OK!');