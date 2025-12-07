import React from "react";

export default function ProductTable({ products = [], onEdit, onDelete }) {
      return (
            <div className="table-container">
            <table className="table" style={{ marginTop: 12 }}>
                  <thead>
                        <tr>
                              <th>Name</th>
                              <th className="small">Category</th>
                              <th>Price</th>
                              <th>Stock</th>
                              <th className="small">Created</th>
                              <th>Actions</th>
                        </tr>
                  </thead>
                  <tbody>
                        {products.length === 0 && (
                              <tr><td colSpan={6} style={{ padding: 20 }}>No products to show.</td></tr>
                        )}
                        {products.map(p => (
                              <tr key={p.id}>
                                    <td>
                                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                                          <div className="kv">{p.description}</div>
                                    </td>
                                    <td className="kv">{p.category}</td>
                                    <td>₹ {p.price.toLocaleString()}</td>
                                    <td>{p.stock}</td>
                                    <td className="kv">{new Date(p.createdAt || Date.now()).toLocaleDateString()}</td>
                                    <td>
                                          <div style={{ display: "flex", gap: 8 }}>
                                                <button className="btn" onClick={() => onEdit(p)}>Edit</button>
                                                <button className="btn" onClick={() => onDelete(p.id)}>Delete</button>
                                          </div>
                                    </td>
                              </tr>
                        ))}
                  </tbody>
            </table>
      </div>
           

      );
}
