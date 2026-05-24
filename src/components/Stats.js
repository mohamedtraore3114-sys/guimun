import { useEffect } from 'react';
import { STATS_DATA } from '../data/data';

function Stats() {
  useEffect(() => {
    const io = new IntersectionObserver(e => {
      e.forEach(x => { if (x.isIntersecting) x.target.classList.add('show'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.stat-card, .reveal').forEach(el => io.observe(el));

    const io2 = new IntersectionObserver(e => {
      e.forEach(x => {
        if (x.isIntersecting) {
          const el = x.target;
          const t = +el.dataset.target;
          let n = 0;
          const timer = setInterval(() => {
            n = Math.min(n + Math.ceil(t / 40), t);
            el.textContent = n;
            if (n >= t) clearInterval(timer);
          }, 40);
          io2.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-target]').forEach(el => io2.observe(el));
  }, []);

  const icons = {
    users: <svg viewBox="0 0 24 24" width="24" height="24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    globe: <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    book: <svg viewBox="0 0 24 24" width="24" height="24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
    file: <svg viewBox="0 0 24 24" width="24" height="24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    calendar: <svg viewBox="0 0 24 24" width="24" height="24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    clock: <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  };

  return (
    <section id="stats">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">📊 En Chiffres</div>
          <h2 className="sec-title">GUIMUN 2026</h2>
          <p className="sec-desc">Deux sessions, deux commissions, une génération qui refuse de subir</p>
          <div className="gold-line"></div>
        </div>
        <div className="stats-grid">
          {STATS_DATA.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon">{icons[s.icon]}</div>
              <div className="stat-num" data-target={s.target}>0</div>
              <div className="stat-lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;