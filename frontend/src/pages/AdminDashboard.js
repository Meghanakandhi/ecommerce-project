import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "", image: "", description: "" });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(setProducts);
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(newProd => setProducts(prods => [...prods, newProd]));
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => setProducts(prods => prods.filter(p => p._id !== id)));
  };

  // For edit, use a similar form and PATCH/PUT request

  return (
    <div style={{ maxWidth: 800, margin: "40px auto" }}>
      <h1>Manage Products</h1>
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 10, marginBottom: 30 }}>
        <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required type="number" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input required placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Add Product</button>
      </form>
      <ul>
        {products.map(p => (
          <li key={p._id}>
            {p.name} - ₹{p.price}
            <button onClick={() => handleDelete(p._id)} style={{ marginLeft: 12, color: "red" }}>Delete</button>
            {/* Add edit button and modal/form as needed */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;
