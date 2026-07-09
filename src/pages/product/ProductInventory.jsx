import React, { useState } from "react";
import { useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import { PRODUCTS, WAREHOUSES } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";

export default function ProductInventory() {
  const { tokens, accentHex } = useOutletContext();
  const [rows, setRows] = useState(PRODUCTS);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Rice", unit: "Bag", stock: "", price: "", cost: "" });
  const inputStyle = { background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    setRows((prev) => [
      { id: `PRD-${String(prev.length + 1).padStart(3, "0")}`, ...form, stock: Number(form.stock) || 0, price: Number(form.price) || 0, cost: Number(form.cost) || 0 },
      ...prev,
    ]);
    setOpen(false);
    setForm({ name: "", category: "Rice", unit: "Bag", stock: "", price: "", cost: "" });
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Product" },
    { key: "category", label: "Category" },
    { key: "stock", label: "Stock", align: "right" },
    { key: "unit", label: "Unit" },
    { key: "cost", label: "Cost", align: "right", render: (r) => r.cost.toLocaleString("en-BD") },
    { key: "price", label: "Sale Price", align: "right", render: (r) => r.price.toLocaleString("en-BD") },
  ];

  const whColumns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Warehouse" },
    { key: "products", label: "Products", align: "right" },
    { key: "qty", label: "Total Qty", align: "right" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product / Inventory"
        subtitle="সকল পণ্যের স্টক ও দাম।"
        tokens={tokens}
        action={
          <button onClick={() => setOpen(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
            <Plus size={14} /> Add Product
          </button>
        }
      />
      <DataTable columns={columns} rows={rows} tokens={tokens} accentHex={accentHex} />

      <div>
        <h3 className="f-display text-sm font-semibold mb-2" style={{ color: tokens.text }}>Warehouses</h3>
        <DataTable columns={whColumns} rows={WAREHOUSES} tokens={tokens} accentHex={accentHex} searchable={false} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Product" tokens={tokens}>
        <form onSubmit={submit} className="space-y-3">
          <input placeholder="Product name" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <input placeholder="Category" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <input placeholder="Unit" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <input type="number" placeholder="Stock" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            <input type="number" placeholder="Cost" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
            <input type="number" placeholder="Price" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <button className="w-full py-2.5 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>Save</button>
        </form>
      </Modal>
    </div>
  );
}
