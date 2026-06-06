import './FilterBar.css';

export default function FilterBar({ regionFilter, sortOption, regionOptions, onRegionChange, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-control">
        <label htmlFor="region-select">Filter by region</label>
        <select id="region-select" value={regionFilter} onChange={onRegionChange}>
          <option value="all">All Regions</option>
          {regionOptions.map((region) => (
            <option key={region} value={region}>{region}</option>
          ))}
        </select>
      </div>

      <div className="filter-control">
        <label htmlFor="sort-select">Sort countries</label>
        <select id="sort-select" value={sortOption} onChange={onSortChange}>
          <option value="name">Name (A–Z)</option>
          <option value="population">Population (High–Low)</option>
        </select>
      </div>
    </div>
  );
}
