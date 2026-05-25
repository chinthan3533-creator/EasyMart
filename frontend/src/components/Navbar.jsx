import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-bold transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="bg-[#111827] py-2 text-center text-xs font-bold text-white">
        Back to Campus Sale: fresh deals on fashion, gadgets, study gear, and room essentials.
      </div>

      <nav className="container-page space-y-4 py-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-2xl bg-yellow-300 px-5 py-3 text-xl font-black text-slate-950 shadow-sm transition hover:-translate-y-0.5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white">
                C
              </span>
              <span>EasyMart</span>
            </Link>
            <a
              id="travel"
              href="/#offers"
              className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-orange-100 hover:text-orange-700"
            >
              Travel Deals
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
            <span className="rounded-full bg-blue-50 px-4 py-2 text-blue-700">
              Location not set
            </span>
            <a href="/#offers" className="text-blue-700 hover:text-blue-900">
              Select delivery location
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navClass}>
              Products
            </NavLink>
            <a href="/#offers" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-yellow-100">
              Offers
            </a>
            <a href="/#categories" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-blue-50">
              Categories
            </a>
            <a href="/#events" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-pink-50">
              Events
            </a>
            <a href="/#collections" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-lime-50">
              Collections
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NavLink to="/cart" className={navClass}>
              Cart ({cartCount})
            </NavLink>
            {user?.isAdmin && (
              <NavLink to="/admin" className={navClass}>
                Admin
              </NavLink>
            )}
            {user ? (
              <>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">
                  Hi, {user.name}
                </span>
                <button onClick={logout} className="btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>
                  Login
                </NavLink>
                <Link to="/signup" className="btn-primary">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
