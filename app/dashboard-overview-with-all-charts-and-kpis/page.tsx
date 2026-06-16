"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal, Download, RefreshCw, Calendar, ChevronDown, Star, AlertCircle, Check, Clock } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", mrr: 28400, arr: 340800, churn: 1200 },
  { month: "Feb", mrr: 31200, arr: 374400, churn: 980 },
  { month: "Mar", mrr: 34800, arr: 417600, churn: 1450 },
  { month: "Apr", mrr: 37100, arr: 445200, churn: 870 },
  { month: "May", mrr: 41600, arr: 499200, churn: 1100 },
  { month: "Jun", mrr: 44900, arr: 538800, churn: 760 },
  { month: "Jul", mrr: 48200, arr: 578400, churn: 920 },
  { month: "Aug", mrr: 51700, arr: 620400, churn: 1050 },
  { month: "Sep", mrr: 54300, arr: 651600, churn: 830 },
  { month: "Oct", mrr: 57800, arr: 693600, churn: 690 },
  { month: "Nov", mrr: 61400, arr: 736800, churn: 740 },
  { month: "Dec", mrr: 65200, arr: 782400, churn: 610 },
];

const userGrowthData = [
  { month: "Jan", active: 1240, new: 320, churned: 85 },
  { month: "Feb", active: 1480, new: 410, churned: 92 },
  { month: "Mar", active: 1720, new: 380, churned: 78 },
  { month: "Apr", active: 2010, new: 450, churned: 110 },
  { month: "May", active: 2380, new: 520, churned: 95 },
  { month: "Jun", active: 2740, new: 490, churned: 88 },
  { month: "Jul", active: 3120, new: 560, churned: 102 },
  { month: "Aug", active: 3490, new: 610, churned: 115 },
  { month: "Sep", active: 3820, new: 580, churned: 98 },
  { month: "Oct", active: 4210, new: 640, churned: 87 },
  { month: "Nov", active: 4680, new: 720, churned: 93 },
  { month: "Dec", active: 5140, new: 780, churned: 76 },
];

const planDistribution = [
  { name: "Enterprise", value: 18, color: "#6366F1" },
  { name: "Pro", value: 47, color: "#8B5CF6" },
  { name: "Free", value: 35, color: "#334155" },
];

const weeklySignups = [
  { day: "Mon", signups: 42 },
  { day: "Tue", signups: 67 },
  { day: "Wed", signups: 55 },
  { day: "Thu", signups: 89 },
  { day: "Fri", signups: 73 },
  { day: "Sat", signups: 31 },
  { day: "Sun", signups: 24 },
];

const kpiCards = [
  {
    title: "Monthly Recurring Revenue",
    value: 65200,
    prefix: "$",
    change: 12.4,
    changeLabel: "vs last month",
    icon: DollarSign,
    color: "indigo",
    gradient: "from-indigo-500/20 to-indigo-600/5",
    border: "border-indigo-500/20",
    iconBg: "bg-indigo-500/15",
    iconColor: "text-indigo-400",
  },
  {
    title: "Active Users",
    value: 5140,
    prefix: "",
    change: 9.8,
    changeLabel: "vs last month",
    icon: Users,
    color: "violet",
    gradient: "from-violet-500/20 to-violet-600/5",
    border: "border-violet-500/20",
    iconBg: "bg-violet-500/15",
    iconColor: "text-violet-400",
  },
  {
    title: "Annual Recurring Revenue",
    value: 782400,
    prefix: "$",
    change: 18.2,
    changeLabel: "vs last year",
    icon: TrendingUp,
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/20",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
  },
  {
    title: "Churn Rate",
    value: 1.4,
    prefix: "",
    suffix: "%",
    change: -0.3,
    changeLabel: "vs last month",
    icon: Activity,
    color: "rose",
    gradient: "from-rose-500/20 to-rose-600/5",
    border: "border-rose-500/20",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
  },
];

