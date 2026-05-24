import { useEffect } from 'react';
import { TL } from '../data/data';

function Timeline() {
  useEffect(() => {
    const io = new IntersectionObserver(e => {
      e.forEach(x => { if (x.isIntersecting) x.target.classList.add('show'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.tl-item').forEach(el => io.observe(el));
  }, []);

  return (
    <section id="timeline-sec">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">⏱️ Chronologie</div>
          <h2 className="sec-title">Timeline Interactive</h2>
          <p className="sec-desc">Les moments clés de GUIMUN 2026</p>
        </div>
        <div className="tl-wrap">
          {TL.map((e, i) => (
            <div className="tl-item" key={i} style={{transitionDelay:`${i*50}ms`}}>
              <div className="tl-left">
                <div className="tl-dot">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                {i < TL.length - 1 && <div className="tl-line"></div>}
              </div>
              <div className="tl-right">
                <div className="tl-meta">
                  <span className="tl-day">{e.day}</span>
                  <span className="tl-time">{e.time}</span>
                </div>
                <div className="tl-event">{e.evt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;