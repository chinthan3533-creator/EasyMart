import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import demoProducts from "../data/demoProducts";
import { formatCurrency } from "../utils/formatCurrency";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        const demoProduct = demoProducts.find((item) => item._id === id);

        if (demoProduct) {
          setProduct(demoProduct);
          setError("");
        } else {
          setError(err.response?.data?.message || "Failed to load product");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setError("");
    setSuccess("");

    try {
      await addToCart(product._id, quantity);
      setSuccess("Product added to cart");
    } catch (err) {
      setError(err.response?.data?.message || "Could not add to cart");
    }
  };

  if (loading) {
    return <Loading text="Loading product..." />;
  }

  if (error && !product) {
    return <ErrorMessage message={error} />;
  }

  return (
    <section className="grid gap-8 rounded-3xl bg-white p-5 shadow-sm lg:grid-cols-2">
      <img
        src={product.image}
        alt={product.name}
        className="h-80 w-full rounded-3xl object-cover shadow-sm sm:h-[460px]"
      />

      <div className="space-y-5">
        <Link to="/" className="text-sm font-bold text-blue-700 hover:text-blue-900">
          Back to products
        </Link>
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-blue-700">{product.category}</p>
          <h1 className="mt-1 text-4xl font-black text-slate-950">{product.name}</h1>
        </div>
        <p className="text-3xl font-black">{formatCurrency(product.price)}</p>
        <p className="leading-7 text-slate-600">{product.description}</p>
        <p className="w-fit rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-slate-700">
          {product.stock} items available
        </p>

        <ErrorMessage message={error} />
        {success && (
          <div className="rounded-md border border-brand-500 bg-brand-50 p-3 text-sm text-brand-900">
            {success}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            className="input-field max-w-28"
          />
          <button
            className="btn-primary"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
