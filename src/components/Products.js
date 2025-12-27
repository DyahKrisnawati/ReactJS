import React, { useEffect, useState } from "react";
// import axios from "axios";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const dummyProducts = [
    { id: 1, name: "Laptop ASUS", price: 7500000 },
    { id: 2, name: "Mouse Logitech", price: 250000 },
  ];
  const [form, setForm] = useState({ name: "", price: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = () => {
    setProducts(dummyProducts);
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId ? { ...p, ...form } : p
        )
      );
      setEditingId(null);
    } else {
      setProducts([
        ...products,
        { id: Date.now(), ...form },
      ]);
    }

    setForm({ name: "", price: "" });
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price });
    setEditingId(p.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Hapus produk ini?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="container">
      <h2>📦 Product Manager</h2>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nama produk..."
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Harga..."
            value={form.price}
            onChange={handleChange}
            required
          />
          <button className="btn primary">
            {editingId ? "Update" : "Tambah"}
          </button>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Nama Produk</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>Rp {Number(p.price).toLocaleString("id-ID")}</td>
                <td>
                  <button className="btn edit" onClick={() => handleEdit(p)}>
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => handleDelete(p.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
