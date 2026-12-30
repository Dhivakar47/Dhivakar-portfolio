import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X, Code2,
  Database, Server, Layers, BrainCircuit, Terminal, BriefcaseBusiness,
  GraduationCap, ExternalLink, Sparkles, MapPin, Send, CheckCircle2,
  Globe, Cpu, Boxes, Network, FileCode2
} from 'lucide-react';

const PROFILE = {
  name: 'Dhivakar K',
  role: 'Python Backend Developer',
  email: 'dhivakarkathirvel@gmail.com',
  github: 'https://github.com/Dhivakar47',
  linkedin: 'https://linkedin.com/in/dhivakar-k-989467330',
  photo: '/profile-photo.png',
};

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'SQL'] },
  { title: 'Backend Development', icon: Server, items: ['FastAPI', 'Flask', 'REST APIs', 'CRUD Operations'] },
  { title: 'Frontend Development', icon: Layers, items: ['React.js', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'PostgreSQL'] },
  { title: 'Libraries & Data', icon: Boxes, items: ['NumPy', 'Pandas'] },
  { title: 'Tools & Platforms', icon: Terminal, items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
  { title: 'Cloud & DevOps', icon: Globe, items: ['AWS Fundamentals', 'Docker'] },
  { title: 'Core Concepts', icon: Network, items: ['OOP', 'DBMS', 'Computer Networks'] },
];

