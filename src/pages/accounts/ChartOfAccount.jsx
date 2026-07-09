import React from "react";
import { useOutletContext } from "react-router";
import { CHART_OF_ACCOUNTS } from "../../data/mockData";
import DataTable from "../../components/common/DataTable";
import PageHeader from "../../components/common/PageHeader";

const TYPE_COLOR = { Asset: "#5B6EE8", Liability: "#D9607A", Equity: "#E8A33D", Income: "#3FAE72", Expense: "#D9607A" };

export default function ChartOfAccount() {
  const { tokens, accentHex } = useOutletContext();

  const columns = [
    { key: "code", label: "Code" },
    { key: "name", label: "Account Name" },
    {
      key: "type", label: "Type", render: (r) => (
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: `${TYPE_COLOR[r.type]}22`, color: TYPE_COLOR[r.type] }}>{r.type}</span>
      ),
    },
    { key: "balance", label: "Balance", align: "right", render: (r) => r.balance.toLocaleString("en-BD") },
  ];

  return (
    <div>
      <PageHeader title="Chart of Account" subtitle="সকল হিসাব খাতের ব্যালেন্স।" tokens={tokens} />
      <DataTable columns={columns} rows={CHART_OF_ACCOUNTS} tokens={tokens} accentHex={accentHex} />
    </div>
  );
}
