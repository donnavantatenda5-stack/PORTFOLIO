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
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateTilt = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;

      const direction = delta >= 0 ? 1 : -1;
      const rotationY = Math.max(-28, Math.min(28, currentY * 0.08 + direction * 12));
      const rotationX = Math.max(-22, Math.min(22, -currentY * 0.04));

      setTilt({ x: rotationX, y: rotationY });
    };

    updateTilt();
    window.addEventListener('scroll', updateTilt, { passive: true });

    return () => window.removeEventListener('scroll', updateTilt);
  }, []);

  return (
    <div
      className="avatar-card"
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(0)`,
      }}
    >
      <div className="avatar-glow" />
      <div className="avatar-frame">
        <img className="profile-avatar" src="/avatar.png" alt="Donnavan Tatenda Chivishe working on a laptop" />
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
      <header><div className="wrap"><nav><div className="logo">donnavan<span>.dev</span></div><div className="navlinks"><a href="#about">about</a><a href="#skills">skills</a><a href="#stack">stack</a><a href="#projects">projects</a><a href="#contact">contact</a></div></nav></div></header>
      <main className="wrap">
        <section className="hero" id="top">
          <div className="hero-glass">
            <div><div className="eyebrow"><span className="dot" /><span id="eyebrow-text">{eyebrow}</span></div><h1><span id="name-text">{nameLine1}{showName && <><br />{nameLine2}</>}<span className="accent-text">.</span></span></h1><p className="hero-sub">Aspiring software engineer building clean, functional code and learning in public - one commit at a time.</p><div className="cta-row"><a className="btn btn-primary" href={githubUrl} target="_blank" rel="noopener">View GitHub -&gt;</a><a className="btn btn-ghost" href="#projects">See Projects</a><a className="btn btn-ghost" href="#contact">Get In Touch</a></div></div>
            <Avatar />
          </div>
        </section>

        <section id="about"><div className="section-head"><span className="section-num">01</span><span className="section-title">About</span><span className="section-line" /></div><div className="terminal"><div className="term-bar"><span className="term-dot" /><span className="term-dot" /><span className="term-dot" /><span className="term-title">donnavan@dev: ~</span></div><div className="term-body"><div className="line"><span className="prompt">$</span> <span className="cmd">who am i</span></div><span className="out">Donnavan Tatenda Chivishe - aspiring software engineer.</span><div className="line"><span className="prompt">$</span> <span className="cmd">cat mission.txt</span></div><span className="out">Learning to build reliable software from the ground up. Focused on strengthening<br />my fundamentals in programming, problem-solving, and clean code, while steadily<br />shipping real projects and growing a public body of work on GitHub.</span><div className="line"><span className="prompt">$</span> <span className="cmd">status</span></div><span className="out">Currently learning · Open to internships, mentorship &amp; collaboration<span className="cursor" /></span></div></div></section>

        <section id="skills"><div className="section-head"><span className="section-num">02</span><span className="section-title">Focus Areas</span><span className="section-line" /></div><div className="skills-grid">{[['Foundations', 'Programming Fundamentals', 'Building a strong core in logic, data structures, and problem-solving.'], ['Build', 'Software Development', 'Writing, testing, and shipping small projects end to end.'], ['Practice', 'Version Control & Git', 'Tracking progress and collaborating openly through GitHub.'], ['Mindset', 'Continuous Learning', 'Consistently studying new tools, languages, and best practices.']].map(([label, title, description]) => <div className="skill-card" key={title}><span className="k-label">{label}</span><h3>{title}</h3><p>{description}</p></div>)}</div></section>

        <section id="stack"><div className="section-head"><span className="section-num">03</span><span className="section-title">Languages &amp; Frameworks</span><span className="section-line" /></div><p className="stack-intro">The languages and frameworks I build with day to day.</p><div className="stack-grid"><div className="stack-group"><span className="k-label">Frontend</span><div className="tech-list">{['React', 'Next.js', 'JavaScript', 'HTML', 'CSS'].map((technology) => <span className="tech-pill" key={technology}>{technology}</span>)}</div></div><div className="stack-group"><span className="k-label">Backend</span><div className="tech-list">{['Python', 'Express.js', 'Node.js'].map((technology) => <span className="tech-pill" key={technology}>{technology}</span>)}</div></div></div></section>

        <section id="projects"><div className="section-head"><span className="section-num">04</span><span className="section-title">Projects &amp; Work</span><span className="section-line" /></div><div className="project-grid">{['RESOLVEHUB', 'PropEase', 'Jumpstart'].map((project, index) => <div className="project-card" key={project}><div className="project-thumb">{project === 'Jumpstart' && <img className="project-image" src="/jumpstart.png" alt="" />}</div><div className="project-body"><span className="p-label">Repository 0{index + 1}</span><h3>{project}</h3><p>Short description of the project, the problem it solves, and what it&apos;s built with.</p></div></div>)}</div><div className="github-banner"><div className="gh-text"><div className="gh-eyebrow">/ donnavantatenda5-stack</div><h3>Explore all my projects on GitHub</h3><p>Every repository, commit, and experiment lives here - the full record of the build.</p></div><a className="btn btn-primary" href={githubUrl} target="_blank" rel="noopener">Open GitHub Profile -&gt;</a></div></section>

        <section id="contact"><div className="contact-panel"><h2>Let&apos;s build something.</h2><p>Open to internships, collaboration, and opportunities to learn and grow as a software engineer.</p><div className="contact-details"><p><strong>Phone:</strong> +263 786043129</p><p><strong>Email:</strong> <a href="mailto:donnavantatenda@gmail.com">donnavantatenda@gmail.com</a></p></div><div className="contact-row"><a className="btn btn-primary" href={githubUrl} target="_blank" rel="noopener">GitHub -&gt;</a></div></div></section>
      </main>
      <footer><div className="wrap"><div className="foot-row"><span>© 2026 Donnavan Tatenda Chivishe</span><span>Built with intent - one commit at a time</span></div></div></footer>
    </>
  );
}
