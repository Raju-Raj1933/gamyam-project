import React from 'react'


     function ItemsGrids({ products, onEdit, onDelete }) {
      return (
            <div className="card-grid">
                  {products.map(p => (
                        <div key={p.id} className="card">
                              <h3>{p.name}</h3>
                              <p style={{ color: '#6b7280' }}>{p.category}</p>
                              <p style={{ fontWeight: 700 }}>₹{p.price}</p>
                              <p>Stock: {p.stock ?? 0}</p>
                              <div style={{ marginTop: 8 }}>
                                    <button className="btn-muted" onClick={() => onEdit(p)}>Edit</button>
                                    <button style={{ marginLeft: 8 }} className="btn-muted" onClick={() => onDelete(p.id)}>Delete</button>
                              </div>
                        </div>
                  ))}
            </div>
      )
}

export default ItemsGrids;