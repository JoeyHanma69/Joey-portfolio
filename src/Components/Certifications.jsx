import { useEffect, useState } from 'react';
import './stylesheet/Certifications.css';
import SlashReveal from './SlashReveal';

const certs = [
    {
        issuer: 'Anthropic',
        course: 'Claude 101',
        certNo: 'a5328m3a7azd',
        verify: null,
        year: '2025',
        pdf: '/certs/claude-101.pdf',
    },
    {
        issuer: 'Anthropic',
        course: 'Claude Code in Action',
        certNo: '7k7t3hojwrks',
        verify: 'https://verify.skilljar.com/c/7k7t3hojwrks',
        year: '2025',
        pdf: '/certs/claude-code-in-action.pdf',
    },
    {
        issuer: 'Anthropic · Claude Academy',
        course: 'Introduction to Claude Cowork',
        certNo: null,
        verify: 'https://academy.claude.com/verify/d7c7c2655f409ed8411b84c2d2b67f94',
        year: '2026',
        pdf: '/certs/Introduction-to-Claude-CoWork.pdf',
    },
    {
        issuer: 'Akkodis Academy · Microsoft',
        course: 'Microsoft Data & AI Bootcamp: AI-900',
        certNo: 'L6JL99V6YYWQN',
        verify: null,
        year: '2024',
        pdf: '/certs/microsoft-ai900-bootcamp.pdf',
    },
]

export default function Certifications() {
    const [active, setActive] = useState(null);

    useEffect(() => {
        if (!active) return;
        const onKey = e => { if (e.key === 'Escape') setActive(null); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [active]);

    return (
        <section id="certifications" className="certs-section" style={{ position: 'relative', overflow: 'hidden' }}>
            <SlashReveal />
            <div className="container">
                <div className="section-header" data-reveal>
                    <p className="section-eyebrow">// proof_of_battle</p>
                    <h2 className="section-title">Certifications</h2>
                    <div className="section-divider" />
                </div>
                <div className="certs-grid">
                    {certs.map((cert, i) => (
                        <div className="cert-card" key={i} data-reveal style={{ '--reveal-delay': `${i * 70}ms` }} onClick={() => setActive(cert)}>
                            <span className="card-scan">SCAN // VERIFIED</span>
                            <button type="button" className="cert-preview" aria-label={`View certificate: ${cert.course}`}>
                                <img src={cert.pdf.replace('.pdf', '.jpg')} alt="" width="1210" height="935" loading="lazy" className="cert-thumb" />
                                <span className="cert-preview-overlay">
                                    <span>View Certificate</span>
                                </span>
                            </button>
                            <div className="cert-body">
                                <div className="cert-issuer">{cert.issuer}</div>
                                <h3 className="cert-course">{cert.course}</h3>
                                {cert.certNo && <p className="cert-no">// cert: {cert.certNo}</p>}
                                <div className="cert-footer">
                                    <span className="cert-year">{cert.year}</span>
                                    {cert.verify && (
                                        <a href={cert.verify} className="cert-verify"
                                            target="_blank" rel="noreferrer"
                                            onClick={e => e.stopPropagation()}>
                                            Verify ↗
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {active && (
                <div className="cert-modal-backdrop" onClick={() => setActive(null)}>
                    <div className="cert-modal" role="dialog" aria-modal="true" aria-label={active.course} onClick={e => e.stopPropagation()}>
                        <div className="cert-modal-header">
                            <span className="cert-modal-title">{active.course}</span>
                            <button type="button" autoFocus aria-label="Close certificate" className="cert-modal-close" onClick={() => setActive(null)}>✕</button>
                        </div>
                        <iframe
                            src={active.pdf}
                            title={active.course}
                            className="cert-modal-frame"
                        />
                    </div>
                </div>
            )}
        </section>
    )
}
