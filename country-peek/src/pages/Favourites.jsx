import './Favourites.css';

export default function Favourites() {
  return (
    <main className="favourites">
      <div className="favourites-container">
        <h2>My Favourites</h2>
        <p>You haven't added any favourites yet.</p>
        <p className="coming-soon">Favourite countries will appear here soon!</p>
      </div>
    </main>
  );
}
