"use client";

import { useEffect, useRef } from "react";

const experience = [
  {
    period: "Jan 2025 — Present",
    role: "Flutter Developer",
    company: "DS Energize",
    summary:
      "Building an industrial energy monitoring platform supporting 15+ enterprise sites with precise, real-time plant and inverter data.",
    points: [
      "Improved core dashboard load and render time by an estimated 25%",
      "Built a widget library reused across 10+ screens, reducing delivery time by roughly 20%",
      "Ship stakeholder-led improvements on a bi-weekly release cadence with zero data-accuracy regressions",
    ],
    terms: [
      { name: "Flutter", description: "Google's toolkit for building cross-platform apps.", url: "https://docs.flutter.dev/" },
      { name: "Widgets", description: "The reusable building blocks of a Flutter interface.", url: "https://docs.flutter.dev/ui/widgets-intro" },
      { name: "App performance", description: "How Flutter measures and improves rendering speed.", url: "https://docs.flutter.dev/perf" },
      { name: "App architecture", description: "Patterns that separate UI, logic and data cleanly.", url: "https://docs.flutter.dev/app-architecture" },
    ],
  },
  {
    period: "May 2022 — Dec 2024",
    role: "Product Engineer I",
    company: "Noon Academy",
    summary:
      "Shipped reliable Android learning experiences across authorization, assignments, payments and student engagement at scale.",
    points: [
      "Enabled feature rollouts to 50K+ users with Firebase Remote Config",
      "Built assignment tracking adopted by 20K+ daily active users",
      "Raised test coverage to approximately 70% and helped achieve 99%+ crash-free sessions",
    ],
    terms: [
      { name: "Android", description: "Google's platform and developer ecosystem for mobile apps.", url: "https://developer.android.com/get-started/overview" },
      { name: "Jetpack Compose", description: "Android's modern toolkit for building native interfaces.", url: "https://developer.android.com/compose" },
      { name: "Remote Config", description: "Firebase service for changing app behavior without an update.", url: "https://firebase.google.com/docs/remote-config" },
      { name: "UI testing", description: "Automated checks that verify interface behavior.", url: "https://developer.android.com/develop/ui/compose/testing" },
    ],
  },
  {
    period: "Oct 2021 — May 2022",
    role: "Engineering Intern",
    company: "Noon Academy",
    summary:
      "Contributed to production Android screens while building practical expertise in Jetpack Compose, analytics and API mocking.",
    points: [],
    terms: [
      { name: "Analytics", description: "Events and metrics used to understand how features are used.", url: "https://firebase.google.com/docs/analytics" },
      { name: "API mocking", description: "Simulated API responses used to build and test independently.", url: "https://developer.android.com/training/testing/other-components/services" },
      { name: "Firebase Auth", description: "Firebase tools for secure user sign-in and identity.", url: "https://firebase.google.com/docs/auth" },
    ],
  },
];

const projects = [
  { number: "01", title: "Currency Converter", type: "Mobile utility", tag: "Flutter App", description: "A clean currency conversion experience that turns live exchange-rate data into quick, readable answers.", stack: ["Flutter", "REST API", "Responsive UI"], mark: "₹ / $" },
  { number: "02", title: "Higher or Lower", type: "Interactive game", tag: "Dart Game", description: "A focused number-guessing game built to explore state changes, feedback loops and simple game logic.", stack: ["Dart", "State", "Game Loop"], mark: "↑ ↓" },
  { number: "03", title: "Firebase Use Cases", type: "Published research", tag: "IJSREM Paper", description: "Peer-reviewed research translating Firebase concepts into practical implementation patterns for real applications.", stack: ["Firebase", "Research", "Architecture"], mark: "F / R" },
];

