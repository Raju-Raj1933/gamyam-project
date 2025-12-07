import React, { useEffect, useState } from "react";

const empty = {
  id: null,
  name: "",
  price: "",
  category: "",
  stock: "",
  description: ""
};

export default function ProductForm({ onAdd, onUpdate, editing, onCancel }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) {
      setForm({
        id: editing.id,
        name: editing.name || "",
        price: editing.price || "",
        category: editing.category || "",
        stock: editing.stock || 0,
        description: editing.description || ""
      });
      setErrors({});
    } else {
      setForm(empty);
      setErrors({});
    }
  }, [editing]);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (form.price === "" || isNaN(Number(form.price))) e.price = "Price is required and must be a number.";
    if (!form.category.trim()) e.category = "Category is required.";
    if (form.stock !== "" && isNaN(Number(form.stock))) e.stock = "Stock must be a number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...form,
      price: Number(form.price),
      stock: form.stock === "" ? 0 : Number(form.stock)
    };
    if (editing) onUpdate(payload);
    else onAdd(payload);
    setForm(empty);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h3>{editing ? "Edit Product" : "Add Product"}</h3>
        {editing && <div className="flex"><button type="button" className="btn" onClick={onCancel}>Cancel</button></div>}
      </div>

      <div className="field">
        <label className="kv">Name *</label>
        <input className="input" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
        {errors.name && <div className="error">{errors.name}</div>}
      </div>

      <div className="field">
        <label className="kv">Price (number) *</label>
        <input className="input" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} />
        {errors.price && <div className="error">{errors.price}</div>}
      </div>

      <div className="field">
        <label className="kv">Category *</label>
        <input className="input" value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} />
        {errors.category && <div className="error">{errors.category}</div>}
      </div>

      <div className="field">
        <label className="kv">Stock (number)</label>
        <input className="input" value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} />
        {errors.stock && <div className="error">{errors.stock}</div>}
      </div>

      <div className="field">
        <label className="kv">Description</label>
        <textarea rows={3} className="input" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} />
      </div>

      <div style={{display:"flex", gap:8, marginTop:8}}>
        <button type="submit" className="btn primary">{editing ? "Update" : "Add Product"}</button>
        <button type="button" className="btn" onClick={() => { setForm(empty); setErrors({}); if(editing) onCancel(); }}>Reset</button>
      </div>
    </form>
  );
}
