import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";

/**
 * Responsive, theme-aware data table.
 * columns: [{ key, label, align?, render?(row) }]
 * rows: [{...}]
 */
export default function DataTable({
  columns,
  rows = [],
  tokens,
  accentHex,
  searchable = true,
  emptyText = "কোনো ডেটা পাওয়া যায়নি",
}) {
  const [term, setTerm] = useState("");

  const filtered = useMemo(() => {
    if (!term) return rows;
    return rows.filter((row) =>
      columns.some((col) =>
        String(row[col.key] ?? "")
          .toLowerCase()
          .includes(term.toLowerCase()),
      ),
    );
  }, [rows, columns, term]);

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }}
    >
      {searchable && (
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ borderBottom: `1px solid ${tokens.border}` }}
        >
          <Search size={15} style={{ color: tokens.textMuted }} />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="খুঁজুন..."
            className="bg-transparent outline-none text-sm w-full f-body"
            style={{ color: tokens.text }}
          />
          <span className="text-xs shrink-0" style={{ color: tokens.textMuted }}>
            {filtered.length} rows
          </span>
        </div>
      )}

      {/* Desktop / tablet table */}
      <div className="hidden sm:block w-full overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[560px]">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-2.5 text-xs uppercase tracking-wide font-semibold whitespace-nowrap"
                  style={{
                    color: tokens.textMuted,
                    textAlign: col.align === "right" ? "right" : "left",
                    borderBottom: `1px solid ${tokens.border}`,
                  }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((row, i) => (
                <tr
                  key={row.id ?? i}
                  style={{ borderBottom: `1px solid ${tokens.border}` }}
                  className="hover:opacity-90 transition-opacity"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-2.5 whitespace-nowrap"
                      style={{
                        color: tokens.text,
                        textAlign: col.align === "right" ? "right" : "left",
                      }}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-sm"
                  style={{ color: tokens.textMuted }}
                >
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout */}
      <div className="sm:hidden divide-y" style={{ borderColor: tokens.border }}>
        {filtered.length ? (
          filtered.map((row, i) => (
            <div key={row.id ?? i} className="p-4 space-y-1.5" style={{ borderColor: tokens.border }}>
              {columns.map((col, ci) => (
                <div key={col.key} className="flex items-center justify-between gap-3">
                  <span
                    className="text-xs uppercase tracking-wide shrink-0"
                    style={{ color: tokens.textMuted }}
                  >
                    {col.label}
                  </span>
                  <span
                    className={`text-sm text-right ${ci === 0 ? "font-semibold" : ""}`}
                    style={{ color: ci === 0 ? accentHex : tokens.text }}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </span>
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-sm" style={{ color: tokens.textMuted }}>
            {emptyText}
          </div>
        )}
      </div>
    </div>
  );
}
