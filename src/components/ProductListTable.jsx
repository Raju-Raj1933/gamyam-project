import React from 'react'


function ProductListTable({ products, onEdit, onDelete }) {
      return (
            <table className="table">
                  <thead>
                        <tr>
                              <th>Name</th>
                              <th>Category</th>
                              <th>Price</th>
                              <th>Stock</th>
                              <th>Actions</th>
                        </tr>
                  </thead>
                  <tbody>
                        {products.map(p => (
                              <tr key={p.id}>
                                    <td>{p.name}</td>
                                    <td>{p.category}</td>
                                    <td>₹{p.price}</td>
                                    <td>{p.stock ?? 0}</td>
                                    <td>
                                          <button className="btn-muted" onClick={() => onEdit(p)}>Edit</button>
                                          <button style={{ marginLeft: 8 }} className="btn-muted" onClick={() => onDelete(p.id)}>Delete</button>
                                    </td>
                              </tr>
                        ))}
                  </tbody>
            </table>
      )
}

export default ProductListTable;