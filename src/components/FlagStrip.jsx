import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import countryService from '../services/country';
import { countryKey, countryName, flagAlt, flagUrl } from '../utils/country';

// Google Maps comes with this dialog, so load it only when a flag is picked.
const CountryDialog = lazy(() => import('./CountryDialog'));

const FLAG_COUNT = 14;

const FlagStrip = () => {
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(false);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showCountry, setShowCountry] = useState(false);

  const loadCountries = useCallback(
    () =>
      countryService
        .getAll()
        .then((all) => {
          setCountries(all.slice(0, FLAG_COUNT));
          setError(false);
        })
        .catch(() => setError(true)),
    [],
  );

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  const handlePick = (country) => {
    setSelected(country);
    setShowCountry(true);
  };

  // The strip holds two copies, so the loop has no visible seam. The second
  // copy is hidden from the keyboard and screen readers.
  const renderFlags = (isCopy) => (
    <div className="flag-strip-set" aria-hidden={isCopy || undefined}>
      {countries.map((country) => (
        <button
          key={countryKey(country)}
          type="button"
          className="flag-strip-flag"
          tabIndex={isCopy ? -1 : undefined}
          title={countryName(country)}
          onClick={() => handlePick(country)}
        >
          <img src={flagUrl(country)} alt={isCopy ? '' : flagAlt(country)} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="flag-strip">
      <div className="flag-strip-head">
        <div className="flag-strip-text">
          <h3>Country Explorer</h3>
          <p>
            Pick a flag to see a country&apos;s population, capital and map.
          </p>
        </div>
        <div className="flag-strip-controls">
          <button
            type="button"
            className="home-button home-button-outline"
            onClick={loadCountries}
          >
            New flags
          </button>
          <button
            type="button"
            className="home-button home-button-outline flag-strip-pause"
            onClick={() => setPaused((current) => !current)}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert">
          Sorry, the flags couldn&apos;t load. Press New flags to try again.
        </p>
      )}

      <div className="flag-strip-window">
        <div
          className={`flag-strip-track${paused || showCountry ? ' is-paused' : ''}`}
        >
          {renderFlags(false)}
          {renderFlags(true)}
        </div>
      </div>

      {selected && (
        <Suspense fallback={null}>
          <CountryDialog
            country={selected}
            showCountry={showCountry}
            onClose={() => setShowCountry(false)}
          />
        </Suspense>
      )}
    </div>
  );
};

export default FlagStrip;
