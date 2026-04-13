// src/utils/exportCSV.js
// Bonus Feature: Export stock data as CSV file

export const exportToCSV = (data, filename = "stocks.csv") => {
  const headers = ["ID", "Name", "Category", "Quantity", "Price (₹)", "Status", "Last Updated"];

  const rows = data.map((item) => [
    item.id,
    item.name,
    item.category,
    item.quantity,
    item.price,
    item.status,
    item.lastUpdated,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
};