const skillGroups = [
  { title: "Mobile", skills: [
    { name: "Flutter", description: "Cross-platform UI toolkit.", url: "https://docs.flutter.dev/" },
    { name: "Dart", description: "Language that powers Flutter.", url: "https://dart.dev/overview" },
    { name: "Kotlin", description: "Modern language for Android.", url: "https://kotlinlang.org/docs/home.html" },
    { name: "Java", description: "General-purpose JVM language.", url: "https://dev.java/learn/" },
    { name: "Android SDK", description: "Tools and APIs for Android apps.", url: "https://developer.android.com/develop" },
    { name: "Jetpack Compose", description: "Modern native Android UI.", url: "https://developer.android.com/compose" },
  ] },
  { title: "Engineering", skills: [
    { name: "MVVM", description: "Separates UI, state and data.", url: "https://developer.android.com/topic/architecture" },
    { name: "Clean Architecture", description: "Keeps app layers independent.", url: "https://docs.flutter.dev/app-architecture/guide" },
    { name: "BLoC / Provider", description: "Patterns for managing app state.", url: "https://docs.flutter.dev/data-and-backend/state-mgmt/options" },
    { name: "Hilt / Dagger", description: "Dependency injection for Android.", url: "https://developer.android.com/training/dependency-injection/hilt-android" },
    { name: "Unit & UI Testing", description: "Automated behavior verification.", url: "https://developer.android.com/training/testing" },
    { name: "CI/CD", description: "Automated build and delivery workflows.", url: "https://docs.github.com/actions/about-github-actions/understanding-github-actions" },
  ] },
  { title: "Data & APIs", skills: [
    { name: "REST APIs", description: "HTTP interfaces between systems.", url: "https://developer.mozilla.org/en-US/docs/Glossary/REST" },
    { name: "Firebase Auth", description: "Managed user authentication.", url: "https://firebase.google.com/docs/auth" },
    { name: "Remote Config", description: "Change behavior without app updates.", url: "https://firebase.google.com/docs/remote-config" },
    { name: "Firestore", description: "Real-time cloud document database.", url: "https://firebase.google.com/docs/firestore" },
    { name: "Analytics", description: "Measure app usage and engagement.", url: "https://firebase.google.com/docs/analytics" },
    { name: "Real-time Charting", description: "Live data visualization in Flutter.", url: "https://docs.flutter.dev/ui/animations" },
  ] },
  { title: "Product", skills: [
    { name: "A/B Testing", description: "Compare variants using experiments.", url: "https://firebase.google.com/docs/ab-testing" },
    { name: "Feature Flags", description: "Control feature availability remotely.", url: "https://firebase.google.com/docs/remote-config/rollouts" },
    { name: "UI/UX Collaboration", description: "Design and engineering working together.", url: "https://developer.android.com/design/ui" },
    { name: "SEO", description: "Improve visibility in web search.", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
    { name: "Google Ads", description: "Google's paid advertising platform.", url: "https://support.google.com/google-ads/answer/6146252" },
    { name: "Meta Ads", description: "Advertising across Meta platforms.", url: "https://www.facebook.com/business/ads" },
  ] },
];

export default function Home() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${window.scrollY / max})`;
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("isVisible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6%" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <div className="ambient" aria-hidden="true"><div className="grain" /></div>
      <div className="scrollProgress" aria-hidden="true"><span ref={progressRef} /></div>
      <section className="introGate" aria-label="Portfolio introduction">
        <div className="introMark">UY<span>.</span></div>
        <div className="typingWrap"><h1 className="typingText">Usman Yousuf&apos;s PORTFOLIO</h1></div>
        <p className="introSub">Flutter · Android · Product Engineering</p>
        <a className="scrollCue" href="#top"><span>Scroll to enter</span><i /></a>
      </section>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Usman Yousuf, home">UY<span>.</span></a>
        <div className="navLinks">
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
        </div>
        <a className="navCta" href="#contact">Let&apos;s talk <span>↗</span></a>
      </nav>

      <section className="hero reveal" id="top">
        <div className="heroGlow" />
        <div className="characterPortrait" role="img" aria-label="Usman Yousuf, Flutter and Android developer" />
        <div className="heroCopy">
          <p className="eyebrow"><span className="pulse" /> Based in Delhi · Available for ambitious products</p>
          <h1>I build mobile<br />experiences that<br /><em>move with purpose.</em></h1>
          <p className="heroIntro">I&apos;m <strong>Usman Yousuf</strong>, a Flutter and Android engineer turning complex product requirements into precise, scalable interfaces.</p>
          <div className="heroActions">
            <a className="primaryButton" href="#work">Explore my work <span>↓</span></a>
            <a className="textButton" href="/Usman-Yousuf-CV.pdf" download>Download CV <span>↗</span></a>
          </div>
        </div>
        <div className="heroIndex"><span>01</span><div /><span>05</span></div>
      </section>

      <section className="section introStrip reveal" aria-label="Profile summary">
        <p className="sectionKicker">What I do</p>
        <p className="statement">I build mobile products that make <span>complex information feel simple</span> — fast dashboards for energy teams, intuitive learning tools for students, and reusable systems that help teams ship better.</p>
        <div className="stats">
          <div><strong>4+</strong><span>Years shipping mobile apps</span></div>
          <div><strong>50K+</strong><span>Users reached by rollouts</span></div>
          <div><strong>8.6</strong><span>B.Tech CGPA</span></div>
        </div>
      </section>

      <section className="section reveal" id="work">
        <div className="sectionHeader"><div><p className="sectionKicker">Selected experience</p><h2>Where I&apos;ve made<br />an impact.</h2></div><span className="sectionNumber">02</span></div>
        <div className="timeline">
          {experience.map((job, index) => (
            <article className="job" key={job.company + job.role}>
              <div className="jobMeta"><span>0{index + 1}</span><p>{job.period}</p></div>
              <div className="jobBody">
                <h3>{job.role}</h3><p className="company">{job.company}</p><p className="jobSummary">{job.summary}</p>
                {job.points.length > 0 && <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                <div className="termLinks" aria-label={`Learn technical terms used in ${job.role}`}>
                  {job.terms.map((term) => (
                    <a href={term.url} target="_blank" rel="noreferrer" key={term.name}>
                      <span>{term.name} ↗</span><small>{term.description}</small>
                    </a>
                  ))}
                </div>
              </div>
              <div className="jobArrow">↗</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects reveal" id="projects">
        <div className="sectionHeader projectHeading"><div><p className="sectionKicker">Projects & research</p><h2>Built to solve.<br /><em>Designed to last.</em></h2><p className="projectLead">Small experiments and focused builds that sharpen how I think about useful products.</p></div><span className="sectionNumber">03</span></div>
        <div className="projectGrid">
          {projects.map((project, index) => (
            <article className="projectCard" key={project.title}>
              <div className={`projectVisual visual${index + 1}`} aria-hidden="true">
                <span className="projectNumber">{project.number}</span><div className="projectMark">{project.mark}</div>
                <div className="projectStack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              </div>
              <div className="projectInfo"><div className="projectMeta"><span className="tag">{project.tag}</span><span>{project.type}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="projectFoot"><span>Selected work</span><i>↗</i></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills reveal" id="skills">
        <div className="sectionHeader"><div><p className="sectionKicker">Capabilities</p><h2>Tools are temporary.<br />Craft is permanent.</h2></div><span className="sectionNumber">04</span></div>
        <div className="skillGrid">
          {skillGroups.map((group, index) => <article key={group.title}><span>0{index + 1}</span><h3>{group.title}</h3><div className="capabilityTerms">{group.skills.map(skill => <a href={skill.url} target="_blank" rel="noreferrer" key={skill.name}><span>{skill.name} ↗</span><small>{skill.description}</small></a>)}</div></article>)}
        </div>
        <div className="education"><p className="sectionKicker">Education</p><div><h3>B.Tech · Computer Science</h3><p>Guru Gobind Singh Indraprastha University · February 2023 · 8.6 CGPA</p></div></div>
      </section>

      <section className="contact reveal" id="contact">
        <p className="sectionKicker">Start a conversation</p>
        <h2>Have something<br />worth building?</h2>
        <a className="email" href="mailto:usmanyousuf2511@gmail.com">usmanyousuf2511@gmail.com <span>↗</span></a>
        <div className="contactFooter"><p>Delhi, India</p><a href="https://linkedin.com/in/usmanyousuf" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="tel:+919810165545">+91 98101 65545</a><p>© 2026 Usman Yousuf</p></div>
      </section>
    </main>
  );
}
