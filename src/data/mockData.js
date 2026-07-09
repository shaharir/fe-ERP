export const MILLS = [
  "Mill A — Kiln Line",
  "Mill B — Grinding Unit",
  "Mill C — Packing Line",
];

export const SHIFTS = ["Morning (6–2)", "Evening (2–10)", "Night (10–6)"];

export const WEEKLY_TREND = [
  { day: "Sat", output: 420 },
  { day: "Sun", output: 512 },
  { day: "Mon", output: 468 },
  { day: "Tue", output: 590 },
  { day: "Wed", output: 545 },
  { day: "Thu", output: 610 },
  { day: "Fri", output: 388 },
];

export const MILL_SHARE = [
  { mill: "Mill A", tons: 1240 },
  { mill: "Mill B", tons: 980 },
  { mill: "Mill C", tons: 760 },
];

export const BRANCHES = [
  "RICE SHOP ERP — Dhaka",
  "Mymensingh Branch",
  "Rajshahi Branch",
];

export const CHART_OF_ACCOUNTS = [
  { code: "1001", name: "Cash in Hand", type: "Asset", balance: 452300 },
  { code: "1002", name: "Bank — Dutch Bangla", type: "Asset", balance: 1284500 },
  { code: "1101", name: "Accounts Receivable", type: "Asset", balance: 318200 },
  { code: "1201", name: "Inventory — Finished Goods", type: "Asset", balance: 962000 },
  { code: "2001", name: "Accounts Payable", type: "Liability", balance: 214600 },
  { code: "2101", name: "VAT Payable", type: "Liability", balance: 38250 },
  { code: "3001", name: "Owner's Capital", type: "Equity", balance: 2000000 },
  { code: "4001", name: "Sales Revenue", type: "Income", balance: 1856400 },
  { code: "5001", name: "Purchase Expense", type: "Expense", balance: 987600 },
  { code: "5002", name: "Shipping Cost", type: "Expense", balance: 24800 },
];

export const CUSTOMERS = [
  { id: "CUS-001", name: "Rafiq Traders", phone: "01711-000111", area: "Mirpur, Dhaka", due: 24500, limit: 100000 },
  { id: "CUS-002", name: "Shopno Bazar", phone: "01822-334455", area: "Savar", due: 0, limit: 50000 },
  { id: "CUS-003", name: "Karim General Store", phone: "01911-556677", area: "Gazipur", due: 8600, limit: 30000 },
  { id: "CUS-004", name: "Meghna Retail", phone: "01611-778899", area: "Narayanganj", due: 15200, limit: 75000 },
  { id: "CUS-005", name: "Farida Enterprise", phone: "01511-223344", area: "Uttara, Dhaka", due: 3200, limit: 20000 },
];

export const SUPPLIERS = [
  { id: "SUP-001", name: "Padma Rice Mills", phone: "01911-000222", area: "Kushtia", due: 65200 },
  { id: "SUP-002", name: "Jamuna Agro Ltd.", phone: "01722-445566", area: "Bogura", due: 0 },
  { id: "SUP-003", name: "Sonar Bangla Suppliers", phone: "01633-889900", area: "Naogaon", due: 18400 },
];

export const PRODUCTS = [
  { id: "PRD-001", name: "Miniket Rice (50kg)", category: "Rice", stock: 320, unit: "Bag", price: 3200, cost: 2950 },
  { id: "PRD-002", name: "Nazirshail Rice (50kg)", category: "Rice", stock: 210, unit: "Bag", price: 3450, cost: 3150 },
  { id: "PRD-003", name: "Chinigura Rice (25kg)", category: "Rice", stock: 90, unit: "Bag", price: 2100, cost: 1900 },
  { id: "PRD-004", name: "Rice Bran Oil (5L)", category: "Byproduct", stock: 145, unit: "Ctn", price: 950, cost: 820 },
  { id: "PRD-005", name: "Broken Rice (Chal Kura)", category: "Byproduct", stock: 260, unit: "Bag", price: 1350, cost: 1150 },
];

export const WAREHOUSES = [
  { id: "WH-01", name: "Main Warehouse — Dhaka", products: 5, qty: 1025 },
  { id: "WH-02", name: "Mill Godown — Kushtia", products: 3, qty: 640 },
];

export const TRANSACTIONS = [
  { id: "TXN-3001", date: "2026-07-06", type: "Bank Payment", party: "Padma Rice Mills", amount: -45000, mode: "Bank" },
  { id: "TXN-3002", date: "2026-07-06", type: "Cash Receipt", party: "Rafiq Traders", amount: 18000, mode: "Cash" },
  { id: "TXN-3003", date: "2026-07-05", type: "Company Payment", party: "Office Rent", amount: -25000, mode: "Bank" },
  { id: "TXN-3004", date: "2026-07-05", type: "Credit Money Receipt", party: "Karim General Store", amount: 8600, mode: "Cash" },
  { id: "TXN-3005", date: "2026-07-04", type: "Other Payment", party: "Utility Bill", amount: -4200, mode: "Cash" },
];

export const PURCHASE_INVOICES = [
  { id: "PINV-501", date: "2026-07-06", supplier: "Padma Rice Mills", qty: 200, amount: 590000, status: "Due" },
  { id: "PINV-502", date: "2026-07-04", supplier: "Jamuna Agro Ltd.", qty: 120, amount: 372000, status: "Paid" },
  { id: "PINV-503", date: "2026-07-02", supplier: "Sonar Bangla Suppliers", qty: 80, amount: 184000, status: "Due" },
];

