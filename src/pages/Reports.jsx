import React from "react";
import { useOutletContext } from "react-router";
import { Download } from "lucide-react";
import ExcelTable from "../components/ExcelTable";

export default function Reports() {
  const { tokens, accentHex, entries } = useOutletContext();
  const total = entries.reduce((s, e) => s + e.qty, 0);
  const handlePrint = () => window.print();

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="f-display text-xl font-semibold"
            style={{ color: tokens.text }}
          >
            Production ledger
          </h2>
          <p className="text-sm" style={{ color: tokens.textMuted }}>
            Entries recorded exactly as logged on the floor.
          </p>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded-lg f-display text-sm font-semibold no-print"
          style={{ background: accentHex, color: "#14181D" }}
        >
          <Download size={15} /> Download PDF
        </button>
      </div>

      <div
        className="no-print p-5 rounded-2xl"
        style={{
          background: tokens.surface,
          border: `1px solid ${tokens.border}`,
        }}
      >
        <ExcelTable
          columns={[
            { key: "date", label: "Date" },
            { key: "id", label: "Entry" },
            { key: "mill", label: "Mill" },
            { key: "shift", label: "Shift" },
            { key: "operator", label: "Operator" },
            { key: "qty", label: "Tons", align: "right" },
          ]}
          rows={entries}
        />
        <div
          className="flex items-center justify-between mt-3 px-3 py-2 rounded f-mono text-sm font-semibold"
          style={{
            background: tokens.surfaceAlt,
            border: `1px solid ${tokens.border}`,
            color: tokens.text,
          }}
        >
          <span>Total</span>
          <span>{total} t</span>
        </div>
      </div>

      {/* Printable ledger sheet — shown only when printing */}
      <div className="print-area p-8 f-mono text-black bg-white">
        <h1 className="text-xl font-bold mb-1">
          FORGEDESK — Production Ledger
        </h1>
        <p className="text-xs mb-4">Generated 2026-07-05</p>
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr>
              {["Date", "Entry", "Mill", "Shift", "Operator", "Tons"].map(
                (h) => (
                  <th
                    key={h}
                    className="border border-black px-2 py-1 text-left"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id}>
                <td className="border border-black px-2 py-1">{e.date}</td>
                <td className="border border-black px-2 py-1">{e.id}</td>
                <td className="border border-black px-2 py-1">{e.mill}</td>
                <td className="border border-black px-2 py-1">{e.shift}</td>
                <td className="border border-black px-2 py-1">{e.operator}</td>
                <td className="border border-black px-2 py-1 text-right">
                  {e.qty}
                </td>
              </tr>
            ))}
            <tr>
              <td
                className="border border-black px-2 py-1 font-bold"
                colSpan={5}
              >
                Total
              </td>
              <td className="border border-black px-2 py-1 text-right font-bold">
                {total}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
