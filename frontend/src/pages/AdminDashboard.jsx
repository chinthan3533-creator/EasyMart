import { useEffect, useState } from "react";
import API from "../api/axios";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { formatCurrency } from "../utils/formatCurrency";

const emptyForm = {
  name: "",
  price: "",
  description: "",
  category: "",
  image: "",
  stock: ""
};

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      stock: product.stock
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    };

    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, payload);
      } else {
        await API.post("/products", payload);
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) {
      return;
    }

    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete product");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-brand-600">
          Admin Area
        </p>
        <h1 className="mt-1 text-3xl font-bold">Product Dashboard</h1>
      </div>

      <ErrorMessage message={error} />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="text-lg font-bold">
            {editingId ? "Edit product" : "Add product"}
          </h2>
          <input className="input-field" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input className="input-field" name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
          <input className="input-field" name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
          <input className="input-field" name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
          <input className="input-field" name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} required />
          <textarea className="input-field min-h-28" name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
          <div className="flex gap-3">
            <button className="btn-primary" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          {loading ? (
            <div className="p-4">
              <Loading text="Loading admin products..." />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td className="px-4 py-3 font-medium">{product.name}</td>
                      <td className="px-4 py-3">{product.category}</td>
                      <td className="px-4 py-3">{formatCurrency(product.price)}</td>
                      <td className="px-4 py-3">{product.stock}</td>
                      <td className="space-x-3 px-4 py-3">
                        <button className="font-medium text-brand-600" onClick={() => handleEdit(product)}>
                          Edit
                        </button>
                        <button className="font-medium text-red-600" onClick={() => handleDelete(product._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
