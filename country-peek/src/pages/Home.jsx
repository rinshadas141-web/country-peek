import { useState, useEffect, useMemo } from 'react';
import CountryCard from '../components/CountryCard';
import FilterBar from '../components/FilterBar';
import './Home.css';

export default function Home() {
  const [searchInput, setSearchInput] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [sortOption, setSortOption] = useState('name');

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleRegionChange = (e) => {
    setRegionFilter(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput.trim() === '') {
        setCountries([]);
        setError('');
        setRegionFilter('all');
        return;
      }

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
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const regionOptions = useMemo(() => {
    const uniqueRegions = [...new Set(countries.map((country) => country.region).filter(Boolean))];
    return uniqueRegions.sort();
  }, [countries]);

  const filteredCountries = useMemo(() => {
    const filtered = countries.filter((country) => {
      return regionFilter === 'all' || country.region === regionFilter;
    });

    return [...filtered].sort((a, b) => {
      if (sortOption === 'population') {
        return b.population - a.population;
      }

      return a.name.common.localeCompare(b.name.common);
    });
  }, [countries, regionFilter, sortOption]);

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

          {countries.length > 0 && (
            <FilterBar
              regionFilter={regionFilter}
              sortOption={sortOption}
              regionOptions={regionOptions}
              onRegionChange={handleRegionChange}
              onSortChange={handleSortChange}
            />
          )}
        </div>

        {loading && <p className="loading-message">Loading...</p>}

        {error && <p className="error-message">{error}</p>}

        {filteredCountries.length > 0 && (
          <div className="countries-grid">
            {filteredCountries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}

        {!loading && !error && searchInput && filteredCountries.length === 0 && (
          <p className="info-message">No countries match this combination of search, region, and sort.</p>
        )}

        {!searchInput && (
          <div className="info-section">
            <h3>How to use CountryPeek</h3>
            <ul>
              <li>Type a country name in the search box</li>
              <li>Filter results by region</li>
              <li>Sort countries by name or population</li>
              <li>Manage your favourite countries list</li>
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
