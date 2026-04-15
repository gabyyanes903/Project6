import { useState, useEffect } from "react";
import SummaryCard from "./components/SummaryCard";
import BookGrid from "./components/BookGrid";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

function App() {
  const [searchInput, setSearchInput] = useState("");
  const [filterYear, setFilterYear] = useState("all");
  const [titleLengthFilter, setTitleLengthFilter] = useState("all");
  const [books, setBooks] = useState([]);

  // Fetch fantasy books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(
          "https://openlibrary.org/subjects/fiction.json?limit=50"
        );
        const data = await response.json();

        const formattedBooks = data.works.map((book) => ({
          key: book.key,
          title: book.title,
          author: book.authors?.[0]?.name || "Unknown Author",
          year: book.first_publish_year || "N/A",
          cover: book.cover_id || null,
          subjects: book.subject || [],   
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
      ? Math.round(
          validYears.reduce((sum, y) => sum + y, 0) / validYears.length
        )
      : "—";

  const oldestYear =
    validYears.length > 0 ? Math.min(...validYears) : "—";

  // ============================
  // CHART DATA
  // ============================

  // ⭐ Chart 1: Books by Decade
  const decadeCounts = {};
  books.forEach((book) => {
    if (book.year !== "N/A") {
      const decadeStart = Math.floor(book.year / 10) * 10;
      const label = `${decadeStart}s`;
      decadeCounts[label] = (decadeCounts[label] || 0) + 1;
    }
  });

  const decadeData = Object.keys(decadeCounts)
    .map((decade) => ({
      decade,
      count: decadeCounts[decade],
    }))
    .sort((a, b) => parseInt(a.decade) - parseInt(b.decade));

  // ⭐ Chart 2: Books by Title Length
  const titleLengthBuckets = {
    "0–10": 0,
    "11–20": 0,
    "21–30": 0,
    "31–40": 0,
    "41+": 0,
  };

  books.forEach((book) => {
    const len = book.title.length;

    if (len <= 10) titleLengthBuckets["0–10"] += 1;
    else if (len <= 20) titleLengthBuckets["11–20"] += 1;
    else if (len <= 30) titleLengthBuckets["21–30"] += 1;
    else if (len <= 40) titleLengthBuckets["31–40"] += 1;
    else titleLengthBuckets["41+"] += 1;
  });

  const titleLengthData = Object.keys(titleLengthBuckets).map((bucket) => ({
    bucket,
    count: titleLengthBuckets[bucket],
  }));

  return (
    <div className="app-container">
      <h1 className="title">Fiction Book Explorer</h1>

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

      {/* ============================
          CHARTS SECTION
      ============================ */}
      <div className="charts-section">

        {/* ⭐ Chart 1: Books by Decade */}
        <h2 className="chart-title">Books by Decade</h2>
        <BarChart width={800} height={300} data={decadeData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="decade" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#C9A66B" />
        </BarChart>

        {/* ⭐ Chart 2: Books by Title Length */}
        <h2 className="chart-title">Books by Title Length</h2>
        <BarChart width={800} height={300} data={titleLengthData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="bucket" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#5A3E2B" />
        </BarChart>

      </div>
    </div>
  );
}

export default App;