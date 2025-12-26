import { Navigate } from "react-router-dom";

function Homepage() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />; // redirect if token missing
  }

  return <h1>Welcome to Homepage</h1>;
}

export default Homepage;