export const SALES_INVOICES = [
  {
    id: "SINV-1201",
    date: "2026-07-06",
    customer: "Rafiq Traders",
    phone: "01711-000111",
    address: "Mirpur, Dhaka",
    type: "Credit Sale",
    status: "Due",
    templateId: null,
    items: [
      { name: "Miniket Rice (50kg)", qty: 10, price: 3200 },
      { name: "Rice Bran Oil (5L)", qty: 5, price: 950 },
    ],
    discount: 500,
    shipping: 300,
    paid: 20000,
  },
  {
    id: "SINV-1202",
    date: "2026-07-06",
    customer: "Shopno Bazar",
    phone: "01822-334455",
    address: "Savar",
    type: "Retail Sale",
    status: "Paid",
    templateId: null,
    items: [
      { name: "Nazirshail Rice (50kg)", qty: 6, price: 3450 },
      { name: "Broken Rice (Chal Kura)", qty: 8, price: 1350 },
    ],
    discount: 0,
    shipping: 0,
    paid: 31500,
  },
  {
    id: "SINV-1203",
    date: "2026-07-05",
    customer: "Karim General Store",
    phone: "01911-556677",
    address: "Gazipur",
    type: "Credit Sale",
    status: "Due",
    templateId: null,
    items: [
      { name: "Chinigura Rice (25kg)", qty: 12, price: 2100 },
    ],
    discount: 200,
    shipping: 150,
    paid: 10000,
  },
];

export const ORDERS = [
  { id: "ORD-901", date: "2026-07-06", customer: "Rafiq Traders", items: 3, amount: 34500, status: "Pending" },
  { id: "ORD-902", date: "2026-07-06", customer: "Meghna Retail", items: 2, amount: 15200, status: "Approved" },
  { id: "ORD-903", date: "2026-07-05", customer: "Farida Enterprise", items: 1, amount: 3200, status: "Delivered" },
];

export const BRANCH_REPORT_SAMPLE = {
  branch: "RICE SHOP ERP",
  phone: "01869000004",
  address: "Dhaka, Bangladesh-1349",
  sale: [
    { label: "Retail Sales", sign: "+", invoiceQty: 4, productQty: 24, amount: 76900 },
    { label: "Credit Sales", sign: "+", invoiceQty: 2, productQty: 22, amount: 91600 },
    { label: "Product Discount", sign: "-", invoiceQty: 0, productQty: 0, amount: 700 },
    { label: "Shipping Cost", sign: "+", invoiceQty: 0, productQty: 0, amount: 300 },
    { label: "Invoice Discount", sign: "-", invoiceQty: 0, productQty: 0, amount: 200 },
  ],
  salesReturn: { invoiceQty: 0, productQty: 0, amount: 0 },
  purchase: [
    { label: "Purchase", invoiceQty: 1, productQty: 200, amount: 590000 },
    { label: "Product Discount (%)", invoiceQty: 0, productQty: 0, amount: 0 },
    { label: "Purchase Return", invoiceQty: 0, productQty: 0, amount: 0 },
  ],
  payment: [
    { label: "Company Payment", amount: 25000 },
    { label: "Bank Payment", amount: 45000 },
    { label: "Other Payment", amount: 4200 },
  ],
  received: [
    { label: "Retail Sale Payment", qty: 0, amount: 76900 },
    { label: "Credit Invoice Receipt", qty: 0, amount: 20000 },
    { label: "Credit Money Receipt", qty: 0, amount: 8600 },
  ],
  stockSummary: [
    { label: "Opening Stock", qty: 1025, amount: 3120000 },
    { label: "Stock Transfer In", qty: 0, amount: 0 },
    { label: "New Purchase", qty: 200, amount: 590000 },
    { label: "Purchase Return", qty: 0, amount: 0 },
    { label: "Total Stock", qty: 1225, amount: 3710000 },
    { label: "Total Sale", qty: 46, amount: 168500 },
    { label: "Sales Return", qty: 0, amount: 0, sign: "+" },
    { label: "Total Transfer (Only View)", qty: 0, amount: 0 },
  ],
  lastCurrentStock: { qty: 1179, amount: 3541500 },
  profit: [
    { label: "Total Cash Sale Profit/Loss", amount: 12400 },
    { label: "Total Credit Sale Profit/Loss", amount: 15600 },
    { label: "Total Installment Sale Profit/Loss", amount: 0 },
  ],
};

export const SEED_ENTRIES = [
  {
    id: "PE-1042",
    date: "2026-07-05",
    mill: "Mill A — Kiln Line",
    shift: "Morning (6–2)",
    operator: "Rafiul Islam",
    qty: 182,
  },
  {
    id: "PE-1041",
    date: "2026-07-04",
    mill: "Mill B — Grinding Unit",
    shift: "Evening (2–10)",
    operator: "Shirin Akter",
    qty: 154,
  },
  {
    id: "PE-1040",
    date: "2026-07-04",
    mill: "Mill C — Packing Line",
    shift: "Night (10–6)",
    operator: "Kamal Hossain",
    qty: 96,
  },
  {
    id: "PE-1039",
    date: "2026-07-03",
    mill: "Mill A — Kiln Line",
    shift: "Evening (2–10)",
    operator: "Rafiul Islam",
    qty: 175,
  },
  {
    id: "PE-1038",
    date: "2026-07-03",
    mill: "Mill B — Grinding Unit",
    shift: "Morning (6–2)",
    operator: "Nasrin Sultana",
    qty: 168,
  },
];
