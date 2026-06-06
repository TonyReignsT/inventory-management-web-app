import API from "../api/axios";

// get all categories
export const getAll = async () => {
  const response = await API.get("/categories");
  return response.data;
};

// get a single category by id
export const getById = async (id) => {
  const response = await API.get(`/categories/${id}`);
  return response.data;
};

// create a new category
export const create = async (categoryData) => {
  // categoryData = { category_name, description }
  const response = await API.post("/categories", categoryData);
  return response.data;
};

// update a category by id
export const update = async (id, categoryData) => {
  const response = await API.put(`/categories/${id}`, categoryData);
  return response.data;
};

// delete a category by id
export const remove = async (id) => {
  const response = await API.delete(`/categories/${id}`);
  return response.data;
};
