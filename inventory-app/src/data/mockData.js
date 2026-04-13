// src/data/mockData.js
// This simulates backend API responses

export const initialStocks = [
  { id: 1, name: "Laptop Dell XPS",    category: "Electronics", quantity: 45,  price: 85000, status: "In Stock",    lastUpdated: "2024-04-01" },
  { id: 2, name: "Office Chair",        category: "Furniture",   quantity: 12,  price: 8500,  status: "Low Stock",   lastUpdated: "2024-04-02" },
  { id: 3, name: "A4 Paper Ream",       category: "Stationery",  quantity: 200, price: 350,   status: "In Stock",    lastUpdated: "2024-04-03" },
  { id: 4, name: "USB-C Hub",           category: "Electronics", quantity: 3,   price: 2200,  status: "Low Stock",   lastUpdated: "2024-04-04" },
  { id: 5, name: "Whiteboard Marker",   category: "Stationery",  quantity: 0,   price: 80,    status: "Out of Stock",lastUpdated: "2024-04-05" },
  { id: 6, name: "Standing Desk",       category: "Furniture",   quantity: 7,   price: 22000, status: "In Stock",    lastUpdated: "2024-04-06" },
  { id: 7, name: "Wireless Mouse",      category: "Electronics", quantity: 30,  price: 1200,  status: "In Stock",    lastUpdated: "2024-04-07" },
  { id: 8, name: "Stapler",             category: "Stationery",  quantity: 5,   price: 250,   status: "Low Stock",   lastUpdated: "2024-04-08" },
];

export const categories = ["Electronics", "Furniture", "Stationery", "Other"];
