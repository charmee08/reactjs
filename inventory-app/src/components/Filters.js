// src/components/Filters.js
import React from "react";
import { categories } from "../data/mockData";
import "./Filters.css";

// Props:
// - filters: { search, category, status, sortBy, sortOrder }
// - onFilterChange: function to update filters in parent

function Filters({ filters, onFilterChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const handleReset = () => {
    onFilterChange({
      search: "",
      category: "All",
      status: "All",
      sortBy: "name",
      sortOrder: "asc",
    });
  };

  return (
    <div className="filters-container">
      {/* Search Bar */}
      <input
        type="text"
        name="search"
        placeholder="🔍 Search by name..."
        value={filters.search}
        onChange={handleChange}
        className="filter-input search-input"
      />

      {/* Category Dropdown */}
      <select name="category" value={filters.category} onChange={handleChange} className="filter-input">
        <option value="All">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Status Dropdown */}
      <select name="status" value={filters.status} onChange={handleChange} className="filter-input">
        <option value="All">All Status</option>
        <option value="In Stock">In Stock</option>
        <option value="Low Stock">Low Stock</option>
        <option value="Out of Stock">Out of Stock</option>
      </select>

      {/* Sort By */}
      <select name="sortBy" value={filters.sortBy} onChange={handleChange} className="filter-input">
        <option value="name">Sort: Name</option>
        <option value="quantity">Sort: Quantity</option>
        <option value="price">Sort: Price</option>
        <option value="lastUpdated">Sort: Date</option>
      </select>

      {/* Sort Order */}
      <select name="sortOrder" value={filters.sortOrder} onChange={handleChange} className="filter-input">
        <option value="asc">↑ Ascending</option>
        <option value="desc">↓ Descending</option>
      </select>

      {/* Reset Button */}
      <button onClick={handleReset} className="reset-btn">Reset</button>
    </div>
  );
}

export default Filters;
