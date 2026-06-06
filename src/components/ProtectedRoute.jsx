// Navigate redirects the user to a different page
// Outlet renders the child route's component
import { Navigate, Outlet } from "react-router-dom";

// import our custom hook to check if user is logged in
import { useAuth } from "../context/AuthContext";

// ProtectedRoute wraps pages that require login
// if the user is logged in, show the page (Outlet)
// if not, redirect them to the login page
const ProtectedRoute = () => {
  // get the current user from AuthContext
  const { user } = useAuth();

  // if user exists (logged in), render the child page via Outlet
  // if user is null (not logged in), redirect to /login
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
