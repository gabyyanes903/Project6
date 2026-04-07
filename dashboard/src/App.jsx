import { useState, useEffect } from "react";
import SummaryCard from "./components/SummaryCard";
import BookGrid from "./components/BookGrid";

function App() {
  const [searchInput, setSearchInput] = useState("");
  const [filterYear, setFilterYear] = useState("all");
  const [titleLengthFilter, setTitleLengthFilter] = useState("all"); // NEW FILTER
  const [books, setBooks] = useState([]);

  // Fetch fantasy books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(
          "https://openlibrary.org/subjects/fantasy.json?limit=50"
        );
        const data = await response.json();

        const formattedBooks = data.works.map((book) => ({
          key: book.key,
          title: book.title,
          author: book.authors?.[0]?.name || "Unknown Author",
          year: book.first_publish_year || "N/A",
          cover: book.cover_id || null,
        }));

        setBooks(formattedBooks);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  // Search filter
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchInput.toLowerCase())
  );

  // Year filter
  let yearFilteredBooks = filteredBooks;

  if (filterYear === "before1950") {
    yearFilteredBooks = filteredBooks.filter(
      (book) => book.year !== "N/A" && book.year < 1950
    );
  }

  if (filterYear === "1950to2000") {
    yearFilteredBooks = filteredBooks.filter(
      (book) => book.year >= 1950 && book.year <= 2000
    );
  }

  if (filterYear === "after2000") {
    yearFilteredBooks = filteredBooks.filter((book) => book.year > 2000);
  }

  // Title Length Filter
  let finalBooks = yearFilteredBooks;

  if (titleLengthFilter === "short") {
    finalBooks = finalBooks.filter((book) => book.title.length < 15);
  }

  if (titleLengthFilter === "medium") {
    finalBooks = finalBooks.filter(
      (book) => book.title.length >= 15 && book.title.length <= 30
    );
  }

  if (titleLengthFilter === "long") {
    finalBooks = finalBooks.filter((book) => book.title.length > 30);
  }

  // Summary statistics
  const validYears = finalBooks
    .map((book) => book.year)
    .filter((year) => year !== "N/A");

  const averageYear =
    validYears.length > 0
      ? Math.round(validYears.reduce((sum, y) => sum + y, 0) / validYears.length)
      : "—";

  const oldestYear =
    validYears.length > 0 ? Math.min(...validYears) : "—";

  return (
    <div className="app-container">
      <h1 className="title">Fantasy Book Explorer</h1>

      {/* Summary Section */}
      <div className="summary-section">
        <SummaryCard label="Total Books" value={finalBooks.length} />
        <SummaryCard label="Average Publish Year" value={averageYear} />
        <SummaryCard label="Oldest Book" value={oldestYear} />
      </div>

      {/* Search + Filters */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by title..."
          className="search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        <select
          className="filter-dropdown"
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
        >
          <option value="all">All Years</option>
          <option value="before1950">Before 1950</option>
          <option value="1950to2000">1950–2000</option>
          <option value="after2000">After 2000</option>
        </select>

        {/* RADIO BUTTON FILTER */}
        <div className="title-length-filter">
          <span>Title Length:</span>

          <label>
            <input
              type="radio"
              name="titleLength"
              value="all"
              checked={titleLengthFilter === "all"}
              onChange={(e) => setTitleLengthFilter(e.target.value)}
            />
            All
          </label>

          <label>
            <input
              type="radio"
              name="titleLength"
              value="short"
              checked={titleLengthFilter === "short"}
              onChange={(e) => setTitleLengthFilter(e.target.value)}
            />
            Short (&lt; 15 chars)
          </label>

          <label>
            <input
              type="radio"
              name="titleLength"
              value="medium"
              checked={titleLengthFilter === "medium"}
              onChange={(e) => setTitleLengthFilter(e.target.value)}
            />
            Medium (15–30 chars)
          </label>

          <label>
            <input
              type="radio"
              name="titleLength"
              value="long"
              checked={titleLengthFilter === "long"}
              onChange={(e) => setTitleLengthFilter(e.target.value)}
            />
            Long (&gt; 30 chars)
          </label>
        </div>
      </div>

      {/* BookGrid receives SEARCHED + FILTERED books */}
      <BookGrid books={finalBooks} />
    </div>
  );
}

export default App;