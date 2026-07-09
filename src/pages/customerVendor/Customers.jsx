import React, { useState } from "react";
import { useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import { CUSTOMERS } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";

export default function Customers() {
  const { tokens, accentHex } = useOutletContext();
  const [rows, setRows] = useState(CUSTOMERS);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", area: "", limit: "" });
  const inputStyle = { background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    setRows((prev) => [{ id: `CUS-${String(prev.length + 1).padStart(3, "0")}`, due: 0, ...form, limit: Number(form.limit) || 0 }, ...prev]);
    setOpen(false);
    setForm({ name: "", phone: "", area: "", limit: "" });
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Customer" },
    { key: "phone", label: "Phone" },
    { key: "area", label: "Area" },
    { key: "limit", label: "Credit Limit", align: "right", render: (r) => r.limit.toLocaleString("en-BD") },
    { key: "due", label: "Due", align: "right", render: (r) => (
        <span style={{ color: r.due > 0 ? "#D9607A" : "#3FAE72" }}>{r.due.toLocaleString("en-BD")}</span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Customer (Debtors)"
        subtitle="সকল গ্রাহকের তালিকা ও বকেয়ার হিসাব।"
        tokens={tokens}
        action={
          <button onClick={() => setOpen(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
            <Plus size={14} /> Add Customer
          </button>
        }
      />
      <DataTable columns={columns} rows={rows} tokens={tokens} accentHex={accentHex} />

      <Modal open={open} onClose={() => setOpen(false)} title="Add Customer" tokens={tokens}>
        <form onSubmit={submit} className="space-y-3">
          <input placeholder="Name" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Phone" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Area" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
          <input type="number" placeholder="Credit limit" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.limit} onChange={(e) => setForm({ ...form, limit: e.target.value })} />
          <button className="w-full py-2.5 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>Save</button>
        </form>
      </Modal>
    </div>
  );
}
