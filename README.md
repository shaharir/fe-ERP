# FORGEDESK — Plant ERP Frontend

A premium, industrial-themed ERP frontend built with React + Vite + Tailwind CSS.

## Features

- **Login / Signup gate** — the app is locked behind an auth screen (mock, client-side only). Logging out returns you to the gate.
- **Sidebar navigation** with Dashboard, Production, Reports, and Settings.
- **Browser-style tabs** — clicking a sidebar item opens a tab at the top, just like a browser. Multiple tabs can be open at once and closed individually.
- **Topbar** with a search field, dark/light mode toggle, a 5-color accent picker (Amber, Teal, Indigo, Rose, Emerald), notifications, and a profile menu (Profile / Log out).
- **Dashboard** — gauge-style KPI cards (Utilization, Today's Output, Active Lines, Downtime), a weekly output trend chart, a per-mill bar chart, and a recent-activity feed — all readable at a glance.
- **Production** — a form to log new production entries (mill/line, shift, operator, quantity), with an instantly updated log table.
- **Reports** — a ledger-style table of all entries with a **Download PDF** button. It uses the browser's native print dialog (save as PDF) with a dedicated print-only layout styled like a ruled ledger sheet.
- **Settings** — theme and accent color can also be changed here.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  main.jsx              # React entry point
  App.jsx                # Root component: auth gate, layout, tab/module routing
  index.css              # Tailwind + fonts + print styles
  tokens.js               # Color tokens (light/dark/sidebar/accents)
  data/mockData.js        # Mock mills, shifts, and seed production entries
  components/
    AuthScreen.jsx        # Login / signup gate
    Sidebar.jsx           # Left navigation
    TopBar.jsx            # Search, theme, accent picker, profile menu
    TabBar.jsx             # Browser-style open tabs
    Gauge.jsx              # Radial KPI gauge used on the dashboard
  pages/
    Dashboard.jsx          # KPI gauges + charts + recent entries
    Production.jsx         # Entry form + log table
    Reports.jsx            # Ledger table + printable PDF view
    Settings.jsx           # Theme / accent settings
```

## Notes

- All data is currently mock/local `useState` — there is no backend or database yet. Refreshing the page resets it.
- Authentication is a UI-only mock (any email/password is accepted) — wire it up to a real API before using this in production.
- The "Download PDF" button uses `window.print()` with a dedicated print stylesheet (`.print-area` in `index.css`) rather than a PDF-generation library, so it works with zero extra dependencies — pick "Save as PDF" in the print dialog.
- To extend this into a fuller ERP, natural next modules would be: Inventory, Invoicing/Billing, HR/Attendance, and a real backend (auth, database, role-based permissions).
# fe-ERP
