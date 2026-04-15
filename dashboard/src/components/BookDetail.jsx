import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const extra = location.state || {};

  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await fetch(`https://openlibrary.org/works/${id}.json`);
        const data = await response.json();

        // Redirect to 404 if OpenLibrary says "notfound"
        if (data.error === "notfound") {
          navigate("/notfound");
          return;
        }

        setDetails(data);
      } catch (error) {
        console.error("Error fetching book details:", error);
        navigate("/notfound");
      }
    };

    fetchDetails();
  }, [id, navigate]);

  if (!details) {
    return <p>Loading book details...</p>;
  }

  return (
    <div className="detail-container">
      {extra.cover && (
        <img
          src={`https://covers.openlibrary.org/b/id/${extra.cover}-M.jpg`}
          alt={extra.title}
          className="detail-cover"
        />
      )}

      <h1>{extra.title}</h1>
      <p><strong>Author:</strong> {extra.author}</p>
      <p><strong>First Published:</strong> {extra.year}</p>

      <h3>Description</h3>
      <p>
        {details.description?.value ||
          details.description ||
          "No description available."}
      </p>

      {details.subjects && (
        <>
          <h3>Subjects</h3>
          <p>{details.subjects.join(", ")}</p>
        </>
      )}
    </div>
  );
}

export default BookDetail;