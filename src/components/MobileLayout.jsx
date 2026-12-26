import Button from 'react-bootstrap/Button';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import HireBanner from './HireBanner';
import { countryKey, countryName, flagAlt, flagUrl } from '../utils/country';
import {
  ALDRICH_TARGET,
  ALDRICH_URL,
  RAG_EXPLORER_TARGET,
  RAG_EXPLORER_URL,
} from '../utils/projects';

const FLAG_COUNT = 11;

const PROJECTS = [
  { title: '2200 Aldrich', url: ALDRICH_URL, target: ALDRICH_TARGET },
  {
    title: "Minard's War and Peace",
    url: RAG_EXPLORER_URL,
    target: RAG_EXPLORER_TARGET,
  },
];

const MobileLayout = ({
  countries,
  onCountryClick,
  onLogoClick,
  onAboutClick,
  onContactClick,
  onRetry,
}) => {
  const renderLinks = (links) =>
    links.map(({ title, url, target }) => (
      <NavDropdown.Item key={url} href={url} target={target}>
        {title}
      </NavDropdown.Item>
    ));

  return (
    <div className="layout-mobile">
      <header className="prolegoma-heading-mobile">Prolegoma</header>
      <Nav className="prolegoma-nav-mobile">
        <NavDropdown title="Projects" id="nav-projects-mobile">
          {renderLinks(PROJECTS)}
        </NavDropdown>
        <Nav.Link as="button" type="button" onClick={onAboutClick}>
          About
        </Nav.Link>
        <Nav.Link as="button" type="button" onClick={onContactClick}>
          Contact
        </Nav.Link>
      </Nav>
      {countries ? (
        <div className="flag-grid-mobile">
          {countries.slice(0, FLAG_COUNT).map((country) => (
            <button
              key={countryKey(country)}
              type="button"
              className="image-button"
              onClick={() => onCountryClick(country)}
            >
              <img
                className="flag-mobile"
                src={flagUrl(country)}
                alt={flagAlt(country)}
                title={countryName(country)}
              />
            </button>
          ))}
          <button type="button" className="image-button" onClick={onLogoClick}>
            <img
              className="flag-logo-mobile"
              src="/logo.svg?v=2"
              alt="Prolegoma"
              title="Refresh flags"
            />
          </button>
        </div>
      ) : (
        <div className="app-status" role="alert">
          <p className="reading-text">
            Sorry, we couldn&apos;t load the countries.
          </p>
          <Button variant="dark" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
      <div className="hire-banner-mobile">
        <HireBanner onAboutClick={onAboutClick} />
      </div>
      {countries && (
        <p className="prolegoma-directions-mobile reading-text">
          Tap a flag for data on the country. Tap our logo for new flags.
        </p>
      )}
    </div>
  );
};

export default MobileLayout;
