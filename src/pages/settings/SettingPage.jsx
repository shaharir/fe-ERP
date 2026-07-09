import React from "react";
import { useOutletContext, Link } from "react-router-dom";
import { Paintbrush, Building2, Users, Palette } from "lucide-react";

export default function SettingPage() {
  const { tokens, accentHex } = useOutletContext();

  const cards = [
    { icon: Paintbrush, title: "Invoice Designer", desc: "ইনভয়েসের ডিজাইন টেমপ্লেট তৈরি ও সেভ করুন।", to: "/settings/invoice-designer" },
    { icon: Building2, title: "Company Profile", desc: "কোম্পানির নাম, লোগো, ঠিকানা পরিবর্তন করুন।", to: "#" },
    { icon: Users, title: "User & Roles", desc: "ইউজার অ্যাক্সেস ও পারমিশন ম্যানেজ করুন।", to: "#" },
    { icon: Palette, title: "Appearance", desc: "থিম, রং ও ল্যাঙ্গুয়েজ পরিবর্তন করুন (টপবারের গিয়ার আইকনে)।", to: "#" },
  ];

  return (
    <div>
      <h2 className="f-display text-lg sm:text-xl font-semibold mb-1" style={{ color: tokens.text }}>Setting</h2>
      <p className="text-xs sm:text-sm mb-4" style={{ color: tokens.textMuted }}>সফটওয়্যারের সব সেটিংস এখান থেকে নিয়ন্ত্রণ করুন।</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Link
            key={c.title}
            to={c.to}
            className="p-5 rounded-2xl block hover:opacity-90 transition-opacity"
            style={{ background: tokens.surface, border: `1px solid ${tokens.border}` }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${accentHex}22`, color: accentHex }}>
              <c.icon size={18} />
            </div>
            <div className="f-display text-sm font-semibold" style={{ color: tokens.text }}>{c.title}</div>
            <div className="text-xs mt-1" style={{ color: tokens.textMuted }}>{c.desc}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
