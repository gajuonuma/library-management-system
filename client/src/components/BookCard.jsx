
import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-card-content">
        <p className="book-genre">
          {book.genre?.name || 'Uncategorised'}
        </p>

        <h2>{book.title}</h2>

        <p className="book-author">By {book.author}</p>

        {book.publishedYear && (
          <p className="book-year">
            Published: {book.publishedYear}
          </p>
        )}

        <p className="book-isbn">ISBN: {book.isbn}</p>

        <Link to={`/books/${book.id}`} className="view-book">
          View details
        </Link>
      </div>
    </article>
  );
}

export default BookCard;
