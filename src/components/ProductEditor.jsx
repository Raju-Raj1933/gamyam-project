import React, { useState, useEffect } from "react";

    function ProductEditor({ initial = null, onCancel, onSave }) {
      const [form, setForm] = useState({
            name: "",
            price: "",
            category: "",
            stock: "",
            description: "",
      });

      const [errors, setErrors] = useState({});

      useEffect(() => {
            if (initial) {
                  setForm({
                        ...initial,
                        price: initial.price ?? "",
                        stock: initial.stock ?? "",
                  });
            }
      }, [initial]);

      function validate() {
            const e = {};

            if (!form.name || form.name.trim().length < 2) {
                  e.name = "Name is required (min 2 chars)";
            }

            if (form.price === "" || isNaN(Number(form.price)) || Number(form.price) <= 0) {
                  e.price = "Price must be a positive number";
            }

            if (!form.category || form.category.trim().length < 2) {
                  e.category = "Category is required";
            }

            if (form.stock !== "" && (isNaN(Number(form.stock)) || Number(form.stock) < 0)) {
                  e.stock = "Stock must be a non-negative number";
            }

            setErrors(e);
            return Object.keys(e).length === 0;
      }

      function handleSubmit(e) {
            e.preventDefault();
            if (!validate()) return;

            const payload = {
                  ...form,
                  price: Number(form.price),
                  stock: form.stock === "" ? 0 : Number(form.stock),
                  id: initial?.id ?? `p_${Date.now()}`,
            };

            onSave(payload);
      }

      return (
            <form onSubmit={handleSubmit} className="product-form">
                  <h2>{initial ? "Edit Product" : "Add Product"}</h2>

                  <div style={{ marginTop: 8 }}>
                        <label>Name</label>
                        <input
                              className="input"
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
                  </div>

                  <div style={{ marginTop: 8 }}>
                        <label>Price (INR)</label>
                        <input
                              className="input"
                              value={form.price}
                              onChange={(e) => setForm({ ...form, price: e.target.value })}
                        />
                        {errors.price && <div style={{ color: "red" }}>{errors.price}</div>}
                  </div>

                  <div style={{ marginTop: 8 }}>
                        <label>Category</label>
                        <input
                              className="input"
                              value={form.category}
                              onChange={(e) => setForm({ ...form, category: e.target.value })}
                        />
                        {errors.category && <div style={{ color: "red" }}>{errors.category}</div>}
                  </div>

                  <div style={{ marginTop: 8 }}>
                        <label>Stock</label>
                        <input
                              className="input"
                              value={form.stock}
                              onChange={(e) => setForm({ ...form, stock: e.target.value })}
                        />
                        {errors.stock && <div style={{ color: "red" }}>{errors.stock}</div>}
                  </div>

                  <div style={{ marginTop: 8 }}>
                        <label>Description</label>
                        <textarea
                              className="input"
                              value={form.description}
                              onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />
                  </div>

                  <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                        <button type="submit" className="btn-primary">
                              {initial ? "Update" : "Save"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={onCancel}>
                              Cancel
                        </button>
                  </div>
            </form>
      );
}

export default ProductEditor;