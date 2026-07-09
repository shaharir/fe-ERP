import React, { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Truck,
  Repeat,
  FileInput,
  FileOutput,
  ClipboardList,
  Boxes,
  Package,
  Factory,
  FileBarChart2,
  Settings,
  ChevronDown,
  ChevronRight,
  Paintbrush,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { SIDE } from "../tokens";
import DarpanLogo from "../assets/logo/Darpan.png";
import { useTranslation } from "react-i18next";

export const NAV_ITEMS = [
  {
    key: "dashboard",
    label: "dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    key: "chart-of-account",
    label: "Chart of Account",
    icon: BookOpen,
    path: "/accounts/chart-of-account",
  },
  {
    key: "customer-vendor",
    label: "Customer / Vendor",
    icon: Users,
    children: [
      { key: "customers", label: "Customer (Debtors)", icon: Users, path: "/customer-vendor/customers" },
      { key: "suppliers", label: "Supplier (Creditors)", icon: Truck, path: "/customer-vendor/suppliers" },
    ],
  },
  {
    key: "transactions-invoice",
    label: "Transactions / Invoice",
    icon: Repeat,
    children: [
      { key: "transactions", label: "Transactions", icon: Repeat, path: "/transactions" },
      { key: "purchase-invoice", label: "Purchase Invoice", icon: FileInput, path: "/transactions/purchase-invoice" },
      { key: "sales-invoice", label: "Sales Invoice", icon: FileOutput, path: "/transactions/sales-invoice" },
      { key: "order-panel", label: "Order Panel", icon: ClipboardList, path: "/transactions/order-panel" },
    ],
  },
  {
    key: "product-warehouse",
    label: "Product & W-Houses",
    icon: Boxes,
    children: [
      { key: "product-inventory", label: "Product / Inventory", icon: Package, path: "/product/inventory" },
    ],
  },
  {
    key: "production",
    label: "production",
    icon: Factory,
    children: [
      { key: "mills", label: "Mills", icon: Boxes, path: "/production/mills" },
      { key: "seed", label: "Seed Entry", icon: Package, path: "/production/seed-entry" },
      { key: "dispatch", label: "Dispatch", icon: Truck, path: "/production/dispatch" },
    ],
  },
  {
    key: "reporting",
    label: "Reporting",
    icon: FileBarChart2,
    children: [
      { key: "display-reports", label: "Display Reports", icon: FileBarChart2, path: "/reports/display" },
      { key: "daily-report", label: "Daily Report", icon: FileBarChart2, path: "/reports/daily" },
      { key: "monthly-report", label: "Monthly Report", icon: FileBarChart2, path: "/reports/monthly" },
    ],
  },
  {
    key: "setting",
    label: "Setting",
    icon: Settings,
    children: [
      { key: "setting", label: "General Setting", icon: Settings, path: "/settings" },
      { key: "invoice-designer", label: "Invoice Designer", icon: Paintbrush, path: "/settings/invoice-designer" },
    ],
  },
];

export default function Sidebar({ collapsed, onOpen, accentHex, mobileOpen, onCloseMobile }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const [openMenus, setOpenMenus] = useState(() => {
    const opened = {};
    NAV_ITEMS.forEach((item) => {
      if (item.children?.some((child) => location.pathname.startsWith(child.path))) {
        opened[item.key] = true;
      }
    });
    return opened;
  });

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const go = (item) => {
    onOpen?.(item);
    navigate(item.path);
    onCloseMobile?.();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden no-print" onClick={onCloseMobile} />
      )}

      <aside
        className={`no-print h-screen shrink-0 flex flex-col overflow-y-auto z-50
          fixed lg:static top-0 left-0 transition-transform duration-200
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        style={{
          width: collapsed ? 72 : 240,
          background: SIDE.bg,
          borderRight: `1px solid ${SIDE.border}`,
        }}
      >
        <div>
          {/* Logo */}
          <div
            className="h-16 flex items-center gap-3 px-5 sticky top-0"
            style={{ borderBottom: `1px solid ${SIDE.border}`, background: SIDE.bg }}
          >
            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0">
              <img src={DarpanLogo} alt="ForgeDesk" className="w-full h-full object-cover" />
            </div>

            {!collapsed && (
              <div>
                <div className="font-bold" style={{ color: SIDE.text }}>ForgeDesk</div>
                <div className="text-xs opacity-70" style={{ color: SIDE.text }}>ERP</div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="mt-4 px-3 space-y-1 pb-6">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const hasChildren = !!item.children?.length;

              const active =
                location.pathname === item.path ||
                item.children?.some((child) => location.pathname.startsWith(child.path));

              return (
                <div key={item.key}>
                  <button
                    onClick={() => {
                      if (hasChildren) {
                        toggleMenu(item.key);
                      } else {
                        go(item);
                      }
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all"
                    style={{
                      background: active ? `${accentHex}1F` : "transparent",
                      color: active ? accentHex : SIDE.text,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={17} className="shrink-0" />
                      {!collapsed && <span className="text-left">{t(item.label, item.label)}</span>}
                    </div>

                    {!collapsed && hasChildren && (openMenus[item.key] ? <ChevronDown size={15} /> : <ChevronRight size={15} />)}
                  </button>

                  {!collapsed && hasChildren && openMenus[item.key] && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const childActive = location.pathname === child.path;

                        return (
                          <button
                            key={child.key}
                            onClick={() => go(child)}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                            style={{
                              background: childActive ? `${accentHex}1F` : "transparent",
                              color: childActive ? accentHex : SIDE.text,
                            }}
                          >
                            {ChildIcon && <ChildIcon size={15} />}
                            <span className="text-left">{child.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
