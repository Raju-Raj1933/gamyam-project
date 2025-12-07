import React from "react";

export default function ProductCards({ products = [], onEdit, onDelete }) {
  return (
    <div style={{ marginTop:12 }}>
      <div className="card-grid">
        {products.length === 0 && <div style={{padding:20}}>No products to show.</div>}
        {products.map(p => (
          <div className="card" key={p.id}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div style={{fontWeight:700}}>{p.name}</div>
              <div className="kv">₹ {p.price.toLocaleString()}</div>
            </div>
            <div className="kv">{p.category} • Stock: {p.stock}</div>
            <div style={{flex:1}} className="kv">{p.description}</div>
            <div style={{display:"flex", justifyContent:"space-between", marginTop:8}}>
              <div className="kv">Added: {new Date(p.createdAt || Date.now()).toLocaleDateString()}</div>
              <div style={{display:"flex", gap:8}}>
                <button className="btn" onClick={()=>onEdit(p)}>Edit</button>
                <button className="btn" onClick={()=>onDelete(p.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