const projects = [
  {
    number: '01',
    name: 'Placement Management System',
    type: 'Full-Stack Web Application',
    description: 'A placement management application for students and placement coordinators, with student, company and placement-drive workflows.',
    features: ['Student registration', 'Company and drive management', 'CGPA-based eligibility checks', 'REST API integration'],
    stack: ['Python', 'FastAPI', 'React.js', 'MySQL'],
    icon: GraduationCap,
    tone: 'violet',
    status: 'Project',
  },
  {
    number: '02',
    name: 'Pharmacy Management System',
    type: 'Full-Stack Web Application',
    description: 'A management application covering pharmacy operations, including medicines, suppliers, customers, sales, purchases and inventory.',
    features: ['Medicine and supplier records', 'Customer management', 'Sales and purchase records', 'Inventory management'],
    stack: ['Python', 'React.js', 'MySQL'],
    icon: BriefcaseBusiness,
    tone: 'cyan',
    status: 'Project',
  },
  {
    number: '03',
    name: 'AI Resume Analyzer',
    type: 'Planned Project',
    description: 'An upcoming AI-powered application concept to extract resume information and compare skills against a job description.',
    features: ['Resume text extraction', 'Job description comparison', 'Skills gap insights', 'AI-generated improvement suggestions'],
    stack: ['Python', 'FastAPI', 'React.js', 'LLM API'],
    icon: BrainCircuit,
    tone: 'pink',
    status: 'Upcoming',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </motion.div>
  );
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let frame;
    const moveCursor = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        if (dotRef.current) dotRef.current.style.transform = position;
        if (ringRef.current) ringRef.current.style.transform = position;
      });
    };
    const updateCursorTarget = (event) => {
      if (!(event.target instanceof Element)) return;
      const cursor = ringRef.current?.parentElement;
      if (cursor) cursor.classList.toggle('is-interactive', Boolean(event.target.closest('a, button, input, textarea')));
    };

    window.addEventListener('pointermove', moveCursor);
    window.addEventListener('pointerover', updateCursorTarget);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', moveCursor);
      window.removeEventListener('pointerover', updateCursorTarget);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span className="cursor-ring" ref={ringRef} />
      <span className="cursor-dot" ref={dotRef} />
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(() => {
    try {
      return window.sessionStorage.getItem('dhivakar-welcome-seen') !== 'true';
    } catch (error) {
      if (error instanceof DOMException) return true;
      throw error;
    }
  });
  const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
  const closeMenu = () => setMenuOpen(false);
  const closeWelcome = () => {
    setWelcomeOpen(false);
    try {
      window.sessionStorage.setItem('dhivakar-welcome-seen', 'true');
    } catch (error) {
      if (!(error instanceof DOMException)) throw error;
    }
  };

  useEffect(() => {
    if (!welcomeOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeWelcome();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [welcomeOpen]);

  return (
    <div className="site-shell">
      <CustomCursor />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">D<span>.</span></span><span>DHIVAKAR<span className="brand-muted"> / PORTFOLIO</span></span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-resume" href="/resume.pdf" download><Download size={15} /> Resume</a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <span className="availability"><span /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</span>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>Dhivakar <span>K.</span></h1>
              <h2>Building useful things with <span className="gradient-text">Python & technology.</span></h2>
              <p className="hero-description">I'm an Information Technology graduate focused on backend development, full-stack applications, and exploring the possibilities of Generative AI.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-secondary" href="/resume.pdf" download><Download size={16} /> Download resume</a>
              </div>
              <div className="social-row">
                <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
                <a href={`mailto:${PROFILE.email}`}><Mail size={18} /> Email</a>
              </div>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-frame">
              <img src={PROFILE.photo} alt="Portrait of Dhivakar K" />
              <div className="photo-hint">DEVELOPER · BUILDER · LIFELONG LEARNER</div>
            </div>
            <div className="floating-card card-code"><Code2 size={17} /><span>Python Developer</span></div>
            <div className="floating-card card-ai"><Sparkles size={17} /><span>Exploring GenAI</span></div>
            <div className="hero-glow" />
          </motion.div>
          <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind. <span className="gradient-text">Practical builder.</span></>} detail="A quick introduction to my background and what I enjoy working on." />
          <div className="about-grid">
            <motion.div className="about-main glass-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="card-icon"><Sparkles size={21} /></div>
              <h3>Turning ideas into working applications.</h3>
              <p>I'm a B.Tech Information Technology graduate from Hindusthan College of Engineering and Technology, Coimbatore. I have hands-on experience with Python backend development, FastAPI, Flask, SQL and REST APIs through academic projects and my Python Developer internship.</p>
              <p>I enjoy understanding how applications work end to end — from designing APIs and managing data to connecting a responsive frontend. I'm currently learning more about Generative AI and exploring how AI can be used to build useful applications.</p>
              <div className="location-line"><MapPin size={16} /> Based in India · Open to opportunities</div>
            </motion.div>
            <div className="about-stats">
              <motion.div className="stat-card glass-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}><span className="stat-value">8.50<span>/10</span></span><span className="stat-label">B.Tech GPA</span></motion.div>
              <motion.div className="stat-card glass-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}><span className="stat-value">2026</span><span className="stat-label">Graduation year</span></motion.div>
              <motion.div className="stat-card glass-card stat-wide" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}><span className="stat-value">Python <span>+</span> APIs</span><span className="stat-label">Core development focus</span></motion.div>
            </div>
          </div>
        </section>

        <section className="section-wrap" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>Skills I work <span className="gradient-text">with.</span></>} detail="Technologies and fundamentals I've worked with or am currently learning." />
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = group.icon;
              return <motion.div className="skill-card glass-card" key={group.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: (i % 4) * .06 }}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><h3>{group.title}</h3></div>
                <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.div>;
            })}
          </div>
          <p className="skills-note"><Cpu size={15} /> Generative AI is a current learning focus; AWS is at fundamentals level.</p>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Projects built to <span className="gradient-text">solve problems.</span></>} detail="A selection of academic and personal project work. Source-code and live-demo links can be added when available." />
          <div className="projects-grid">
            {projects.map((project, i) => {
              const Icon = project.icon;
              return <motion.article className={`project-card glass-card ${project.tone}`} key={project.number} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .08 }}>
                <div className="project-top"><span className="project-number">{project.number} / 03</span><span className={`project-status ${project.status === 'Upcoming' ? 'upcoming' : ''}`}>{project.status}</span></div>
                <div className="project-art"><div className="project-art-orb" /><Icon size={47} strokeWidth={1.35} /></div>
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul>{project.features.map(f => <li key={f}><CheckCircle2 size={14} />{f}</li>)}</ul>
                <div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
                <div className="project-footer"><span>{project.status === 'Upcoming' ? 'Planned concept' : 'Project overview'}</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="MY JOURNEY" title={<>Experience & <span className="gradient-text">education.</span></>} detail="The experiences and learning that shaped my technical foundation." />
          <div className="timeline">
            <motion.div className="timeline-item" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
              <div className="timeline-content glass-card"><div className="timeline-meta"><span>JUL 2025 — AUG 2025</span><span className="timeline-pill">INTERNSHIP</span></div><h3>Python Developer Intern</h3><h4>Emiglitz Technologies</h4><p>Worked on application development tasks using Python, Object-Oriented Programming, functions and exception handling. Implemented CRUD operations using SQL and MySQL, and performed debugging, testing and feature enhancements.</p><div className="inline-tags"><span>Python</span><span>OOP</span><span>SQL</span><span>MySQL</span></div></div>
            </motion.div>
            <motion.div className="timeline-item" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div className="timeline-content glass-card"><div className="timeline-meta"><span>2022 — 2026</span><span className="timeline-pill">EDUCATION</span></div><h3>B.Tech — Information Technology</h3><h4>Hindusthan College of Engineering and Technology, Coimbatore</h4><p>Graduated in 2026 with a GPA of 8.50/10. Built a foundation in programming, databases, software development and computer networks.</p></div>
            </motion.div>
            <motion.div className="timeline-item" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="timeline-marker"><FileCode2 size={18} /></div>
              <div className="timeline-content glass-card"><div className="timeline-meta"><span>2022</span><span className="timeline-pill">SCHOOL</span></div><h3>Higher Secondary Certificate</h3><h4>Kalaimagal Matriculation Higher Secondary School, Tamil Nadu</h4><p>Completed HSC with 86%.</p></div>
            </motion.div>
          </div>
        </section>

        <section className="section-wrap learning-section">
          <div className="learning-panel">
            <div><span className="eyebrow"><span className="eyebrow-dot" /> WHAT'S NEXT</span><h2>Always learning.<br /><span className="gradient-text">Always building.</span></h2><p>I'm currently strengthening my skills in Generative AI and exploring how modern AI capabilities can be integrated into practical software applications.</p></div>
            <div className="learning-chips"><span><BrainCircuit size={17} /> Generative AI</span><span><Database size={17} /> PostgreSQL</span><span><Boxes size={17} /> Docker</span><span><Code2 size={17} /> AI-powered apps</span></div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <SectionHeading eyebrow="LET'S CONNECT" title={<>Have an opportunity? <span className="gradient-text">Let's talk.</span></>} detail="I'm interested in entry-level IT opportunities where I can contribute, learn and grow." />
          <div className="contact-grid">
            <div className="contact-copy"><h3>Get in touch.</h3><p>Feel free to reach out about opportunities, collaborations or projects.</p>
              <a className="contact-link" href={`mailto:${PROFILE.email}`}><span><Mail size={19} /></span><div><small>EMAIL</small><strong>{PROFILE.email}</strong></div><ArrowUpRight size={17} /></a>
              <a className="contact-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={19} /></span><div><small>LINKEDIN</small><strong>Connect professionally</strong></div><ArrowUpRight size={17} /></a>
              <a className="contact-link" href={PROFILE.github} target="_blank" rel="noreferrer"><span><Github size={19} /></span><div><small>GITHUB</small><strong>Explore my repositories</strong></div><ArrowUpRight size={17} /></a>
            </div>
            <div className="contact-form glass-card"><div className="form-heading"><Send size={19} /><h3>Send a message</h3></div><p>This form opens your email app with the message filled in.</p>
              <form onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); const subject = encodeURIComponent(d.get('subject')); const body = encodeURIComponent(`Hi Dhivakar,\n\n${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`); window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`; }}>
                <label>Your name<input name="name" required placeholder="Enter your name" /></label>
                <label>Your email<input name="email" type="email" required placeholder="you@example.com" /></label>
                <label>Subject<input name="subject" required placeholder="What would you like to discuss?" /></label>
                <label>Message<textarea name="message" required rows="4" placeholder="Write your message..." /></label>
                <button className="button button-primary form-submit" type="submit">Open email app <ArrowUpRight size={16} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span>DHIVAKAR<span className="brand-muted"> / PORTFOLIO</span></span></a><p>Designed with purpose. Built with curiosity.</p><span>© {new Date().getFullYear()} Dhivakar K. All rights reserved.</span></footer>
      <AnimatePresence>
        {welcomeOpen && (
          <motion.div className="welcome-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <motion.section
              className="welcome-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="welcome-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <button className="welcome-close" type="button" onClick={closeWelcome} aria-label="Close welcome message"><X size={18} /></button>
              <div className="welcome-portrait">
                <span className="welcome-sparkle sparkle-one">✦</span>
                <span className="welcome-sparkle sparkle-two">✳</span>
                <img src={PROFILE.photo} alt="" />
              </div>
              <span className="welcome-eyebrow">A PERSONAL HELLO</span>
              <h2 id="welcome-title">Hey, welcome<span>!</span></h2>
              <p>I’m Dhivakar — a developer who loves turning thoughtful ideas into useful things.</p>
              <button className="button button-primary welcome-button" type="button" onClick={closeWelcome}>Come on in <ArrowUpRight size={17} /></button>
              <span className="welcome-footnote">IT’S NICE TO MEET YOU</span>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;