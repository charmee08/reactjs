// src/components/Navbar.js
import React from "react";
import "./Navbar.css";

// Props:
// - activePage: "dashboard" | "reports"
// - onNavigate: function(page)

function Navbar({ activePage, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        📦 <span>StockPilot</span>
      </div>
      <div className="navbar-links">
        <button
          className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => onNavigate("dashboard")}
        >
          🏠 Dashboard
        </button>
        <button
          className={`nav-link ${activePage === "reports" ? "active" : ""}`}
          onClick={() => onNavigate("reports")}
        >
          📊 Reports
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
