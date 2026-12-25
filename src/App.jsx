import { useState, useEffect, useCallback } from 'react';
import CountriesLine from './components/CountriesLine';
import MobileLayout from './components/MobileLayout';
import AboutDialog from './components/AboutDialog';
import ContactOffcanvas from './components/ContactOffcanvas';
import CountryDialog from './components/CountryDialog';
import countryService from './services/country';
import useDeviceDetection from './hooks/useDeviceDetection';
import './App.css';

const App = () => {
  const device = useDeviceDetection();
  const [countries, setCountries] = useState(null);
  const [error, setError] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showCountry, setShowCountry] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const loadCountries = useCallback(() => {
    return countryService
      .getAll()
      .then((countries) => {
        setCountries(countries);
        setError(false);
      })
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  const handleLogoClick = () => loadCountries();

  const handleRetry = () => {
    setError(false);
    loadCountries();
  };

  const handleCountryClick = (country) => {
    setSelectedCountry(country);
    handleShowCountry();
  };

  const handleCloseAbout = () => setShowAbout(false);
  const handleShowAbout = () => setShowAbout(true);
  const handleCloseContact = () => setShowContact(false);
  const handleShowContact = () => setShowContact(true);
  const handleHireClick = () => {
    handleCloseAbout();
    handleShowContact();
  };
  const handleCloseCountry = () => setShowCountry(false);
  const handleShowCountry = () => setShowCountry(true);

  let content;
  if (countries && device !== 'Mobile') {
    content = (
      <>
        <CountriesLine
          countries={countries}
          offset={0}
          centerOpen={false}
          useNavigation={false}
          useLogo={false}
          useCompany={false}
          onCountryClick={(country) => handleCountryClick(country)}
          onLogoClick={() => handleLogoClick()}
          onAboutClick={() => handleShowAbout()}
          onContactClick={() => handleShowContact()}
        />
        <CountriesLine
          countries={countries}
          offset={7}
          centerOpen={true}
          useNavigation={true}
          useLogo={false}
          useCompany={false}
          onCountryClick={(country) => handleCountryClick(country)}
          onLogoClick={() => handleLogoClick()}
          onAboutClick={() => handleShowAbout()}
          onContactClick={() => handleShowContact()}
        />
        <CountriesLine
          countries={countries}
          offset={14}
          centerOpen={true}
          useNavigation={false}
          useLogo={false}
          useCompany={false}
          onCountryClick={(country) => handleCountryClick(country)}
          onLogoClick={() => handleLogoClick()}
          onAboutClick={() => handleShowAbout()}
          onContactClick={() => handleShowContact()}
        />
        <CountriesLine
          countries={countries}
          offset={21}
          centerOpen={true}
          useNavigation={false}
          useLogo={true}
          useCompany={true}
          onCountryClick={(country) => handleCountryClick(country)}
          onLogoClick={() => handleLogoClick()}
          onAboutClick={() => handleShowAbout()}
          onContactClick={() => handleShowContact()}
        />
        <CountriesLine
          countries={countries}
          offset={28}
          centerOpen={false}
          useNavigation={false}
          useLogo={false}
          useCompany={false}
          onCountryClick={(country) => handleCountryClick(country)}
          onLogoClick={() => handleLogoClick()}
          onAboutClick={() => handleShowAbout()}
          onContactClick={() => handleShowContact()}
        />
      </>
    );
  } else if (countries || error) {
    // Without countries, this still shows the menu, banner and a retry button.
    content = (
      <MobileLayout
        countries={countries}
        onCountryClick={handleCountryClick}
        onLogoClick={handleLogoClick}
        onAboutClick={handleShowAbout}
        onContactClick={handleShowContact}
        onRetry={handleRetry}
      />
    );
  } else {
    content = (
      <div className="app-status reading-text" role="status">
        Loading&hellip;
      </div>
    );
  }

  return (
    <div>
      {content}
      <CountryDialog
        country={selectedCountry}
        showCountry={showCountry}
        onClose={handleCloseCountry}
      />
      <AboutDialog
        showAbout={showAbout}
        onClose={handleCloseAbout}
        onContactClick={handleHireClick}
      />
      <ContactOffcanvas showContact={showContact} onClose={handleCloseContact} />
      <footer className="copyright-footer">
        &copy; Copyright {new Date().getFullYear()} Prolegoma.com
      </footer>
    </div>
  );
};

export default App;
