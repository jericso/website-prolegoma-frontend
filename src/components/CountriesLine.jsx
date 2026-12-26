import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import ClickableImageElement from './ClickableImageElement';
import HireBanner from './HireBanner';
import { countryKey, countryName, flagAlt, flagUrl } from '../utils/country';
import {
  ALDRICH_TARGET,
  ALDRICH_URL,
  RAG_EXPLORER_TARGET,
  RAG_EXPLORER_URL,
} from '../utils/projects';

const CountriesLine = ({
  countries,
  offset,
  centerOpen,
  useNavigation,
  useLogo,
  useCompany,
  onCountryClick,
  onLogoClick,
  onAboutClick,
  onContactClick,
}) => {
  const handleSelect = (eventKey) => {
    if (eventKey === '1.1') window.open(ALDRICH_URL, ALDRICH_TARGET);
    else if (eventKey === '1.2') {
      window.open(RAG_EXPLORER_URL, RAG_EXPLORER_TARGET);
    } else if (eventKey === '2') {
      onAboutClick();
    } else if (eventKey === '3') {
      onContactClick();
    }
  };

  const renderFlags = () => {
    const elements = [];
    for (let i = 0; i <= 6; i++) {
      let country = countries[i + offset];
      const flagIndexes = [0, 1, 5, 6];
      const logoIndex = 3;
      if (!centerOpen || flagIndexes.includes(i)) {
        elements.push(
          <ClickableImageElement
            key={countryKey(country)}
            srcValue={flagUrl(country)}
            elementClass={'flag-cell'}
            imageClass={'flag'}
            hoverClass={'flag-grow'}
            onClick={() => onCountryClick(country)}
            altValue={flagAlt(country)}
            titleValue={countryName(country)}
          />,
        );
      } else if (useLogo && i === logoIndex) {
        elements.push(
          <ClickableImageElement
            key={countryKey(country)}
            srcValue={'/logo.svg?v=2'}
            elementClass={'flag-cell-logo'}
            imageClass={'flag-logo'}
            hoverClass={'flag-grow'}
            onClick={() => onLogoClick()}
            altValue={'Prolegoma'}
            titleValue={'Refresh flags'}
          />,
        );
      } else {
        if (useNavigation) {
          if (i === 2) {
            elements.push(
              <td
                key={countryKey(country)}
                className="prolegoma-navigation"
                colSpan="3"
              >
                <Nav onSelect={handleSelect}>
                  <NavDropdown title="Projects" id="nav-dropdown">
                    <NavDropdown.Item eventKey="1.1">
                      2200 Aldrich
                    </NavDropdown.Item>
                    <NavDropdown.Item eventKey="1.2">
                      Minard&apos;s War and Peace
                    </NavDropdown.Item>
                  </NavDropdown>
                  <Nav.Item>
                    <Nav.Link eventKey="2">About</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="3">Contact</Nav.Link>
                  </Nav.Item>
                </Nav>
                <HireBanner onAboutClick={onAboutClick} />
              </td>,
            );
          }
        } else if (useCompany && i === 2) {
          elements.push(
            <td key={countryKey(country)} className="prolegoma-heading">
              Prolegoma
            </td>,
          );
        } else if (useCompany && i === 4) {
          elements.push(
            <td key={countryKey(country)} className="prolegoma-directions">
              Click a flag for data on the country
              <br />
              Click our logo for new flags
            </td>,
          );
        } else {
          elements.push(
            <td key={countryKey(country)} className="flag-cell"></td>,
          );
        }
      }
    }
    return elements;
  };

  return (
    <table className="flag-row">
      <tbody>
        <tr>{renderFlags()}</tr>
      </tbody>
    </table>
  );
};

export default CountriesLine;
