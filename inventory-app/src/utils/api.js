// src/utils/api.js
// Simulates REST API calls (GET /stocks, POST /stock, PUT /stock/:id)
// Replace these with real fetch() calls when you have a backend

let stocksDB = JSON.parse(localStorage.getItem("stocks") || "null");

import { initialStocks } from "../data/mockData";

if (!stocksDB) {
  stocksDB = [...initialStocks];
  localStorage.setItem("stocks", JSON.stringify(stocksDB));
}

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// GET /stocks
export const getStocks = async () => {
  await delay(300);
  return JSON.parse(localStorage.getItem("stocks")) || [];
};

// POST /stock
export const addStock = async (stock) => {
  await delay(300);
  const stocks = JSON.parse(localStorage.getItem("stocks")) || [];
  const newStock = {
    ...stock,
    id: Date.now(),
    lastUpdated: new Date().toISOString().split("T")[0],
    status: stock.quantity === 0 ? "Out of Stock" : stock.quantity < 10 ? "Low Stock" : "In Stock",
  };
  stocks.push(newStock);
  localStorage.setItem("stocks", JSON.stringify(stocks));
  return newStock;
};

// PUT /stock/:id
export const updateStock = async (id, updatedData) => {
  await delay(300);
  let stocks = JSON.parse(localStorage.getItem("stocks")) || [];
  stocks = stocks.map((s) =>
    s.id === id
      ? {
          ...s,
          ...updatedData,
          lastUpdated: new Date().toISOString().split("T")[0],
          status:
            updatedData.quantity === 0
              ? "Out of Stock"
              : updatedData.quantity < 10
              ? "Low Stock"
              : "In Stock",
        }
      : s
  );
  localStorage.setItem("stocks", JSON.stringify(stocks));
  return stocks.find((s) => s.id === id);
};

// DELETE /stock/:id
export const deleteStock = async (id) => {
  await delay(300);
  let stocks = JSON.parse(localStorage.getItem("stocks")) || [];
  stocks = stocks.filter((s) => s.id !== id);
  localStorage.setItem("stocks", JSON.stringify(stocks));
  return true;
};

// Reset to initial data
export const resetStocks = async () => {
  localStorage.setItem("stocks", JSON.stringify(initialStocks));
  return initialStocks;
};
