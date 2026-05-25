import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import ProductListPage from "./pages/ProductListPage";
import SignupPage from "./pages/SignupPage";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="container-page py-8">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="mt-8 border-t border-slate-200 bg-white">
        <div className="container-page grid gap-4 py-6 text-sm text-slate-600 sm:grid-cols-3">
          <p>
            <span className="font-bold text-brand-900">EasyMart</span> is a student MERN resume project.
          </p>
          <p>Features: auth, products, cart, admin CRUD, search, and filters.</p>
          <p className="sm:text-right">Built with React, Express, MongoDB, Node, and Tailwind.</p>
        </div>
      </footer>
    </>
  );
};

export default App;
