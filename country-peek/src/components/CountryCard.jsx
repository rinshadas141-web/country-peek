import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FavouritesContext } from '../context/FavouritesContext';

export default function CountryCard({ country }) {
  const navigate = useNavigate();
  const { favourites, addFavourite, removeFavourite } = useContext(FavouritesContext);

  const handleCardClick = () => {
    navigate(`/country/${country.cca3}`);
  };

  const isFavourite = favourites.some((c) => c.cca3 === country.cca3);

  const handleToggle = (e) => {
    e.stopPropagation();
    if (isFavourite) removeFavourite(country.cca3);
    else addFavourite(country);
  };

  return (
    <div className="country-card" onClick={handleCardClick}>
      <button className={`fav-btn ${isFavourite ? 'saved' : ''}`} onClick={handleToggle}>
        {isFavourite ? 'Remove' : 'Save'}
      </button>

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
