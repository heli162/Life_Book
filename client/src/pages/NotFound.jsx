import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h1 className="display-1 fw-bold text-danger">404</h1>

      <h2 className="mb-3">Page Not Found</h2>

      <p className="text-muted mb-4 text-center">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link to="/" className="btn btn-primary">
        Go to Home
      </Link>
    </div>
  );
}

export default NotFound;