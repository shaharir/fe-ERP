import React, { useState } from "react";
import { useOutletContext, useNavigate, Link } from "react-router-dom";
import { Plus, Eye, Paintbrush } from "lucide-react";
import { SALES_INVOICES } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";
import Modal from "../../components/common/Modal";
import { computeInvoiceTotals } from "../../features/invoiceDesigner/invoiceData";

export default function SalesInvoice() {
  const { tokens, accentHex } = useOutletContext();
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState(SALES_INVOICES);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ customer: "", phone: "", address: "", type: "Retail Sale", item: "", qty: 1, price: 0 });

  const inputStyle = { background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text };

  const submit = (e) => {
    e.preventDefault();
    if (!form.customer || !form.item) return;
    const id = `SINV-${1204 + invoices.length}`;
    setInvoices((prev) => [
      {
        id,
        date: new Date().toISOString().slice(0, 10),
        customer: form.customer,
        phone: form.phone,
        address: form.address,
        type: form.type,
        status: "Due",
        templateId: null,
        items: [{ name: form.item, qty: Number(form.qty), price: Number(form.price) }],
        discount: 0,
        shipping: 0,
        paid: 0,
      },
      ...prev,
    ]);
    setOpen(false);
    setForm({ customer: "", phone: "", address: "", type: "Retail Sale", item: "", qty: 1, price: 0 });
  };

  const columns = [
    { key: "id", label: "Invoice No." },
    { key: "date", label: "Date" },
    { key: "customer", label: "Customer" },
    { key: "type", label: "Type" },
    {
      key: "amount",
      label: "Amount",
      align: "right",
      render: (row) => computeInvoiceTotals(row).grand.toLocaleString("en-BD"),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className="px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{
            background: row.status === "Paid" ? "#3FAE721F" : "#D9607A1F",
            color: row.status === "Paid" ? "#3FAE72" : "#D9607A",
          }}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "action",
      label: "Action",
      align: "right",
      render: (row) => (
        <button
          onClick={() => navigate(`/transactions/sales-invoice/${row.id}/view`)}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ml-auto"
          style={{ background: accentHex, color: "#14181D" }}
        >
          <Eye size={13} /> View Invoice
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Sales Invoice"
        subtitle="সব বিক্রয় চালান — ভিউ করলে আপনার সেভ করা ডিজাইনে দেখাবে।"
        tokens={tokens}
        action={
          <div className="flex items-center gap-2">
            <Link
              to="/settings/invoice-designer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm"
              style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}
            >
              <Paintbrush size={14} /> Invoice Designer
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold"
              style={{ background: accentHex, color: "#14181D" }}
            >
              <Plus size={14} /> New Invoice
            </button>
          </div>
        }
      />

      <DataTable columns={columns} rows={invoices} tokens={tokens} accentHex={accentHex} />

      <Modal open={open} onClose={() => setOpen(false)} title="New Sales Invoice" tokens={tokens}>
        <form onSubmit={submit} className="space-y-3">
          <input placeholder="Customer name" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <input placeholder="Phone" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <select className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>Retail Sale</option>
              <option>Credit Sale</option>
            </select>
          </div>
          <input placeholder="Address" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <input placeholder="Item name" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <input type="number" placeholder="Qty" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
            <input type="number" placeholder="Unit price" className="w-full px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <button className="w-full py-2.5 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
            Save Invoice
          </button>
        </form>
      </Modal>
    </div>
  );
}
