/**
 * =============================================================================
 * DESIGN SKILL OS — MINIMALIST HERO GATEWAY
 * Version: 3.0.0
 * -----------------------------------------------------------------------------
 * This version focuses exclusively on the hero experience.
 * =============================================================================
 */

import React, { useState, useEffect, useRef } from 'react';
import {
    ArrowRight,
    Code
} from 'lucide-react';
import claudeLogo from './assets/claude-logo.svg';
import cursorLogo from './assets/cursor-logo.svg';
import windsurfLogo from './assets/windsurf-logo.svg';
import antigravityLogo from './assets/antigravity-logo.png';
import copilotLogo from './assets/copilot-logo.svg';
import blessingsDemoHero from './assets/blessings-demo-hero.png';

const AGENT_LOGOS = [
    { name: 'Claude', logo: claudeLogo },
    { name: 'Cursor', logo: cursorLogo },
    { name: 'Windsurf', logo: windsurfLogo },
    { name: 'Antigravity', logo: antigravityLogo },
    { name: 'Copilot', logo: copilotLogo }
];

const NPMJS_URL = 'https://www.npmjs.com/package/design-skill-os';
const GITHUB_REPO_URL = 'https://github.com/frhscopex/design-skill-os';
const DEMO_PREVIEW_URL = 'https://frhscopex.github.io/blessings/';
const PROTOCOL_ROUTE = '#/protocol';
const INITIALIZE_ROUTE = '#/initialize';
const CURRICULUM_ROUTE = '#/curriculum';
const VERSION_ROUTE = '#/version';
const CLI_ROUTE = '#/cli';

const SOURCE_BOOKS = [
    {
        title: 'How to Think Like a Great Graphic Designer',
        author: 'Debbie Millman',
        reason: 'Grounds the system in designer mindset, interviews, and strategic creative practice.'
    },
    {
        title: 'Graphic Design School',
        author: 'Dabner, Calvert, Casey',
        reason: 'Provides core research, layout, and visual communication foundations.'
    },
    {
        title: 'Designing Brand Identity',
        author: 'Alina Wheeler',
        reason: 'Defines repeatable brand systems, audits, and identity architecture.'
    },
    {
        title: 'Principles of Logo Design',
        author: 'George Bokhua',
        reason: 'Shapes logo construction logic, reduction, and symbolic clarity.'
    },
    {
        title: 'Design Is Storytelling',
        author: 'Ellen Lupton',
        reason: 'Injects narrative flow so interfaces communicate meaning, not just structure.'
    },
    {
        title: 'Steal Like an Artist',
        author: 'Austin Kleon',
        reason: 'Supports reference-driven ideation and synthesis instead of shallow imitation.'
    },
    {
        title: 'Web Design in a Nutshell',
        author: "Jennifer Niederst Robbins",
        reason: 'Anchors practical web constraints, accessibility, and implementation reality.'
    },
    {
        title: 'Palette Perfect',
        author: 'Lauren Wager',
        reason: 'Guides palette selection and color harmony for intentional mood control.'
    },
    {
        title: "The Designer's Dictionary of Color",
        author: 'Sean Adams',
        reason: 'Adds semantic color meaning and cultural context to palette decisions.'
    },
    {
        title: 'Thinking with Type',
        author: 'Ellen Lupton',
        reason: 'Drives typographic hierarchy, rhythm, and readability systems.'
    }
];

/* --- SUB-COMPONENT: GEOMETRIC BLUEPRINT BACKGROUND --- */
const Blueprint = () => (
    <svg className="hero__blueprint" width="100%" height="100%" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <circle cx="800" cy="450" r="100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
        <circle cx="800" cy="450" r="200" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.15" />
        <circle cx="800" cy="450" r="300" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.1" />
        <line x1="0" y1="450" x2="1600" y2="450" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.1" />
        <line x1="800" y1="0" x2="800" y2="900" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.1" />
        <path d="M0,0 L1600,900" stroke="currentColor" strokeWidth="0.5" opacity="0.05" />
        <path d="M1600,0 L0,900" stroke="currentColor" strokeWidth="0.5" opacity="0.05" />
    </svg>
);

/* --- SUB-COMPONENT: ELITE LOGO --- */
const Logo = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="2 2" />
        <rect x="8" y="8" width="16" height="16" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
        <path d="M16 4 C10 4 4 10 4 16" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
        <path d="M16 28 C22 28 28 22 28 16" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
        <path d="M12 16 H20 M16 12 V20" stroke="var(--vermillion)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2.5" fill="var(--vermillion)" className="animate-pulse-subtle" />
    </svg>
);

