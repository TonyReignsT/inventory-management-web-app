// import axios library for making HTTP requests
import axios from "axios";

// create a custom axios instance with a base URL
// this means every request will start with this URL
// so instead of writing "http://localhost:8000/users" every time,
// you just write "/users"
const API = axios.create({
  baseURL: "http://localhost:8000",
});

// interceptors run before every request is sent
// this one automatically attaches the JWT token to every request
// so you don't have to manually add it every time
API.interceptors.request.use((config) => {
  // get the token from localStorage (where we saved it after login)
  const token = localStorage.getItem("token");

  // if a token exists, add it to the Authorization header
  // the backend's protect middleware looks for this header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // return the modified config so the request can proceed
  return config;
});

// export so other files can import and use this configured instance
export default API;