const recentTransactions = [
  { id: "TXN-8821", customer: "Acme Corp", email: "billing@acme.com", plan: "Enterprise", amount: 2400, status: "Paid", date: "Dec 28" },
  { id: "TXN-8820", customer: "Stripe Inc", email: "finance@stripe.com", plan: "Pro", amount: 149, status: "Paid", date: "Dec 28" },
  { id: "TXN-8819", customer: "Notion HQ", email: "accounts@notion.so", plan: "Pro", amount: 149, status: "Pending", date: "Dec 27" },
  { id: "TXN-8818", customer: "Vercel LLC", email: "billing@vercel.com", plan: "Enterprise", amount: 2400, status: "Paid", date: "Dec 27" },
  { id: "TXN-8817", customer: "Linear App", email: "pay@linear.app", plan: "Pro", amount: 149, status: "Failed", date: "Dec 26" },
  { id: "TXN-8816", customer: "Figma Inc", email: "billing@figma.com", plan: "Enterprise", amount: 2400, status: "Paid", date: "Dec 26" },
  { id: "TXN-8815", customer: "Loom Video", email: "finance@loom.com", plan: "Pro", amount: 149, status: "Refunded", date: "Dec 25" },
];

const topUsers = [
  { name: "Sarah Chen", email: "s.chen@acme.com", plan: "Enterprise", mrr: 2400, growth: 12.4, avatar: "SC" },
  { name: "Marcus Webb", email: "m.webb@stripe.com", plan: "Enterprise", mrr: 2400, growth: 8.1, avatar: "MW" },
  { name: "Priya Nair", email: "p.nair@notion.so", plan: "Pro", mrr: 149, growth: 22.7, avatar: "PN" },
  { name: "James Liu", email: "j.liu@vercel.com", plan: "Enterprise", mrr: 2400, growth: 5.3, avatar: "JL" },
  { name: "Aisha Okonkwo", email: "a.okonkwo@linear.app", plan: "Pro", mrr: 149, growth: 31.2, avatar: "AO" },
];

