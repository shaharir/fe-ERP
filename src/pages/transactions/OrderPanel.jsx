import React, { useState } from "react";
import { useOutletContext } from "react-router";
import { ORDERS } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";

const STATUS_COLOR = { Pending: "#E8A33D", Approved: "#5B6EE8", Delivered: "#3FAE72" };

export default function OrderPanel() {
  const { tokens, accentHex } = useOutletContext();
  const [tab, setTab] = useState("orders");

  const columns = [
    { key: "id", label: "Order No." },
    { key: "date", label: "Date" },
    { key: "customer", label: "Customer" },
    { key: "items", label: "Items", align: "right" },
    { key: "amount", label: "Amount", align: "right", render: (r) => r.amount.toLocaleString("en-BD") },
    {
      key: "status", label: "Status", render: (r) => (
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: `${STATUS_COLOR[r.status]}22`, color: STATUS_COLOR[r.status] }}>
          {r.status}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Order Panel" subtitle="নতুন অর্ডার এবং লেজার-টু-ইনভয়েস মিলিয়ে দেখুন।" tokens={tokens} />

      <div className="flex gap-2 mb-4">
        {[{ key: "orders", label: "New Order List" }, { key: "ledger", label: "Ledger To Invoice Check" }].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="px-4 py-2 rounded-lg text-sm font-semibold"
            style={{
              background: tab === t.key ? accentHex : tokens.surfaceAlt,
              color: tab === t.key ? "#14181D" : tokens.text,
              border: `1px solid ${tokens.border}`,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "orders" ? (
        <DataTable columns={columns} rows={ORDERS} tokens={tokens} accentHex={accentHex} />
      ) : (
        <div className="rounded-2xl p-6 text-sm text-center" style={{ background: tokens.surface, border: `1px solid ${tokens.border}`, color: tokens.textMuted }}>
          সব লেজার এন্ট্রি ইনভয়েসের সাথে মিলে গেছে — কোনো mismatch নেই। ✅
        </div>
      )}
    </div>
  );
}
