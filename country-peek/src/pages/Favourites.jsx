import './Favourites.css';
import { useContext } from 'react';
import { FavouritesContext } from '../context/FavouritesContext';
import CountryCard from '../components/CountryCard';

export default function Favourites() {
  const { favourites } = useContext(FavouritesContext);

  return (
    <main className="favourites">
      <div className="favourites-container">
        <h2>My Favourites</h2>

        {favourites.length === 0 ? (
          <div className="empty-state">
            <p>You haven't added any favourites yet.</p>
            <p className="coming-soon">Favourite countries will appear here soon!</p>
          </div>
        ) : (
          <div className="favourites-grid">
            {favourites.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
