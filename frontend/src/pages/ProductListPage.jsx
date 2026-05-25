import { useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import ProductCard from "../components/ProductCard";
import demoProducts from "../data/demoProducts";

const categoryRail = [
  { name: "For You", icon: "🛍️", value: "" },
  { name: "Fashion", icon: "👕", value: "Clothing" },
  { name: "Mobiles", icon: "📱", value: "Electronics" },
  { name: "Beauty", icon: "✨", value: "Beauty" },
  { name: "Electronics", icon: "💻", value: "Electronics" },
  { name: "Home", icon: "💡", value: "Home" },
  { name: "Footwear", icon: "👟", value: "Footwear" },
  { name: "Stationery", icon: "📘", value: "Stationery" },
  { name: "Fitness", icon: "🏋️", value: "Fitness" },
  { name: "Accessories", icon: "🎒", value: "Accessories" }
];

const promoBanners = [
  {
    title: "Back to Campus Deals",
    subtitle: "Study desk, lamps, bottles and room essentials from Rs. 299",
    tag: "Student Sale",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    style: "from-sky-900/95 to-cyan-700/80"
  },
  {
    title: "Tech Rush Weekend",
    subtitle: "Headphones, speakers, watches and daily gadgets at fresh prices",
    tag: "Hot Picks",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    style: "from-slate-950/95 to-blue-900/75"
  },
  {
    title: "Style Drop",
    subtitle: "Hoodies, tees, sneakers and backpacks for everyday college looks",
    tag: "New Arrivals",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    style: "from-rose-900/90 to-orange-600/70"
  }
];

const dealTiles = [
  { title: "Best price ever", subtitle: "Room picks from Rs. 129", color: "bg-white" },
  { title: "Men's shoes", subtitle: "Min 50% off", color: "bg-blue-50" },
  { title: "Ethnic styles", subtitle: "From Rs. 249", color: "bg-pink-50" },
  { title: "Smart gadgets", subtitle: "Trending now", color: "bg-cyan-50" }
];

const filterDemoProducts = (search, category) => {
  const searchText = search.trim().toLowerCase();

  return demoProducts.filter((product) => {
    const matchesSearch =
      !searchText ||
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText);
    const matchesCategory = !category || product.category === category;

    return matchesSearch && matchesCategory;
  });
};

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usingDemoData, setUsingDemoData] = useState(false);

  const featuredProducts = useMemo(() => {
    return products.length > 0 ? products.slice(0, 4) : demoProducts.slice(0, 4);
  }, [products]);

  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await API.get("/products", {
        params: { search, category }
      });
      setProducts(data);
      setUsingDemoData(false);
    } catch (err) {
      setProducts(filterDemoProducts(search, category));
      setUsingDemoData(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  useEffect(() => {
    API.get("/products/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => {
        setCategories([...new Set(demoProducts.map((product) => product.category))]);
      });
  }, []);

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <label className="flex min-h-16 flex-1 items-center gap-4 rounded-2xl border-2 border-blue-400 bg-white px-5 text-lg shadow-sm">
            <span className="text-2xl text-slate-400">🔎</span>
            <input
              className="w-full border-0 bg-transparent py-4 text-slate-900 outline-none placeholder:text-slate-400"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for products, brands and campus deals"
            />
          </label>
          <select
            className="input-field min-h-16 xl:max-w-72"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div id="categories" className="overflow-x-auto rounded-3xl bg-white px-4 py-3 shadow-sm">
        <div className="flex min-w-max items-stretch gap-3">
          {categoryRail.map((item) => {
            const isActive = category === item.value;

            return (
              <button
                key={item.name}
                onClick={() => setCategory(item.value)}
                className={`w-28 rounded-2xl px-3 py-3 text-center transition hover:-translate-y-0.5 ${
                  isActive ? "bg-blue-100 text-blue-700" : "bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className={`mx-auto grid h-12 w-12 place-items-center rounded-2xl text-xs font-black ${
                  isActive ? "bg-white" : "bg-yellow-100"
                }`}>
                  {item.icon}
                </span>
                <span className="mt-2 block text-sm font-black">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="offers" className="grid gap-4 xl:grid-cols-[1.2fr_1.2fr_0.8fr]">
        {promoBanners.map((banner) => (
          <article
            key={banner.title}
            className="relative min-h-64 overflow-hidden rounded-3xl bg-slate-900 shadow-sm"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${banner.style}`} />
            <div className="relative flex min-h-64 flex-col justify-between p-7 text-white">
              <span className="w-fit rounded-full bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-950">
                {banner.tag}
              </span>
              <div>
                <h1 className="max-w-md text-3xl font-black sm:text-4xl">{banner.title}</h1>
                <p className="mt-3 max-w-md text-sm font-medium text-white/85">{banner.subtitle}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div id="collections" className="overflow-hidden rounded-3xl bg-yellow-300 p-4 shadow-sm">
        <div className="flex flex-col gap-3 px-2 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-blue-700">
              EasyMart Specials
            </p>
            <h2 className="text-3xl font-black text-slate-950">Widest collection</h2>
          </div>
          <a href="#products" className="btn-primary w-fit">
            Explore deals
          </a>
        </div>

        <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <article key={product._id} className={`rounded-2xl p-4 shadow-sm ${dealTiles[index]?.color || "bg-white"}`}>
              <img
                src={product.image}
                alt={product.name}
                className="h-52 w-full rounded-2xl object-cover"
              />
              <p className="mt-4 text-lg font-black text-slate-950">{dealTiles[index]?.title || product.name}</p>
              <p className="mt-1 font-bold text-slate-700">{dealTiles[index]?.subtitle || product.category}</p>
            </article>
          ))}
        </div>
      </div>

      <div id="events" className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-3xl bg-blue-600 p-6 text-white shadow-sm">
          <p className="text-sm font-black uppercase tracking-wide text-blue-100">Event</p>
          <h2 className="mt-2 text-2xl font-black">Hostel Essentials Week</h2>
          <p className="mt-2 text-sm text-blue-50">Bundle discounts on lamps, mugs, planners and storage picks.</p>
        </article>
        <article className="rounded-3xl bg-pink-500 p-6 text-white shadow-sm">
          <p className="text-sm font-black uppercase tracking-wide text-pink-100">Flash Sale</p>
          <h2 className="mt-2 text-2xl font-black">Tech Hour at 6 PM</h2>
          <p className="mt-2 text-sm text-pink-50">Perfect static event card to explain UI sections in interviews.</p>
        </article>
        <article className="rounded-3xl bg-lime-300 p-6 text-slate-950 shadow-sm">
          <p className="text-sm font-black uppercase tracking-wide text-green-800">Offer</p>
          <h2 className="mt-2 text-2xl font-black">Free delivery above Rs. 999</h2>
          <p className="mt-2 text-sm font-semibold text-slate-700">Simple promotional content, no payment gateway needed.</p>
        </article>
      </div>

      <div id="products" className="flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-blue-700">
            Product Catalog
          </p>
          <h2 className="mt-1 text-3xl font-black text-slate-950">Recommended for you</h2>
        </div>
        {usingDemoData && (
          <span className="w-fit rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">
            Preview products shown while backend is offline
          </span>
        )}
      </div>

      <ErrorMessage message={error} />

      {loading ? (
        <Loading text="Loading products..." />
      ) : products.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          No products found.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductListPage;
