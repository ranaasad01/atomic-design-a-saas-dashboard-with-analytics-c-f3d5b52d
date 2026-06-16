"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users, AlertCircle, ArrowUpRight, ArrowDownRight, CheckCircle, Clock, XCircle, RefreshCw, Filter, Download, Calendar } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    id: "mrr",
    title: "Monthly Recurring Revenue",
    value: 52840,
    change: 12.4,
    prefix: "$",
    suffix: "",
    icon: DollarSign,
    color: "indigo",
    description: "vs last month",
  },
  {
    id: "arr",
    title: "Annual Recurring Revenue",
    value: 634080,
    change: 18.7,
    prefix: "$",
    suffix: "",
    icon: TrendingUp,
    color: "violet",
    description: "projected ARR",
  },
  {
    id: "churn",
    title: "Churn Rate",
    value: 3.2,
    change: -0.8,
    prefix: "",
    suffix: "%",
    icon: AlertCircle,
    color: "rose",
    description: "monthly churn",
  },
  {
    id: "arpu",
    title: "Avg Revenue Per User",
    value: 84,
    change: 5.1,
    prefix: "$",
    suffix: "",
    icon: Users,
    color: "emerald",
    description: "per active user",
  },
];

const revenueByPlan = [
  { month: "Jan", Starter: 8200, Pro: 18400, Enterprise: 12000 },
  { month: "Feb", Starter: 8800, Pro: 19200, Enterprise: 13500 },
  { month: "Mar", Starter: 9100, Pro: 20100, Enterprise: 15000 },
  { month: "Apr", Starter: 9400, Pro: 21500, Enterprise: 16200 },
  { month: "May", Starter: 9800, Pro: 22800, Enterprise: 17500 },
  { month: "Jun", Starter: 10200, Pro: 24100, Enterprise: 19000 },
  { month: "Jul", Starter: 10600, Pro: 25300, Enterprise: 20500 },
  { month: "Aug", Starter: 11000, Pro: 26800, Enterprise: 22000 },
  { month: "Sep", Starter: 11400, Pro: 28200, Enterprise: 23500 },
  { month: "Oct", Starter: 11800, Pro: 29600, Enterprise: 25000 },
  { month: "Nov", Starter: 12200, Pro: 31000, Enterprise: 26500 },
  { month: "Dec", Starter: 12600, Pro: 32400, Enterprise: 28000 },
];

const churnData = [
  { month: "Jan", churnRate: 4.8, newChurned: 42 },
  { month: "Feb", churnRate: 4.5, newChurned: 39 },
  { month: "Mar", churnRate: 4.2, newChurned: 36 },
  { month: "Apr", churnRate: 4.0, newChurned: 34 },
  { month: "May", churnRate: 3.9, newChurned: 33 },
  { month: "Jun", churnRate: 3.7, newChurned: 31 },
  { month: "Jul", churnRate: 3.5, newChurned: 29 },
  { month: "Aug", churnRate: 3.4, newChurned: 28 },
  { month: "Sep", churnRate: 3.3, newChurned: 27 },
  { month: "Oct", churnRate: 3.2, newChurned: 26 },
  { month: "Nov", churnRate: 3.1, newChurned: 25 },
  { month: "Dec", churnRate: 3.2, newChurned: 26 },
];

const mrrGrowth = [
  { month: "Jan", mrr: 38600 },
  { month: "Feb", mrr: 41500 },
  { month: "Mar", mrr: 44200 },
  { month: "Apr", mrr: 47100 },
  { month: "May", mrr: 50100 },
  { month: "Jun", mrr: 53300 },
  { month: "Jul", mrr: 56400 },
  { month: "Aug", mrr: 59800 },
  { month: "Sep", mrr: 63100 },
  { month: "Oct", mrr: 66400 },
  { month: "Nov", mrr: 69700 },
  { month: "Dec", mrr: 73000 },
];

