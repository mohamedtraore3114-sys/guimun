function Footer({ goTo }) {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-brand-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </div>
          <div className="footer-brand-name">GUIMUN</div>
          <div className="footer-brand-year">2026</div>
          <p className="footer-desc">GUINEE Model United Nations. Former les diplomates d'aujourd'hui, bâtir les décideurs de demain.</p>
        </div>
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><a href="#home" onClick={() => goTo('home')}>Accueil</a></li>
            <li><a href="#galerie" onClick={() => goTo('galerie')}>Galerie</a></li>
            <li><a href="#commissions" onClick={() => goTo('commissions')}>Commissions</a></li>
            <li><a href="#participants" onClick={() => goTo('participants')}>Participants</a></li>
            <li><a href="#documents" onClick={() => goTo('documents')}>Documents</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Commissions</h4>
          <ul>
            <li><a href="#commissions" onClick={() => goTo('commissions')}>ECOFIN</a></li>
            <li><a href="#commissions" onClick={() => goTo('commissions')}>ECOSOC</a></li>
            <li><a href="#commissions" onClick={() => goTo('commissions')}>SOCHUM</a></li>
            <li><a href="#commissions" onClick={() => goTo('commissions')}>DISEC</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">📍 Conakry, Guinée</a></li>
            <li><a href="#">📅 12 — 15 Mai 2026</a></li>
            <li><a href="#">🎓 Édition inaugurale</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 <strong>GUIMUN</strong> — Archive Numérique Officielle</span>
        <span>Conçu avec passion par l'équipe GUIMUN 2026</span>
      </div>
    </footer>
  );
}

export default Footer;