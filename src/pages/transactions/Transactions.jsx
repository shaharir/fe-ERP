import React from "react";
import { useOutletContext } from "react-router";
import { TRANSACTIONS } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";

export default function Transactions() {
  const { tokens, accentHex } = useOutletContext();

  const columns = [
    { key: "id", label: "Voucher No." },
    { key: "date", label: "Date" },
    { key: "type", label: "Type" },
    { key: "party", label: "Party" },
    { key: "mode", label: "Mode" },
    {
      key: "amount", label: "Amount", align: "right",
      render: (r) => (
        <span style={{ color: r.amount < 0 ? "#D9607A" : "#3FAE72" }}>
          {r.amount < 0 ? "-" : "+"}{Math.abs(r.amount).toLocaleString("en-BD")}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Transactions" subtitle="সকল ক্যাশ / ব্যাংক লেনদেনের তালিকা।" tokens={tokens} />
      <DataTable columns={columns} rows={TRANSACTIONS} tokens={tokens} accentHex={accentHex} />
    </div>
  );
}
