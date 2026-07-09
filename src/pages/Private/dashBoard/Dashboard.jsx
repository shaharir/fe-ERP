import React from "react";
import { useOutletContext } from "react-router";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { CircleGauge, TrendingUp, Boxes, TimerOff } from "lucide-react";
import { WEEKLY_TREND, MILL_SHARE, SEED_ENTRIES } from "../../../data/mockData";
import { STATUS_GOOD, STATUS_WARN, ACCENTS } from "../../../tokens";
import Gauge from "../../../components/Gauge";

export default function Dashboard() {
  const { tokens, accentHex } = useOutletContext();
  const todayOutput = SEED_ENTRIES.filter(
    (e) => e.date === "2026-07-05",
  ).reduce((s, e) => s + e.qty, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-baseline justify-between">
        <div>
          <h2
            className="f-display text-xl font-semibold"
            style={{ color: tokens.text }}
          >
            Plant overview
          </h2>
          <p className="text-sm" style={{ color: tokens.textMuted }}>
            Saturday, July 5 2026 — everything you need, at a glance.
          </p>
        </div>
      </div>

      {/* Gauge row */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl"
        style={{
          background: tokens.surface,
          border: `1px solid ${tokens.border}`,
          "--gauge-hole": tokens.surface,
        }}
      >
        <Gauge
          label="Utilization"
          value={82}
          max={100}
          unit="%"
          accentHex={accentHex}
          icon={CircleGauge}
        />
        <Gauge
          label="Today's output"
          value={todayOutput}
          max={400}
          unit="t"
          accentHex={STATUS_GOOD}
          icon={TrendingUp}
        />
        <Gauge
          label="Active lines"
          value={3}
          max={3}
          unit="/3"
          accentHex={ACCENTS.indigo.hex}
          icon={Boxes}
        />
        <Gauge
          label="Downtime"
          value={14}
          max={100}
          unit="min"
          accentHex={STATUS_WARN}
          icon={TimerOff}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div
          className="lg:col-span-2 p-5 rounded-2xl"
          style={{
            background: tokens.surface,
            border: `1px solid ${tokens.border}`,
          }}
        >
          <h3
            className="f-display text-sm font-semibold mb-4"
            style={{ color: tokens.text }}
          >
            Weekly output trend (tons)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={WEEKLY_TREND}>
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={accentHex} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={accentHex} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} />
              <XAxis dataKey="day" stroke={tokens.textMuted} fontSize={12} />
              <YAxis stroke={tokens.textMuted} fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: tokens.surface,
                  border: `1px solid ${tokens.border}`,
                  borderRadius: 8,
                  color: tokens.text,
                }}
              />
              <Area
                type="monotone"
                dataKey="output"
                stroke={accentHex}
                fill="url(#areaFill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div
          className="p-5 rounded-2xl"
          style={{
            background: tokens.surface,
            border: `1px solid ${tokens.border}`,
          }}
        >
          <h3
            className="f-display text-sm font-semibold mb-4"
            style={{ color: tokens.text }}
          >
            Output by mill
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MILL_SHARE}>
              <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} />
              <XAxis dataKey="mill" stroke={tokens.textMuted} fontSize={11} />
              <YAxis stroke={tokens.textMuted} fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: tokens.surface,
                  border: `1px solid ${tokens.border}`,
                  borderRadius: 8,
                  color: tokens.text,
                }}
              />
              <Bar dataKey="tons" fill={accentHex} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent activity */}
      <div
        className="p-5 rounded-2xl"
        style={{
          background: tokens.surface,
          border: `1px solid ${tokens.border}`,
        }}
      >
        <h3
          className="f-display text-sm font-semibold mb-4"
          style={{ color: tokens.text }}
        >
          Recent entries
        </h3>
        <div className="space-y-2">
          {SEED_ENTRIES.slice(0, 4).map((e) => (
            <div
              key={e.id}
              className="flex items-center justify-between text-sm py-2"
              style={{ borderBottom: `1px solid ${tokens.border}` }}
            >
              <span style={{ color: tokens.text }}>{e.mill}</span>
              <span className="f-mono" style={{ color: tokens.textMuted }}>
                {e.qty} t · {e.shift}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
