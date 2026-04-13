// src/components/StockTable.js
import React from "react";
import "./StockTable.css";

// Props:
// - stocks: array of stock objects (already filtered & sorted by Dashboard)
// - onEdit: function(stock) → opens edit form
// - onDelete: function(id) → deletes the stock
// - loading: boolean

function StockTable({ stocks, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="table-loading">⏳ Loading stocks...</div>;
  }

  if (stocks.length === 0) {
    return <div className="table-empty">📭 No stock records found. Try adjusting filters.</div>;
  }

  const getStatusClass = (status) => {
    if (status === "In Stock") return "badge badge-in";
    if (status === "Low Stock") return "badge badge-low";
    return "badge badge-out";
  };

  return (
    <div className="table-wrapper">
      <table className="stock-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price (₹)</th>
            <th>Status</th>
            <th>Last Updated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock, index) => (
            <tr key={stock.id} className="table-row">
              <td className="td-index">{index + 1}</td>
              <td className="td-name">{stock.name}</td>
              <td>
                <span className="category-tag">{stock.category}</span>
              </td>
              <td className={stock.quantity === 0 ? "qty-zero" : ""}>
                {stock.quantity}
              </td>
              <td>₹{stock.price.toLocaleString("en-IN")}</td>
              <td>
                <span className={getStatusClass(stock.status)}>{stock.status}</span>
              </td>
              <td className="td-date">{stock.lastUpdated}</td>
              <td className="td-actions">
                <button
                  onClick={() => onEdit(stock)}
                  className="action-btn edit-btn"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => onDelete(stock.id)}
                  className="action-btn delete-btn"
                  title="Delete"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StockTable;
