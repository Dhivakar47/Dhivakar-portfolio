import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, CheckCircle2,
  Code2, Database, Download, ExternalLink, Github, GraduationCap, Layers,
  Linkedin, Mail, Menu, MapPin, Network, Send, Server, Sparkles, Terminal,
  X
} from 'lucide-react';

const PROFILE = {
  name: 'Dhivakar K',
  role: 'Python Backend Developer',
  email: 'dhivakarkathirvel@gmail.com',
  github: 'https://github.com/Dhivakar47',
  linkedin: 'https://linkedin.com/in/dhivakar-k-989467330',
  photo: '/profile-photo.png',
};

const projects = [
  {
    number: '01',
    title: 'Placement Management System',
    category: 'Full-stack application',
    description: 'A student and coordinator workflow for registrations, companies, drives and CGPA-based eligibility.',
    stack: ['Python', 'FastAPI', 'React', 'MySQL'],
    tone: 'coral',
  },
  {
    number: '02',
    title: 'Pharmacy Management System',
    category: 'Operations application',
    description: 'A management system for medicines, suppliers, customers, sales, purchases and inventory.',
    stack: ['Python', 'React', 'MySQL'],
    tone: 'amber',
  },
  {
    number: '03',
    title: 'AI Resume Analyzer',
    category: 'Upcoming concept',
    description: 'A planned AI application to extract resume details, compare skills with a job description and suggest improvements.',
    stack: ['Python', 'FastAPI', 'LLM API'],
    tone: 'mint',
  },
];

const blogPosts = [
  { tag: 'LEARNING NOTE', date: 'Coming soon', title: 'How I approach building a backend API', summary: 'A practical note about planning endpoints, data flow, validation and useful error responses.' },
  { tag: 'PROJECT STORY', date: 'Coming soon', title: 'From a classroom idea to a working system', summary: 'A future write-up about turning an academic problem into an end-to-end application.' },
  { tag: 'AI JOURNEY', date: 'Coming soon', title: 'Exploring Generative AI for useful products', summary: 'Thoughts and experiments about integrating AI into everyday software workflows.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } },
};

function SectionTitle({ index, eyebrow, title, detail }) {
  return (
    <motion.div className="section-title" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }}>
      <span className="section-index">{index}</span>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {detail && <p>{detail}</p>}
      </div>
    </motion.div>
  );
}

function QuoteDivider({ quote, author }) {
  return (
    <motion.div className="quote-divider" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .35 }}>
      <div className="quote-feature"><Sparkles size={17} /><span>MINDSET</span></div>
      <span className="quote-mark-large">“</span>
      <blockquote>{quote}</blockquote>
      <small>{author}</small>
      <span className="quote-corner corner-one" /><span className="quote-corner corner-two" />
    </motion.div>
  );
}

