// src/App.js
// Root component — handles navigation between Dashboard and Reports
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard"); // "dashboard" | "reports"

  return (
    <div className="app">
      {/* Global Navigation Bar */}
      <Navbar activePage={activePage} onNavigate={setActivePage} />

      {/* Page Routing */}
      <main className="app-main">
        {activePage === "dashboard" && <Dashboard />}
        {activePage === "reports"   && <Reports />}
      </main>
    </div>
  );
}

export default App;
