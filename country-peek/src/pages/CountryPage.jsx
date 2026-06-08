import { useParams, useNavigate } from 'react-router-dom';
import { useCountry } from '../hooks/useCountry';
import './CountryPage.css';

export default function CountryPage() {
  const { code } = useParams();
  const { country, loading, error } = useCountry(code);
  const navigate = useNavigate();

  if (loading) {
    return (
      <main className="country-page">
        <div className="country-page-container">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            ← Back
          </button>
          <p className="loading-message" role="status" aria-live="polite">
            Loading country details...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="country-page">
        <div className="country-page-container">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            ← Back
          </button>
          <p className="error-message" role="alert" aria-live="assertive">
            Error: {error}
          </p>
        </div>
      </main>
    );
  }

  if (!country) {
    return (
      <main className="country-page">
        <div className="country-page-container">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            ← Back
          </button>
          <p className="error-message" role="alert">
            Country not found
          </p>
        </div>
      </main>
    );
  }

  const flagSrc = country.flags?.svg || country.flags?.png || '';
  const flagAlt = country.name?.common ? `Flag of ${country.name.common}` : 'Country flag unavailable';
  const population = country.population?.toLocaleString() || 'N/A';
  const region = country.region || 'N/A';
  const capital = country.capital?.[0] || 'N/A';
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const currencies = country.currencies
    ? Object.entries(country.currencies)
        .map(([code, currency]) => `${currency.name} (${code})`)
        .join(', ')
    : 'N/A';
  const borders = country.borders && country.borders.length > 0 ? country.borders.join(', ') : 'N/A';

  return (
    <main className="country-page">
      <div className="country-page-container">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          ← Back
        </button>

        <div className="country-detail">
          <div className="country-flag-section">
            <img
              src={flagSrc}
              alt={flagAlt}
              className="country-detail-flag"
              loading="lazy"
            />
          </div>

          <div className="country-info-section">
            <h1 className="country-common-name">{country.name?.common}</h1>
            {country.name?.official && (
              <h2 className="country-official-name">
                Official Name: {country.name?.official}
              </h2>
            )}

            <div className="country-details-grid">
              <div className="detail-item">
                <span className="detail-label">Population:</span>
                <span className="detail-value">{population}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Region:</span>
                <span className="detail-value">{region}</span>
              </div>

              {country.subregion && (
                <div className="detail-item">
                  <span className="detail-label">Subregion:</span>
                  <span className="detail-value">{country.subregion}</span>
                </div>
              )}

              <div className="detail-item">
                <span className="detail-label">Capital:</span>
                <span className="detail-value">{capital}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Languages:</span>
                <span className="detail-value">{languages}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Currencies:</span>
                <span className="detail-value">{currencies}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Border Countries:</span>
                <span className="detail-value">{borders}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