const transactions = [
  { id: "TXN-001", customer: "Acme Corporation", email: "billing@acme.com", amount: 1200, plan: "Enterprise", status: "Paid", date: "2024-12-15" },
  { id: "TXN-002", customer: "Bright Futures Inc", email: "admin@brightfutures.io", amount: 79, plan: "Pro", status: "Paid", date: "2024-12-14" },
  { id: "TXN-003", customer: "DevStream Labs", email: "finance@devstream.dev", amount: 79, plan: "Pro", status: "Pending", date: "2024-12-14" },
  { id: "TXN-004", customer: "Nexus Dynamics", email: "accounts@nexusdyn.com", amount: 2400, plan: "Enterprise", status: "Paid", date: "2024-12-13" },
  { id: "TXN-005", customer: "Pixel Forge Studio", email: "pay@pixelforge.co", amount: 29, plan: "Starter", status: "Paid", date: "2024-12-13" },
  { id: "TXN-006", customer: "CloudPath Systems", email: "billing@cloudpath.net", amount: 79, plan: "Pro", status: "Failed", date: "2024-12-12" },
  { id: "TXN-007", customer: "Orbit Analytics", email: "ops@orbitanalytics.ai", amount: 1200, plan: "Enterprise", status: "Paid", date: "2024-12-12" },
  { id: "TXN-008", customer: "Sprout Marketing", email: "hello@sproutmkt.com", amount: 29, plan: "Starter", status: "Refunded", date: "2024-12-11" },
  { id: "TXN-009", customer: "Ironclad Security", email: "finance@ironclad.io", amount: 79, plan: "Pro", status: "Paid", date: "2024-12-11" },
  { id: "TXN-010", customer: "Vantage Point Co", email: "billing@vantagepoint.co", amount: 2400, plan: "Enterprise", status: "Paid", date: "2024-12-10" },
  { id: "TXN-011", customer: "Mosaic Creative", email: "pay@mosaiccreative.com", amount: 29, plan: "Starter", status: "Paid", date: "2024-12-10" },
  { id: "TXN-012", customer: "Quantum Leap Tech", email: "accounts@quantumleap.tech", amount: 79, plan: "Pro", status: "Pending", date: "2024-12-09" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}k`;
  return `$${value.toLocaleString()}`;
}

function formatValue(value: number, prefix: string, suffix: string): string {
  if (prefix === "$") {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}k`;
    return `$${value.toLocaleString()}`;
  }
  return `${prefix}${value.toLocaleString()}${suffix}`;
}

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  Paid: {
    label: "Paid",
    color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: <CheckCircle className="w-3 h-3" />,
  },
  Pending: {
    label: "Pending",
    color: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    icon: <Clock className="w-3 h-3" />,
  },
  Failed: {
    label: "Failed",
    color: "text-rose-400 bg-rose-400/10 border-rose-400/20",
    icon: <XCircle className="w-3 h-3" />,
  },
  Refunded: {
    label: "Refunded",
    color: "text-slate-400 bg-slate-400/10 border-slate-400/20",
    icon: <RefreshCw className="w-3 h-3" />,
  },
};

const planConfig: Record<string, string> = {
  Starter: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  Pro: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  Enterprise: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
};

