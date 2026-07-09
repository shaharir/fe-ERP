import { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { SEED_ENTRIES } from "../data/mockData";
import { ACCENTS, DARK, LIGHT } from "../tokens";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import SettingsDrawer from "./SettingsDrawer";
import TabBar from "./TabBar";
import { useTheme } from "./contexts/ThemeContext";
// import { useTheme } from "../context/ThemeContext";

export default function FullLayout() {
  const navigate = useNavigate();

  // Theme Context
  const { theme, setTheme, accent, setAccent } = useTheme();

  const [user] = useState({ name: "sumon" });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState("appearance");
  const [entries, setEntries] = useState(SEED_ENTRIES);

  const addEntry = (entry) => {
    setEntries((prev) => [entry, ...prev]);
  };

  const tokens = theme === "light" ? LIGHT : DARK;
  const accentHex = ACCENTS[accent].hex;

  const [tabs, setTabs] = useState([
    {
      id: "dashboard",
      moduleKey: "dashboard",
      title: "Dashboard",
      path: "/",
    },
  ]);

  const [activeId, setActiveId] = useState("dashboard");

  const openTab = (item) => {
    const existing = tabs.find((t) => t.moduleKey === item.key);

    if (existing) {
      setActiveId(existing.id);
      navigate(existing.path);
      return;
    }

    const id = `${item.key}-${Date.now()}`;

    setTabs((prev) => [
      ...prev,
      {
        id,
        moduleKey: item.key,
        title: item.label,
        path: item.path,
      },
    ]);

    setActiveId(id);
    navigate(item.path);
  };

  const closeTab = (id) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.id !== id);

      if (activeId === id && next.length) {
        const previousTab = next[next.length - 1];
        setActiveId(previousTab.id);
        navigate(previousTab.path);
      }

      return next;
    });
  };

  const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div
      className="flex w-full h-screen f-body"
      style={{
        background: tokens.bg,
        color: tokens.text,
      }}
    >
      <Sidebar
        collapsed={collapsed}
        onOpen={openTab}
        activeKey={activeTab?.moduleKey}
        accentHex={accentHex}
        tabs={tabs}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          collapsed={collapsed}
          onToggleCollapsed={() => {
            if (window.innerWidth < 1024) {
              setMobileOpen((v) => !v);
            } else {
              setCollapsed((c) => !c);
            }
          }}
          onOpenSettings={() => {
            setDrawerSection("appearance");
            setDrawerOpen(true);
          }}
          user={user}
          onLogout={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
          tokens={tokens}
          accent={accent}
        />

        <TabBar
          tabs={tabs}
          activeId={activeId}
          onSelect={(id) => {
            const tab = tabs.find((t) => t.id === id);

            if (!tab) return;

            setActiveId(id);
            navigate(tab.path);
          }}
          onClose={closeTab}
          tokens={tokens}
          accentHex={accentHex}
        />

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 lg:p-6">
          <Outlet
            context={{
              tokens,
              accentHex,
              entries,
              addEntry,
            }}
          />
        </div>
      </div>

      <SettingsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        section={drawerSection}
        setSection={setDrawerSection}
        theme={theme}
        setTheme={setTheme}
        accent={accent}
        setAccent={setAccent}
        tokens={tokens}
      />
    </div>
  );
}
