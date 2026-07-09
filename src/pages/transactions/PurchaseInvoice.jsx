import React, { useState } from "react";
import { useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import { PURCHASE_INVOICES, SUPPLIERS } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";

export default function PurchaseInvoice() {
  const { tokens, accentHex } = useOutletContext();
  const [rows, setRows] = useState(PURCHASE_INVOICES);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ supplier: SUPPLIERS[0].name, qty: "", amount: "" });
  const inputStyle = { background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text };

  const submit = (e) => {
    e.preventDefault();
    if (!form.qty || !form.amount) return;
    setRows((prev) => [
      { id: `PINV-${504 + prev.length}`, date: new Date().toISOString().slice(0, 10), supplier: form.supplier, qty: Number(form.qty), amount: Number(form.amount), status: "Due" },
      ...prev,
    ]);
    setOpen(false);
    setForm({ supplier: SUPPLIERS[0].name, qty: "", amount: "" });
  };

  const columns = [
    { key: "id", label: "Invoice No." },
    { key: "date", label: "Date" },
    { key: "supplier", label: "Supplier" },
    { key: "qty", label: "Qty", align: "right" },
    { key: "amount", label: "Amount", align: "right", render: (r) => r.amount.toLocaleString("en-BD") },
    {
      key: "status", label: "Status", render: (r) => (
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: r.status === "Paid" ? "#3FAE721F" : "#D9607A1F", color: r.status === "Paid" ? "#3FAE72" : "#D9607A" }}>
          {r.status}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Purchase Invoice"
        subtitle="সাপ্লায়ারদের কাছ থেকে ক্রয়ের হিসাব।"
        tokens={tokens}
        action={
          <button onClick={() => setOpen(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
            <Plus size={14} /> New Purchase
          </button>
        }
      />
      <DataTable columns={columns} rows={rows} tokens={tokens} accentHex={accentHex} />

      <Modal open={open} onClose={() => setOpen(false)} title="New Purchase Invoice" tokens={tokens}>
        <form onSubmit={submit} className="space-y-3">
          <select className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })}>
            {SUPPLIERS.map((s) => <option key={s.id}>{s.name}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input type="number" placeholder="Qty" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
            <input type="number" placeholder="Amount" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          </div>
          <button className="w-full py-2.5 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>Save</button>
        </form>
      </Modal>
    </div>
  );
}
