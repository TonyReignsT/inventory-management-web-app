// import our configured axios instance
import API from "../api/axios";

// login function - sends email and password to the backend
// returns the response data which includes the token and user info
export const login = async (email, password) => {
  // POST request to /auth/login with email and password in the body
  const response = await API.post("/auth/login", { email, password });

  // response.data is what the backend returns:
  // { success: true, message: "Login successful", token: "...", user: {...} }
  return response.data;
};
