import { useState } from 'react';
import ContactOffcanvas from './components/ContactOffcanvas';
import FlagStrip from './components/FlagStrip';
import ProjectCard from './components/ProjectCard';
import aldrichImage from './assets/aldrich.webp';
import minardImage from './assets/minard.webp';
import {
  ALDRICH_BACKEND_URL,
  ALDRICH_FRONTEND_URL,
  ALDRICH_TARGET,
  ALDRICH_URL,
  RAG_EXPLORER_BACKEND_URL,
  RAG_EXPLORER_FRONTEND_URL,
  RAG_EXPLORER_TARGET,
  RAG_EXPLORER_URL,
} from './utils/projects';
import './App.css';
import './HomePage.css';

// Set this once the mailbox receives mail. While empty, no address is shown.
const CONTACT_EMAIL = 'jasonlloyd@prolegoma.com';

const STEPS = [
  {
    title: 'Understand the data',
    text: 'We go through your spreadsheets, forms and reports together.',
  },
  {
    title: 'Agree on the model',
    text: 'You get a simple diagram to check before I build anything.',
  },
  {
    title: 'Build on it',
    text: 'I build the database first, then the API, then the screens.',
  },
  {
    title: 'Launch it',
    text: 'I set up the hosting, domain and HTTPS in your own accounts, show you how it works and hand it over.',
  },
];

const HomePage = () => {
  const [showContact, setShowContact] = useState(false);
  const openContact = () => setShowContact(true);

  return (
    <div className="home">
      <div className="home-top">
        <header className="home-wrap home-header">
          <a className="home-brand" href="/">
            Prolegoma
          </a>
          <nav className="home-nav" aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="home-wrap home-hero">
          <div className="home-hero-text">
            <p className="home-intro">
              Hi, I&apos;m <strong>Jason Lloyd</strong>, a full-stack
              engineer in Minneapolis.
            </p>
            <h1>Data-first software for small teams.</h1>
            <p className="home-lead">
              I start with your data: what you track, how it connects and what
              you need to get out of it. Then I build the database, API and web
              app around it, in PostgreSQL, Node.js and React.
            </p>
            <div className="home-actions">
              <button
                type="button"
                className="home-button home-button-dark"
                onClick={openContact}
              >
                Contact me
              </button>
              <a href="#review">Get a free data review</a>
            </div>
            <p className="home-availability">
              Available 10&ndash;20 hours a week for 1099 contracts, in
              Minneapolis or remote in the US.
            </p>
          </div>
          <img
            className="home-logo"
            src="/logo.svg?v=2"
            alt="Prolegoma logo: a buoy flying a diver-down flag"
            width="330"
            height="330"
          />
        </section>
      </div>

      <main>
        <section id="projects" className="home-wrap home-projects">
          <h2>Projects you can try</h2>
          <div className="home-cards">
            <ProjectCard
              title="2200 Aldrich"
              image={aldrichImage}
              imageAlt="Live camera view of a snowy Minneapolis intersection at midday"
              tech="Node.js, MediaMTX, RTSP, Nginx"
              url={ALDRICH_URL}
              target={ALDRICH_TARGET}
              frontendUrl={ALDRICH_FRONTEND_URL}
              backendUrl={ALDRICH_BACKEND_URL}
            >
              Watch a Minneapolis intersection live, or pick a time from the
              last 48 hours and replay a 10-minute clip.
            </ProjectCard>
            <ProjectCard
              title="Minard's War and Peace"
              image={minardImage}
              imageAlt="Map of Napoleon's 1812 march from Smolensk to Moscow"
              tech="Node.js, PostgreSQL, pgvector, semantic search"
              url={RAG_EXPLORER_URL}
              target={RAG_EXPLORER_TARGET}
              frontendUrl={RAG_EXPLORER_FRONTEND_URL}
              backendUrl={RAG_EXPLORER_BACKEND_URL}
            >
              Follow Napoleon&apos;s 1812 march on a map and pull up matching
              passages from Tolstoy&apos;s novel, with chapter references.
            </ProjectCard>
          </div>
          <FlagStrip />
        </section>

        <section className="home-wrap home-how">
          <h2>How I work</h2>
          <ol>
            {STEPS.map(({ title, text }, index) => (
              <li key={title}>
                <h3>
                  {index + 1}. {title}
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="review" className="home-wrap home-review">
          <h2>Start with a free data review</h2>
          <p>
            Send me a sample of the spreadsheet or form you&apos;re struggling
            with, with any private details removed. I&apos;ll send back a simple
            diagram of how your data fits together and what I&apos;d build
            first. No cost and no obligation. Tell me about it in the form, or
            email the file to{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <p>
            I&apos;m opening a few spots at a reduced rate in exchange for a
            testimonial.
          </p>
          <div className="home-actions">
            <button
              type="button"
              className="home-button home-button-dark"
              onClick={openContact}
            >
              Ask for a free review
            </button>
          </div>
        </section>

        <section id="about" className="home-wrap home-about">
          <h2>Who you&apos;d be working with</h2>
          <p>
            I&apos;m Jason Lloyd. I typically work data first. Before I write any
            screens, I work out what the business needs to keep track of and how
            it all fits together. That makes the software simpler to build and
            easier to change later. I take on part-time contracts, and
            you&apos;d work with me directly from the first message to launch.
          </p>
        </section>
      </main>

      <footer id="contact" className="home-footer">
        <div className="home-wrap">
          <div className="home-footer-row">
            <div className="home-footer-text">
              <h2>Have something that needs building?</h2>
              <p>Tell me what it should do and when you need it.</p>
            </div>
            <div className="home-actions">
              <button
                type="button"
                className="home-button home-button-light"
                onClick={openContact}
              >
                Send a message
              </button>
              {CONTACT_EMAIL && (
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              )}
            </div>
          </div>
          <p className="home-copyright">
            &copy; {new Date().getFullYear()} Prolegoma.com
          </p>
        </div>
      </footer>

      <ContactOffcanvas
        showContact={showContact}
        onClose={() => setShowContact(false)}
      />
    </div>
  );
};

export default HomePage;
