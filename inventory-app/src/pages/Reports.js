// src/pages/Reports.js
// Bonus Feature: Graphical Reports using Recharts
import React, { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { getStocks } from "../utils/api";
import { exportToCSV } from "../utils/exportCSV";
import "./Reports.css";

const PIE_COLORS = ["#3b82f6", "#f59e0b", "#ef4444", "#22c55e", "#8b5cf6"];

function Reports() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect: Load stocks from API when Reports page mounts
  useEffect(() => {
    getStocks().then((data) => {
      setStocks(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="report-loading">⏳ Loading reports...</div>;

  // ── Chart Data Preparation ──────────────────────────────────────────────

  // Bar chart: Quantity per product
  const barData = stocks.map((s) => ({ name: s.name.split(" ").slice(0, 2).join(" "), qty: s.quantity }));

  // Pie chart: Count per category
  const categoryCount = stocks.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + 1;
    return acc;
  }, {});
  const pieData = Object.entries(categoryCount).map(([name, value]) => ({ name, value }));

  // Status breakdown
  const inStock    = stocks.filter((s) => s.status === "In Stock").length;
  const lowStock   = stocks.filter((s) => s.status === "Low Stock").length;
  const outOfStock = stocks.filter((s) => s.status === "Out of Stock").length;
  const statusData = [
    { name: "In Stock",     value: inStock    },
    { name: "Low Stock",    value: lowStock   },
    { name: "Out of Stock", value: outOfStock },
  ];
  const STATUS_COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

  // Total inventory value per category
  const categoryValue = stocks.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + s.price * s.quantity;
    return acc;
  }, {});
  const valueData = Object.entries(categoryValue).map(([name, value]) => ({ name, value }));

  const totalValue = stocks.reduce((sum, s) => sum + s.price * s.quantity, 0);

  return (
    <div className="reports">
      <div className="report-header">
        <h2 className="report-title">📊 Inventory Reports</h2>
        <button onClick={() => exportToCSV(stocks, "full-inventory-report.csv")} className="btn-export-report">
          ⬇️ Export Full CSV
        </button>
      </div>

      {/* ── KPI Strip ─────────────────────────────────────── */}
      <div className="kpi-strip">
        <div className="kpi"><span>Total SKUs</span><strong>{stocks.length}</strong></div>
        <div className="kpi"><span>Total Stock Value</span><strong>₹{totalValue.toLocaleString("en-IN")}</strong></div>
        <div className="kpi"><span>In Stock</span><strong style={{color:"#16a34a"}}>{inStock}</strong></div>
        <div className="kpi"><span>Low Stock</span><strong style={{color:"#d97706"}}>{lowStock}</strong></div>
        <div className="kpi"><span>Out of Stock</span><strong style={{color:"#dc2626"}}>{outOfStock}</strong></div>
      </div>

      {/* ── Charts Grid ──────────────────────────────────── */}
      <div className="charts-grid">

        {/* Bar Chart: Stock Quantity per Product */}
        <div className="chart-card">
          <h3>Stock Quantity per Product</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ top: 10, right: 20, bottom: 40, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="qty" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart: Category Distribution */}
        <div className="chart-card">
          <h3>Category Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {pieData.map((_, idx) => (
                  <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart: Status Breakdown */}
        <div className="chart-card">
          <h3>Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {statusData.map((_, idx) => (
                  <Cell key={idx} fill={STATUS_COLORS[idx]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart: Value per Category */}
        <div className="chart-card">
          <h3>Inventory Value per Category (₹)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={valueData} margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
              <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ── Detailed Table ────────────────────────────────── */}
      <div className="report-table-section">
        <h3>Full Stock Summary</h3>
        <div className="report-table-wrapper">
          <table className="report-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Price (₹)</th>
                <th>Total Value (₹)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.category}</td>
                  <td>{s.quantity}</td>
                  <td>{s.price.toLocaleString("en-IN")}</td>
                  <td>{(s.price * s.quantity).toLocaleString("en-IN")}</td>
                  <td>
                    <span className={
                      s.status === "In Stock" ? "r-badge-in" :
                      s.status === "Low Stock" ? "r-badge-low" : "r-badge-out"
                    }>{s.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
