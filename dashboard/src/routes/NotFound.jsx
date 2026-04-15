import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="notfound-container">
      <h1>404 – Page Not Found</h1>
      <p>Looks like this page doesn’t exist.</p>

      <Link to="/" className="notfound-button">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;