function WelcomeCharacter() {
  return (
    <motion.svg className="welcome-character" viewBox="0 0 120 120" role="img" aria-label="Animated developer character">
      <defs>
        <radialGradient id="charBg" cx=".35" cy=".25"><stop stopColor="#d7f0ec" /><stop offset="1" stopColor="#91c7bf" /></radialGradient>
        <radialGradient id="charSkin" cx=".35" cy=".25"><stop stopColor="#f1bd96" /><stop offset=".55" stopColor="#d98d64" /><stop offset="1" stopColor="#b86d50" /></radialGradient>
        <linearGradient id="charShirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#087f78" /><stop offset="1" stopColor="#054d4a" /></linearGradient>
        <linearGradient id="charLaptop" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3e4745" /><stop offset="1" stopColor="#171d1c" /></linearGradient>
        <filter id="charShadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#163c39" floodOpacity=".28" /></filter>
      </defs>
      <circle cx="60" cy="60" r="57" fill="url(#charBg)" />
      <circle cx="60" cy="60" r="57" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
      <motion.g filter="url(#charShadow)" animate={{ y: [0, -2, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="60" cy="108" rx="27" ry="5" fill="#163c39" fillOpacity=".18" />
        <path d="M30 112c2-27 13-40 30-40 18 0 29 13 31 40z" fill="url(#charShirt)" />
        <path d="M48 68h24v15c-7 6-17 6-24 0z" fill="url(#charSkin)" />
        <circle cx="60" cy="43" r="25" fill="url(#charSkin)" />
        <ellipse cx="37" cy="47" rx="5" ry="7" fill="#c77859" /><ellipse cx="83" cy="47" rx="5" ry="7" fill="#c77859" />
        <path d="M36 39c0-18 10-28 24-28 15 0 25 9 25 25-9-8-19-11-30-9-7 1-13 6-19 12z" fill="#242625" />
        <path d="M39 30c8-10 20-14 33-9 7 3 11 7 14 12-12-5-25-7-47-3z" fill="#3b403d" />
        <path d="M40 35c5-10 15-16 27-15 8 1 14 4 19 10-13-4-29-3-46 5z" fill="#545954" fillOpacity=".55" />
        <g fill="none" stroke="#183d3a" strokeWidth="2.2">
          <rect x="42" y="39" width="15" height="11" rx="5" /><rect x="63" y="39" width="15" height="11" rx="5" /><path d="M57 44h6" />
        </g>
        <motion.ellipse cx="50" cy="44" rx="1.7" ry="2.2" fill="#183d3a" animate={{ ry: [2.2, .15, 2.2] }} transition={{ duration: 3.8, repeat: Infinity }} />
        <motion.ellipse cx="70" cy="44" rx="1.7" ry="2.2" fill="#183d3a" animate={{ ry: [2.2, .15, 2.2] }} transition={{ duration: 3.8, repeat: Infinity }} />
        <path d="M58 46l-2 7h5" fill="none" stroke="#9a5b48" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M54 56c4 3 8 3 12 0" fill="none" stroke="#7f3f35" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M42 73c-11 8-16 17-18 27" fill="none" stroke="url(#charSkin)" strokeWidth="9" strokeLinecap="round" />
        <path d="M78 73c11 8 16 17 18 27" fill="none" stroke="url(#charSkin)" strokeWidth="9" strokeLinecap="round" />
        <circle cx="24" cy="100" r="5" fill="#d98d64" /><circle cx="96" cy="100" r="5" fill="#d98d64" />
      </motion.g>
      <motion.g filter="url(#charShadow)" animate={{ y: [0, -1, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
        <path d="M34 91h52l-6 22H40z" fill="url(#charLaptop)" stroke="#68706d" strokeWidth="1.5" />
        <path d="M40 94h40l-4 15H44z" fill="#202725" />
        <motion.circle cx="60" cy="101" r="2.3" fill="#d4a72c" animate={{ opacity: [.25, 1, .25] }} transition={{ duration: 1.1, repeat: Infinity }} />
        <path d="M30 113h60l-5 4H35z" fill="#59615e" />
      </motion.g>
    </motion.svg>
  );
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    let frame;
    let targetElement = null;
    const pointer = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };

    const animateRing = () => {
      let targetX = pointer.x;
      let targetY = pointer.y;
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        targetX = rect.left + rect.width / 2;
        targetY = rect.top + rect.height / 2;
      }
      ring.x += (targetX - ring.x) * .14;
      ring.y += (targetY - ring.y) * .14;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      frame = requestAnimationFrame(animateRing);
    };

    const move = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
    };

    const over = (event) => {
      if (!(event.target instanceof Element)) return;
      const interactive = event.target.closest('a, button, input, textarea');
      targetElement = interactive;
      ringRef.current?.parentElement?.classList.toggle('is-interactive', Boolean(interactive));
    };

    const out = (event) => {
      if (!(event.target instanceof Element)) return;
      const interactive = event.target.closest('a, button, input, textarea');
      if (interactive && event.relatedTarget instanceof Node && interactive.contains(event.relatedTarget)) return;
      targetElement = null;
      ringRef.current?.parentElement?.classList.remove('is-interactive');
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    window.addEventListener('pointerout', out);
    frame = requestAnimationFrame(animateRing);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerout', out);
    };
  }, []);
  return (
    <div className="custom-cursor" aria-hidden="true">
      <span ref={ringRef} className="cursor-ring">
        <span className="cursor-orbit orbit-one" />
        <span className="cursor-orbit orbit-two" />
        <span className="cursor-orbit orbit-three" />
        <span className="cursor-label">GO</span>
      </span>
      <span ref={dotRef} className="cursor-dot" />
    </div>
  );
}

function DeveloperScene() {
  return (
    <motion.div className="developer-scene" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .15 }}>
      <div className="scene-status"><span /> LIVE DEVELOPMENT</div>
      <svg viewBox="0 0 440 330" role="img" aria-label="Animated developer working at a laptop">
        <defs>
          <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff8066" /><stop offset="1" stopColor="#eebc5b" /></linearGradient>
          <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#5d78dc" /><stop offset="1" stopColor="#aa90ff" /></linearGradient>
        </defs>
        <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
          <rect x="55" y="18" width="330" height="205" rx="13" fill="#252621" stroke="#45463f" strokeWidth="2" />
          <rect x="70" y="34" width="300" height="170" rx="7" fill="#171816" />
          <circle cx="82" cy="47" r="3" fill="#ff8066" /><circle cx="92" cy="47" r="3" fill="#eebc5b" /><circle cx="102" cy="47" r="3" fill="#7acbaa" />
          <text x="82" y="69" fill="#77786f" fontSize="8" fontFamily="monospace">app.py</text>
          <motion.rect x="82" y="83" width="48" height="5" rx="2" fill="#aa90ff" animate={{ width: [48, 88, 48] }} transition={{ duration: 3, repeat: Infinity }} />
          <motion.rect x="82" y="99" width="112" height="5" rx="2" fill="#ff8066" animate={{ width: [112, 145, 112] }} transition={{ duration: 3.4, repeat: Infinity }} />
          <motion.rect x="98" y="115" width="76" height="5" rx="2" fill="#7acbaa" animate={{ width: [76, 120, 76] }} transition={{ duration: 3.8, repeat: Infinity }} />
          <rect x="82" y="131" width="91" height="5" rx="2" fill="#eebc5b" />
          <rect x="98" y="147" width="124" height="5" rx="2" fill="#5d78dc" />
          <motion.rect x="225" y="147" width="7" height="12" fill="#ede9df" animate={{ opacity: [1, 0, 1] }} transition={{ duration: .8, repeat: Infinity }} />
          <rect x="82" y="163" width="66" height="5" rx="2" fill="#aa90ff" />
          <rect x="82" y="179" width="142" height="5" rx="2" fill="#ff8066" />
          <path d="M55 223h330l-22 14H77z" fill="#45463f" />
        </motion.g>
        <motion.g animate={{ y: [0, 2, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
          <circle cx="325" cy="252" r="27" fill="#d8a27e" />
          <path d="M299 250c2-25 15-38 34-35 18 3 24 17 19 35-7-10-17-17-31-17-9 0-16 6-22 17z" fill="#272823" />
          <path d="M290 307c5-38 22-55 38-55 20 0 35 19 39 55z" fill="url(#shirt)" />
          <motion.path d="M314 281c-22 1-42 14-51 29" fill="none" stroke="#d8a27e" strokeWidth="13" strokeLinecap="round" animate={{ d: ['M314 281c-22 1-42 14-51 29','M314 281c-22 5-40 17-47 32','M314 281c-22 1-42 14-51 29'] }} transition={{ duration: 2.2, repeat: Infinity }} />
          <path d="M342 281c20 2 37 14 45 28" fill="none" stroke="#d8a27e" strokeWidth="13" strokeLinecap="round" />
        </motion.g>
        <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
          <path d="M170 242h128l22 65H147z" fill="#34352f" stroke="#55564f" strokeWidth="2" />
          <path d="M184 252h100l13 42H171z" fill="#181916" />
          <circle cx="234" cy="274" r="5" fill="url(#screenGlow)" />
          <path d="M120 307h230l-10 12H130z" fill="#45463f" />
        </motion.g>
        <motion.circle cx="260" cy="310" r="4" fill="#ff8066" animate={{ cx: [260, 284, 260], opacity: [.4, 1, .4] }} transition={{ duration: 2, repeat: Infinity }} />
      </svg>
      <div className="scene-caption"><Code2 size={15} /><span>Typing, debugging & building</span></div>
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(() => {
    try { return window.sessionStorage.getItem('dhivakar-welcome-seen') !== 'true'; }
    catch { return true; }
  });
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const nav = ['Home', 'About', 'Resume', 'My Work', 'Contact'];
  const closeWelcome = () => {
    setWelcomeOpen(false);
    try { window.sessionStorage.setItem('dhivakar-welcome-seen', 'true'); } catch { /* session storage may be unavailable */ }
  };

  useEffect(() => {
    if (!welcomeOpen) return undefined;
    const escape = (event) => event.key === 'Escape' && closeWelcome();
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [welcomeOpen]);

  return (
    <div className="site-shell">
      <CustomCursor />
      <motion.div className="scroll-progress" style={{ scaleX: scrollProgress }} />
      <div className="page-content">
        <header className="topbar">
          <a className="mobile-brand" href="#home">DK<span>.</span></a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? 'topnav open' : 'topnav'}>
            {nav.map(item => <a key={item} href={item === 'My Work' ? '#portfolio' : `#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </nav>
          <a className="header-logo" href="#home" aria-label="Dhivakar K home">DK<span>.</span></a>
          <div className="header-social">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </header>

        <main>
          <section className="hero-section section" id="home">
            <motion.div className="portrait-composition" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
              <div className="paint-splash splash-one" /><div className="paint-splash splash-two" /><div className="paint-splash splash-three" />
              <div className="portrait-art"><img src={PROFILE.photo} alt="Portrait of Dhivakar K" /></div>
              <div className="portrait-lines" />
              <div className="hire-badge"><span>Hire Me</span><small>PYTHON · WEB · AI</small></div>
            </motion.div>
            <motion.div className="hero-copy" initial="hidden" animate="show" variants={fadeUp}>
              <p className="hero-overline">PYTHON BACKEND DEVELOPER</p>
              <p className="hero-tagline">Code with purpose. Build with curiosity.</p>
              <h2>Turning Vision Into Reality With <em>Code & Design.</em></h2>
              <p className="hero-description">As a focused backend developer, I turn ideas into practical applications. Explore my projects and skills across Python, APIs, React, databases and Generative AI.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="/resume.pdf" download>Resume <ExternalLink size={15} /></a>
                <a className="button button-ghost" href="#contact">Contact</a>
              </div>
            </motion.div>
          </section>
          <QuoteDivider quote="The future depends on what you do today." author="— Mahatma Gandhi" />

          <section className="section" id="about">
            <SectionTitle index="01" eyebrow="ABOUT" title="Curious mind. Practical builder." detail="A quick introduction to my background and the kind of work I enjoy." />
            <div className="about-grid">
              <motion.div className="about-story" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <span className="quote-mark">“</span>
                <h3>I enjoy understanding how an application works from the database to the interface.</h3>
                <p>I'm a B.Tech Information Technology graduate from Hindusthan College of Engineering and Technology, Coimbatore. My hands-on experience includes Python, FastAPI, Flask, SQL, MySQL and REST APIs through academic projects and my Python Developer internship.</p>
                <p>I'm currently strengthening my Generative AI knowledge and exploring how AI capabilities can be integrated into useful software applications.</p>
              </motion.div>
              <div className="what-i-do">
                {[
                  [Server, 'Backend development', 'APIs, CRUD workflows, validation and database operations.'],
                  [Code2, 'Full-stack applications', 'Connecting Python services with responsive React interfaces.'],
                  [BrainCircuit, 'Generative AI', 'Learning how LLM APIs can support practical user workflows.'],
                  [Network, 'Core fundamentals', 'OOP, DBMS, computer networks and software concepts.'],
                ].map(([Icon, title, text], i) => (
                  <motion.div className="do-card" key={title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .05 }}>
                    <Icon size={21} /><h4>{title}</h4><p>{text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          <QuoteDivider quote="Success is the sum of small efforts repeated day in and day out." author="— Robert Collier" />

          <section className="section resume-section" id="resume">
            <SectionTitle index="02" eyebrow="RESUME" title="Experience, education & skills." detail="A compact view of the experiences and fundamentals that shaped my technical foundation." />
            <div className="resume-grid">
              <div className="resume-column">
                <h3 className="column-heading"><BriefcaseBusiness size={20} /> Experience</h3>
                <motion.article className="timeline-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <span className="time">JUL — AUG 2025</span><h4>Python Developer Intern</h4><h5>Emiglitz Technologies</h5>
                  <p>Application development using Python, OOP, functions and exception handling. Implemented CRUD operations with SQL/MySQL and supported debugging, testing and feature enhancements.</p>
                  <div className="tags"><span>Python</span><span>OOP</span><span>SQL</span><span>MySQL</span></div>
                </motion.article>
                <h3 className="column-heading education-heading"><GraduationCap size={20} /> Education</h3>
                <motion.article className="timeline-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <span className="time">2022 — 2026</span><h4>B.Tech — Information Technology</h4><h5>Hindusthan College of Engineering and Technology</h5>
                  <p>Graduated with an 8.50/10 GPA. Built a foundation in programming, databases, software development and computer networks.</p>
                </motion.article>
                <motion.article className="timeline-card compact" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <span className="time">2022</span><h4>Higher Secondary Certificate</h4><h5>Kalaimagal Matriculation HSS, Tamil Nadu</h5><p>Completed HSC with 86%.</p>
                </motion.article>
              </div>
              <div className="skills-column">
                <h3 className="column-heading"><Terminal size={20} /> Technical skills</h3>
                {[
                  ['Python', 88], ['SQL / MySQL', 82], ['FastAPI / Flask', 78], ['React / JavaScript', 72],
                  ['REST APIs', 82], ['Git / GitHub', 75], ['AWS fundamentals', 55], ['Generative AI', 45],
                ].map(([skill, level]) => (
                  <motion.div className="skill-row" key={skill} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                    <div><span>{skill}</span><small>{level}%</small></div><div className="skill-track"><motion.span initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: .8 }} /></div>
                  </motion.div>
                ))}
                <div className="tools-box">
                  <h4>Tools & concepts</h4>
                  <div className="tags"><span>PostgreSQL</span><span>Docker</span><span>Postman</span><span>VS Code</span><span>OOP</span><span>DBMS</span><span>NumPy</span><span>Pandas</span></div>
                </div>
              </div>
            </div>
          </section>
          <QuoteDivider quote="Don’t watch the clock; do what it does. Keep going." author="— Sam Levenson" />

          <section className="section portfolio-section" id="portfolio">
            <SectionTitle index="03" eyebrow="PORTFOLIO" title="Selected work & current explorations." detail="Academic and personal projects. Source-code or live-demo links can be added when available." />
            <div className="project-grid">
              {projects.map((project, i) => (
                <motion.article className={`project-card ${project.tone}`} key={project.number} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .07 }}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-graphic"><Code2 size={45} /><span>{project.number}</span></div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                  <div className="project-footer"><span>{project.number === '03' ? 'Planned concept' : 'Project overview'}</span><ArrowUpRight size={18} /></div>
                </motion.article>
              ))}
            </div>
          </section>
          <QuoteDivider quote="Believe you can and you're halfway there." author="— Theodore Roosevelt" />

          <section className="section blog-section" id="blog">
            <SectionTitle index="04" eyebrow="BLOG / NOTES" title="Ideas, learning notes & project stories." detail="This section is ready for future articles. Current cards are honest placeholders until the writing begins." />
            <div className="blog-grid">
              {blogPosts.map((post, i) => (
                <motion.article className="blog-card" key={post.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .07 }}>
                  <div className="blog-top"><span>{post.tag}</span><small>{post.date}</small></div>
                  <div className="blog-art"><Sparkles size={30} /><span>0{i + 1}</span></div>
                  <h3>{post.title}</h3><p>{post.summary}</p>
                  <span className="read-soon">Writing soon <ArrowUpRight size={15} /></span>
                </motion.article>
              ))}
            </div>
          </section>
          <QuoteDivider quote="The only way to do great work is to love what you do." author="— Steve Jobs" />

          <section className="section contact-section" id="contact">
            <SectionTitle index="05" eyebrow="CONTACT" title="Have an opportunity? Let's talk." detail="I'm interested in entry-level IT opportunities where I can contribute, learn and grow." />
            <div className="contact-grid">
              <motion.div className="contact-info" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <h3>Get in touch.</h3><p>Feel free to reach out about opportunities, collaborations or projects.</p>
                <a href={`mailto:${PROFILE.email}`}><Mail size={19} /><div><small>EMAIL</small><strong>{PROFILE.email}</strong></div><ExternalLink size={16} /></a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /><div><small>LINKEDIN</small><strong>Connect professionally</strong></div><ExternalLink size={16} /></a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={19} /><div><small>GITHUB</small><strong>Explore repositories</strong></div><ExternalLink size={16} /></a>
              </motion.div>
              <motion.div className="contact-form" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <div className="form-heading"><Send size={20} /><h3>Send a message</h3></div>
                <p>This form opens your email app with the message filled in.</p>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  const subject = encodeURIComponent(data.get('subject'));
                  const body = encodeURIComponent(`Hi Dhivakar,\n\n${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`);
                  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
                }}>
                  <label>Your name<input name="name" required placeholder="Enter your name" /></label>
                  <label>Your email<input name="email" type="email" required placeholder="you@example.com" /></label>
                  <label>Subject<input name="subject" required placeholder="What would you like to discuss?" /></label>
                  <label>Message<textarea name="message" required rows="5" placeholder="Write your message..." /></label>
                  <button className="button button-primary" type="submit">Open email app <ArrowUpRight size={16} /></button>
                </form>
              </motion.div>
            </div>
          </section>
        </main>
        <footer><a href="#home">D<span>.</span> DHIVAKAR K.</a><p>Designed with purpose. Built with curiosity.</p><span>© {new Date().getFullYear()} Dhivakar K.</span></footer>
      </div>

      <AnimatePresence>
        {welcomeOpen && (
          <motion.div className="welcome-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="welcome-card" initial={{ opacity: 0, scale: .92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .95 }} transition={{ duration: .35 }}>
              <button className="welcome-close" onClick={closeWelcome} aria-label="Close"><X size={18} /></button>
              <div className="welcome-photo"><WelcomeCharacter /></div>
              <span className="welcome-kicker">A PERSONAL HELLO</span>
              <h2>Hey, welcome<span>!</span></h2>
              <p>Thanks for visiting my portfolio. Take a look around — this space is where I share my work, skills and learning journey.</p>
              <button className="button button-primary" onClick={closeWelcome}>Come on in <ArrowUpRight size={16} /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
