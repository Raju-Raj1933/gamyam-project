import React from 'react'


 function Header({ onAdd }) {
      return (
            <div className="header container">
                  <h1>Products — Gamyam Assignment</h1>
                  <div className="controls">
                        <button className="button" onClick={onAdd}>+ Add Product</button>
                  </div>
            </div>
      )
}

export default Header;