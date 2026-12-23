import { useState } from "react";
import './stylesheet/Projects.css'
import SlashReveal from './SlashReveal';
import { FaGithub, FaPlay, FaLinkedin, FaExternalLinkAlt } from 'react-icons/fa';

// Edit this data to add your real projects
const projectData = {
    software: [
        {
            tag: 'Web · JavaScript · Vercel Functions · Web Speech API · SEO',
            name: 'Quick & Easy Mandarin',
            desc: 'A live site for a Melbourne Mandarin tutoring business, built with no framework and no build step. Click-to-hear Mandarin phrases through the Web Speech API, a five-question quiz with scoring, an FAQ accordion, and a serverless contact form protected by a honeypot field and a submission-timing check. Every animation switches off for visitors who ask for reduced motion.',
            links: [
                { label: 'Live Site', url: 'https://qe-mandarin-website.vercel.app' },
                { label: 'GitHub', url: 'https://github.com/JoeyHanma69/qe-mandarin-website' },
            ],
        },
        {
            tag: 'Software · Web · Python · CI/CD',
            name: 'BMI Calculator',
            desc: 'A web-based BMI calculator built with Python, HTML, and CSS — backed by a full CI/CD pipeline. Covers unit and integration testing for input validation, formula accuracy, and gender/age-based categorization.',
            links: [{ label: 'GitHub', url: 'https://github.com/smolchell/SWE40006_BMI_Calculator' }],
        }, 
        {
            tag: 'Software · Web · JavaScript · CI/CD · HTML · CSS',
            name: 'Memory Card Game',
            desc: 'A fun and interactive memory card matching game built with JavaScript, HTML, and CSS — featuring a responsive design and smooth animations.',
            links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/Web-Development-Side-Projects/tree/main/Memory-Card' }],
        },
          {
            tag: 'Next.js · Prisma · PostgreSQL · NextAuth · TypeScript · Resend',
            name: 'Job Application Tracker',
            desc: 'A full-stack CRUD app to track job applications through a status pipeline — with Google OAuth, automated email reminders via Resend, and a stats dashboard.',
            links:  [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/job-tracker' }],
        },
        {
            tag: 'Software · C++17 · Compiler · x86-64 Assembly',
            name: 'Toy C Compiler',
            desc: 'A tiny C++17 compiler that turns `return <expr>;` with integers and + - * into x86-64 assembly (Intel syntax). A hand-written lexer feeds a parser that builds an AST, then a code generator emits the assembly, which gcc assembles into a runnable program.',
            links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/toy-c-compiler' }],
        },
        // Add more objects here...
    ],
    games: [
            {
            tag: 'Game · Claude Fable 5 · AI-Generated',
            name: 'Guitar Claude',
            desc: 'A guitar game built to test the capabilities of Claude Fable 5 — exploring what AI can generate end-to-end in a game development context.',
            links: [{ label: 'Play', url: 'https://joeyhanma69.github.io/guitar-claude/' }, { label: 'GitHub', url: 'https://github.com/JoeyHanma69/guitar-claude' }, { label: 'LinkedIn', url: 'https://lnkd.in/p/gUuX7ddC' }],
            },
            {
            tag: 'Game · Unity · C#',
            name: 'Nuclear Reactor Game',
            desc: 'R.E.A.C.T.O.R. is a game where players must manage a miniature star to generate power and meet quotas, all while handling system failures',
            links: [{ label: 'Play', url: 'https://ruz-on-itch.itch.io/reactor' }, { label: 'GitHub', url: 'https://github.com/Sardaukar1/COS30031-Assignment3' }],
            }, 
    ],
    ai: [
        {
        tag: 'AI · Python · Flask · WhatsApp Cloud API · SQLite · Ollama · Pytest',
        name: 'WhatsApp Assistant (Two Businesses, One Server)',
        desc: 'One Flask webhook running two WhatsApp agents, routed by the number a message arrives on. The itinerary agent checks a booking reference and full name before it shows anything, sends reminders 24 hours, 2 hours and 30 minutes before each hotel, taxi, restaurant or event, and when a client is running late it gives them the urgent line and how long the vendor will hold. The freelance agent answers FAQs and books discovery calls through a plain state machine that rejects weekends, after-hours times and clashes and offers the next free slots. The LLM only answers from a fixed facts list, and every booking or escalation pings the owner on WhatsApp. 88 tests.',
        links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/WhatsApp-Assistant' }],
        },
        {
        tag: 'AI · Computer Vision · Qwen3.5-9B · Prompt Engineering · Evaluation',
        name: 'AI Guitar Chord Instructor (Research Prototype)',
        desc: 'A vision-model pipeline that checks a learner’s fretting hand against a reference fingering: pick a target chord, photograph the hand, and a guarded tutor prompt returns the exact string and fret to correct. Adding a single rule — never invent a mistake, say so when the chord is right — took tutor precision from 0.50 to 1.00 across the test set. Hand reading stayed the weak link at under half of finger positions, which is the result the project reports rather than hides.',
        links: [{ label: 'LinkedIn', url: 'https://lnkd.in/p/gUuX7ddC' }],
        },
        {
        tag: 'AI · Full-Stack · Tour Management',
        name: 'Tourdesk Application',
        desc: 'An AI-powered tour desk application for managing and streamlining tour operations.',
        links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/tourdesk' }],
        },
        {
        tag: 'AI · Machine Learning · Federated Learning · Deep Learning',
        name: 'RuralAi (Capstone Project)',
        desc: 'A privacy-preserving Machine Learning (ML) and Federated Learning (FL) system for train detection and analytics. This project demonstrates how distributed AI can support transportation monitoring, railway safety, and real-time analytics — all while keeping sensitive video data secure on the edge.',
        links: [{ label: 'GitHub', url: 'https://github.com/leya00/Train' }],
        }, 
        {
        tag: 'AI · ML Model',
        name: 'AI News Verification System (Not Working on It)',
        desc: 'A comprehensive AI-powered system for detecting fake news and verifying article authenticity using advanced natural language processing, source credibility analysis, and fact-checking techniques.',
        links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/news-verifier' }],
        },  
        {
        tag: 'AI · ML Model · Classification · DBSCAN · Data Processing · Regression · KMeansClassifier',
        name: 'Weather Prediction System',
        desc: 'This project provides weather report predictions based on historical data and includes a front-end for user interaction and a back-end for data processing. The AI model integrated into the back end provides predictions based on pre-trained machine learning algorithms.',
        links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/Weather-Report-Prediction' }],
        },  
        {
        tag: 'AI · ML Model · Classification · MLPClassifier · tensorflow ',
        name: 'McDonald’s Milk Order Prediction System',
        desc: 'This project provides a machine learning-based system for predicting milk order quantities for McDonalds stores. It uses historical milk usage data to predict future requirements, helping to optimize inventory management and reduce waste.',
        links: [{ label: 'GitHub', url: 'https://github.com/abdurrehman722/McDonalds-Milk-Product-Testing-Prototype' }],
        }, 
        {
        tag: 'AI · ML Model · Classification · Sequential · Tensorflow · EarlyStopping & ReduceLROnPlateau Callbacks ',
        name: 'Detecting Spam Emails Using Machine Learning',
        desc: 'This project provides a machine learning-based system for detecting spam emails. It uses historical email data to train a model that can classify incoming emails as spam or not spam, helping to improve email security and reduce unwanted messages.',
        links: [{ label: 'GitHub', url: 'https://github.com/JoeyHanma69/Artificial-Intelligence-Side-Projects/tree/main/Detection-Spam-Emails' }]
        }
    ],
    security: [
        {
        tag: 'Cybersecurity · Risk Assessment · ISO/IEC 27005 · NIST SP 800-30',
        name: 'AI Agent Threat Assessment (ClawdBot / OpenClaw)',
        desc: 'A formal risk assessment of piloting a self-hosted AI agent platform at La Trobe University, run through ISO/IEC 27005:2022 and NIST SP 800-30. Valued the exposed assets — integration credentials and API tokens, the host execution environment, staff SSO, institutional documents — then rated five scenarios covering indirect prompt injection, malicious community skills, excessive tool permissions and unauthorised disclosure. Credential theft rated Critical and three further scenarios High; centralised skill vetting, least-privilege tool scoping, data minimisation and audit logging bring four of the five down to Medium or Low.',
        links: [{ label: 'LinkedIn', url: 'https://lnkd.in/p/gUuX7ddC' }],
        },
    ],
}
const tabs = ['software', 'games', 'ai', 'security']
const tabLabels = { software: '> software/', games: '> games/', ai: '> ai/', security: '> security/' }

const linkIcon = (label) => {
    const l = label.toLowerCase();
    if (l === 'github')   return <FaGithub />;
    if (l === 'play')     return <FaPlay />;
    if (l === 'linkedin') return <FaLinkedin />;
    return <FaExternalLinkAlt />;
}

export default function Projects() {
 const [activeTab, setActiveTab] = useState('software')
 return (
    <section id="projects" className="projects-section" style={{position:'relative',overflow:'hidden'}}>
        <SlashReveal />
        <div className="container">
        <div className="section-header" data-reveal>
            <p className="section-eyebrow">// battle_records</p>
            <h2 className="section-title">Projects</h2>
        <div className="section-divider" />
        </div>
            {/* Tab buttons */}
            <div className="tab-controls">
            {tabs.map(tab => (
            <button key={tab} type="button" aria-pressed={activeTab === tab} className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>{tabLabels[tab]}
            </button>
        ))}
        </div>
        {/* Project cards for the active tab */}
        <div className="projects-grid" key={activeTab}>  
        {projectData[activeTab].map((project, i) => (
        <div className="project-card" key={i} data-reveal style={{ '--reveal-delay': `${i * 70}ms` }}>
            <span className="card-scan">SCAN // {project.tag.split('·').length} MOD</span>
            <p className="project-tag">{project.tag}</p>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-desc">{project.desc}</p>
            <div className="project-links">{project.links.map(link => (
                <a key={link.label} href={link.url} className="project-link" target="_blank" rel="noreferrer">
                    {linkIcon(link.label)} {link.label}
                </a>
            ))}
            </div>
            </div>
            ))}
            </div>
            </div>
    </section>
 ) 
}