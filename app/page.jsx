'use client';

import { useEffect, useState } from 'react';

const githubUrl = 'https://github.com/donnavantatenda5-stack';

function useTypedText(text, speed, enabled = true) {
  const [value, setValue] = useState(enabled ? '' : text);

  useEffect(() => {
    if (!enabled) {
      setValue(text);
      return undefined;
    }

    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setValue(text.slice(0, index));
      if (index === text.length) clearInterval(timer);
    }, speed);

    return () => clearInterval(timer);
  }, [enabled, speed, text]);

  return value;
}

function Avatar() {
  return (
    <div className="avatar-card">
      <div className="avatar-glow" />
      <div className="avatar-frame">
        <svg viewBox="0 0 280 340" xmlns="http://www.w3.org/2000/svg" aria-label="Avatar illustration of Donnavan Tatenda Chivishe waving">
          <circle cx="140" cy="175" r="95" style={{ fill: 'var(--panel-2)', stroke: 'var(--line)', strokeWidth: 2 }} />
          <circle cx="140" cy="175" r="95" style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 1.5, strokeDasharray: '4 6', opacity: 0.5 }} />
          <text x="140" y="198" textAnchor="middle" style={{ fill: 'var(--text)', fontFamily: 'var(--display)', fontWeight: 700, fontSize: 72 }}>DC</text>
          <g transform="translate(195,58)">
            <g className="wave-hand">
              <rect x="2" y="-2" width="8" height="36" rx="4" style={{ fill: 'var(--accent-2)' }} />
              <rect x="12" y="-8" width="8" height="42" rx="4" style={{ fill: 'var(--accent-2)' }} />
              <rect x="22" y="-4" width="8" height="38" rx="4" style={{ fill: 'var(--accent-2)' }} />
              <rect x="0" y="30" width="34" height="34" rx="14" style={{ fill: 'var(--accent-2)' }} />
              <rect x="-12" y="26" width="20" height="9" rx="4" transform="rotate(-25 -12 30)" style={{ fill: 'var(--accent-2)' }} />
            </g>
          </g>
        </svg>
        <div className="avatar-tag"><span>DC / 2026</span><span>● online</span></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const eyebrow = useTypedText('AVAILABLE FOR OPPORTUNITIES', 40, !reduceMotion);
  const nameLine1 = useTypedText('Donnavan Tatenda', 55, !reduceMotion);
  const nameLine2 = useTypedText('Chivishe', 55, !reduceMotion && nameLine1.length === 'Donnavan Tatenda'.length);

  useEffect(() => {
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const showName = reduceMotion || nameLine2.length > 0;

  return (
    <>
      <header><div className="wrap"><nav><div className="logo">donnavan<span>.dev</span></div><div className="navlinks"><a href="#about">about</a><a href="#skills">skills</a><a href="#projects">projects</a><a href="#contact">contact</a></div></nav></div></header>
      <main className="wrap">
        <section className="hero" id="top">
          <div><div className="eyebrow"><span className="dot" /><span id="eyebrow-text">{eyebrow}</span></div><h1><span id="name-text">{nameLine1}{showName && <><br />{nameLine2}</>}<span className="accent-text">.</span></span></h1><p className="hero-sub">Aspiring software engineer building clean, functional code and learning in public - one commit at a time.</p><div className="cta-row"><a className="btn btn-primary" href={githubUrl} target="_blank" rel="noopener">View GitHub -&gt;</a><a className="btn btn-ghost" href="#projects">See Projects</a><a className="btn btn-ghost" href="#contact">Get In Touch</a></div></div>
          <Avatar />
        </section>

        <section id="about"><div className="section-head"><span className="section-num">01</span><span className="section-title">About</span><span className="section-line" /></div><div className="terminal"><div className="term-bar"><span className="term-dot" /><span className="term-dot" /><span className="term-dot" /><span className="term-title">donnavan@dev: ~</span></div><div className="term-body"><div className="line"><span className="prompt">$</span> <span className="cmd">who am i</span></div><span className="out">Donnavan Tatenda Chivishe - aspiring software engineer.</span><div className="line"><span className="prompt">$</span> <span className="cmd">cat mission.txt</span></div><span className="out">Learning to build reliable software from the ground up. Focused on strengthening<br />my fundamentals in programming, problem-solving, and clean code, while steadily<br />shipping real projects and growing a public body of work on GitHub.</span><div className="line"><span className="prompt">$</span> <span className="cmd">status</span></div><span className="out">Currently learning · Open to internships, mentorship &amp; collaboration<span className="cursor" /></span></div></div></section>

        <section id="skills"><div className="section-head"><span className="section-num">02</span><span className="section-title">Focus Areas</span><span className="section-line" /></div><div className="skills-grid">{[['Foundations', 'Programming Fundamentals', 'Building a strong core in logic, data structures, and problem-solving.'], ['Build', 'Software Development', 'Writing, testing, and shipping small projects end to end.'], ['Practice', 'Version Control & Git', 'Tracking progress and collaborating openly through GitHub.'], ['Mindset', 'Continuous Learning', 'Consistently studying new tools, languages, and best practices.']].map(([label, title, description]) => <div className="skill-card" key={title}><span className="k-label">{label}</span><h3>{title}</h3><p>{description}</p></div>)}</div></section>

        <section id="projects"><div className="section-head"><span className="section-num">03</span><span className="section-title">Projects &amp; Work</span><span className="section-line" /></div><div className="project-grid">{['RESOLVEHUB', 'PropEase', 'Jumpstart'].map((project, index) => <div className="project-card" key={project}><div className="project-thumb" /><div className="project-body"><span className="p-label">Repository 0{index + 1}</span><h3>{project}</h3><p>Short description of the project, the problem it solves, and what it&apos;s built with.</p></div></div>)}</div><div className="github-banner"><div className="gh-text"><div className="gh-eyebrow">/ donnavantatenda5-stack</div><h3>Explore all my projects on GitHub</h3><p>Every repository, commit, and experiment lives here - the full record of the build.</p></div><a className="btn btn-primary" href={githubUrl} target="_blank" rel="noopener">Open GitHub Profile -&gt;</a></div></section>

        <section id="contact"><div className="contact-panel"><h2>Let&apos;s build something.</h2><p>Open to internships, collaboration, and opportunities to learn and grow as a software engineer.</p><div className="contact-details"><p><strong>Phone:</strong> +263 786043129</p><p><strong>Email:</strong> <a href="mailto:donnavantatenda@gmail.com">donnavantatenda@gmail.com</a></p></div><div className="contact-row"><a className="btn btn-primary" href={githubUrl} target="_blank" rel="noopener">GitHub -&gt;</a></div></div></section>
      </main>
      <footer><div className="wrap"><div className="foot-row"><span>© 2026 Donnavan Tatenda Chivishe</span><span>Built with intent - one commit at a time</span></div></div></footer>
    </>
  );
}
