// BrowserRouter enables URL-based routing in the browser
// Routes is the container for all our routes
// Route defines a single route
// Navigate redirects from one path to another
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import the AuthProvider that wraps the whole app
// so all pages can access the logged-in user
import { AuthProvider } from "./context/AuthContext";

// import all page components
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import CategoriesPage from "./pages/CategoriesPage";
import InventoryPage from "./pages/InventoryPage";
import TransactionsPage from "./pages/TransactionsPage";

// ProtectedRoute blocks access to pages if user is not logged in
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    // AuthProvider wraps everything so any component can access user/login/logout
    <AuthProvider>
      {/* BrowserRouter enables navigation between pages */}
      <BrowserRouter>
        <Routes>
          {/* public route - anyone can access the login page */}
          <Route path="/login" element={<LoginPage />} />

          {/* protected routes - only accessible when logged in */}
          {/* ProtectedRoute checks if user is logged in, if not redirects to /login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
          </Route>

          {/* catch-all - redirect any unknown URL to login */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
