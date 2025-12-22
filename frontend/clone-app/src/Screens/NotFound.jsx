import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 bg-dark text-white text-center">
      <h1 className="fw-bold fs mb-3">Lost your way?</h1>
      <p className="fw-light mb-3">
        Sorry, we can't find that page. You'll find lots to explore on the home page.
      </p>
      <Link to="/">
        <Button>
          Go To Home
        </Button>
      </Link>
    </div>
  );
};
export default NotFound;