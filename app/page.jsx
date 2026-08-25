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
        <div className="emoji-avatar">
          <span className="emoji-face">&#x1F60A;</span>
          <div className="human-avatar-wrapper">
            <svg className="human-avatar" viewBox="0 0 160 220" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="skin" cx="50%" cy="40%" r="55%">
                  <stop offset="0%" stopColor="#F5C5A3" />
                  <stop offset="100%" stopColor="#D4956B" />
                </radialGradient>
                <radialGradient id="head3d" cx="40%" cy="35%" r="60%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
                </radialGradient>
                <linearGradient id="shirt" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#49D8C8" />
                  <stop offset="100%" stopColor="#2BA89C" />
                </linearGradient>
                <linearGradient id="shirtShadow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
                </linearGradient>
                <filter id="shadow3d" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="rgba(0,0,0,0.3)" />
                </filter>
                <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Body / shirt */}
              <ellipse cx="80" cy="195" rx="55" ry="40" fill="url(#shirt)" filter="url(#shadow3d)" />
              <ellipse cx="80" cy="195" rx="55" ry="40" fill="url(#shirtShadow)" />
              {/* Neck */}
              <rect x="68" y="138" width="24" height="22" rx="8" fill="url(#skin)" />
              {/* Head */}
              <ellipse cx="80" cy="100" rx="46" ry="50" fill="url(#skin)" filter="url(#shadow3d)" />
              <ellipse cx="80" cy="100" rx="46" ry="50" fill="url(#head3d)" />
              {/* Hair */}
              <ellipse cx="80" cy="72" rx="48" ry="30" fill="#1A1A2E" />
              <ellipse cx="80" cy="68" rx="44" ry="22" fill="#2D2D44" />
              {/* Eyes */}
              <ellipse cx="65" cy="102" rx="7" ry="5" fill="white" />
              <ellipse cx="95" cy="102" rx="7" ry="5" fill="white" />
              <circle cx="66" cy="103" r="3.5" fill="#1A1A2E" />
              <circle cx="96" cy="103" r="3.5" fill="#1A1A2E" />
              <circle cx="67" cy="102" r="1.2" fill="white" />
              <circle cx="97" cy="102" r="1.2" fill="white" />
              {/* Eyebrows */}
              <path d="M56 93 Q65 89 73 93" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M87 93 Q95 89 104 93" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round" />
              {/* Smile */}
              <path d="M68 116 Q80 128 92 116" stroke="#B5694D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Nose */}
              <path d="M78 108 Q80 113 82 108" stroke="#C4896A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              {/* Left arm (static) */}
              <path d="M35 178 Q20 195 28 215" stroke="url(#skin)" strokeWidth="16" fill="none" strokeLinecap="round" filter="url(#shadow3d)" />
              {/* Right arm (waving) */}
              <g className="human-wave-arm">
                <path d="M125 175 Q145 150 148 120" stroke="url(#skin)" strokeWidth="16" fill="none" strokeLinecap="round" filter="url(#shadow3d)" />
                {/* Hand */}
                <g transform="translate(148,112)">
                  <ellipse cx="0" cy="0" rx="10" ry="8" fill="#F5C5A3" />
                  {/* Fingers */}
                  <rect x="-8" y="-10" width="4" height="10" rx="2" fill="#F5C5A3" transform="rotate(-15 -6 -5)" />
                  <rect x="-3" y="-12" width="4" height="12" rx="2" fill="#F5C5A3" transform="rotate(-5 -1 -6)" />
                  <rect x="2" y="-12" width="4" height="12" rx="2" fill="#F5C5A3" transform="rotate(5 4 -6)" />
                  <rect x="7" y="-10" width="4" height="10" rx="2" fill="#F5C5A3" transform="rotate(15 9 -5)" />
                  {/* Thumb */}
                  <rect x="-12" y="-4" width="4" height="9" rx="2" fill="#E8B48A" transform="rotate(30 -10 0)" />
                </g>
              </g>
            </svg>
          </div>
        </div>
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
