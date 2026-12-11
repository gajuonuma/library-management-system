
import { useCallback, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`);

        if (!response.ok) {
          throw new Error('Could not load genres.');
        }

        const data = await response.json();
        setGenres(data);
      } catch (err) {
        setGenreError(err.message);
      }
    }

    fetchGenres();
  }, []);

  return (
    <main className="container">
      <header className="site-header">
        <p className="eyebrow">Your online reading space</p>
        <h1>Library Catalog</h1>
        <p>Discover, search and explore our collection of books.</p>
      </header>

      <section className="catalog-controls">
        <SearchBar onSearch={handleSearch} />

        <select
          className="genre-select"
          value={genreId}
          onChange={(event) => setGenreId(event.target.value)}
          aria-label="Filter books by genre"
        >
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </section>

      {genreError && (
        <p className="error-message">{genreError}</p>
      )}

      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}

export default HomePage;
