import { useState, useEffect } from 'react';
import CountryCard from '../components/CountryCard';
import './Home.css';

export default function Home() {
  const [searchInput, setSearchInput] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  useEffect(() => {
    // Create a timeout timer for debouncing
    const timer = setTimeout(() => {
      if (searchInput.trim() === '') {
        setCountries([]);
        setError('');
        return;
      }

      // Fetch countries from the API
      const fetchCountries = async () => {
        setLoading(true);
        setError('');
        try {
          const response = await fetch(
            `https://restcountries.com/v3.1/name/${searchInput}`
          );
          
          if (!response.ok) {
            throw new Error('No countries found');
          }
          
          const data = await response.json();
          setCountries(data);
        } catch (err) {
          setCountries([]);
          setError(`No countries found matching "${searchInput}"`);
        } finally {
          setLoading(false);
        }
      };

      fetchCountries();
    }, 400); // 400ms debounce

    // Cleanup function: clear the timer if the user types again
    return () => clearTimeout(timer);
  }, [searchInput]);

  return (
    <main className="home">
      <div className="home-container">
        <h2>Welcome to CountryPeek</h2>
        <p>Discover information about countries around the world</p>
        
        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="Search for a country..."
            value={searchInput}
            onChange={handleSearchChange}
          />
        </div>

        {loading && <p className="loading-message">Loading...</p>}
        
        {error && <p className="error-message">{error}</p>}

        {countries.length > 0 && (
          <div className="countries-grid">
            {countries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}

        {!loading && !error && searchInput && countries.length === 0 && (
          <p className="info-message">Start typing to search for countries...</p>
        )}

        {!searchInput && (
          <div className="info-section">
            <h3>How to use CountryPeek</h3>
            <ul>
              <li>Type a country name in the search box</li>
              <li>View country cards with flags, population, region, and capital</li>
              <li>Add countries to your favourites</li>
              <li>Manage your favourite countries list</li>
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