/* --- COMPONENT: GLASS HEADER --- */
const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            <div className="header__inner">
                <a href="#/" className="header__logo" aria-label="Go to Design Skill OS home">
                    <Logo />
                    <span>DESIGN SKILL <span style={{ color: 'var(--vermillion)' }}>OS</span></span>
                </a>
                <nav className="header__links">
                    <a href={PROTOCOL_ROUTE} className="header__link">Protocol</a>
                    <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="header__link header__link--icon">
                        <svg className="header__github-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                            <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.53-1.32-1.28-1.67-1.28-1.67-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.27-5.24-5.67 0-1.25.45-2.26 1.18-3.06-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.18 1.17a11 11 0 0 1 5.79 0c2.2-1.48 3.17-1.17 3.17-1.17.63 1.58.24 2.74.12 3.03.74.8 1.18 1.81 1.18 3.06 0 4.41-2.7 5.37-5.26 5.66.41.35.78 1.03.78 2.08v3.08c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                        <span>GitHub</span>
                    </a>
                    <a href={NPMJS_URL} target="_blank" rel="noopener noreferrer" className="header__link">npmjs</a>
                    <a href={INITIALIZE_ROUTE} className="btn btn--primary" style={{ padding: '10px 24px', borderRadius: '8px' }}>
                        Initialize
                    </a>
                </nav>
            </div>
        </header>
    );
};

/* --- SUB-COMPONENT: DYNAMIC TYPEWRITER --- */
const Typewriter = ({ base, sequence }: { base: string, sequence: string[] }) => {
    const [text, setText] = useState('');
    const [phase, setPhase] = useState(0); // 0: typing base, 1: cycling sequence
    const [seqIndex, setSeqIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [currentTyping, setCurrentTyping] = useState('');

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;

        if (phase === 0) {
            if (text.length < base.length) {
                timeout = setTimeout(() => {
                    setText(base.slice(0, text.length + 1));
                }, 40);
            } else {
                setPhase(1);
            }
        } else {
            const target = sequence[seqIndex];
            if (!isDeleting) {
                if (currentTyping.length < target.length) {
                    timeout = setTimeout(() => {
                        setCurrentTyping(target.slice(0, currentTyping.length + 1));
                    }, 60);
                } else {
                    // Shortened pause
                    timeout = setTimeout(() => setIsDeleting(true), 800);
                }
            } else {
                if (currentTyping.length > 0) {
                    timeout = setTimeout(() => {
                        setCurrentTyping(currentTyping.slice(0, -1));
                    }, 20);
                } else {
                    setIsDeleting(false);
                    setSeqIndex(prev => (prev + 1) % sequence.length);
                }
            }
        }
        return () => clearTimeout(timeout);
    }, [text, phase, currentTyping, isDeleting, seqIndex, base, sequence]);

    return (
        <div className="sys-monitor__line" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>
            <span style={{ color: 'var(--bone)' }}>$</span> {text}{currentTyping}
            <span className="terminal-cursor"></span>
        </div>
    );
};

