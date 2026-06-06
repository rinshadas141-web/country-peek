import { useNavigate } from 'react-router-dom';

export default function CountryCard({ country }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/country/${country.cca3}`);
  };

  return (
    <div className="country-card" onClick={handleCardClick}>
      <img 
        src={country.flags?.svg} 
        alt={`Flag of ${country.name?.common}`}
        className="country-flag"
      />
      <div className="country-info">
        <h3 className="country-name">{country.name?.common}</h3>
        <p className="country-detail">
          <span className="detail-label">Population:</span> {country.population?.toLocaleString()}
        </p>
        <p className="country-detail">
          <span className="detail-label">Region:</span> {country.region}
        </p>
        <p className="country-detail">
          <span className="detail-label">Capital:</span> {country.capital?.[0] ?? 'N/A'}
        </p>
      </div>
    </div>
  );
}
