import React from "react";

     function ProductCards({ data = [], onEdit, onDelete }) {
      if (!data.length) {
            return <p style={{ marginTop: 20 }}>No products found.</p>;
      }

      return (
            <div
                  style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                        gap: "16px",
                        marginTop: "20px",
                  }}
            >
                  {data.map((p) => (
                        <div
                              key={p.id}
                              style={{
                                    border: "1px solid #ddd",
                                    padding: "16px",
                                    borderRadius: "8px",
                                    background: "white",
                              }}
                        >
                              <h3>{p.name}</h3>
                              <p><strong>Price:</strong> ₹{p.price}</p>
                              <p><strong>Category:</strong> {p.category}</p>
                              <p><strong>Stock:</strong> {p.stock}</p>

                              {p.description && (
                                    <p style={{ marginTop: 10 }}>
                                          <strong>Description:</strong> {p.description}
                                    </p>
                              )}

                              <div style={{ marginTop: 10, display: "flex", gap: "10px" }}>
                                    <button onClick={() => onEdit(p)}>Edit</button>
                                    <button onClick={() => onDelete(p.id)} style={{ background: "red", color: "white" }}>
                                          Delete
                                    </button>
                              </div>
                        </div>
                  ))}
            </div>
      );
}


export default ProductCards;