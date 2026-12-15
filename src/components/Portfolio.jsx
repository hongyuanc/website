/* eslint-disable react/prop-types */
import { useRef } from 'react';
import ProjectIllustration from './ProjectIllustration';
import useProjectIllustration from './useProjectIllustration';

const PROJECTS = [
  {
    title: 'athens',
    illustration: 'athens',
    description: 'an inspectable study workspace built around retrieval and source material.',
    href: 'https://athenslabs.ai',
  },
  {
    title: 'loom',
    illustration: 'loom',
    description: 'a pipeline for consistent, animation-ready game assets.',
    href: 'https://github.com/hongyuanc/loom',
  },
  {
    title: 'work-stealing task runtime',
    illustration: 'runtime',
    description: 'a c++ scheduler for exploring locality, contention, and irregular task graphs.',
    href: 'https://github.com/hongyuanc/task-runtime',
  },
  {
    title: 'vectordb',
    illustration: 'vectordb',
    description: 'graph-based vector search implemented from scratch and exposed as a service.',
    href: 'https://github.com/hongyuanc/vector-db',
  },
  {
    title: 'kubby',
    illustration: 'kubby',
    description: 'my first build connecting software and hardware.',
    href: 'https://usekubby.vercel.app/',
  },
];

const ELSEWHERE_LINKS = [
  { label: 'resume', href: '/resume.pdf', external: true },
  { label: 'github', href: 'https://github.com/hongyuanc', external: true },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/hong-yuan-cao/', external: true },
  { label: 'email', href: 'mailto:hc2343@cornell.edu', external: false },
];

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {children}
      <span className="sr-only"> opens in a new tab</span>
    </a>
  );
}

function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <h1 id="intro-title">hi, i’m hong.</h1>
      <p>i’m a software engineer working across systems, ml tooling, and game infrastructure.</p>
      <p className="intro-context">
        i recently finished computer science and economics at{' '}
        <ExternalLink href="https://www.bu.edu/">bu</ExternalLink>, and i’m currently at{' '}
        <ExternalLink href="https://tech.cornell.edu/">cornell tech</ExternalLink> for an meng in computer science.
      </p>
      <Elsewhere />
    </section>
  );
}

function ProjectLink({ project, illustrated }) {
  return (
    <li className="project-item" data-illustration={project.illustration} data-illustrated={illustrated}>
      <article>
        <ExternalLink className="project-link" href={project.href}>
          <h3>
            <span className="project-title">{project.title}</span>
            <span className="project-arrow" aria-hidden="true">↗</span>
          </h3>
          <p>{project.description}</p>
        </ExternalLink>
      </article>
    </li>
  );
}

function Projects() {
  const listRef = useRef(null);
  const { drawing, leaving } = useProjectIllustration(listRef);

  return (
    <section className="projects-section" aria-labelledby="projects-title">
      <div className="projects-heading">
        <h2 id="projects-title">some projects</h2>
        <ProjectIllustration drawing={drawing} leaving={leaving} />
      </div>
      <ul className="project-list" ref={listRef}>
        {PROJECTS.map((project) => (
          <ProjectLink
            key={project.title}
            project={project}
            illustrated={drawing?.scene === project.illustration}
          />
        ))}
      </ul>
    </section>
  );
}

function Elsewhere() {
  return (
    <nav className="intro-links" aria-label="elsewhere">
      <ul className="elsewhere-list">
        {ELSEWHERE_LINKS.map((link) => (
          <li key={link.label}>
            {link.external ? (
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            ) : (
              <a href={link.href}>{link.label}</a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>&copy; 2026 hong yuan cao</p>
    </footer>
  );
}

function Portfolio() {
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">skip to content</a>
      <main id="main-content" className="portfolio-main" tabIndex="-1">
        <Intro />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}

export default Portfolio;
