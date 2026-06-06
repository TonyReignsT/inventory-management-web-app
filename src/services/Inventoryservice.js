import API from "../api/axios";

// get all inventory items
export const getAll = async () => {
  const response = await API.get("/inventory");
  return response.data;
};

// get a single inventory item by id
export const getById = async (id) => {
  const response = await API.get(`/inventory/${id}`);
  return response.data;
};

// create a new inventory item
export const create = async (itemData) => {
  // itemData = { item_name, description, quantity, unit_price, category_id }
  const response = await API.post("/inventory", itemData);
  return response.data;
};

// update an inventory item by id
export const update = async (id, itemData) => {
  const response = await API.put(`/inventory/${id}`, itemData);
  return response.data;
};

// delete an inventory item by id
export const remove = async (id) => {
  const response = await API.delete(`/inventory/${id}`);
  return response.data;
};
