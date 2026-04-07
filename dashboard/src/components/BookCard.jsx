  // Displays a single book as a card in the grid
  function BookCard({ title, author, year, cover }) {
    // Build the cover URL if cover_id exists
    const coverUrl = cover
      ? `https://covers.openlibrary.org/b/id/${cover}-M.jpg`
      : null;
  
    return (
      <div className="book-card">
        {/* Cover area */}
        <div className="book-cover-wrapper">
          {/* Show real cover or placeholder */}
          {coverUrl ? (
            <img src={coverUrl} alt={title} className="book-cover" />
          ) : (
            <div className="placeholder-cover">No Cover</div>
          )}
        </div>
  
        {/* Book text info */}
        <h3 className="book-title">{title}</h3>
        <p className="book-author">{author}</p>
        <p className="book-year">{year}</p>
      </div>
    );
  }
  
  export default BookCard;