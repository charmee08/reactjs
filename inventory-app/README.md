# 📦 StockPilot – Inventory & Stock Management

A ReactJS project for tracking stock entries, updates, and reports.

---

## 📁 Folder Structure

```
inventory-app/                   ← ROOT (project folder)
│
├── public/                      ← FOLDER
│   └── index.html               ← FILE  (HTML shell, has <div id="root">)
│
├── src/                         ← FOLDER (all React source code)
│   │
│   ├── data/                    ← FOLDER
│   │   └── mockData.js          ← FILE  (sample stocks + categories list)
│   │
│   ├── utils/                   ← FOLDER
│   │   ├── api.js               ← FILE  (GET/POST/PUT/DELETE using localStorage)
│   │   └── exportCSV.js         ← FILE  (Bonus: CSV download helper)
│   │
│   ├── components/              ← FOLDER (reusable UI pieces)
│   │   ├── Navbar.js            ← FILE  (top navigation bar)
│   │   ├── Navbar.css           ← FILE  (styles for Navbar)
│   │   ├── Filters.js           ← FILE  (search, category, status, sort controls)
│   │   ├── Filters.css          ← FILE  (styles for Filters)
│   │   ├── StockTable.js        ← FILE  (data table with edit/delete buttons)
│   │   ├── StockTable.css       ← FILE  (styles for StockTable)
│   │   ├── StockForm.js         ← FILE  (modal form for Add / Edit stock)
│   │   └── StockForm.css        ← FILE  (styles for StockForm)
│   │
│   ├── pages/                   ← FOLDER (full page views)
│   │   ├── Dashboard.js         ← FILE  (main CRUD page with summary cards)
│   │   ├── Dashboard.css        ← FILE  (styles for Dashboard)
│   │   ├── Reports.js           ← FILE  (Bonus: charts + full report table)
│   │   └── Reports.css          ← FILE  (styles for Reports)
│   │
│   ├── App.js                   ← FILE  (root component, page routing)
│   ├── App.css                  ← FILE  (global styles)
│   └── index.js                 ← FILE  (ReactDOM.render entry point)
│
├── package.json                 ← FILE  (project dependencies & scripts)
└── README.md                    ← FILE  (this file)
```

---

## 🗂️ Component Tree

```
App.js
 └── Navbar.js          (navigation: Dashboard ↔ Reports)
 └── Dashboard.js       (page)
      ├── Summary Cards (inline JSX)
      ├── Filters.js    (search, filter, sort)
      └── StockTable.js (data table)
           └── StockForm.js  (modal, shown on Add/Edit click)
 └── Reports.js         (page)
      ├── KPI Strip
      ├── BarChart (recharts)
      ├── PieChart × 2
      └── Full Summary Table
```

---

## 🔌 Simulated API Endpoints (in src/utils/api.js)

| Method | Endpoint        | Function      | Description           |
|--------|-----------------|---------------|-----------------------|
| GET    | /stocks         | getStocks()   | Fetch all stocks      |
| POST   | /stock          | addStock()    | Add new stock item    |
| PUT    | /stock/:id      | updateStock() | Edit existing stock   |
| DELETE | /stock/:id      | deleteStock() | Remove a stock item   |

> Data is stored in **localStorage** to simulate a backend.
> Replace with real `fetch()` calls when you connect a real API.

---

## ✅ Syllabus Features Covered

| Feature            | Where Used                                      |
|--------------------|-------------------------------------------------|
| CRUD Operations    | Dashboard.js → handleAdd, handleEdit, handleDelete |
| useEffect          | Dashboard.js (fetch on mount), Reports.js       |
| Data Tables        | StockTable.js                                   |
| Filtering          | Filters.js → search, category, status           |
| Sorting            | Filters.js → sortBy, sortOrder                  |
| Export CSV (Bonus) | utils/exportCSV.js                              |
| Graphical Reports  | Reports.js → BarChart, PieChart (recharts)      |

---

## 🚀 How to Run

```bash
cd inventory-app
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deployment

```bash
npm run build
```
Upload the `build/` folder to **Netlify**, **Vercel**, or **GitHub Pages**.