/* --- COMPONENT: MASTER HERO --- */
const Hero = () => {
    const domains = ['Typography', 'Color', 'UX', 'Branding', 'Motion', 'Web'];
    const compatibleAgents = AGENT_LOGOS;
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            containerRef.current.style.setProperty('--mouse-x', `${x}`);
            containerRef.current.style.setProperty('--mouse-y', `${y}`);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section className="hero" ref={containerRef} style={{ minHeight: '100vh' }}>
            <Blueprint />
            <div className="hero__glow animate-float" style={{ position: 'absolute', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--vermillion-glow) 0%, transparent 70%)', top: '50%', left: '50%', transform: `translate(calc(-50% + var(--mouse-x) * 40px), calc(-50% + var(--mouse-y) * 40px))`, pointerEvents: 'none', zIndex: -1 }} />
            <div className="hero__inner">
                <div className="hero__content">
                    <div className="reveal visible">
                        <div className="hero__eyebrow"><span className="hero__eyebrow-dot"></span>Canonical Design Intelligence</div>
                    </div>
                    <div className="hero__agents hero__agents--top reveal visible">
                        {compatibleAgents.map((agent) => (
                            <span key={agent.name} className="hero__agent-badge">
                                <img className="hero__agent-logo" src={agent.logo} alt={`${agent.name} logo`} />
                                <span>{agent.name}</span>
                            </span>
                        ))}
                    </div>
                    <h1 className="hero__title reveal visible">Architecture <br /><em>without Slop.</em></h1>
                    <p className="hero__subtitle reveal visible">
                        A production-grade design operating system for the next generation of AI agents. Synthesized from 10 canonical texts to deliver intentional visual communication.
                    </p>
                    <div className="hero__proof reveal visible">23 Modules • Canonical Curriculum • Agent-Ready</div>
                    <div className="hero__chips reveal visible">
                        {domains.map((domain) => (
                            <span key={domain} className="hero__chip">{domain}</span>
                        ))}
                    </div>
                    <div className="hero__actions reveal visible" style={{ transitionDelay: '800ms' }}>
                        <a href={INITIALIZE_ROUTE} className="btn btn--primary">Start with Design Skill <ArrowRight size={18} /></a>
                        <a href={PROTOCOL_ROUTE} className="btn btn--ghost">View Protocol <Code size={18} /></a>
                    </div>
                </div>
                <div className="hero__visual reveal visible" style={{ transitionDelay: '1000ms' }}>
                    <div className="sys-monitor animate-float">
                        <div className="sys-monitor__header">
                            <div className="sys-monitor__controls">
                                <div className="sys-monitor__dot" style={{ background: '#FF5F56', opacity: 1 }}></div>
                                <div className="sys-monitor__dot" style={{ background: '#FFBD2E', opacity: 1 }}></div>
                                <div className="sys-monitor__dot" style={{ background: '#27C93F', opacity: 1 }}></div>
                            </div>
                            <div style={{ fontSize: '10px', opacity: 0.5, letterSpacing: '0.1em' }}>TERMINAL</div>
                        </div>
                        <div className="sys-monitor__body">
                            <div className="sys-monitor__line"><span style={{ color: 'var(--vermillion)' }}>[OS]</span> {`Design Skill OS v1.0.0`}</div>
                            <div className="sys-monitor__line"><span style={{ color: 'var(--teal)' }}>[OK]</span> {`10 Canonical Texts Synthesized`}</div>
                            <div className="sys-monitor__line"><span style={{ color: 'var(--teal)' }}>[OK]</span> {`992 Logic Nodes Indexed`}</div>
                            <div className="sys-monitor__line"><span style={{ opacity: 0.4 }}># General Setup</span></div>
                            <Typewriter
                                base="design-skill init --ai "
                                sequence={['claude', 'windsurf', 'cursor', 'antigravity', 'copilot']}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const SourceBooks = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

    useEffect(() => {
        if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number((entry.target as HTMLElement).dataset.index);
                        if (!Number.isNaN(index)) setActiveIndex(index);
                    }
                });
            },
            { threshold: 0.65, rootMargin: '-15% 0px -15% 0px' }
        );

        stepRefs.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const activeBook = SOURCE_BOOKS[activeIndex] ?? SOURCE_BOOKS[0];
    const activeArticle = [
        `Core Role — ${activeBook.reason}`,
        `System Application — In Design Skill OS, this source is converted into practical prompts, critique rubrics, and implementation heuristics so agents can make deliberate design decisions under real product constraints.`,
        `Why It Matters — It improves consistency between concept, visual execution, and user communication, reducing random stylistic choices and increasing strategic clarity in every output.`
    ];

    return (
        <section className="books-section">
            <div className="books-section__inner">
                <div className="books-section__steps">
                    <div className="hero__eyebrow"><span className="hero__eyebrow-dot"></span>Canonical Sources</div>
                    <h2 className="books-section__title">Books behind the <em>system.</em></h2>
                    {SOURCE_BOOKS.map((book, index) => (
                        <div
                            key={book.title}
                            ref={(el) => { stepRefs.current[index] = el; }}
                            data-index={index}
                            className={`books-section__step ${activeIndex === index ? 'books-section__step--active' : ''}`}
                        >
                            <div className="books-section__step-index">{String(index + 1).padStart(2, '0')}</div>
                            <h3>{book.title}</h3>
                            <p>{book.reason}</p>
                        </div>
                    ))}
                </div>
                <aside className="books-section__viewer-wrap">
                    <div className="books-section__viewer">
                        <div className="books-section__viewer-label">In Focus</div>
                        <div className="books-section__viewer-index">{String(activeIndex + 1).padStart(2, '0')}</div>
                        <h3>{activeBook.title}</h3>
                        <div className="books-section__viewer-author">By {activeBook.author}</div>
                        <div className="books-section__viewer-article">
                            {activeArticle.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

const DemoShowcase = () => (
    <section className="demo-section">
        <div className="demo-section__inner">
            <div className="demo-section__header">
                <div className="hero__eyebrow"><span className="hero__eyebrow-dot"></span>Implementation Demo</div>
                <h2 className="demo-section__title">Blessings Restaurant <em>Demo.</em></h2>
                <p className="demo-section__subtitle">
                    Explore the live Blessings Food Café website built with Design Skill OS.
                </p>
                <div className="demo-section__proof">Opens public demo in a new window.</div>
            </div>
            <a
                href={DEMO_PREVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="demo-section__preview-link"
            >
                <div className="demo-section__preview">
                    <div className="demo-section__preview-topbar">
                        <span></span><span></span><span></span>
                        <div className="demo-section__preview-url">frhscopex.github.io/blessings</div>
                    </div>
                    <div className="demo-section__preview-frame">
                        <img src={blessingsDemoHero} alt="Blessings website preview" />
                    </div>
                    <div className="demo-section__preview-badges">
                        <span>Live UI</span>
                        <span>Restaurant Landing</span>
                        <span>Opens New Window</span>
                    </div>
                    <div className="demo-section__preview-overlay">
                        <span>Open Live Demo</span>
                    </div>
                </div>
            </a>
        </div>
    </section>
);

const Footer = () => (
    <footer className="site-footer">
        <div className="site-footer__inner">
            <div>
                <div className="site-footer__brand">
                    <Logo />
                    <span>DESIGN SKILL <span style={{ color: 'var(--vermillion)' }}>OS</span></span>
                </div>
                <p className="site-footer__copy">
                    Canonical design intelligence for modern AI agents. Built for precise, intentional visual systems.
                </p>
                <div className="site-footer__agents">
                    {AGENT_LOGOS.map((agent) => (
                        <span key={agent.name} className="site-footer__agent">
                            <img className="site-footer__agent-logo" src={agent.logo} alt={`${agent.name} logo`} />
                            {agent.name}
                        </span>
                    ))}
                </div>
            </div>
            <div className="site-footer__nav">
                <div>
                    <div className="site-footer__label">System</div>
                    <a href={PROTOCOL_ROUTE} className="site-footer__link">Protocol</a>
                    <a href={CURRICULUM_ROUTE} className="site-footer__link">Curriculum</a>
                    <a href={VERSION_ROUTE} className="site-footer__link">Version 1.0.0</a>
                </div>
                <div>
                    <div className="site-footer__label">CLI</div>
                    <a href={CLI_ROUTE} className="site-footer__link">design-skill init --ai copilot</a>
                    <a href={CLI_ROUTE} className="site-footer__link">design-skill init --ai all</a>
                    <a href={CLI_ROUTE} className="site-footer__link">design-skill prompt</a>
                </div>
            </div>
        </div>
        <div className="site-footer__bottom">
            <span>© 2026 DESIGN SKILL OS — PRODUCTION GATEWAY</span>
            <span>Architecture without Slop.</span>
        </div>
    </footer>
);

const UtilityPage = ({
    title,
    subtitle,
    actions,
    articleSections
}: {
    title: React.ReactNode;
    subtitle: string;
    actions: Array<{ label: string; href: string; external?: boolean }>;
    articleSections?: Array<{ heading: string; paragraphs: string[] }>;
}) => (
    <div className="blessings-page">
        <Header />
        <section className="blessings-page__hero blessings-page__hero--single utility-page__hero">
            <div className="blessings-page__hero-content">
                <div className="hero__eyebrow"><span className="hero__eyebrow-dot"></span>Design Skill OS</div>
                <h1 className="blessings-page__title">{title}</h1>
                <p className="blessings-page__subtitle">{subtitle}</p>
                <div className="utility-actions">
                    {actions.map((action) => (
                        <a
                            key={action.label}
                            href={action.href}
                            target={action.external ? '_blank' : undefined}
                            rel={action.external ? 'noopener noreferrer' : undefined}
                            className="btn btn--primary"
                        >
                            {action.label} <ArrowRight size={18} />
                        </a>
                    ))}
                </div>
            </div>
        </section>
        {articleSections && (
            <section className="utility-article">
                <div className="utility-article__inner">
                    {articleSections.map((section) => (
                        <article key={section.heading} className="utility-article__section">
                            <h2>{section.heading}</h2>
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </article>
                    ))}
                </div>
            </section>
        )}
    </div>
);

const ProtocolPage = () => (
    <UtilityPage
        title={<>Protocol <em>Article</em></>}
        subtitle="Canonical protocol distilled from the Design Skill OS source at Desktop/skill."
        actions={[
            { label: 'Open SKILL.md in repo', href: 'https://github.com/frhscopex/design-skill-os/blob/main/src/design-skill/SKILL.md', external: true },
            { label: 'Open npm package', href: NPMJS_URL, external: true }
        ]}
        articleSections={[
            {
                heading: '1. Foundation and Intent',
                paragraphs: [
                    'Design Skill OS defines design as communication architecture, not decoration. The protocol starts from intent, audience, and constraints before visual styling.',
                    'Its core knowledge is synthesized from ten canonical design books and operationalized as a system-level execution layer in SKILL.md.'
                ]
            },
            {
                heading: '2. What the Protocol Injects',
                paragraphs: [
                    'From the Desktop/skill README: the protocol enforces Gestalt organization, chromatic decision logic (including 60-30-10), typographic hierarchy, digital heuristics, and adversarial QA gates.',
                    'The system is expressed as 161+ reasoning rules and style constraints so outputs remain intentional across landing pages, dashboards, brands, and UI systems.'
                ]
            },
            {
                heading: '3. Red Team Protocol',
                paragraphs: [
                    'The documented Red Team flow audits each output through heuristics, accessibility, and anti-schtick checks before acceptance.',
                    'In practice, this means ideas are evaluated for UX friction, WCAG-level readability, and trend-chasing artifacts that reduce brand authenticity.'
                ]
            },
            {
                heading: '4. Execution Workflow',
                paragraphs: [
                    'The operating loop from source documentation is: discovery, strategy, execution, then red-team revision.',
                    'Discovery clarifies goals and users, strategy defines structure and hierarchy, execution implements semantic and scalable UI decisions, and red-team closes quality gaps.'
                ]
            },
            {
                heading: '5. Multi-Agent Consistency',
                paragraphs: [
                    'The protocol is designed to stay stable across Claude, Cursor, Windsurf, Antigravity, and GitHub Copilot integrations.',
                    'Result: less style drift, fewer contradictory interface choices, and clearer handoff from generated output to production implementation.'
                ]
            }
        ]}
    />
);

const InitializePage = () => (
    <UtilityPage
        title={<>Initialize <em>Article</em></>}
        subtitle="Setup guide based on the CLI and README in Desktop/skill."
        actions={[
            { label: 'npmjs install page', href: NPMJS_URL, external: true },
            { label: 'CLI Commands', href: CLI_ROUTE }
        ]}
        articleSections={[
            {
                heading: '1. Install the CLI',
                paragraphs: [
                    'Install globally: npm install -g design-skill-os.',
                    'This exposes the design-skill command with init, prompt, versions, update, and uninstall actions.'
                ]
            },
            {
                heading: '2. Initialize for Your AI Platform',
                paragraphs: [
                    'Run design-skill init --ai <platform>. Supported targets from the CLI are claude, cursor, windsurf, antigravity, continue, droid, copilot, and all.',
                    'The command copies SKILL.md (and skill.json when available) into the platform skill directory so your assistant can load the protocol.'
                ]
            },
            {
                heading: '3. Local vs Global Install',
                paragraphs: [
                    'Use --global to install into user-level skill directories for supported platforms, for example: design-skill init --ai claude --global.',
                    'Copilot is repository-local only (no global target in the CLI mapping), so initialize it in the project under .github/skills.'
                ]
            },
            {
                heading: '4. Activate the System Prompt',
                paragraphs: [
                    'After init, run design-skill prompt and use the provided activation text in your assistant session.',
                    'That prompt tells the agent to operate as an elite design strategist and to ask discovery questions before generating final design output.'
                ]
            },
            {
                heading: '5. Verify and Operate',
                paragraphs: [
                    'Confirm that SKILL.md exists in the expected destination path reported by the CLI after initialization.',
                    'Then use the normal workflow: provide context, run design tasks, and evaluate outputs through protocol and red-team criteria before shipping.'
                ]
            }
        ]}
    />
);

const CurriculumPage = () => (
    <UtilityPage
        title={<>Curriculum <em>Overview</em></>}
        subtitle="Explore the complete design learning and execution structure behind Design Skill OS."
        actions={[
            { label: 'View Source Books', href: '#/' },
            { label: 'Open SKILL.md', href: 'https://github.com/frhscopex/design-skill-os/blob/main/src/design-skill/SKILL.md', external: true }
        ]}
    />
);

const VersionPage = () => (
    <UtilityPage
        title={<>Version <em>1.0.0</em></>}
        subtitle="Current stable production profile for the Design Skill OS website and CLI workflow."
        actions={[
            { label: 'Open Releases', href: 'https://github.com/frhscopex/design-skill-os/releases', external: true },
            { label: 'Back Home', href: '#/' }
        ]}
    />
);

const CliPage = () => (
    <UtilityPage
        title={<>CLI <em>Commands</em></>}
        subtitle="Command reference derived from Desktop/skill/cli/index.js."
        actions={[
            { label: 'npmjs package', href: NPMJS_URL, external: true },
            { label: 'Back Home', href: '#/' }
        ]}
        articleSections={[
            {
                heading: '1. Core Command Surface',
                paragraphs: [
                    'The CLI is exposed as design-skill and currently ships these command groups: init, prompt, versions, update, and uninstall.',
                    'Its purpose is to install and activate SKILL.md into assistant-specific directories so Design Skill OS can run inside your existing AI workflow.'
                ]
            },
            {
                heading: '2. init Command',
                paragraphs: [
                    'Use: design-skill init --ai <platform>. The command validates the platform, creates the destination directory, copies SKILL.md, and also copies skill.json when present.',
                    'Supported platforms from the source are: claude, cursor, windsurf, antigravity, continue, droid, copilot, and all.'
                ]
            },
            {
                heading: '3. Options and Install Modes',
                paragraphs: [
                    'init accepts --global and --offline. --global installs to user-level skill directories where supported; --offline is available as a switch in the command interface.',
                    'If a platform does not support global install (for example copilot in the current mapping), the command exits with an explicit unsupported message.'
                ]
            },
            {
                heading: '4. prompt, versions, and update',
                paragraphs: [
                    'design-skill prompt prints the Master Designer activation prompt that instructs the assistant to follow SKILL.md and ask discovery questions before execution.',
                    'design-skill versions prints the current and available version info, and design-skill update checks status and reports whether you are already up to date.'
                ]
            },
            {
                heading: '5. uninstall Behavior',
                paragraphs: [
                    'design-skill uninstall accepts --ai and --global flags for targeted removal mode selection.',
                    'In the current source, uninstall is scaffolded and reports simulated success, so treat it as a placeholder until full removal logic is implemented.'
                ]
            }
        ]}
    />
);

/* --- MAIN APP --- */
function App() {
    const [route, setRoute] = useState<'home' | 'protocol' | 'initialize' | 'curriculum' | 'version' | 'cli'>('home');

    useEffect(() => {
        const syncRoute = () => {
            const hash = window.location.hash.toLowerCase();
            if (hash === '#/protocol') {
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                setRoute('protocol');
                return;
            }
            if (hash === '#/initialize') {
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                setRoute('initialize');
                return;
            }
            if (hash === '#/curriculum') {
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                setRoute('curriculum');
                return;
            }
            if (hash === '#/version') {
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                setRoute('version');
                return;
            }
            if (hash === '#/cli') {
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                setRoute('cli');
                return;
            }
            setRoute('home');
        };

        syncRoute();
        window.addEventListener('hashchange', syncRoute);
        return () => window.removeEventListener('hashchange', syncRoute);
    }, []);

    if (route === 'protocol') {
        return <ProtocolPage />;
    }
    if (route === 'initialize') {
        return <InitializePage />;
    }
    if (route === 'curriculum') {
        return <CurriculumPage />;
    }
    if (route === 'version') {
        return <VersionPage />;
    }
    if (route === 'cli') {
        return <CliPage />;
    }

    return (
        <div className="App">
            <Header />
            <main>
                <Hero />
                <SourceBooks />
                <DemoShowcase />
            </main>
            <Footer />
        </div>
    );
}

export default App;
