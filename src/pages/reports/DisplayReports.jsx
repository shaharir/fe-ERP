import React, { useMemo, useState } from "react";
import { useOutletContext } from "react-router";
import { Printer, Search } from "lucide-react";
import { BRANCH_REPORT_SAMPLE, BRANCHES } from "../../data/mockData";

const fmt = (n) => Number(n || 0).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function MiniTable({ title, tokens, rows, cols, totalLabel, totalValue, headerBg }) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tokens.border}` }}>
      <div className="px-3 py-2 text-xs sm:text-sm font-semibold" style={{ background: headerBg, color: "#fff" }}>
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-[13px] border-collapse min-w-[420px]">
          <thead>
            <tr style={{ background: tokens.surfaceAlt }}>
              {cols.map((c) => (
                <th key={c.key} className="px-2 py-1.5 font-medium" style={{ color: tokens.textMuted, textAlign: c.align || "left", borderBottom: `1px solid ${tokens.border}` }}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${tokens.border}` }}>
                {cols.map((c) => (
                  <td key={c.key} className="px-2 py-1.5" style={{ color: tokens.text, textAlign: c.align || "left" }}>
                    {c.render ? c.render(r) : r[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {totalLabel && (
            <tfoot>
              <tr style={{ background: tokens.surfaceAlt, fontWeight: 700 }}>
                <td className="px-2 py-1.5" colSpan={cols.length - 1} style={{ color: tokens.text }}>{totalLabel}</td>
                <td className="px-2 py-1.5 text-right" style={{ color: tokens.text }}>{fmt(totalValue)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

export default function DisplayReports() {
  const { tokens, accentHex } = useOutletContext();
  const data = BRANCH_REPORT_SAMPLE;
  const today = new Date().toISOString().slice(0, 10);
  const [start, setStart] = useState(today);
  const [end, setEnd] = useState(today);
  const [branch, setBranch] = useState(BRANCHES[0]);

  const totalSale = useMemo(
    () => data.sale.reduce((s, r) => s + (r.sign === "-" ? -r.amount : r.amount), 0),
    [data],
  );
  const netSale = totalSale - data.salesReturn.amount;
  const totalPurchase = data.purchase.reduce((s, r) => s + r.amount, 0);
  const totalPayment = data.payment.reduce((s, r) => s + r.amount, 0);
  const totalReceipt = data.received.reduce((s, r) => s + r.amount, 0);

  const inputStyle = { background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text };
  const headerBg = "#1f6f5c";

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="f-display text-lg sm:text-xl font-semibold" style={{ color: tokens.text }}>Branch Wise Report</h2>
          <p className="text-xs sm:text-sm" style={{ color: tokens.textMuted }}>শাখাভিত্তিক বিক্রয়, ক্রয়, পেমেন্ট ও স্টক রিপোর্ট।</p>
        </div>
        <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
          <Printer size={15} /> Print
        </button>
      </div>

      <div
        className="no-print grid grid-cols-1 sm:grid-cols-4 gap-3 p-4 rounded-2xl"
        style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }}
      >
        <div>
          <label className="text-xs uppercase tracking-wide" style={{ color: tokens.textMuted }}>Branch</label>
          <select className="w-full mt-1 px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={branch} onChange={(e) => setBranch(e.target.value)}>
            {BRANCHES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide" style={{ color: tokens.textMuted }}>Start Date</label>
          <input type="date" className="w-full mt-1 px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide" style={{ color: tokens.textMuted }}>End Date</label>
          <input type="date" className="w-full mt-1 px-3 py-2 rounded-lg text-sm outline-none" style={inputStyle} value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <div className="flex items-end">
          <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
            <Search size={14} /> Search
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 rounded-2xl space-y-4" style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }} id="branch-report-printable">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-3" style={{ borderBottom: `1px solid ${tokens.border}` }}>
          <div>
            <div className="f-display font-bold" style={{ color: tokens.text }}>{data.branch}</div>
            <div className="text-xs" style={{ color: tokens.textMuted }}>{data.phone}</div>
            <div className="text-xs" style={{ color: tokens.textMuted }}>{data.address}</div>
          </div>
          <div className="text-xs sm:text-sm text-right" style={{ color: tokens.textMuted }}>
            <div><span className="font-semibold" style={{ color: tokens.text }}>Account: </span>Branch Wise Sale Report</div>
            <div><span className="font-semibold" style={{ color: tokens.text }}>Branch: </span>{branch}</div>
            <div><span className="font-semibold" style={{ color: tokens.text }}>Period: </span>{start} to {end}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MiniTable
            title="Discription (Sale Information)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "invoiceQty", label: "Invoice Qty", align: "right" },
              { key: "productQty", label: "Product Qty", align: "right" },
              { key: "amount", label: "Amount", align: "right", render: (r) => `${r.sign === "-" ? "(-) " : r.sign === "+" ? "(+) " : ""}${fmt(r.amount)}` },
            ]}
            rows={data.sale}
            totalLabel="Total Sales"
            totalValue={totalSale}
          />

          <MiniTable
            title="Discription (Purchase Information)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "invoiceQty", label: "Invoice Qty", align: "right" },
              { key: "productQty", label: "Product Qty", align: "right" },
              { key: "amount", label: "Amount", align: "right", render: (r) => fmt(r.amount) },
            ]}
            rows={data.purchase}
            totalLabel="Total Purchase"
            totalValue={totalPurchase}
          />

          <MiniTable
            title="Net Sales (After Return)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "amount", label: "Amount", align: "right", render: (r) => fmt(r.amount) },
            ]}
            rows={[
              { label: "Total Sales", amount: totalSale },
              { label: "Sales Return (-)", amount: -data.salesReturn.amount },
            ]}
            totalLabel="Net Sales"
            totalValue={netSale}
          />

          <MiniTable
            title="Discription (Payment Information)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "amount", label: "Voucher Amount", align: "right", render: (r) => fmt(r.amount) },
            ]}
            rows={data.payment}
            totalLabel="Total Payment"
            totalValue={totalPayment}
          />

          <MiniTable
            title="Discription (Received Information)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "amount", label: "Amount", align: "right", render: (r) => fmt(r.amount) },
            ]}
            rows={data.received}
            totalLabel="Total Receipt"
            totalValue={totalReceipt}
          />

          <MiniTable
            title="Discription (Stock Summary)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "qty", label: "Product Qty", align: "right" },
              { key: "amount", label: "Amount", align: "right", render: (r) => fmt(r.amount) },
            ]}
            rows={data.stockSummary}
            totalLabel="Last Current Stock"
            totalValue={data.lastCurrentStock.amount}
          />

          <MiniTable
            title="Discription (Sale Profit Information)"
            tokens={tokens}
            headerBg={headerBg}
            cols={[
              { key: "label", label: "Discription" },
              { key: "amount", label: "Net Profit", align: "right", render: (r) => fmt(r.amount) },
            ]}
            rows={data.profit}
            totalLabel="Total Net Profit"
            totalValue={data.profit.reduce((s, r) => s + r.amount, 0)}
          />
        </div>
      </div>
    </div>
  );
}
