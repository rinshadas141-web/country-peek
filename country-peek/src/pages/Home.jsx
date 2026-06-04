import { useState } from 'react';
import './Home.css';

export default function Home() {
  const [searchInput, setSearchInput] = useState('');

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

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
          {searchInput && (
            <p className="search-result">
              You searched for: <strong>{searchInput}</strong>
            </p>
          )}
        </div>

        <div className="info-section">
          <h3>Features Coming Soon</h3>
          <ul>
            <li>Search for countries</li>
            <li>View detailed country information</li>
            <li>Add countries to your favourites</li>
            <li>Manage your favourite countries list</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
