import React from "react";

export default function PageHeader({ title, subtitle, tokens, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div>
        <h2 className="f-display text-lg sm:text-xl font-semibold" style={{ color: tokens.text }}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: tokens.textMuted }}>
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
