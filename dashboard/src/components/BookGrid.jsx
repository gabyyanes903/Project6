import BookCard from "./BookCard";

// Renders a grid of BookCard components
function BookGrid({ books }) {
  return (
    <div className="book-grid">
      {/* If there are no books, show a message */}
      {books.length === 0 && (
        <p className="empty-message">No books match your search or filter.</p>
      )}

      {/* Map over the books array and render a BookCard for each */}
      {books.map((book) => (
        <BookCard
          key={book.key}        // unique key for React
          title={book.title}    // pass title prop
          author={book.author}  // pass author prop
          year={book.year}      // pass year prop
          cover={book.cover}    // pass cover prop 
        />
      ))}
    </div>
  );
}

export default BookGrid;