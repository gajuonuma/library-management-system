
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : 'Could not load book details.',
          );
        }

        const data = await response.json();
        setBook(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <main className="container"><p>Loading book details...</p></main>;
  }

  if (error) {
    return (
      <main className="container">
        <p className="error-message">{error}</p>
        <Link to="/">Back to catalogue</Link>
      </main>
    );
  }

  if (!book) {
    return <main className="container"><p>Book not found.</p></main>;
  }

  return (
    <main className="container detail-page">
      <Link to="/" className="back-link">← Back to catalogue</Link>

      <article className="detail-card">
        <p className="book-genre">
          {book.genre?.name || 'Uncategorised'}
        </p>

        <h1>{book.title}</h1>
        <h2 className="detail-author">By {book.author}</h2>

        <div className="detail-information">
          <p><strong>ISBN:</strong> {book.isbn}</p>

          <p>
            <strong>Published year:</strong>{' '}
            {book.publishedYear || 'Not specified'}
          </p>

          <p>
            <strong>Total copies:</strong> {book.totalCopies}
          </p>

          <p>
            <strong>Genre:</strong>{' '}
            {book.genre?.name || 'Not specified'}
          </p>
        </div>

        <h3>Description</h3>
        <p className="description">
          {book.description || 'No description available.'}
        </p>
      </article>
    </main>
  );
}

export default BookDetail;
