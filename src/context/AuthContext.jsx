// createContext lets us create a "global store" accessible anywhere in the app
// useContext lets components read from that store
// useState lets us store and update values
import { createContext, useContext, useState } from "react";

// create the context - think of this as an empty container
// that will hold our auth data (user, login, logout)
const AuthContext = createContext();

// AuthProvider is a wrapper component that provides auth data
// to every component inside it
// { children } means whatever components are wrapped inside AuthProvider
export const AuthProvider = ({ children }) => {
  // useState stores the logged-in user
  // on first load, check localStorage in case user was already logged in
  // JSON.parse converts the stored string back into an object
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
    // if nothing in localStorage, default to null (not logged in)
  );

  // login function - called after a successful login API call
  // saves the token and user to localStorage so they survive page refreshes
  const login = (userData, token) => {
    // save token to localStorage - axios interceptor reads this for every request
    localStorage.setItem("token", token);

    // save user as a string - JSON.stringify converts object to string
    localStorage.setItem("user", JSON.stringify(userData));

    // update the state so the UI re-renders immediately
    setUser(userData);
  };

  // logout function - clears everything and logs the user out
  const logout = () => {
    // remove token and user from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // set user to null so the UI re-renders and redirects to login
    setUser(null);
  };

  // value is what we share with all components that use this context
  // any component can call useAuth() to get { user, login, logout }
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {/* render all child components inside the provider */}
      {children}
    </AuthContext.Provider>
  );
};

// custom hook - makes it easier to use the context
// instead of writing useContext(AuthContext) every time,
// components just write useAuth()
export const useAuth = () => useContext(AuthContext);
