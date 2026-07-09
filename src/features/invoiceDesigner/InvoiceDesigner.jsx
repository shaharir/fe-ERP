import React, { useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext } from "react-router";
import {
  Type, Tag, Table2, Image as ImageIcon, Minus, Square, Save, Plus, Trash2, Star, Eye, ZoomIn, ZoomOut,
} from "lucide-react";
import {
  getTemplates, upsertTemplate, deleteTemplate, getDefaultTemplateId, setDefaultTemplateId,
  blankElement, starterTemplate, newTemplateId, PAGE_W, PAGE_H,
} from "./templateStore";
import DraggableElement from "./DraggableElement";
import { RenderElement } from "./InvoiceRenderer";
import PropertiesPanel from "./PropertiesPanel";
import Modal from "../../components/common/Modal";

export default function InvoiceDesigner() {
  const { tokens, accentHex } = useOutletContext();
  const [templates, setTemplates] = useState(() => getTemplates());
  const [activeId, setActiveId] = useState(() => getDefaultTemplateId());
  const [defaultId, setDefaultId] = useState(() => getDefaultTemplateId());
  const [selectedElId, setSelectedElId] = useState(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [scale, setScale] = useState(0.6);
  const containerRef = useRef(null);

  const active = templates.find((t) => t.id === activeId) || templates[0];

  // auto-fit scale on small screens
  useEffect(() => {
    const fit = () => {
      const w = containerRef.current?.clientWidth || PAGE_W;
      const s = Math.min(1, (w - 24) / PAGE_W);
      setScale(Math.max(0.35, Math.min(s, 0.85)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const selectedEl = useMemo(
    () => active?.elements.find((e) => e.id === selectedElId) || null,
    [active, selectedElId],
  );

  const updateElements = (updater) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === active.id ? { ...t, elements: updater(t.elements) } : t)),
    );
  };

  const addElement = (type) => {
    const el = blankElement(type);
    if (type === "table") {
      // avoid dropping two tables directly on top of each other visually
      el.y = 260;
    }
    updateElements((els) => [...els, el]);
    setSelectedElId(el.id);
  };

  const changeElement = (id, patch) => {
    updateElements((els) => els.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const deleteElement = (id) => {
    updateElements((els) => els.filter((e) => e.id !== id));
    setSelectedElId(null);
  };

  const handleSave = () => {
    const tpl = { ...active, name: nameDraft || active.name };
    const list = upsertTemplate(tpl);
    setTemplates(list);
    setSaveOpen(false);
  };

  const handleNewTemplate = () => {
    const tpl = starterTemplate(`Template ${templates.length + 1}`);
    tpl.id = newTemplateId();
    const list = upsertTemplate(tpl);
    setTemplates(list);
    setActiveId(tpl.id);
    setSelectedElId(null);
  };

  const handleDelete = () => {
    if (templates.length <= 1) return;
    const list = deleteTemplate(active.id);
    setTemplates(list);
    setActiveId(list[0]?.id);
    setDefaultId(getDefaultTemplateId());
  };

  const handleSetDefault = () => {
    setDefaultTemplateId(active.id);
    setDefaultId(active.id);
  };

  const toolBtn = "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap";

  if (!active) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="f-display text-lg sm:text-xl font-semibold" style={{ color: tokens.text }}>
            ইনভয়েস ডিজাইনার (Invoice Designer)
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: tokens.textMuted }}>
            টেনে এনে (drag) ইনভয়েসের লেআউট সাজান, সেভ করুন — একাধিক টেমপ্লেট রাখতে পারবেন।
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={active.id}
            onChange={(e) => { setActiveId(e.target.value); setSelectedElId(null); }}
            className="px-3 py-2 rounded-lg text-sm outline-none"
            style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}{t.id === defaultId ? " ★ (default)" : ""}
              </option>
            ))}
          </select>
          <button onClick={handleNewTemplate} className={toolBtn} style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}>
            <Plus size={14} /> নতুন
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div
        className="no-print flex flex-wrap items-center gap-2 p-3 rounded-2xl"
        style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }}
      >
        <button onClick={() => addElement("text")} className={toolBtn} style={{ background: tokens.surfaceAlt, color: tokens.text }}><Type size={14} /> Text</button>
        <button onClick={() => addElement("field")} className={toolBtn} style={{ background: tokens.surfaceAlt, color: tokens.text }}><Tag size={14} /> Field</button>
        <button onClick={() => addElement("table")} className={toolBtn} style={{ background: tokens.surfaceAlt, color: tokens.text }}><Table2 size={14} /> Items Table</button>
        <button onClick={() => addElement("image")} className={toolBtn} style={{ background: tokens.surfaceAlt, color: tokens.text }}><ImageIcon size={14} /> Logo/Image</button>
        <button onClick={() => addElement("line")} className={toolBtn} style={{ background: tokens.surfaceAlt, color: tokens.text }}><Minus size={14} /> Line</button>
        <button onClick={() => addElement("rect")} className={toolBtn} style={{ background: tokens.surfaceAlt, color: tokens.text }}><Square size={14} /> Box</button>

        <div className="flex-1" />

        <button onClick={() => setScale((s) => Math.max(0.3, s - 0.1))} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: tokens.surfaceAlt, color: tokens.text }}><ZoomOut size={14} /></button>
        <span className="text-xs w-10 text-center" style={{ color: tokens.textMuted }}>{Math.round(scale * 100)}%</span>
        <button onClick={() => setScale((s) => Math.min(1, s + 0.1))} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: tokens.surfaceAlt, color: tokens.text }}><ZoomIn size={14} /></button>

        <button onClick={handleSetDefault} className={toolBtn} style={{ background: active.id === defaultId ? accentHex : tokens.surfaceAlt, color: active.id === defaultId ? "#14181D" : tokens.text }}>
          <Star size={14} /> {active.id === defaultId ? "Default" : "Set Default"}
        </button>
        <button onClick={handleDelete} disabled={templates.length <= 1} className={toolBtn} style={{ background: tokens.surfaceAlt, color: "#D9607A", opacity: templates.length <= 1 ? 0.4 : 1 }}>
          <Trash2 size={14} /> Delete
        </button>
        <button onClick={() => { setNameDraft(active.name); setSaveOpen(true); }} className={toolBtn} style={{ background: accentHex, color: "#14181D" }}>
          <Save size={14} /> Save
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4">
        {/* Canvas */}
        <div
          ref={containerRef}
          onPointerDown={() => setSelectedElId(null)}
          className="rounded-2xl overflow-auto p-3"
          style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, maxHeight: "78vh" }}
        >
          <div style={{ width: PAGE_W * scale, height: PAGE_H * scale }}>
            <div
              style={{
                width: PAGE_W,
                height: PAGE_H,
                background: "#fff",
                position: "relative",
                transform: `scale(${scale})`,
                transformOrigin: "top left",
                boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
              }}
            >
              {active.elements.map((el) => (
                <DraggableElement
                  key={el.id}
                  el={el}
                  selected={selectedElId === el.id}
                  onSelect={setSelectedElId}
                  onChange={changeElement}
                  onDelete={deleteElement}
                  scale={scale}
                >
                  <RenderElement el={el} previewFieldNames items={undefined} />
                </DraggableElement>
              ))}
            </div>
          </div>
        </div>

        {/* Properties panel */}
        <div
          className="rounded-2xl p-4 h-fit xl:sticky xl:top-4"
          style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }}
        >
          <h3 className="f-display text-sm font-semibold mb-3" style={{ color: tokens.text }}>
            Properties
          </h3>
          <PropertiesPanel el={selectedEl} onChange={changeElement} tokens={tokens} />
        </div>
      </div>

      <Modal open={saveOpen} onClose={() => setSaveOpen(false)} title="টেমপ্লেট সেভ করুন" tokens={tokens}>
        <div className="space-y-3">
          <input
            autoFocus
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            placeholder="Template name"
            className="w-full px-3 py-2 rounded-lg outline-none text-sm"
            style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}
          />
          <button onClick={handleSave} className="w-full py-2.5 rounded-lg text-sm font-semibold" style={{ background: accentHex, color: "#14181D" }}>
            Save Template
          </button>
        </div>
      </Modal>
    </div>
  );
}