const alerts = [
  { type: "warning", message: "3 Pro users approaching plan limits", time: "5m ago" },
  { type: "success", message: "MRR milestone: $65k reached this month", time: "1h ago" },
  { type: "error", message: "Payment failed for Linear App — retry pending", time: "2h ago" },
  { type: "info", message: "Weekly cohort report generated and ready", time: "4h ago" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(val: number): string {
  if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
  return `$${val}`;
}

function formatNumber(val: number): string {
  if (val >= 1000) return `${(val / 1000).toFixed(1)}k`;
  return `${val}`;
}

const statusStyles: Record<string, string> = {
  Paid: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  Pending: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  Failed: "bg-rose-500/15 text-rose-400 border-rose-500/25",
  Refunded: "bg-slate-500/15 text-slate-400 border-slate-500/25",
};

const planStyles: Record<string, string> = {
  Enterprise: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
  Pro: "bg-violet-500/15 text-violet-300 border-violet-500/25",
  Free: "bg-slate-500/15 text-slate-400 border-slate-500/25",
};

const alertStyles: Record<string, { bg: string; icon: React.ReactNode }> = {
  warning: {
    bg: "bg-amber-500/10 border-amber-500/20",
    icon: <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />,
  },
  success: {
    bg: "bg-emerald-500/10 border-emerald-500/20",
    icon: <Check className="w-4 h-4 text-emerald-400 shrink-0" />,
  },
  error: {
    bg: "bg-rose-500/10 border-rose-500/20",
    icon: <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />,
  },
  info: {
    bg: "bg-indigo-500/10 border-indigo-500/20",
    icon: <Clock className="w-4 h-4 text-indigo-400 shrink-0" />,
  },
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl p-3 shadow-2xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-semibold">
            {entry.name === "mrr" || entry.name === "arr" || entry.name === "churn"
              ? formatCurrency(entry.value)
              : (entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function DashboardOverviewPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeRange, setActiveRange] = useState<"7d" | "30d" | "90d" | "1y">("1y");
  const [activeTab, setActiveTab] = useState<"revenue" | "users">("revenue");

  const ranges: Array<"7d" | "30d" | "90d" | "1y"> = ["7d", "30d", "90d", "1y"];

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.06] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[300px] bg-violet-600/[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Page Header ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Dashboard Overview
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              All charts, KPIs, and metrics — December 2024
            </p>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 text-sm hover:bg-white/[0.08] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Dec 2024</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.button>
            <motion.button
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 text-sm hover:bg-white/[0.08] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </motion.button>
            <motion.button
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03, rotate: 180 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="p-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:bg-white/[0.08] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          {kpiCards.map((card) => {
            const Icon = card.icon;
            const isPositive = card.change >= 0;
            const isChurn = card.title === "Churn Rate";
            const good = isChurn ? !isPositive : isPositive;
            return (
              <motion.div
                key={card.title}
                variants={shouldReduceMotion ? undefined : scaleIn}
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} border ${card.border} p-5 cursor-default`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                      good
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {good ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {Math.abs(card.change)}
                    {card.suffix ?? "%"}
                  </span>
                </div>
                <p className="text-slate-400 text-xs font-medium mb-1">{card.title}</p>
                <p className="text-2xl font-bold text-white tracking-tight">
                  {card.prefix}
                  {card.suffix === "%"
                    ? card.value
                    : card.value >= 1000
                    ? card.value >= 100000
                      ? `${((card.value as number) / 1000).toFixed(0)}k`
                      : `${((card.value as number) / 1000).toFixed(1)}k`
                    : card.value}
                  {card.suffix ?? ""}
                </p>
                <p className="text-slate-500 text-xs mt-1">{card.changeLabel}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Main Chart: Revenue / Users ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {activeTab === "revenue" ? "Revenue Trends" : "User Growth"}
              </h2>
              <p className="text-slate-500 text-sm mt-0.5">
                {activeTab === "revenue"
                  ? "MRR, ARR, and churn revenue over time"
                  : "Active, new, and churned users over time"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* Tab toggle */}
              <div className="flex items-center bg-white/[0.05] rounded-lg p-0.5 border border-white/[0.07]">
                {(["revenue", "users"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 capitalize ${
                      activeTab === tab
                        ? "bg-indigo-600 text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              {/* Range selector */}
              <div className="flex items-center bg-white/[0.05] rounded-lg p-0.5 border border-white/[0.07]">
                {ranges.map((r) => (
                  <button
                    key={r}
                    onClick={() => setActiveRange(r)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                      activeRange === r
                        ? "bg-indigo-600 text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {activeTab === "revenue" ? (
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="arrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v)} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#94a3b8" }} />
                  <Area type="monotone" dataKey="mrr" stroke="#6366F1" strokeWidth={2} fill="url(#mrrGrad)" dot={false} activeDot={{ r: 5, fill: "#6366F1" }} />
                  <Area type="monotone" dataKey="arr" stroke="#8B5CF6" strokeWidth={2} fill="url(#arrGrad)" dot={false} activeDot={{ r: 5, fill: "#8B5CF6" }} />
                  <Area type="monotone" dataKey="churn" stroke="#f43f5e" strokeWidth={1.5} fill="none" dot={false} activeDot={{ r: 4, fill: "#f43f5e" }} strokeDasharray="4 3" />
                </AreaChart>
              ) : (
                <AreaChart data={userGrowthData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v)} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#94a3b8" }} />
                  <Area type="monotone" dataKey="active" stroke="#6366F1" strokeWidth={2} fill="url(#activeGrad)" dot={false} activeDot={{ r: 5, fill: "#6366F1" }} />
                  <Area type="monotone" dataKey="new" stroke="#10b981" strokeWidth={2} fill="url(#newGrad)" dot={false} activeDot={{ r: 5, fill: "#10b981" }} />
                  <Area type="monotone" dataKey="churned" stroke="#f43f5e" strokeWidth={1.5} fill="none" dot={false} activeDot={{ r: 4, fill: "#f43f5e" }} strokeDasharray="4 3" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── Secondary Charts Row ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {/* Weekly Signups Bar Chart */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="lg:col-span-2 rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">Weekly Signups</h2>
                <p className="text-slate-500 text-xs mt-0.5">New user registrations by day</p>
              </div>
              <span className="text-xs text-slate-500 bg-white/[0.05] border border-white/[0.07] px-2.5 py-1 rounded-lg">
                This week
              </span>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklySignups} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="signups" fill="#6366F1" radius={[6, 6, 0, 0]} maxBarSize={40}>
                    {weeklySignups.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.signups === Math.max(...weeklySignups.map((d) => d.signups)) ? "#8B5CF6" : "#6366F1"}
                        fillOpacity={0.85}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Plan Distribution Pie */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-white">Plan Mix</h2>
                <p className="text-slate-500 text-xs mt-0.5">Distribution by plan tier</p>
              </div>
            </div>
            <div className="h-40 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={68}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "#1A1A2E",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      fontSize: "12px",
                      color: "#fff",
                    }}
                    formatter={(value: number) => [`${value}%`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {planDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-slate-400 text-xs">{item.name}</span>
                  </div>
                  <span className="text-white text-xs font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── MRR Line Sparkline + Alerts Row ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {/* MRR Trend Sparkline */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
          >
            <h2 className="text-base font-semibold text-white mb-1">MRR Trend</h2>
            <p className="text-slate-500 text-xs mb-4">Monthly growth trajectory</p>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="mrr"
                    stroke="url(#lineGrad)"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, fill: "#6366F1", strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Alerts */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="lg:col-span-2 rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-white">Recent Alerts</h2>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                View all
              </button>
            </div>
            <div className="space-y-2.5">
              {alerts.map((alert, i) => {
                const style = alertStyles[alert.type] ?? alertStyles["info"];
                return (
                  <motion.div
                    key={i}
                    variants={shouldReduceMotion ? undefined : fadeInUp}
                    className={`flex items-start gap-3 p-3 rounded-xl border ${style.bg} transition-all`}
                  >
                    {style.icon}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-200 leading-snug">{alert.message}</p>
                    </div>
                    <span className="text-xs text-slate-500 shrink-0">{alert.time}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Transactions Table ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
            <div>
              <h2 className="text-base font-semibold text-white">Recent Transactions</h2>
              <p className="text-slate-500 text-xs mt-0.5">Latest billing activity across all plans</p>
            </div>
            <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  {["Transaction", "Customer", "Plan", "Amount", "Status", "Date"].map((h) => (
                    <th
                      key={h}
                      className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(recentTransactions ?? []).map((tx, i) => (
                  <motion.tr
                    key={tx.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, x: -8 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-3.5 font-mono text-xs text-slate-400">{tx.id}</td>
                    <td className="px-6 py-3.5">
                      <div>
                        <p className="text-white font-medium text-sm">{tx.customer}</p>
                        <p className="text-slate-500 text-xs">{tx.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${planStyles[tx.plan] ?? planStyles["Free"]}`}>
                        {tx.plan}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-white font-semibold">
                      ${(tx.amount ?? 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${statusStyles[tx.status] ?? statusStyles["Pending"]}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-slate-400 text-xs">{tx.date}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Top Users ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
            <div>
              <h2 className="text-base font-semibold text-white">Top Customers by MRR</h2>
              <p className="text-slate-500 text-xs mt-0.5">Highest-value accounts this month</p>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-white/[0.05] text-slate-400 hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {(topUsers ?? []).map((user, i) => (
              <motion.div
                key={user.email}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                whileHover={shouldReduceMotion ? undefined : { backgroundColor: "rgba(255,255,255,0.02)" }}
                className="flex items-center gap-4 px-6 py-4 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{user.name}</p>
                  <p className="text-slate-500 text-xs truncate">{user.email}</p>
                </div>
                <span className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${planStyles[user.plan] ?? planStyles["Free"]}`}>
                  {user.plan}
                </span>
                <div className="text-right shrink-0">
                  <p className="text-white text-sm font-semibold">${(user.mrr ?? 0).toLocaleString()}</p>
                  <p className="text-emerald-400 text-xs flex items-center justify-end gap-0.5">
                    <TrendingUp className="w-3 h-3" />
                    +{user.growth}%
                  </p>
                </div>
                <div className="hidden md:flex items-center">
                  {[...Array(5)].map((_, si) => (
                    <Star
                      key={si}
                      className={`w-3 h-3 ${si < (user.plan === "Enterprise" ? 5 : user.plan === "Pro" ? 3 : 1) ? "text-amber-400 fill-amber-400" : "text-slate-700"}`}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Bottom Spacer ── */}
        <div className="h-8" />
      </div>
    </main>
  );
}