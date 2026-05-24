import './App.css';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Galerie from './components/Galerie';
import Commissions from './components/Commissions';
import Timeline from './components/Timeline';
import Participants from './components/Participants';
import Documents from './components/Documents';
import Souvenirs from './components/Souvenirs';
import Charts from './components/Charts';
import Footer from './components/Footer';

function App() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(e => {
      e.forEach(x => { if (x.isIntersecting) x.target.classList.add('show'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Navbar goTo={goTo} />
      <Hero goTo={goTo} />
      <Stats />
      <Galerie />
      <Commissions />
      <Timeline />
      <Participants />
      <Documents />
      <Souvenirs />
      <Charts />
      <Footer goTo={goTo} />
      <button
        id="back-top"
        className={showBackTop ? 'visible' : ''}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg viewBox="0 0 24 24">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      </button>
    </div>
  );
}

export default App;