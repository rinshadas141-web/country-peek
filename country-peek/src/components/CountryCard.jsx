import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FavouritesContext } from '../context/FavouritesContext';

export default function CountryCard({ country }) {
  const navigate = useNavigate();
  const { favourites, addFavourite, removeFavourite } = useContext(FavouritesContext);

  const isFavourite = favourites.some((c) => c.cca3 === country.cca3);
  const population = country.population ? country.population.toLocaleString() : 'N/A';
  const region = country.region || 'N/A';
  const capital = country.capital?.[0] || 'N/A';
  const flagSrc = country.flags?.svg || country.flags?.png || '';
  const flagAlt = country.name?.common ? `Flag of ${country.name.common}` : 'Country flag unavailable';

  const handleNavigate = () => {
    if (country.cca3) {
      navigate(`/country/${country.cca3}`);
    }
  };

  const handleToggle = (e) => {
    e.stopPropagation();
    if (isFavourite) removeFavourite(country.cca3);
    else addFavourite(country);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleNavigate();
    }
  };

  return (
    <article
      className="country-card"
      onClick={handleNavigate}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${country.name?.common || 'country'}`}
    >
      <button
        type="button"
        className={`fav-btn ${isFavourite ? 'saved' : ''}`}
        onClick={handleToggle}
        aria-pressed={isFavourite}
        aria-label={isFavourite ? `Remove ${country.name?.common} from favourites` : `Save ${country.name?.common} to favourites`}
      >
        {isFavourite ? 'Remove' : 'Save'}
      </button>

      <img
        src={flagSrc}
        alt={flagAlt}
        className="country-flag"
        loading="lazy"
      />
      <div className="country-info">
        <h3 className="country-name">{country.name?.common || 'Unknown country'}</h3>
        <p className="country-detail">
          <span className="detail-label">Population:</span> {population}
        </p>
        <p className="country-detail">
          <span className="detail-label">Region:</span> {region}
        </p>
        <p className="country-detail">
          <span className="detail-label">Capital:</span> {capital}
        </p>
      </div>
    </article>
  );
}
