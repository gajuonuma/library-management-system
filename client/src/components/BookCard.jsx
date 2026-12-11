
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isSaved = readingList.some((item) => item.id === book.id);

  function handleReadingList() {
    if (isSaved) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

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

        <button
          type="button"
          className="action-button"
          onClick={handleReadingList}
        >
          {isSaved ? 'Remove from Reading List' : 'Add to Reading List'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
