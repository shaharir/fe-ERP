import React from "react";

export default function Gauge({
  label,
  value,
  max,
  unit,
  accentHex,
  icon: Icon,
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const bg = `conic-gradient(${accentHex} ${pct * 3.6}deg, rgba(128,128,128,0.15) 0deg)`;

  return (
    <div className="flex items-center gap-4">
      <div
        className="relative flex items-center justify-center rounded-full shrink-0"
        style={{ width: 76, height: 76, background: bg }}
      >
        <div
          className="rounded-full flex items-center justify-center f-mono text-sm font-semibold"
          style={{ width: 60, height: 60, background: "inherit" }}
        >
          <div
            className="rounded-full flex items-center justify-center w-full h-full"
            style={{ background: "var(--gauge-hole)" }}
          >
            {pct}%
          </div>
        </div>
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider opacity-60 f-body">
          <Icon size={12} /> {label}
        </div>
        <div className="f-mono text-xl font-semibold leading-tight">
          {value}
          <span className="text-xs font-normal opacity-50 ml-1">{unit}</span>
        </div>
      </div>
    </div>
  );
}
