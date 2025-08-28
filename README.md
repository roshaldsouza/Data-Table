 📊 React Data Table

A responsive, configurable data table built with **React + Vite** (TypeScript) and **Tailwind CSS**.  
Features include display, sorting, filtering, (optional) pagination, and bonus options like multi-column sorting and column visibility toggles.

---

## ✨ Features

- **Static JSON data** (≥ 50 rows) or **plug-in any free JSON API**
- **Configurable columns** (label, field, type, formatter, visibility)
- **Client-side sorting** (clickable headers, ascending/descending)
- **Filtering** (text input against a chosen column; extendable)
- **Optional pagination** (10 rows per page by default)
- **Responsive UI** with minimal Tailwind styling
- **Bonus (optional)**:
  - Multi-column sorting (hold `Shift` to add sort keys)
  - Toggle columns on/off
  - Advanced filters (date/number ranges)
  - Infinite scroll to fetch the next page

---

## 🧱 Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (or swap for Bootstrap if you prefer)
- ESLint + Prettier (optional)

---

## 🚀 Quick Start

```bash
# 1) Create the app (if not already)
npm create vite@latest react-data-table -- --template react-ts
cd react-data-table

# 2) Install deps
npm i
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 3) Configure Tailwind (tailwind.config.js)
# content: ["./index.html", "./src/**/*.{ts,tsx}"]

# 4) Add Tailwind to src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

# 5) Add the table component + data files (see structure below)

# 6) Start dev server
npm run dev
📁 Project Structure (suggested)
pgsql
Copy
Edit
src/
  components/
    DataTable/
      DataTable.tsx
      useSort.ts
      useFilter.ts
      usePagination.ts
      types.ts
  data/
    rows.json           # static sample data (≥ 50 rows)
  config/
    columns.ts          # column configuration
    filters.ts          # optional: advanced filter config
  pages/
    Home.tsx
  App.tsx
  main.tsx
  index.css
🧩 Data & Column Configuration
Data (example: src/data/rows.json)
json
Copy
Edit
[
  {
    "id": 1,
    "name": "Ava Wilson",
    "date": "2024-09-13",
    "status": "Active",
    "amount": 129.5
  }
  // ... at least 50 entries
]
You can replace with any free JSON API. For development without CORS hassles, either:

Download the API response into rows.json, or

Proxy the API via Vite (configure vite.config.ts server.proxy).

Columns (example: src/config/columns.ts)
ts
Copy
Edit
import { ColumnDef } from "@/components/DataTable/types";

export const columns: ColumnDef[] = [
  { key: "id",    header: "ID",     type: "number", sortable: true, visible: true, width: "6rem" },
  { key: "name",  header: "Name",   type: "text",   sortable: true, visible: true },
  { key: "date",  header: "Date",   type: "date",   sortable: true, visible: true,
    format: (v) => new Date(v).toLocaleDateString()
  },
  { key: "status", header: "Status", type: "badge", sortable: true, visible: true,
    renderBadge: (v) => ({ text: v, tone: v === "Active" ? "green" : "gray" })
  },
  { key: "amount", header: "Amount", type: "currency", sortable: true, visible: true,
    format: (v) => Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(v)
  }
];
ColumnDef fields (typical):

key: field name in your data

header: column label

type: "text" | "number" | "date" | "badge" | "currency" (extendable)

sortable: enable header click sorting

visible: toggle display

width: optional fixed width (e.g., "8rem")

format(value): value formatter

renderBadge(value): custom UI metadata for badges

