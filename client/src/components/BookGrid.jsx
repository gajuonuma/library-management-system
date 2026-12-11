
import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError('');

        const params = new URLSearchParams();
        params.set('limit', '100');

        if (search.trim()) {
          params.set('search', search.trim());
        }

        if (genreId) {
          params.set('genreId', genreId);
        }

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Failed to load books (${response.status})`);
        }

        const result = await response.json();

        setBooks(result.data || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [search, genreId]);

  if (loading) {
    return <p className="status-message">Loading books...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (books.length === 0) {
    return <p className="status-message">No books found.</p>;
  }

  return (
    <section className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}

export default BookGrid;
