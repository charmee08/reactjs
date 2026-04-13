// src/components/StockForm.js
import React, { useState, useEffect } from "react";
import { categories } from "../data/mockData";
import "./StockForm.css";

// Props:
// - onSubmit: function(formData) → called when form is saved
// - editData: object | null → if editing, prefills form
// - onClose: function → closes the modal

const emptyForm = {
  name: "",
  category: "Electronics",
  quantity: "",
  price: "",
};

function StockForm({ onSubmit, editData, onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // useEffect: prefill form when editData changes (CRUD - Update)
  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name,
        category: editData.category,
        quantity: editData.quantity,
        price: editData.price,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editData]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (form.quantity === "" || form.quantity < 0) newErrors.quantity = "Valid quantity required";
    if (form.price === "" || form.price <= 0) newErrors.price = "Valid price required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      ...form,
      quantity: parseInt(form.quantity),
      price: parseFloat(form.price),
    });
    setForm(emptyForm);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2 className="modal-title">{editData ? "✏️ Edit Stock" : "➕ Add New Stock"}</h2>

        <form onSubmit={handleSubmit} className="stock-form">
          {/* Name */}
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Laptop Dell XPS"
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              placeholder="e.g. 50"
              min="0"
              className={errors.quantity ? "input-error" : ""}
            />
            {errors.quantity && <span className="error-msg">{errors.quantity}</span>}
          </div>

          {/* Price */}
          <div className="form-group">
            <label>Price (₹)</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="e.g. 85000"
              min="0"
              step="0.01"
              className={errors.price ? "input-error" : ""}
            />
            {errors.price && <span className="error-msg">{errors.price}</span>}
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-cancel">Cancel</button>
            <button type="submit" className="btn-save">
              {editData ? "Update Stock" : "Add Stock"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StockForm;
