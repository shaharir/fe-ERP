import React, { useState } from "react";
import {
  Search,
  Menu,
  Settings as SettingsIcon,
  LogOut,
  User,
  Bell,
  ChevronDown,
} from "lucide-react";
import { ACCENTS } from "../tokens";
import { useNavigate } from "react-router";

export default function TopBar({
  collapsed,
  onToggleCollapsed,
  onOpenSettings,
  user,
  onLogout,
  tokens,
  accent,
}) {
  const [openProfile, setOpenProfile] = useState(false);
  const accentHex = ACCENTS[accent].hex;
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/profile");
  };
  return (
    <div
      className="no-print h-16 flex items-center gap-2 sm:gap-4 px-3 sm:px-5 shrink-0"
      style={{
        background: tokens.surface,
        borderBottom: `1px solid ${tokens.border}`,
      }}
    >
      <button
        onClick={onToggleCollapsed}
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{
          background: tokens.surfaceAlt,
          border: `1px solid ${tokens.border}`,
          color: tokens.text,
        }}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <Menu size={16} />
      </button>

      <div
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg flex-1 max-w-sm"
        style={{
          background: tokens.surfaceAlt,
          border: `1px solid ${tokens.border}`,
        }}
      >
        <Search size={15} style={{ color: tokens.textMuted }} />
        <input
          placeholder="Search production, reports, mills…"
          className="bg-transparent outline-none text-sm w-full f-body"
          style={{ color: tokens.text }}
        />
      </div>

      <div className="flex-1" />

      <button
        onClick={() => onOpenSettings("notifications")}
        className="w-9 h-9 rounded-lg flex items-center justify-center relative"
        style={{
          background: tokens.surfaceAlt,
          border: `1px solid ${tokens.border}`,
          color: tokens.text,
        }}
        title="Notifications"
      >
        <Bell size={16} />
        <span
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
          style={{ background: accentHex }}
        />
      </button>

      <button
        onClick={() => onOpenSettings("appearance")}
        className="w-9 h-9 rounded-lg flex items-center justify-center"
        style={{
          background: tokens.surfaceAlt,
          border: `1px solid ${tokens.border}`,
          color: tokens.text,
        }}
        title="Settings"
      >
        <SettingsIcon size={16} />
      </button>

      <div className="relative">
        <button
          onClick={() => setOpenProfile((v) => !v)}
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg"
          style={{
            background: tokens.surfaceAlt,
            border: `1px solid ${tokens.border}`,
          }}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center f-display text-xs font-semibold"
            style={{ background: accentHex, color: "#14181D" }}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span
            className="hidden sm:inline text-sm f-body"
            style={{ color: tokens.text }}
          >
            {user.name}
          </span>
          <ChevronDown size={14} style={{ color: tokens.textMuted }} />
        </button>
        {openProfile && (
          <div
            className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl z-20 overflow-hidden f-body text-sm"
            style={{
              background: tokens.surface,
              border: `1px solid ${tokens.border}`,
            }}
          >
            <div
              className="px-4 py-3"
              style={{ borderBottom: `1px solid ${tokens.border}` }}
            >
              <div style={{ color: tokens.text }} className="font-medium">
                {user.name}
              </div>
              <div
                style={{ color: tokens.textMuted }}
                className="text-xs truncate"
              >
                {user.email || "operator@forgedesk.com"}
              </div>
            </div>
            <button
              className="w-full flex items-center gap-2 px-4 py-2.5 text-left"
              style={{ color: tokens.text }}
              onClick={handleClick}
            >
              <User size={14} /> Profile
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-left"
              style={{ color: "#D9607A" }}
            >
              <LogOut size={14} /> Log out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
