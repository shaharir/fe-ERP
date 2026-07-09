import React from "react";
import {
  X,
  Sun,
  Moon,
  Bell,
  Palette,
  Factory,
  Truck,
  PackageCheck,
} from "lucide-react";
import { ACCENTS, SIDE } from "../tokens";
import { useTranslation } from "react-i18next";
import { Paintbrush, Settings } from "lucide-react"; // আপডেট করা আইকন ইমপোর্ট
import { Globe, ChevronDown } from "lucide-react"; // আইকনগুলো ইমপোর্ট করে নেবেন
const NOTIFICATIONS = [
  {
    id: 1,
    icon: Factory,
    title: "Mill A reached 90% utilization",
    time: "12 min ago",
  },
  {
    id: 2,
    icon: Truck,
    title: "Delivery #DL-2291 dispatched",
    time: "1 hr ago",
  },
  {
    id: 3,
    icon: PackageCheck,
    title: "Packing line finished today's batch",
    time: "3 hr ago",
  },
];

export default function SettingsDrawer({
  open,
  onClose,
  section,
  setSection,
  theme,
  setTheme,
  accent,
  setAccent,
  tokens,
}) {
  const accentHex = ACCENTS[accent].hex;

  const { i18n } = useTranslation();
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="no-print fixed inset-0 z-40 transition-opacity duration-200"
        style={{
          background: "rgba(10,12,15,0.45)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      />

      {/* Drawer */}
      <aside
        className="no-print fixed top-0 right-0 h-screen z-50 flex flex-col transition-transform duration-300"
        style={{
          width: 320,
          maxWidth: "88vw",
          background: tokens.surface,
          borderLeft: `1px solid ${tokens.border}`,
          transform: open ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div
          className="h-16 flex items-center justify-between px-5 shrink-0"
          style={{ borderBottom: `1px solid ${tokens.border}` }}
        >
          <span
            className="f-display text-sm font-semibold"
            style={{ color: tokens.text }}
          >
            Settings
          </span>
          <button onClick={onClose} style={{ color: tokens.textMuted }}>
            <X size={18} />
          </button>
        </div>

        {/* Section switch */}
        {/* <div className="flex gap-1 px-5 pt-4 shrink-0">
          {[
            { key: "appearance", label: "Appearance", icon: Palette },
            { key: "setting", label: "setting", icon: Bell },
          ].map((s) => {
            const Icon = s.icon;
            const activeSec = section === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setSection(s.key)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs f-body"
                style={{
                  background: activeSec ? `${accentHex}1F` : "transparent",
                  color: activeSec ? accentHex : tokens.textMuted,
                }}
              >
                <Icon size={13} /> {s.label}
              </button>
            );
          })}
        </div> */}
        <div
          className="flex gap-1.5 px-5 pt-4 shrink-0 border-b pb-2"
          style={{ borderColor: tokens.border || "#e2e8f0" }}
        >
          {[
            { key: "appearance", label: "Appearance", icon: Paintbrush }, // Palette থেকে Paintbrush এ পরিবর্তন
            { key: "setting", label: "Settings", icon: Settings }, // Bell থেকে Settings এ পরিবর্তন ও 's' বড় হাতের করা
          ].map((s) => {
            const Icon = s.icon;
            const activeSec = section === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setSection(s.key)}
                className="flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-all duration-200 ease-in-out"
                style={{
                  // অ্যাক্টিভ থাকলে হালকা ব্যাকগ্রাউন্ড, না থাকলে হোভার বা নরমাল ট্রান্সপারেন্ট
                  background: activeSec ? `${accentHex}15` : "transparent",
                  color: activeSec ? accentHex : tokens.textMuted,
                  fontWeight: activeSec ? "600" : "500",
                }}
                // মাউস হোভার করলে যেন সুন্দর একটা ইফেক্ট আসে (Tailwind হোভার ক্লাসও ব্যবহার করতে পারেন)
                onMouseEnter={(e) => {
                  if (!activeSec)
                    e.currentTarget.style.background = `${tokens.textMuted}0A`;
                }}
                onMouseLeave={(e) => {
                  if (!activeSec)
                    e.currentTarget.style.background = "transparent";
                }}
              >
                <Icon
                  size={14}
                  style={{
                    strokeWidth: activeSec ? 2.5 : 2, // অ্যাক্টিভ অবস্থায় আইকন একটু বোল্ড দেখাবে
                  }}
                />
                {s.label}
              </button>
            );
          })}
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {section === "appearance" && (
            <>
              <div>
                <div
                  className="text-sm font-medium mb-2"
                  style={{ color: tokens.text }}
                >
                  Theme mode
                </div>
                <div className="flex gap-2">
                  {["light", "dark"].map((m) => (
                    <button
                      key={m}
                      onClick={() => setTheme(m)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm f-body"
                      style={{
                        background:
                          theme === m ? `${accentHex}1F` : tokens.surfaceAlt,
                        border: `1px solid ${theme === m ? accentHex : tokens.border}`,
                        color: theme === m ? accentHex : tokens.text,
                      }}
                    >
                      {m === "light" ? <Sun size={14} /> : <Moon size={14} />}
                      {m === "light" ? "Light" : "Dark"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div
                  className="text-sm font-medium mb-2"
                  style={{ color: tokens.text }}
                >
                  Accent color
                </div>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(ACCENTS).map(([key, a]) => (
                    <button
                      key={key}
                      onClick={() => setAccent(key)}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span
                        className="w-9 h-9 rounded-full"
                        style={{
                          background: a.hex,
                          outline:
                            accent === key
                              ? `2px solid ${tokens.text}`
                              : "none",
                          outlineOffset: 3,
                        }}
                      />
                      <span
                        className="text-[10px]"
                        style={{ color: tokens.textMuted }}
                      >
                        {a.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
          {section === "setting" && (
            <>
              <div className="space-y-2">
                <div className="relative inline-block w-full max-w-[140px]">
                  {/* বাম পাশের গ্লোব আইকন */}
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground">
                    <Globe
                      size={14}
                      className="opacity-70"
                      style={{ color: tokens.textMuted }}
                    />
                  </div>

                  {/* কাস্টম স্টাইলড সিলেক্ট ট্যাগ */}
                  <select
                    value={i18n.language} // কারেন্ট ল্যাঙ্গুয়েজ সিলেক্টেড রাখার জন্য
                    onChange={(e) => i18n.changeLanguage(e.target.value)}
                    className="w-full appearance-none rounded-lg border bg-transparent py-1.5 pl-8 pr-8 text-xs font-medium outline-none transition-all cursor-pointer focus:border-primary"
                    style={{
                      borderColor: tokens.border || "#e2e8f0",
                      color: SIDE.text, // আপনার সাইডবারের টেক্সট কালারের সাথে মিল রেখে
                    }}
                  >
                    <option value="en" className="bg-slate-900 text-white">
                      English
                    </option>
                    <option value="bn" className="bg-slate-900 text-white">
                      বাংলা
                    </option>
                  </select>

                  {/* ডান পাশের ড্রপডাউন অ্যারো আইকন */}
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none">
                    <ChevronDown
                      size={12}
                      className="opacity-60"
                      style={{ color: SIDE.text }}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
