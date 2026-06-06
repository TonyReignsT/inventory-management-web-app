// useState stores data fetched from the backend
// useEffect runs code when the component first loads
import { useState, useEffect } from "react";

// import our service functions to fetch data
import * as inventoryService from "../services/inventoryService";
import * as categoryService from "../services/categoryService";
import * as userService from "../services/userService";
import * as transactionService from "../services/transactionService";

// import Navbar to show at the top of the page
import Navbar from "../components/Navbar";

const DashboardPage = () => {
  // store the counts for each section
  const [stats, setStats] = useState({
    totalItems: 0, // total number of inventory items
    totalCategories: 0, // total number of categories
    totalUsers: 0, // total number of users
    totalTransactions: 0, // total number of transactions
  });

  // store loading state
  const [loading, setLoading] = useState(true);

  // useEffect runs once when the component mounts (first loads)
  // the empty array [] means "only run this once"
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // fetch all data at the same time using Promise.all
        // this is faster than fetching one by one
        const [items, categories, users, transactions] = await Promise.all([
          inventoryService.getAll(),
          categoryService.getAll(),
          userService.getAll(),
          transactionService.getAll(),
        ]);

        // update stats with the count of each
        setStats({
          totalItems: items.count,
          totalCategories: categories.count,
          totalUsers: users.count,
          totalTransactions: transactions.count,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        setLoading(false);
      }
    };

    // call the function
    fetchStats();
  }, []); // empty array = run once on mount

  // show loading text while data is being fetched
  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="p-8 text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      {/* navigation bar at the top */}
      <Navbar />

      {/* main content */}
      <div className="p-8">
        {/* page title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

        {/* stats cards grid - 4 columns on large screens, 2 on small */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* inventory items card */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500">Inventory Items</p>
            <p className="text-3xl font-bold text-blue-600 mt-1">
              {stats.totalItems}
            </p>
          </div>

          {/* categories card */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500">Categories</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {stats.totalCategories}
            </p>
          </div>

          {/* users card */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500">Users</p>
            <p className="text-3xl font-bold text-purple-600 mt-1">
              {stats.totalUsers}
            </p>
          </div>

          {/* transactions card */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500">Transactions</p>
            <p className="text-3xl font-bold text-orange-500 mt-1">
              {stats.totalTransactions}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
