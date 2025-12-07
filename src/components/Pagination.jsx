import React from "react";

export default function Pagination({ page, totalPages, onPageChange }) {
  const arr = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) arr.push(i);

  return (
    <div className="pagination">
      <button className="btn" disabled={page === 1} onClick={() => onPageChange(1)}>First</button>
      <button className="btn" disabled={page === 1} onClick={() => onPageChange(page - 1)}>Prev</button>

      {start > 1 && <div className="kv">...</div>}
      {arr.map(n => (
        <button key={n} className={`btn ${n === page ? "primary" : ""}`} onClick={() => onPageChange(n)}>{n}</button>
      ))}
      {end < totalPages && <div className="kv">...</div>}

      <button className="btn" disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
      <button className="btn" disabled={page === totalPages} onClick={() => onPageChange(totalPages)}>Last</button>
    </div>
  );
}
