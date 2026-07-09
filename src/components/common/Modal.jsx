import React from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, tokens, children, width = "max-w-lg" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div
        className={`relative w-full ${width} rounded-2xl overflow-hidden max-h-[90vh] flex flex-col`}
        style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }}
      >
        <div
          className="flex items-center justify-between px-5 py-3.5 shrink-0"
          style={{ borderBottom: `1px solid ${tokens.border}` }}
        >
          <h3 className="f-display text-sm font-semibold" style={{ color: tokens.text }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: tokens.surfaceAlt, color: tokens.text }}
          >
            <X size={15} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
