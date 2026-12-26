import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import {
  ALDRICH_TARGET,
  ALDRICH_URL,
  RAG_EXPLORER_TARGET,
  RAG_EXPLORER_URL,
} from '../utils/projects';

const AboutDialog = ({ showAbout, onClose, onContactClick }) => {
  return (
    <Modal show={showAbout} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">Prolegoma&trade;</Modal.Title>
      </Modal.Header>
      <Modal.Body className="prolegoma-about-body reading-text">
        <p>
          I&apos;m a Full-Stack &amp; Backend Systems Engineer (React, Node.js,
          PostgreSQL), available 10&ndash;20 hrs/week for part-time 1099 contracts
          (Minneapolis / Remote US).
        </p>
        <p className="mb-2">Two flagship systems:</p>
        <ul>
          <li className="mb-2">
            <a href={ALDRICH_URL} target={ALDRICH_TARGET}>
              2200 Aldrich
            </a>
            : Live hardware RTSP-to-Web streaming via MediaMTX, an isolated
            Nginx reverse-proxy server block, and a Node.js 48-hour rolling
            video archive.
          </li>
          <li>
            <a
              href={RAG_EXPLORER_URL}
              target={RAG_EXPLORER_TARGET}
            >
              Minard&apos;s War and Peace
            </a>
            : RAG explorer with semantic search over the ~566k-word novel,
            interactive Minard 1812 campaign map hotspots, and SSE token
            streaming with verifiable source citations.
          </li>
        </ul>
        <p className="mb-0">
          The flags on this page are a small demo too: a React front end on my
          own Node.js API, with country data and flag images from{' '}
          <a
            href="https://restcountries.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            REST Countries
          </a>{' '}
          and maps from the Google Maps JavaScript API. Pick one to try it.
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-dark" onClick={onClose}>
          Close
        </Button>
        <Button variant="dark" onClick={onContactClick}>
          Contact / Hire
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AboutDialog;
