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
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <p className="loading-message">Loading country details...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="country-page">
        <div className="country-page-container">
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <p className="error-message">Error: {error}</p>
        </div>
      </main>
    );
  }

  if (!country) {
    return (
      <main className="country-page">
        <div className="country-page-container">
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <p className="error-message">Country not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="country-page">
      <div className="country-page-container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="country-detail">
          <div className="country-flag-section">
            <img
              src={country.flags?.svg}
              alt={`Flag of ${country.name?.common}`}
              className="country-detail-flag"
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
                <span className="detail-value">
                  {country.population?.toLocaleString()}
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Region:</span>
                <span className="detail-value">{country.region}</span>
              </div>

              {country.subregion && (
                <div className="detail-item">
                  <span className="detail-label">Subregion:</span>
                  <span className="detail-value">{country.subregion}</span>
                </div>
              )}

              <div className="detail-item">
                <span className="detail-label">Capital:</span>
                <span className="detail-value">
                  {country.capital?.[0] ?? 'N/A'}
                </span>
              </div>

              {country.languages && (
                <div className="detail-item">
                  <span className="detail-label">Languages:</span>
                  <span className="detail-value">
                    {Object.values(country.languages).join(', ')}
                  </span>
                </div>
              )}

              {country.currencies && (
                <div className="detail-item">
                  <span className="detail-label">Currencies:</span>
                  <span className="detail-value">
                    {Object.entries(country.currencies)
                      .map(([code, currency]) => `${currency.name} (${code})`)
                      .join(', ')}
                  </span>
                </div>
              )}

              {country.borders && country.borders.length > 0 && (
                <div className="detail-item">
                  <span className="detail-label">Border Countries:</span>
                  <span className="detail-value">
                    {country.borders.join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
