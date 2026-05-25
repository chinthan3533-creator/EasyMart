import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";

const CartPage = () => {
  const { cart, loading, updateQuantity, removeFromCart } = useCart();

  const subtotal = cart.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  if (loading) {
    return <Loading text="Loading cart..." />;
  }

  if (cart.items.length === 0) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-slate-500">Add a few products and they will appear here.</p>
        <Link to="/" className="btn-primary mt-5 inline-block">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {cart.items.map((item) => (
            <article
              key={item.product._id}
              className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr_auto]"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-28 w-full rounded-md object-cover sm:w-28"
              />
              <div>
                <h2 className="font-semibold">{item.product.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{item.product.category}</p>
                <p className="mt-2 font-bold">{formatCurrency(item.product.price)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                <input
                  type="number"
                  min="1"
                  max={item.product.stock}
                  value={item.quantity}
                  className="input-field w-24"
                  onChange={(event) =>
                    updateQuantity(item.product._id, Number(event.target.value))
                  }
                />
                <button
                  className="text-sm font-medium text-red-600 hover:text-red-800"
                  onClick={() => removeFromCart(item.product._id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">Order Summary</h2>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4">
            <span>Subtotal</span>
            <span className="font-bold">{formatCurrency(subtotal)}</span>
          </div>
          <ErrorMessage message="Payment is intentionally not included in this beginner project." />
        </aside>
      </div>
    </section>
  );
};

export default CartPage;
