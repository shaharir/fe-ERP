import React from "react";
import { PAGE_W, PAGE_H, ITEM_COLUMN_OPTIONS, FIELD_DEFS } from "./templateStore";

function fieldLabel(key) {
  return FIELD_DEFS.find((f) => f.key === key)?.label || key;
}

function colLabel(key) {
  return ITEM_COLUMN_OPTIONS.find((c) => c.key === key)?.label || key;
}

export function ElementBox({ el, children, selected, onClick, style }) {
  return (
    <div
      onClick={onClick}
      style={{
        position: "absolute",
        left: el.x,
        top: el.y,
        width: el.w,
        height: el.h,
        zIndex: el.z || 1,
        outline: selected ? "2px solid #2DA8A0" : "none",
        outlineOffset: 2,
        cursor: onClick ? "move" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Renders one element. `values` maps field-key -> display string (only used
 * outside the designer, when previewFieldNames=false). Inside the designer we
 * show the field's human label so it's obvious what's a placeholder.
 */
export function RenderElement({ el, values, items, previewFieldNames }) {
  switch (el.type) {
    case "text":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            fontSize: el.fontSize,
            fontWeight: el.fontWeight,
            color: el.color,
            textAlign: el.align || "left",
            whiteSpace: "pre-wrap",
            overflow: "hidden",
          }}
        >
          {el.content}
        </div>
      );
    case "field": {
      const display = previewFieldNames
        ? `{{${fieldLabel(el.field)}}}`
        : `${el.prefix || ""}${values?.[el.field] ?? ""}`;
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            fontSize: el.fontSize,
            fontWeight: el.fontWeight,
            color: el.color,
            textAlign: el.align || "left",
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          {display}
        </div>
      );
    }
    case "line":
      return <div style={{ width: "100%", height: el.h || 2, background: el.color }} />;
    case "rect":
      return (
        <div
          style={{
            width: "100%",
            height: "100%",
            background: el.bg,
            border: `1px solid ${el.border}`,
            borderRadius: el.radius || 0,
          }}
        />
      );
    case "image":
      return el.src ? (
        <img src={el.src} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            border: "1px dashed #999",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            color: "#999",
          }}
        >
          Logo / Image
        </div>
      );
    case "table": {
      const rows = previewFieldNames
        ? [
            { sl: 1, name: "Sample Item A", qty: 2, price: "1,000", total: "2,000" },
            { sl: 2, name: "Sample Item B", qty: 1, price: "500", total: "500" },
          ]
        : items || [];
      return (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: el.fontSize || 12 }}>
          <thead>
            <tr>
              {el.columns.map((c) => (
                <th
                  key={c}
                  style={{
                    background: el.headerBg,
                    color: el.headerColor,
                    padding: "6px 8px",
                    textAlign: c === "name" ? "left" : "right",
                    border: "1px solid rgba(0,0,0,0.15)",
                  }}
                >
                  {colLabel(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {el.columns.map((c) => (
                  <td
                    key={c}
                    style={{
                      padding: "5px 8px",
                      textAlign: c === "name" ? "left" : "right",
                      border: "1px solid rgba(0,0,0,0.12)",
                      color: "#222",
                    }}
                  >
                    {r[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    default:
      return null;
  }
}

/**
 * Full invoice page renderer. Pass previewFieldNames=true to show `{{Field}}`
 * placeholders (used for an empty template preview); otherwise pass real
 * `values`/`items` computed from an invoice record.
 */
export default function InvoiceRenderer({ template, values, items, previewFieldNames, scale = 1 }) {
  return (
    <div
      style={{
        width: PAGE_W,
        height: PAGE_H,
        background: "#ffffff",
        position: "relative",
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        boxShadow: "0 0 0 1px rgba(0,0,0,0.08)",
      }}
    >
      {(template?.elements || []).map((el) => (
        <ElementBox key={el.id} el={el}>
          <RenderElement el={el} values={values} items={items} previewFieldNames={previewFieldNames} />
        </ElementBox>
      ))}
    </div>
  );
}
