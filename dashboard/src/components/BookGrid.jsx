import { Link } from "react-router-dom";
import BookCard from "./BookCard";

function BookGrid({ books }) {
  if (books.length === 0) {
    return <p>No books match your search or filter.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <Link
          key={book.key}
          to={`/book${book.key}`}
          state={{
            title: book.title,
            author: book.author,
            cover: book.cover,
            year: book.year
          }}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <BookCard
            title={book.title}
            author={book.author}
            year={book.year}
            cover={book.cover}
          />
        </Link>
      ))}
    </div>
  );
}

export default BookGrid;