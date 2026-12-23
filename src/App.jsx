import { useState } from 'react';
import Splash from './Components/Splash';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Projects from './Components/Projects';
import Skills from './Components/Skills';
import Certifications from './Components/Certifications';
import Music from './Components/Music';
import Contact from './Components/Contact';
import Musicbutton from './Components/MusicButton';
import Particles from './Components/Particles';
import HudFrame from './Components/HudFrame';
import HudWidgets from './Components/HudWidgets';
import CircuitBackground from './Components/CircuitBackground';
import ScanMode from './Components/ScanMode';
import useScrollReveal from './useScrollReveal';
import useMagnetic from './useMagnetic';
import useScramble from './useScramble';
import './index.css';


export default function App() { 
  // The loader plays once per visit, not on every refresh.
  const [splashDone, setSplashDone] = useState(() => {
    try { return sessionStorage.getItem('booted') === '1'; } catch { return false; }
  });
  const endSplash = () => {
    try { sessionStorage.setItem('booted', '1'); } catch { /* private mode: play it again next time */ }
    setSplashDone(true);
  };
  useScrollReveal();
  useMagnetic();
  useScramble();
  return ( 
    <> 
    {!splashDone && <Splash onDone={endSplash} /> }  
      <div style={{ 
        opacity: splashDone ? 1 : 0, 
        transition: 'opacity 0.8s ease',
      }}>  
      <CircuitBackground />
      <HudFrame />
      <HudWidgets />
      <Particles />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Certifications />
      <Music />
      < Contact />
      <footer style={{ 
        background: '#000',
        borderTop: '1px solid var(--red)',
        padding: '2rem',
        textAlign: 'center',
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '0.7rem',
        letterSpacing: '0.3em',
        color: 'var(--text-dim)',
        textTransform: 'uppercase', 
       }}>
      © 2026 <span style={{ color: 'var(--red-bright)' }}>Joseph Linao</span> · All Rights Reserved
      </footer> 

      <Musicbutton />
      <ScanMode />
      </div> 
      </>
  )
}
