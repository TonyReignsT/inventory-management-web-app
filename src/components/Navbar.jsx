// NavLink is like a regular link but adds an "active" class when the route matches
import { NavLink, useNavigate } from "react-router-dom";

// import our custom hook to access user info and logout function
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  // get the logged-in user and logout function from context
  const { user, logout } = useAuth();

  // useNavigate lets us redirect programmatically (without clicking a link)
  const navigate = useNavigate();

  // called when the user clicks the logout button
  const handleLogout = () => {
    logout(); // clear token and user from localStorage
    navigate("/login"); // redirect to login page
  };

  return (
    // nav bar container with dark background
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      {/* app name / logo on the left */}
      <span className="text-xl font-bold tracking-wide">Inventory MS</span>

      {/* navigation links in the middle */}
      <div className="flex gap-6 text-sm">
        {/* NavLink automatically adds styling when the route is active */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold"
              : "text-gray-400 hover:text-white"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/inventory"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold"
              : "text-gray-400 hover:text-white"
          }
        >
          Inventory
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold"
              : "text-gray-400 hover:text-white"
          }
        >
          Categories
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold"
              : "text-gray-400 hover:text-white"
          }
        >
          Transactions
        </NavLink>

        {/* only show Users link if the logged-in user is an admin */}
        {user?.role === "admin" && (
          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive
                ? "text-white font-semibold"
                : "text-gray-400 hover:text-white"
            }
          >
            Users
          </NavLink>
        )}
      </div>

      {/* right side - show user name and logout button */}
      <div className="flex items-center gap-4 text-sm">
        {/* display the logged-in user's name */}
        <span className="text-gray-400">
          {user?.name}
          {/* show role badge if admin */}
          {user?.role === "admin" && (
            <span className="ml-2 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
              Admin
            </span>
          )}
        </span>

        {/* logout button */}
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
