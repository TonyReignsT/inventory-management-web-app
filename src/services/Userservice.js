// import our configured axios instance
import API from "../api/axios";

// get all users from the backend
export const getAll = async () => {
  const response = await API.get("/users");
  // response.data = { success: true, count: N, data: [...users] }
  return response.data;
};

// get a single user by their id
export const getById = async (id) => {
  const response = await API.get(`/users/${id}`);
  return response.data;
};

// create a new user - sends name, email, and password_hash
export const create = async (userData) => {
  // userData = { name, email, password_hash }
  const response = await API.post("/users", userData);
  return response.data;
};

// update an existing user by id
export const update = async (id, userData) => {
  const response = await API.put(`/users/${id}`, userData);
  return response.data;
};

// delete a user by id
export const remove = async (id) => {
  const response = await API.delete(`/users/${id}`);
  return response.data;
};
