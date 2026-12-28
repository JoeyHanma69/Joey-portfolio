import { useEffect, useRef, useState } from 'react';
import './stylesheet/Hero.css';

const BIO_PLAIN = "I design and build software systems that solve real problems — from full-stack web applications and AI-powered tools to game engines. I bring structured thinking, technical depth, and a drive to ship products that make an impact.";

const BioFull = () => (
    <>
        I design and build <strong>software systems</strong> that solve real problems —
        from <strong>full-stack web applications</strong> and <strong>AI-powered tools</strong>{' '}
        to game engines. I bring structured thinking, technical depth, and a drive to
        ship <strong>products that make an impact</strong>.
    </>
);

export default function Hero() {
    const bgRef = useRef(null);
    const [berserker, setBerserker] = useState(false);
    const [typed, setTyped] = useState('');
    const [typeDone, setTypeDone] = useState(false);
    const [ignite, setIgnite] = useState(true);

    useEffect(() => {
        const onScroll = () => {
            if (bgRef.current) {
                bgRef.current.style.transform = `translateY(${window.scrollY * 0.38}px)`;
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Ignition glitch: remove class after 1.2s so it only fires once
    useEffect(() => {
        const t = setTimeout(() => setIgnite(false), 1200);
        return () => clearTimeout(t);
    }, []);

    // Typewriter
    useEffect(() => {
        let i = 0;
        const delay = setTimeout(() => {
            const interval = setInterval(() => {
                i++;
                setTyped(BIO_PLAIN.slice(0, i));
                if (i >= BIO_PLAIN.length) {
                    clearInterval(interval);
                    setTimeout(() => setTypeDone(true), 200);
                }
            }, 14);
            return () => clearInterval(interval);
        }, 600);
        return () => clearTimeout(delay);
    }, []);

    return (
        <section id="about" className="hero">
            {/* Scanning bands that sweep the hero, over the circuit field */}
            <div className="hero-scan" />

            {/* Depth wash — parallaxes on scroll */}
            <div className="hero-overlay" ref={bgRef} />

            <div className="hero-content">
                <div className="hero-text">
                    <p className="hero-tag" data-reveal style={{ '--reveal-delay': '0ms' }}>// PORTFOLIO<span className="cursor">_</span></p>
                    <h1 className={`hero-name ${ignite ? 'ignite' : ''}`}>
                        <span className="glitch" data-text="Joseph Linao">Joseph Linao</span>
                    </h1>
                    <p className="hero-role" data-reveal style={{ '--reveal-delay': '180ms' }}>Software Developer &nbsp;·&nbsp; Game Creator &nbsp;·&nbsp; AI Engineer</p>
                    <div className="hero-badges" data-reveal style={{ '--reveal-delay': '220ms' }}>
                        <span className="badge-available">● Open to freelance</span>
                        <a href="https://linaotech.com.au" className="badge-business" target="_blank" rel="noreferrer">// linaotech.com.au ↗</a>
                    </div>
                    <p className="hero-bio" data-reveal style={{ '--reveal-delay': '260ms' }}>
                        {typeDone
                            ? <BioFull />
                            : <>{typed.split('\n').map((line, i) => (
                                <span key={i}>{line}{i < typed.split('\n').length - 1 && <><br /><br /></>}</span>
                            ))}<span className="cursor">_</span></>
                        }
                    </p>
                    <div className="hero-cta" data-reveal style={{ '--reveal-delay': '340ms' }}>
                        <a href="#projects" className="btn-primary" data-magnetic data-scramble>See My Work</a>
                        <a href="#contact" className="btn-secondary" data-magnetic data-scramble>Get In Touch</a>
                        <a href="https://linaotech.com.au" className="btn-secondary" target="_blank" rel="noreferrer" data-magnetic data-scramble>My Business ↗</a>
                    </div>
                </div>
                <div className="hero-image-wrap" data-reveal style={{ '--reveal-delay': '420ms' }} onClick={() => setBerserker(b => !b)}>
                    <img
                        src={berserker ? '/goofy.jpg' : '/avatar.jpg'}
                        alt="Joey Linao"
                        className={`hero-avatar ${berserker ? 'berserker-mode' : ''}`}
                    />
                    <span className="avatar-hint">{berserker ? '> exit rock persona' : '> activate rock persona'}</span>
                </div>
            </div>

            {/* Cinematic scroll indicator */}
            <div className="hero-scroll-hint">
                <span className="hero-scroll-line" />
                <span className="hero-scroll-label">scroll</span>
            </div>
        </section>
    );
}
