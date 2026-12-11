
import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 400);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <input
      type="search"
      className="search-input"
      placeholder="Search by book title or author..."
      value={value}
      onChange={(event) => setValue(event.target.value)}
      aria-label="Search books by title or author"
    />
  );
}

export default SearchBar;
