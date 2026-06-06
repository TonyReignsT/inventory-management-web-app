import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import * as transactionService from "../services/transactionService";
import * as inventoryService from "../services/inventoryService";

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [items, setItems] = useState([]); // for the item dropdown in the form
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  // form fields matching the transactions table
  const [formData, setFormData] = useState({
    item_id: "",
    quantity: "",
    transaction_type: "purchase", // default to purchase
  });

  // get the logged-in user - we'll use their id when creating a transaction
  const { user } = useAuth();

  useEffect(() => {
    fetchTransactions();
    fetchItems();
  }, []);

  const fetchTransactions = async () => {
    try {
      const data = await transactionService.getAll();
      setTransactions(data.data);
    } catch (err) {
      setError("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  // fetch inventory items for the dropdown
  const fetchItems = async () => {
    try {
      const data = await inventoryService.getAll();
      setItems(data.data);
    } catch (err) {
      console.error("Failed to load items", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // include the logged-in user's id as user_id
      await transactionService.create({
        ...formData, // spread item_id, quantity, transaction_type
        user_id: user.id, // add the current user's id
      });
      setFormData({ item_id: "", quantity: "", transaction_type: "purchase" });
      setShowForm(false);
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await transactionService.remove(id);
      fetchTransactions();
    } catch (err) {
      setError("Failed to delete transaction");
    }
  };

  // helper to format the transaction date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // helper to get color for each transaction type
  const getTypeColor = (type) => {
    switch (type) {
      case "purchase":
        return "bg-green-100 text-green-700";
      case "sale":
        return "bg-blue-100 text-blue-700";
      case "return":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  if (loading)
    return (
      <div>
        <Navbar />
        <div className="p-8 text-gray-500">Loading...</div>
      </div>
    );

  return (
    <div>
      <Navbar />

      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Transactions</h1>
          {/* any logged in user can create a transaction */}
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
          >
            + New Transaction
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* new transaction form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">New Transaction</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {/* item dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Item
                </label>
                <select
                  value={formData.item_id}
                  onChange={(e) =>
                    setFormData({ ...formData, item_id: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select an item</option>
                  {items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.item_name} (qty: {item.quantity})
                    </option>
                  ))}
                </select>
              </div>

              {/* transaction type dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Type
                </label>
                <select
                  value={formData.transaction_type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      transaction_type: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {/* these match the transaction types we defined */}
                  <option value="purchase">Purchase</option>
                  <option value="sale">Sale</option>
                  <option value="return">Return</option>
                  <option value="adjustment">Adjustment</option>
                </select>
              </div>

              {/* quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity
                </label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({ ...formData, quantity: e.target.value })
                  }
                  required
                  min="1"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* transactions table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Item ID</th>
                <th className="px-6 py-3 text-left">User ID</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Quantity</th>
                <th className="px-6 py-3 text-left">Date</th>
                {user?.role === "admin" && (
                  <th className="px-6 py-3 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-500">{t.id}</td>
                  <td className="px-6 py-4 text-gray-800">{t.item_id}</td>
                  <td className="px-6 py-4 text-gray-800">{t.user_id}</td>
                  <td className="px-6 py-4">
                    {/* colored badge for transaction type */}
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${getTypeColor(t.transaction_type)}`}
                    >
                      {t.transaction_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-800">{t.quantity}</td>
                  <td className="px-6 py-4 text-gray-500">
                    {formatDate(t.transaction_date)}
                  </td>
                  {user?.role === "admin" && (
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="text-red-500 hover:underline text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {transactions.length === 0 && (
            <div className="text-center text-gray-400 py-12">
              No transactions found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;
