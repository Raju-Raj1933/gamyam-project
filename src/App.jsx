import React, { useEffect, useMemo, useState } from "react";
import productsData from "./data/products.json";
import ProductCards from "./components/ProductCards";
import Pagination from "./components/Pagination";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

function App() {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("table"); 
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const [page, setPage] = useState(1);
  const PAGE_SIZE = 8;

  useEffect(() => {
    setProducts(JSON.parse(JSON.stringify(productsData || [])));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 500);
    return () => clearTimeout(t);
  }, [query]);

  const filtered = useMemo(() => {
    if (!debouncedQuery) return products;
    const q = debouncedQuery.toLowerCase();
    return products.filter(p => p.name.toLowerCase().includes(q));
  }, [products, debouncedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  function addProduct(product) {
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = { ...product, id: newId };
    setProducts(prev => [newProduct, ...prev]);
    setPage(1);
  }

  function updateProduct(updated) {
    setProducts(prev => prev.map(p => (p.id === updated.id ? { ...p, ...updated } : p)));
    setEditingProduct(null);
  }

  function onEdit(product) {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onDelete(id) {
    if (!window.confirm("Delete this product?")) return;
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Product Dashboard</h1>
        <div className="controls">
          <input
            className="search"
            placeholder="Search products by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className={`btn ${view === "table" ? "" : "ghost"}`} onClick={() => setView("table")}>
            List
          </button>
          <button className={`btn ${view === "grid" ? "" : "ghost"}`} onClick={() => setView("grid")}>
            Card
          </button>
        </div>
      </div>

      <ProductForm
        onAdd={addProduct}
        onUpdate={updateProduct}
        editing={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      <div className="small">Showing {filtered.length} result(s) — page {page} of {totalPages}</div>
      {view === "table" ? (
        <ProductTable products={paginated} onEdit={onEdit} onDelete={onDelete} />
      ) : (
        <ProductCards products={paginated} onEdit={onEdit} onDelete={onDelete} />
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
      />
    </div>
  );
}

export default App;
