import Button from 'react-bootstrap/Button';
import {
  ALDRICH_TARGET,
  ALDRICH_URL,
  RAG_EXPLORER_TARGET,
  RAG_EXPLORER_URL,
} from '../utils/projects';

const HireBanner = ({ onAboutClick }) => (
  <aside className="hire-banner">
    <p className="hire-banner-text reading-text">
      <strong>
        <span className="hire-banner-cap">F</span>ull-Stack &amp; Backend
        Engineer
      </strong>
      <br />
      (React &bull; Node.js &bull; PostgreSQL)
    </p>
    <p className="hire-banner-availability reading-text">
      Available 10&ndash;20 hrs/week for 1099 contracts
    </p>
    <div className="hire-banner-links">
      <Button
        variant="outline-dark"
        size="sm"
        href={ALDRICH_URL}
        target={ALDRICH_TARGET}
      >
        2200 Aldrich
      </Button>
      <Button
        variant="outline-dark"
        size="sm"
        href={RAG_EXPLORER_URL}
        target={RAG_EXPLORER_TARGET}
      >
        Minard&apos;s War and Peace
      </Button>
      <Button variant="dark" size="sm" onClick={onAboutClick}>
        About / Hire
      </Button>
    </div>
  </aside>
);

export default HireBanner;
