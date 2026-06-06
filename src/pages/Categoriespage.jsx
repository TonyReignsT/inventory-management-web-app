import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import * as categoryService from "../services/categoryService";

const CategoriesPage = () => {
  // store the list of categories fetched from the backend
  const [categories, setCategories] = useState([]);

  // store loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // control whether the add/edit form is visible
  const [showForm, setShowForm] = useState(false);

  // store form input values
  const [formData, setFormData] = useState({
    category_name: "",
    description: "",
  });

  // store the id of the category being edited (null means we're creating a new one)
  const [editingId, setEditingId] = useState(null);

  // get the logged-in user to check if they're admin
  const { user } = useAuth();

  // fetch all categories when the page first loads
  useEffect(() => {
    fetchCategories();
  }, []);

  // function to fetch categories from the backend
  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAll();

      // log this to see what's actually coming back
      console.log(data);

      // make sure you're setting data.data (the actual array)
      // not just data (the whole response object)
      setCategories(data.data);
    } catch (err) {
      setError("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  // called when the form is submitted (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page refresh
    try {
      if (editingId) {
        // if editingId is set, we're updating an existing category
        await categoryService.update(editingId, formData);
      } else {
        // otherwise we're creating a new category
        await categoryService.create(formData);
      }

      // reset form and hide it
      setFormData({ category_name: "", description: "" });
      setEditingId(null);
      setShowForm(false);

      // refresh the list to show the new/updated category
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  // called when the edit button is clicked
  const handleEdit = (category) => {
    // pre-fill the form with the category's current values
    setFormData({
      category_name: category.category_name,
      description: category.description,
    });
    // set the id so handleSubmit knows to update instead of create
    setEditingId(category.id);
    // show the form
    setShowForm(true);
  };

  // called when the delete button is clicked
  const handleDelete = async (id) => {
    // ask the user to confirm before deleting
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;

    try {
      await categoryService.remove(id);
      // refresh the list after deletion
      fetchCategories();
    } catch (err) {
      setError("Failed to delete category");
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
        {/* page header with title and add button */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Categories</h1>

          {/* only admins can see the Add button */}
          {user?.role === "admin" && (
            <button
              onClick={() => {
                // reset form when opening for a new category
                setFormData({ category_name: "", description: "" });
                setEditingId(null);
                setShowForm(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
            >
              + Add Category
            </button>
          )}
        </div>

        {/* error message */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* add/edit form - only visible when showForm is true */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">
              {/* change title based on whether we're editing or creating */}
              {editingId ? "Edit Category" : "New Category"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* category name input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  value={formData.category_name}
                  // update formData as user types, keeping other fields intact
                  onChange={(e) =>
                    setFormData({ ...formData, category_name: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* description input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* form action buttons */}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
                >
                  {editingId ? "Update" : "Create"}
                </button>
                {/* cancel button hides the form */}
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

        {/* categories table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Description</th>
                {/* only show Actions column to admins */}
                {user?.role === "admin" && (
                  <th className="px-6 py-3 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* loop through categories and render a row for each */}
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-500">{cat.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {cat.category_name}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {cat.description || "—"}
                  </td>
                  {/* only show edit/delete buttons to admins */}
                  {user?.role === "admin" && (
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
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

          {/* empty state when no categories exist */}
          {categories.length === 0 && (
            <div className="text-center text-gray-400 py-12">
              No categories found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
