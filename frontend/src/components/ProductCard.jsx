import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/formatCurrency";

const ProductCard = ({ product }) => {
  const discount = product.price > 1000 ? "Min 40% off" : "Best price";

  return (
    <article className="group overflow-hidden rounded-3xl bg-white p-3 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/products/${product._id}`} className="relative block overflow-hidden rounded-2xl bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-black text-blue-700 shadow-sm">
          {product.category}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black text-slate-950 shadow-sm">
          {discount}
        </span>
      </Link>

      <div className="space-y-3 p-3">
        <Link
          to={`/products/${product._id}`}
          className="line-clamp-2 text-lg font-black text-slate-950 hover:text-blue-700"
        >
          {product.name}
        </Link>
        <p className="line-clamp-2 text-sm text-slate-500">{product.description}</p>

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-green-700">
              Deal price
            </p>
            <p className="text-xl font-black text-slate-950">{formatCurrency(product.price)}</p>
          </div>
          <p className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
            {product.stock} left
          </p>
        </div>

        <Link to={`/products/${product._id}`} className="btn-primary block text-center">
          View product
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
