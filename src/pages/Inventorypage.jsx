import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import * as inventoryService from "../services/inventoryService";
import * as categoryService from "../services/categoryService";

const InventoryPage = () => {
  // store the list of inventory items
  const [items, setItems] = useState([]);

  // store categories for the dropdown in the form
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // form fields matching the inventory_items table columns
  const [formData, setFormData] = useState({
    item_name: "",
    description: "",
    quantity: "",
    unit_price: "",
    category_id: "",
  });

  const { user } = useAuth();

  // fetch items and categories when the page loads
  useEffect(() => {
    fetchItems();
    fetchCategories();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await inventoryService.getAll();
      setItems(data.data);
    } catch (err) {
      setError("Failed to load inventory items");
    } finally {
      setLoading(false);
    }
  };

  // fetch categories to populate the dropdown in the form
  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data.data);
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await inventoryService.update(editingId, formData);
      } else {
        await inventoryService.create(formData);
      }
      // reset form
      setFormData({
        item_name: "",
        description: "",
        quantity: "",
        unit_price: "",
        category_id: "",
      });
      setEditingId(null);
      setShowForm(false);
      fetchItems(); // refresh the list
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (item) => {
    // pre-fill the form with the item's current values
    setFormData({
      item_name: item.item_name,
      description: item.description || "",
      quantity: item.quantity,
      unit_price: item.unit_price,
      category_id: item.category_id || "",
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await inventoryService.remove(id);
      fetchItems();
    } catch (err) {
      setError("Failed to delete item");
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
        {/* page header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Inventory Items</h1>
          {user?.role === "admin" && (
            <button
              onClick={() => {
                setFormData({
                  item_name: "",
                  description: "",
                  quantity: "",
                  unit_price: "",
                  category_id: "",
                });
                setEditingId(null);
                setShowForm(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              + Add Item
            </button>
          )}
        </div>

        {/* error message */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* add/edit form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">
              {editingId ? "Edit Item" : "New Item"}
            </h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {/* item name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  value={formData.item_name}
                  onChange={(e) =>
                    setFormData({ ...formData, item_name: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* category dropdown - populated from the categories we fetched */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={formData.category_id}
                  onChange={(e) =>
                    setFormData({ ...formData, category_id: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  {/* loop through categories to create dropdown options */}
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.category_name}
                    </option>
                  ))}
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
                  min="0"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* unit price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unit Price
                </label>
                <input
                  type="number"
                  value={formData.unit_price}
                  onChange={(e) =>
                    setFormData({ ...formData, unit_price: e.target.value })
                  }
                  min="0"
                  step="0.01" // allows decimal values like 9.99
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* description - spans full width */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={2}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* form buttons */}
              <div className="col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
                >
                  {editingId ? "Update" : "Create"}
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

        {/* inventory table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Item Name</th>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Quantity</th>
                <th className="px-6 py-3 text-left">Unit Price</th>
                {user?.role === "admin" && (
                  <th className="px-6 py-3 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-500">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {item.item_name}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {item.category_id || "—"}
                  </td>
                  <td className="px-6 py-4">
                    {/* show red text if quantity is low (less than 5) */}
                    <span
                      className={
                        item.quantity < 5
                          ? "text-red-500 font-medium"
                          : "text-gray-800"
                      }
                    >
                      {item.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-800">
                    {/* format price with 2 decimal places */}$
                    {parseFloat(item.unit_price).toFixed(2)}
                  </td>
                  {user?.role === "admin" && (
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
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
          {items.length === 0 && (
            <div className="text-center text-gray-400 py-12">
              No inventory items found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;
