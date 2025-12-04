import React, { useState, useMemo } from "react";
import debounce from "./utils/debounce";
import ProductEditor from "./components/ProductEditor";
import ProductListTable from "./components/ProductListTable";
import "./App.css";
import ProductCards from "./components/ProductCard";

    function App() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);

  const debouncedSearch = useMemo(
    () => debounce((value) => setSearch(value), 500),
    []
  );

  function handleAddOrUpdate(p) {
    if (editing) {
      setProducts((prev) =>
        prev.map((item) => (item.id === p.id ? p : item))
      );
    } else {
      setProducts((prev) => [...prev, p]);
    }
    setEditing(null);
  }

  function handleDelete(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function handleSearch(e) {
    debouncedSearch(e.target.value);
  }

  const filtered = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const pagedData = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="container">
      <h1>Gamyam Product Management</h1>

      <input
        placeholder="Search products..."
        className="input"
        onChange={handleSearch}
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setView("list")}>List View</button>
        <button onClick={() => setView("card")}>Card View</button>
      </div>

      
      <ProductEditor
        initial={editing}
        onSave={handleAddOrUpdate}
        onCancel={() => setEditing(null)}
      />

      {view === "list" ? (
        <ProductListTable
          data={pagedData}
          onEdit={(p) => setEditing(p)}
          onDelete={handleDelete}
        />
      ) : (
        <ProductCards
          data={pagedData}
          onEdit={(p) => setEditing(p)}
          onDelete={handleDelete}
        />
      )}

     
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span>
          {page} / {totalPages || 1}
        </span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}


export default App;