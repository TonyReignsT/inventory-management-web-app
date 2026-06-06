// useState manages form input values and error messages
import { useState } from "react";

// useNavigate lets us redirect after a successful login
import { useNavigate } from "react-router-dom";

// import our auth context to call the login function
import { useAuth } from "../context/AuthContext";

// import the login API call from our service
import { login as loginService } from "../services/authService";

const LoginPage = () => {
  // store what the user types in the email field
  const [email, setEmail] = useState("");

  // store what the user types in the password field
  const [password, setPassword] = useState("");

  // store any error message to show to the user
  const [error, setError] = useState("");

  // store loading state to disable the button while the request is running
  const [loading, setLoading] = useState(false);

  // get the login function from AuthContext
  const { login } = useAuth();

  // get the navigate function to redirect after login
  const navigate = useNavigate();

  // called when the form is submitted
  const handleSubmit = async (e) => {
    // prevent the page from refreshing on form submit
    e.preventDefault();

    // clear any previous error messages
    setError("");

    // show loading state
    setLoading(true);

    try {
      // call the login API - sends email and password to the backend
        const data = await loginService(email, password);
        
        console.log(data);
        

      // if login is successful, save the user and token to localStorage
      // data.user = { id, name, role }
      // data.token = the JWT token string
      login(data.user, data.token);

      // redirect to the dashboard
      navigate("/dashboard");
    } catch (err) {
      // if login fails, show the error message from the backend
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      // always turn off loading whether success or failure
      setLoading(false);
    }
  };

  return (
    // full screen centered layout
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {/* login card */}
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {/* title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome back</h1>
        <p className="text-gray-500 text-sm mb-6">Sign in to your account</p>

        {/* show error message if login fails */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* login form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* email field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              // update email state as user types
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* password field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              // update password state as user types
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* submit button - disabled while loading */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-medium disabled:opacity-50"
          >
            {/* change button text while loading */}
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
