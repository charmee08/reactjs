// src/pages/Dashboard.js
import React, { useState, useEffect } from "react";
import StockTable from "../components/StockTable";
import StockForm from "../components/StockForm";
import Filters from "../components/Filters";
import { getStocks, addStock, updateStock, deleteStock } from "../utils/api";
import { exportToCSV } from "../utils/exportCSV";
import "./Dashboard.css";

// Component Tree: Dashboard → StockTable → (uses Filters above)
// This page handles all CRUD operations using useEffect for data fetching

function Dashboard() {
  const [stocks, setStocks]         = useState([]);      // All stock records
  const [loading, setLoading]       = useState(true);    // API loading state
  const [showForm, setShowForm]     = useState(false);   // Modal visibility
  const [editData, setEditData]     = useState(null);    // Stock being edited
  const [filters, setFilters]       = useState({
    search: "",
    category: "All",
    status: "All",
    sortBy: "name",
    sortOrder: "asc",
  });

  // ─── useEffect: Fetch stocks on mount (GET /stocks) ───────────────────────
  useEffect(() => {
    fetchStocks();
  }, []);

  const fetchStocks = async () => {
    setLoading(true);
    const data = await getStocks();
    setStocks(data);
    setLoading(false);
  };

  // ─── ADD stock (POST /stock) ───────────────────────────────────────────────
  const handleAdd = async (formData) => {
    const newStock = await addStock(formData);
    setStocks((prev) => [...prev, newStock]);
    setShowForm(false);
  };

  // ─── EDIT stock (PUT /stock/:id) ──────────────────────────────────────────
  const handleEdit = async (formData) => {
    const updated = await updateStock(editData.id, formData);
    setStocks((prev) => prev.map((s) => (s.id === editData.id ? updated : s)));
    setEditData(null);
    setShowForm(false);
  };

  // ─── DELETE stock ─────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this stock?")) return;
    await deleteStock(id);
    setStocks((prev) => prev.filter((s) => s.id !== id));
  };

  // ─── Open form for adding ─────────────────────────────────────────────────
  const openAddForm = () => {
    setEditData(null);
    setShowForm(true);
  };

  // ─── Open form for editing ────────────────────────────────────────────────
  const openEditForm = (stock) => {
    setEditData(stock);
    setShowForm(true);
  };

  // ─── Filtering & Sorting logic ────────────────────────────────────────────
  const filteredStocks = stocks
    .filter((s) => {
      const matchSearch   = s.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchCategory = filters.category === "All" || s.category === filters.category;
      const matchStatus   = filters.status === "All" || s.status === filters.status;
      return matchSearch && matchCategory && matchStatus;
    })
    .sort((a, b) => {
      const val1 = typeof a[filters.sortBy] === "string"
        ? a[filters.sortBy].toLowerCase()
        : a[filters.sortBy];
      const val2 = typeof b[filters.sortBy] === "string"
        ? b[filters.sortBy].toLowerCase()
        : b[filters.sortBy];
      if (val1 < val2) return filters.sortOrder === "asc" ? -1 : 1;
      if (val1 > val2) return filters.sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  // ─── Summary counts ───────────────────────────────────────────────────────
  const totalItems    = stocks.length;
  const inStock       = stocks.filter((s) => s.status === "In Stock").length;
  const lowStock      = stocks.filter((s) => s.status === "Low Stock").length;
  const outOfStock    = stocks.filter((s) => s.status === "Out of Stock").length;
  const totalValue    = stocks.reduce((sum, s) => sum + s.price * s.quantity, 0);

  return (
    <div className="dashboard">
      {/* ── Summary Cards ─────────────────────────────── */}
      <div className="summary-cards">
        <div className="card card-blue">
          <div className="card-label">Total Products</div>
          <div className="card-value">{totalItems}</div>
        </div>
        <div className="card card-green">
          <div className="card-label">In Stock</div>
          <div className="card-value">{inStock}</div>
        </div>
        <div className="card card-yellow">
          <div className="card-label">Low Stock</div>
          <div className="card-value">{lowStock}</div>
        </div>
        <div className="card card-red">
          <div className="card-label">Out of Stock</div>
          <div className="card-value">{outOfStock}</div>
        </div>
        <div className="card card-purple">
          <div className="card-label">Total Value</div>
          <div className="card-value">₹{totalValue.toLocaleString("en-IN")}</div>
        </div>
      </div>

      {/* ── Toolbar ───────────────────────────────────── */}
      <div className="toolbar">
        <h2 className="section-title">Stock Records ({filteredStocks.length})</h2>
        <div className="toolbar-actions">
          <button onClick={() => exportToCSV(filteredStocks)} className="btn-export">
            ⬇️ Export CSV
          </button>
          <button onClick={openAddForm} className="btn-add">
            ➕ Add Stock
          </button>
        </div>
      </div>

      {/* ── Filters ──────────────────────────────────── */}
      <Filters filters={filters} onFilterChange={setFilters} />

      {/* ── Stock Table ──────────────────────────────── */}
      <StockTable
        stocks={filteredStocks}
        onEdit={openEditForm}
        onDelete={handleDelete}
        loading={loading}
      />

      {/* ── Add / Edit Modal ─────────────────────────── */}
      {showForm && (
        <StockForm
          onSubmit={editData ? handleEdit : handleAdd}
          editData={editData}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;
