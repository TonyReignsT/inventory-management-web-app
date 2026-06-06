import API from "../api/axios";

// get all transactions
export const getAll = async () => {
  const response = await API.get("/transactions");
  return response.data;
};

// get a single transaction by id
export const getById = async (id) => {
  const response = await API.get(`/transactions/${id}`);
  return response.data;
};

// create a new transaction
export const create = async (transactionData) => {
  // transactionData = { item_id, user_id, quantity, transaction_type }
  const response = await API.post("/transactions", transactionData);
  return response.data;
};

// delete a transaction by id
export const remove = async (id) => {
  const response = await API.delete(`/transactions/${id}`);
  return response.data;
};