const colorMap: Record<string, { gradient: string; glow: string; text: string; border: string }> = {
  indigo: {
    gradient: "from-indigo-500/20 to-indigo-600/5",
    glow: "shadow-indigo-500/20",
    text: "text-indigo-400",
    border: "border-indigo-500/20",
  },
  violet: {
    gradient: "from-violet-500/20 to-violet-600/5",
    glow: "shadow-violet-500/20",
    text: "text-violet-400",
    border: "border-violet-500/20",
  },
  rose: {
    gradient: "from-rose-500/20 to-rose-600/5",
    glow: "shadow-rose-500/20",
    text: "text-rose-400",
    border: "border-rose-500/20",
  },
  emerald: {
    gradient: "from-emerald-500/20 to-emerald-600/5",
    glow: "shadow-emerald-500/20",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
  },
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl p-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label ?? ""}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-300">{entry.name}:</span>
          <span className="text-white font-semibold">
            {entry.name === "churnRate"
              ? `${(entry.value ?? 0).toFixed(1)}%`
              : entry.name === "newChurned"
              ? `${entry.value ?? 0} users`
              : formatCurrency(entry.value ?? 0)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function RevenuePage() {
  const [txFilter, setTxFilter] = useState<string>("All");
  const [dateRange, setDateRange] = useState<string>("12mo");

  const filterOptions = ["All", "Paid", "Pending", "Failed", "Refunded"];

  const filteredTransactions =
    txFilter === "All"
      ? transactions
      : transactions.filter((tx) => tx.status === txFilter);

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.05] rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[300px] bg-violet-600/[0.04] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[300px] bg-rose-600/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Page Header ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <DollarSign className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Revenue Intelligence</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Revenue Overview
              </h1>
              <p className="mt-1.5 text-slate-400 text-sm">
                Track MRR, ARR, churn, and transaction history across all plan tiers.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-xl p-1">
                {["3mo", "6mo", "12mo"].map((range) => (
                  <button
                    key={range}
                    onClick={() => setDateRange(range)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                      dateRange === range
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.07] transition-all duration-200 text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
        >
          {kpiCards.map((card) => {
            const colors = colorMap[card.color] ?? colorMap.indigo;
            const Icon = card.icon;
            const isPositive = card.change >= 0;
            const isChurn = card.id === "churn";
            const goodChange = isChurn ? !isPositive : isPositive;

            return (
              <motion.div
                key={card.id}
                variants={scaleIn}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br ${colors.gradient} backdrop-blur-sm p-5 shadow-xl ${colors.glow}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors.gradient} border ${colors.border} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
                    goodChange
                      ? "text-emerald-400 bg-emerald-400/10"
                      : "text-rose-400 bg-rose-400/10"
                  }`}>
                    {goodChange ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(card.change)}%
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-400 font-medium">{card.title}</p>
                  <p className="text-2xl font-bold text-white tracking-tight">
                    {formatValue(card.value, card.prefix, card.suffix)}
                  </p>
                  <p className="text-xs text-slate-500">{card.description}</p>
                </div>
                {/* Decorative glow orb */}
                <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br ${colors.gradient} blur-2xl opacity-60`} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Charts Row 1: Revenue by Plan + MRR Growth ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 xl:grid-cols-5 gap-6 mb-6"
        >
          {/* Stacked Bar: Revenue by Plan */}
          <motion.div
            variants={fadeInUp}
            className="xl:col-span-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">Revenue by Plan Tier</h2>
                <p className="text-xs text-slate-500 mt-0.5">Monthly breakdown across Starter, Pro & Enterprise</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />Starter</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-violet-500 inline-block" />Pro</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />Enterprise</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={revenueByPlan} barSize={18} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Bar dataKey="Starter" stackId="a" fill="#0ea5e9" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Pro" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Enterprise" stackId="a" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Area: MRR Growth */}
          <motion.div
            variants={fadeInUp}
            className="xl:col-span-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm p-6"
          >
            <div className="mb-6">
              <h2 className="text-base font-semibold text-white">MRR Growth</h2>
              <p className="text-xs text-slate-500 mt-0.5">12-month trajectory</p>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-2xl font-bold text-white">$73.0k</span>
                <span className="text-xs text-emerald-400 font-semibold mb-1 flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />+89% YoY
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mrrGrowth}>
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(99,102,241,0.3)", strokeWidth: 1 }} />
                <Area type="monotone" dataKey="mrr" name="mrr" stroke="#6366f1" strokeWidth={2} fill="url(#mrrGrad)" dot={false} activeDot={{ r: 4, fill: "#6366f1", strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>

        {/* ── Charts Row 2: Churn Rate ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-base font-semibold text-white">Churn Rate Trend</h2>
              <p className="text-xs text-slate-500 mt-0.5">Monthly churn percentage and churned user count over 12 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-rose-500 inline-block rounded" />Churn Rate %</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-amber-400 inline-block rounded" />Churned Users</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={churnData}>
              <defs>
                <linearGradient id="churnGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tickFormatter={(v) => `${v}%`} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 6]} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(244,63,94,0.2)", strokeWidth: 1 }} />
              <Line yAxisId="left" type="monotone" dataKey="churnRate" name="churnRate" stroke="#f43f5e" strokeWidth={2.5} dot={{ r: 3, fill: "#f43f5e", strokeWidth: 0 }} activeDot={{ r: 5, fill: "#f43f5e", strokeWidth: 0 }} />
              <Line yAxisId="right" type="monotone" dataKey="newChurned" name="newChurned" stroke="#fbbf24" strokeWidth={2} strokeDasharray="5 3" dot={false} activeDot={{ r: 4, fill: "#fbbf24", strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Transactions Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm overflow-hidden"
        >
          {/* Table Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b border-white/[0.06]">
            <div>
              <h2 className="text-base font-semibold text-white">Recent Transactions</h2>
              <p className="text-xs text-slate-500 mt-0.5">{filteredTransactions.length} transactions shown</p>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1">
                {filterOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setTxFilter(opt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                      txFilter === opt
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  {["Transaction ID", "Customer", "Date", "Plan", "Amount", "Status"].map((col) => (
                    <th key={col} className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(filteredTransactions ?? []).map((tx, i) => {
                  const status = statusConfig[tx.status] ?? statusConfig.Paid;
                  const planColor = planConfig[tx.plan] ?? planConfig.Starter;
                  return (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors duration-150 group"
                    >
                      <td className="px-6 py-4">
                        <span className="text-xs font-mono text-slate-400 group-hover:text-slate-300 transition-colors">
                          {tx.id}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-white">{tx.customer}</p>
                          <p className="text-xs text-slate-500">{tx.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <Calendar className="w-3 h-3" />
                          {tx.date}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${planColor}`}>
                          {tx.plan}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-white">
                          ${(tx.amount ?? 0).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${status.color}`}>
                          {status.icon}
                          {status.label}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <div className="py-16 text-center">
                <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">No transactions match this filter.</p>
              </div>
            )}
          </div>

          {/* Table Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.05]">
            <p className="text-xs text-slate-500">
              Showing {filteredTransactions.length} of {transactions.length} transactions
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors flex items-center gap-1"
            >
              View all transactions
              <ArrowUpRight className="w-3 h-3" />
            </motion.button>
          </div>
        </motion.div>

      </div>
    </main>
  );
}