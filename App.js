import React, { useState } from "react";

function GroceryListApp() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", qty: "", category: "", price: "" });
  const [filter, setFilter] = useState({ category: "", search: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setList([...list, { ...form, price: parseFloat(form.price) || 0 }]);
    setForm({ name: "", qty: "", category: "", price: "" });
  };
  const removeItem = idx => setList(list.filter((_, i) => i !== idx));
  const filtered = list.filter(
    item =>
      (!filter.category || item.category === filter.category) &&
      item.name.toLowerCase().includes(filter.search.toLowerCase())
  );
  const categories = Array.from(new Set(list.map(i => i.category).filter(Boolean)));

  return (
    <div className="container">
      <h1>🛒 Smart Grocery List</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Item" required />
        <input name="qty" value={form.qty} onChange={handleChange} placeholder="Qty" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" />
        <button type="submit">Add Item</button>
      </form>
      <select onChange={e => setFilter({ ...filter, category: e.target.value })}>
        <option value="">All Categories</option>
        {categories.map(cat => <option key={cat}>{cat}</option>)}
      </select>
      <input
        value={filter.search}
        onChange={e => setFilter({ ...filter, search: e.target.value })}
        placeholder="Search item name..."
      />
      <ul>
        {filtered.map((item, idx) => (
          <li key={idx} onClick={() => removeItem(idx)}>
            {item.name} ({item.qty}) - {item.category} - ₹{item.price}
          </li>
        ))}
      </ul>
      <div>
        Total Price: ₹{filtered.reduce((sum, i) => sum + i.price, 0).toFixed(2)}
      </div>
    </div>
  );
}

export default GroceryListApp;