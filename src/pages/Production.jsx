import React, { useState } from "react";
import { useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import { MILLS, SHIFTS } from "../data/mockData";
import ExcelTable from "../components/ExcelTable";

export default function Production() {
  const { tokens, accentHex, entries, addEntry } = useOutletContext();
  const [form, setForm] = useState({
    mill: MILLS[0],
    shift: SHIFTS[0],
    operator: "",
    qty: "",
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.operator || !form.qty) return;
    addEntry({
      id: `PE-${1043 + entries.length}`,
      date: "2026-07-05",
      mill: form.mill,
      shift: form.shift,
      operator: form.operator,
      qty: Number(form.qty),
    });
    setForm({ ...form, operator: "", qty: "" });
  };

  const inputStyle = {
    background: tokens.surfaceAlt,
    border: `1px solid ${tokens.border}`,
    color: tokens.text,
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form
        onSubmit={submit}
        className="lg:col-span-1 p-5 rounded-2xl space-y-4 h-fit"
        style={{
          background: tokens.surface,
          border: `1px solid ${tokens.border}`,
        }}
      >
        <h3
          className="f-display text-sm font-semibold"
          style={{ color: tokens.text }}
        >
          New production entry
        </h3>

        <div>
          <label
            className="text-xs uppercase tracking-wide"
            style={{ color: tokens.textMuted }}
          >
            Mill / line
          </label>
          <select
            value={form.mill}
            onChange={(e) => setForm({ ...form, mill: e.target.value })}
            className="mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={inputStyle}
          >
            {MILLS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            className="text-xs uppercase tracking-wide"
            style={{ color: tokens.textMuted }}
          >
            Shift
          </label>
          <select
            value={form.shift}
            onChange={(e) => setForm({ ...form, shift: e.target.value })}
            className="mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={inputStyle}
          >
            {SHIFTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            className="text-xs uppercase tracking-wide"
            style={{ color: tokens.textMuted }}
          >
            Operator
          </label>
          <input
            value={form.operator}
            onChange={(e) => setForm({ ...form, operator: e.target.value })}
            placeholder="Full name"
            className="mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none f-body"
            style={inputStyle}
          />
        </div>

        <div>
          <label
            className="text-xs uppercase tracking-wide"
            style={{ color: tokens.textMuted }}
          >
            Quantity (tons)
          </label>
          <input
            type="number"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
            placeholder="0"
            className="mt-1 w-full rounded-lg px-3 py-2 text-sm outline-none f-mono"
            style={inputStyle}
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-lg f-display font-semibold text-sm flex items-center justify-center gap-2"
          style={{ background: accentHex, color: "#14181D" }}
        >
          <Plus size={15} /> Log entry
        </button>
      </form>

      <div
        className="lg:col-span-2 p-5 rounded-2xl"
        style={{
          background: tokens.surface,
          border: `1px solid ${tokens.border}`,
        }}
      >
        <h3
          className="f-display text-sm font-semibold mb-4"
          style={{ color: tokens.text }}
        >
          Today's log
        </h3>
        <ExcelTable
          columns={[
            { key: "id", label: "ID" },
            { key: "mill", label: "Mill" },
            { key: "shift", label: "Shift" },
            { key: "operator", label: "Operator" },
            { key: "qty", label: "Tons", align: "right" },
          ]}
          rows={entries}
        />
      </div>
    </div>
  );
}
