import React from "react";
import { FIELD_DEFS, ITEM_COLUMN_OPTIONS } from "./templateStore";

const Row = ({ label, children, tokens }) => (
  <div className="space-y-1">
    <label className="text-[11px] uppercase tracking-wide" style={{ color: tokens.textMuted }}>
      {label}
    </label>
    {children}
  </div>
);

const inputCls = "w-full px-2.5 py-1.5 rounded-lg text-sm outline-none f-body";

export default function PropertiesPanel({ el, onChange, tokens }) {
  if (!el) {
    return (
      <div className="text-sm p-4 text-center" style={{ color: tokens.textMuted }}>
        একটি এলিমেন্ট সিলেক্ট করুন এডিট করার জন্য
      </div>
    );
  }

  const inputStyle = { background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text };
  const set = (patch) => onChange(el.id, patch);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <Row label="X" tokens={tokens}>
          <input type="number" className={inputCls} style={inputStyle} value={el.x} onChange={(e) => set({ x: Number(e.target.value) })} />
        </Row>
        <Row label="Y" tokens={tokens}>
          <input type="number" className={inputCls} style={inputStyle} value={el.y} onChange={(e) => set({ y: Number(e.target.value) })} />
        </Row>
        <Row label="Width" tokens={tokens}>
          <input type="number" className={inputCls} style={inputStyle} value={el.w} onChange={(e) => set({ w: Number(e.target.value) })} />
        </Row>
        <Row label="Height" tokens={tokens}>
          <input type="number" className={inputCls} style={inputStyle} value={el.h} onChange={(e) => set({ h: Number(e.target.value) })} />
        </Row>
      </div>

      {el.type === "text" && (
        <>
          <Row label="Content" tokens={tokens}>
            <textarea className={inputCls} style={inputStyle} rows={3} value={el.content} onChange={(e) => set({ content: e.target.value })} />
          </Row>
          <FontRow el={el} set={set} tokens={tokens} inputStyle={inputStyle} />
        </>
      )}

      {el.type === "field" && (
        <>
          <Row label="Dynamic Field" tokens={tokens}>
            <select className={inputCls} style={inputStyle} value={el.field} onChange={(e) => set({ field: e.target.value })}>
              {FIELD_DEFS.map((f) => (
                <option key={f.key} value={f.key}>{f.label}</option>
              ))}
            </select>
          </Row>
          <Row label="Prefix text (optional)" tokens={tokens}>
            <input className={inputCls} style={inputStyle} value={el.prefix || ""} onChange={(e) => set({ prefix: e.target.value })} placeholder="e.g. Invoice No: " />
          </Row>
          <FontRow el={el} set={set} tokens={tokens} inputStyle={inputStyle} />
        </>
      )}

      {el.type === "table" && (
        <>
          <Row label="Columns" tokens={tokens}>
            <div className="space-y-1.5">
              {ITEM_COLUMN_OPTIONS.map((c) => (
                <label key={c.key} className="flex items-center gap-2 text-sm" style={{ color: tokens.text }}>
                  <input
                    type="checkbox"
                    checked={el.columns.includes(c.key)}
                    onChange={(e) => {
                      const cols = e.target.checked
                        ? [...el.columns, c.key]
                        : el.columns.filter((k) => k !== c.key);
                      set({ columns: cols });
                    }}
                  />
                  {c.label}
                </label>
              ))}
            </div>
          </Row>
          <div className="grid grid-cols-2 gap-2">
            <Row label="Header BG" tokens={tokens}>
              <input type="color" className="w-full h-9 rounded-lg" value={el.headerBg} onChange={(e) => set({ headerBg: e.target.value })} />
            </Row>
            <Row label="Header Text" tokens={tokens}>
              <input type="color" className="w-full h-9 rounded-lg" value={el.headerColor} onChange={(e) => set({ headerColor: e.target.value })} />
            </Row>
          </div>
          <Row label="Font size" tokens={tokens}>
            <input type="number" className={inputCls} style={inputStyle} value={el.fontSize} onChange={(e) => set({ fontSize: Number(e.target.value) })} />
          </Row>
        </>
      )}

      {el.type === "line" && (
        <div className="grid grid-cols-2 gap-2">
          <Row label="Color" tokens={tokens}>
            <input type="color" className="w-full h-9 rounded-lg" value={el.color} onChange={(e) => set({ color: e.target.value })} />
          </Row>
          <Row label="Thickness" tokens={tokens}>
            <input type="number" className={inputCls} style={inputStyle} value={el.h} onChange={(e) => set({ h: Number(e.target.value) })} />
          </Row>
        </div>
      )}

      {el.type === "rect" && (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Row label="Background" tokens={tokens}>
              <input type="color" className="w-full h-9 rounded-lg" value={el.bg} onChange={(e) => set({ bg: e.target.value })} />
            </Row>
            <Row label="Border" tokens={tokens}>
              <input type="color" className="w-full h-9 rounded-lg" value={el.border} onChange={(e) => set({ border: e.target.value })} />
            </Row>
          </div>
          <Row label="Corner radius" tokens={tokens}>
            <input type="number" className={inputCls} style={inputStyle} value={el.radius} onChange={(e) => set({ radius: Number(e.target.value) })} />
          </Row>
        </div>
      )}

      {el.type === "image" && (
        <Row label="Logo / Image" tokens={tokens}>
          <input
            type="file"
            accept="image/*"
            className="text-xs"
            style={{ color: tokens.text }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => set({ src: reader.result });
              reader.readAsDataURL(file);
            }}
          />
          {el.src && <img src={el.src} alt="" className="mt-2 h-16 object-contain rounded" />}
        </Row>
      )}
    </div>
  );
}

function FontRow({ el, set, tokens, inputStyle }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <Row label="Font size" tokens={tokens}>
          <input type="number" className={inputCls} style={inputStyle} value={el.fontSize} onChange={(e) => set({ fontSize: Number(e.target.value) })} />
        </Row>
        <Row label="Weight" tokens={tokens}>
          <select className={inputCls} style={inputStyle} value={el.fontWeight} onChange={(e) => set({ fontWeight: Number(e.target.value) })}>
            <option value={400}>Normal</option>
            <option value={500}>Medium</option>
            <option value={600}>Semibold</option>
            <option value={700}>Bold</option>
          </select>
        </Row>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Row label="Color" tokens={tokens}>
          <input type="color" className="w-full h-9 rounded-lg" value={el.color} onChange={(e) => set({ color: e.target.value })} />
        </Row>
        <Row label="Align" tokens={tokens}>
          <select className={inputCls} style={inputStyle} value={el.align} onChange={(e) => set({ align: e.target.value })}>
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </Row>
      </div>
    </>
  );
}
