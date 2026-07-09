import React, { useRef } from "react";
import { Move } from "lucide-react";

export default function DraggableElement({ el, selected, onSelect, onChange, onDelete, scale, children }) {
  const dragRef = useRef(null);

  const startDrag = (e) => {
    e.stopPropagation();
    onSelect(el.id);
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = el.x;
    const origY = el.y;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const move = (ev) => {
      const dx = (ev.clientX - startX) / scale;
      const dy = (ev.clientY - startY) / scale;
      onChange(el.id, { x: Math.max(0, Math.round(origX + dx)), y: Math.max(0, Math.round(origY + dy)) });
    };
    const up = (ev) => {
      target.releasePointerCapture(e.pointerId);
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
  };

  const startResize = (e) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = el.w;
    const origH = el.h;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);

    const move = (ev) => {
      const dx = (ev.clientX - startX) / scale;
      const dy = (ev.clientY - startY) / scale;
      onChange(el.id, { w: Math.max(20, Math.round(origW + dx)), h: Math.max(16, Math.round(origH + dy)) });
    };
    const up = (ev) => {
      target.releasePointerCapture(e.pointerId);
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
  };

  return (
    <div
      onPointerDown={startDrag}
      style={{
        position: "absolute",
        left: el.x,
        top: el.y,
        width: el.w,
        height: el.h,
        zIndex: el.z || 1,
        outline: selected ? "2px solid #2DA8A0" : "1px dashed transparent",
        cursor: "move",
        touchAction: "none",
      }}
      className="group"
    >
      {children}

      {selected && (
        <>
          <div
            className="absolute -top-6 left-0 flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold no-print"
            style={{ background: "#2DA8A0", color: "#fff" }}
          >
            <Move size={10} /> {el.type}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(el.id);
            }}
            className="absolute -top-6 right-0 w-5 h-5 rounded flex items-center justify-center text-[11px] font-bold no-print"
            style={{ background: "#D9607A", color: "#fff" }}
            title="Delete"
          >
            ×
          </button>
          <div
            onPointerDown={startResize}
            className="absolute -right-1.5 -bottom-1.5 w-3.5 h-3.5 rounded-sm no-print"
            style={{ background: "#2DA8A0", cursor: "nwse-resize", touchAction: "none" }}
          />
        </>
      )}
    </div>
  );
}
