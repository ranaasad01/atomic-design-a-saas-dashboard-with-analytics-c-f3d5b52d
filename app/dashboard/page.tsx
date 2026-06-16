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
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Calendar, ChevronDown, RefreshCw, Download, AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn, fadeIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData30 = [
  { date: "Jun 1", revenue: 38200, mrr: 34100 },
  { date: "Jun 4", revenue: 41500, mrr: 35200 },
  { date: "Jun 7", revenue: 39800, mrr: 35800 },
  { date: "Jun 10", revenue: 43200, mrr: 36400 },
  { date: "Jun 13", revenue: 45100, mrr: 37000 },
  { date: "Jun 16", revenue: 44600, mrr: 37500 },
  { date: "Jun 19", revenue: 47800, mrr: 38200 },
  { date: "Jun 22", revenue: 49200, mrr: 39100 },
  { date: "Jun 25", revenue: 48500, mrr: 39800 },
  { date: "Jun 28", revenue: 51300, mrr: 40600 },
  { date: "Jul 1", revenue: 52800, mrr: 41200 },
  { date: "Jul 4", revenue: 50100, mrr: 41800 },
  { date: "Jul 7", revenue: 54200, mrr: 42500 },
  { date: "Jul 10", revenue: 56700, mrr: 43300 },
];

const revenueData7 = [
  { date: "Jul 4", revenue: 50100, mrr: 41800 },
  { date: "Jul 5", revenue: 51400, mrr: 42000 },
  { date: "Jul 6", revenue: 53200, mrr: 42200 },
  { date: "Jul 7", revenue: 54200, mrr: 42500 },
  { date: "Jul 8", revenue: 55100, mrr: 42800 },
  { date: "Jul 9", revenue: 55900, mrr: 43100 },
  { date: "Jul 10", revenue: 56700, mrr: 43300 },
];

const revenueData90 = [
  { date: "Apr 1", revenue: 28400, mrr: 26000 },
  { date: "Apr 10", revenue: 30100, mrr: 27200 },
  { date: "Apr 20", revenue: 31800, mrr: 28400 },
  { date: "May 1", revenue: 33500, mrr: 29600 },
  { date: "May 10", revenue: 35200, mrr: 30800 },
  { date: "May 20", revenue: 36900, mrr: 32000 },
  { date: "Jun 1", revenue: 38200, mrr: 34100 },
  { date: "Jun 10", revenue: 43200, mrr: 36400 },
  { date: "Jun 20", revenue: 47800, mrr: 38200 },
  { date: "Jul 1", revenue: 52800, mrr: 41200 },
  { date: "Jul 10", revenue: 56700, mrr: 43300 },
];

const signupsData30 = [
  { date: "Jun 1", free: 42, pro: 18, enterprise: 3 },
  { date: "Jun 4", free: 38, pro: 22, enterprise: 2 },
  { date: "Jun 7", free: 55, pro: 25, enterprise: 4 },
  { date: "Jun 10", free: 48, pro: 20, enterprise: 5 },
  { date: "Jun 13", free: 61, pro: 28, enterprise: 3 },
  { date: "Jun 16", free: 53, pro: 24, enterprise: 6 },
  { date: "Jun 19", free: 67, pro: 31, enterprise: 4 },
  { date: "Jun 22", free: 72, pro: 35, enterprise: 7 },
  { date: "Jun 25", free: 58, pro: 29, enterprise: 5 },
  { date: "Jun 28", free: 80, pro: 38, enterprise: 8 },
  { date: "Jul 1", free: 75, pro: 42, enterprise: 6 },
  { date: "Jul 4", free: 68, pro: 36, enterprise: 9 },
  { date: "Jul 7", free: 84, pro: 44, enterprise: 7 },
  { date: "Jul 10", free: 91, pro: 48, enterprise: 11 },
];

const signupsData7 = [
  { date: "Jul 4", free: 68, pro: 36, enterprise: 9 },
  { date: "Jul 5", free: 74, pro: 39, enterprise: 8 },
  { date: "Jul 6", free: 79, pro: 41, enterprise: 10 },
  { date: "Jul 7", free: 84, pro: 44, enterprise: 7 },
  { date: "Jul 8", free: 88, pro: 46, enterprise: 9 },
  { date: "Jul 9", free: 90, pro: 47, enterprise: 10 },
  { date: "Jul 10", free: 91, pro: 48, enterprise: 11 },
];

const signupsData90 = [
  { date: "Apr 1", free: 28, pro: 12, enterprise: 2 },
  { date: "Apr 10", free: 34, pro: 14, enterprise: 2 },
  { date: "Apr 20", free: 39, pro: 16, enterprise: 3 },
  { date: "May 1", free: 44, pro: 18, enterprise: 3 },
  { date: "May 10", free: 50, pro: 21, enterprise: 4 },
  { date: "May 20", free: 56, pro: 24, enterprise: 5 },
  { date: "Jun 1", free: 62, pro: 28, enterprise: 5 },
  { date: "Jun 10", free: 70, pro: 33, enterprise: 7 },
  { date: "Jun 20", free: 78, pro: 39, enterprise: 8 },
  { date: "Jul 1", free: 85, pro: 44, enterprise: 9 },
  { date: "Jul 10", free: 91, pro: 48, enterprise: 11 },
];

const activeUsersData30 = [
  { date: "Jun 1", dau: 1240, wau: 4800, mau: 12400 },
  { date: "Jun 4", dau: 1310, wau: 5100, mau: 12800 },
  { date: "Jun 7", dau: 1280, wau: 5000, mau: 13100 },
  { date: "Jun 10", dau: 1420, wau: 5400, mau: 13500 },
  { date: "Jun 13", dau: 1500, wau: 5700, mau: 13900 },
  { date: "Jun 16", dau: 1460, wau: 5600, mau: 14200 },
  { date: "Jun 19", dau: 1580, wau: 6000, mau: 14600 },
  { date: "Jun 22", dau: 1640, wau: 6200, mau: 15000 },
  { date: "Jun 25", dau: 1600, wau: 6100, mau: 15300 },
  { date: "Jun 28", dau: 1720, wau: 6500, mau: 15700 },
  { date: "Jul 1", dau: 1780, wau: 6700, mau: 16100 },
  { date: "Jul 4", dau: 1700, wau: 6500, mau: 16400 },
  { date: "Jul 7", dau: 1840, wau: 6900, mau: 16800 },
  { date: "Jul 10", dau: 1920, wau: 7200, mau: 17200 },
];

const activeUsersData7 = [
  { date: "Jul 4", dau: 1700, wau: 6500, mau: 16400 },
  { date: "Jul 5", dau: 1760, wau: 6650, mau: 16600 },
  { date: "Jul 6", dau: 1800, wau: 6780, mau: 16700 },
  { date: "Jul 7", dau: 1840, wau: 6900, mau: 16800 },
  { date: "Jul 8", dau: 1870, wau: 7000, mau: 16900 },
  { date: "Jul 9", dau: 1900, wau: 7100, mau: 17100 },
  { date: "Jul 10", dau: 1920, wau: 7200, mau: 17200 },
];

const activeUsersData90 = [
  { date: "Apr 1", dau: 820, wau: 3200, mau: 8400 },
  { date: "Apr 10", dau: 940, wau: 3600, mau: 9200 },
  { date: "Apr 20", dau: 1060, wau: 4000, mau: 10000 },
  { date: "May 1", dau: 1140, wau: 4300, mau: 10800 },
  { date: "May 10", dau: 1220, wau: 4600, mau: 11400 },
  { date: "May 20", dau: 1300, wau: 4900, mau: 12000 },
  { date: "Jun 1", dau: 1380, wau: 5200, mau: 12600 },
  { date: "Jun 10", dau: 1500, wau: 5600, mau: 13600 },
  { date: "Jun 20", dau: 1620, wau: 6100, mau: 14800 },
  { date: "Jul 1", dau: 1780, wau: 6700, mau: 16100 },
  { date: "Jul 10", dau: 1920, wau: 7200, mau: 17200 },
];

const trafficSourceData = [
  { name: "Organic Search", value: 38, color: "#6366F1" },
  { name: "Direct", value: 24, color: "#8B5CF6" },
  { name: "Referral", value: 18, color: "#06B6D4" },
  { name: "Social Media", value: 12, color: "#10B981" },
  { name: "Email", value: 8, color: "#F59E0B" },
];

const recentTransactions = [
  { id: "TXN-8821", user: "Acme Corp", email: "billing@acme.com", amount: 1200, plan: "Enterprise", status: "Paid", date: "Jul 10" },
  { id: "TXN-8820", user: "Sarah Chen", email: "sarah@designco.io", amount: 79, plan: "Pro", status: "Paid", date: "Jul 10" },
  { id: "TXN-8819", user: "Marcus Webb", email: "m.webb@startup.dev", amount: 79, plan: "Pro", status: "Pending", date: "Jul 9" },
  { id: "TXN-8818", user: "Lena Müller", email: "lena@techgmbh.de", amount: 1200, plan: "Enterprise", status: "Paid", date: "Jul 9" },
  { id: "TXN-8817", user: "Jordan Park", email: "jordan@growthly.co", amount: 79, plan: "Pro", status: "Failed", date: "Jul 8" },
  { id: "TXN-8816", user: "Priya Nair", email: "priya@cloudbase.in", amount: 79, plan: "Pro", status: "Paid", date: "Jul 8" },
  { id: "TXN-8815", user: "Tom Eriksson", email: "tom@nordic.se", amount: 0, plan: "Free", status: "Refunded", date: "Jul 7" },
];

const kpiCards = [
  {
    title: "Total Revenue",
    value30: "$56,700",
    value7: "$56,700",
    value90: "$56,700",
    change30: 12.4,
    change7: 4.2,
    change90: 28.6,
    icon: DollarSign,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/20",
    prefix: "$",
  },
  {
    title: "Monthly Recurring Revenue",
    value30: "$43,300",
    value7: "$43,300",
    value90: "$43,300",
    change30: 8.7,
    change7: 1.2,
    change90: 22.1,
    icon: TrendingUp,
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
    prefix: "$",
  },
  {
    title: "Active Users",
    value30: "17,200",
    value7: "17,200",
    value90: "17,200",
    change30: 6.3,
    change7: 2.1,
    change90: 18.4,
    icon: Users,
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/20",
  },
  {
    title: "Churn Rate",
    value30: "2.4%",
    value7: "2.4%",
    value90: "2.4%",
    change30: -0.3,
    change7: -0.1,
    change90: -0.8,
    icon: Activity,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/20",
    suffix: "%",
    invertChange: true,
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type DateRange = "7d" | "30d" | "90d";

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl p-3 shadow-2xl min-w-[140px]">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-xs text-slate-400 capitalize">{entry.name}</span>
          </div>
          <span className="text-xs font-semibold text-white">
            {typeof entry.value === "number" ? entry.value.toLocaleString() : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Date Range Picker ────────────────────────────────────────────────────────

function DateRangePicker({
  value,
  onChange,
}: {
  value: DateRange;
  onChange: (v: DateRange) => void;
}) {
  const options: { label: string; value: DateRange }[] = [
    { label: "7 Days", value: "7d" },
    { label: "30 Days", value: "30d" },
    { label: "90 Days", value: "90d" },
  ];

  return (
    <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-xl p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
            value === opt.value
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
              : "text-slate-400 hover:text-white hover:bg-white/[0.06]"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────

function KPIStatCard({
  card,
  range,
  index,
  shouldReduceMotion,
}: {
  card: (typeof kpiCards)[0];
  range: DateRange;
  index: number;
  shouldReduceMotion: boolean | null;
}) {
  const value = range === "7d" ? card.value7 : range === "90d" ? card.value90 : card.value30;
  const change = range === "7d" ? card.change7 : range === "90d" ? card.change90 : card.change30;
  const Icon = card.icon;
  const isPositive = card.invertChange ? change < 0 : change > 0;
  const displayChange = Math.abs(change);

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : scaleIn}
      whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`relative bg-[#12121F] border border-white/[0.07] rounded-2xl p-5 overflow-hidden shadow-xl ${card.glow}`}
    >
      {/* Background gradient blob */}
      <div
        className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${card.color} opacity-10 blur-2xl`}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
              isPositive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {displayChange}%
          </div>
        </div>
        <p className="text-2xl font-bold text-white mb-1 tracking-tight">{value}</p>
        <p className="text-sm text-slate-500 font-medium">{card.title}</p>
        <p className="text-xs text-slate-600 mt-1">
          vs. previous {range === "7d" ? "7 days" : range === "90d" ? "90 days" : "30 days"}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-1">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
    </div>
  );
}

// ─── Chart Card Wrapper ───────────────────────────────────────────────────────

function ChartCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={scaleIn}
      className={`bg-[#12121F] border border-white/[0.07] rounded-2xl p-5 shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Failed: "bg-red-500/10 text-red-400 border-red-500/20",
    Refunded: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };
  const icons: Record<string, React.ReactNode> = {
    Paid: <CheckCircle className="w-3 h-3" />,
    Pending: <Clock className="w-3 h-3" />,
    Failed: <AlertCircle className="w-3 h-3" />,
    Refunded: <RefreshCw className="w-3 h-3" />,
  };
  const style = styles[status] ?? "bg-slate-500/10 text-slate-400 border-slate-500/20";
  const icon = icons[status] ?? null;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${style}`}
    >
      {icon}
      {status}
    </span>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState<DateRange>("30d");
  const shouldReduceMotion = useReducedMotion();

  const revenueChartData =
    dateRange === "7d" ? revenueData7 : dateRange === "90d" ? revenueData90 : revenueData30;
  const signupsChartData =
    dateRange === "7d" ? signupsData7 : dateRange === "90d" ? signupsData90 : signupsData30;
  const activeUsersChartData =
    dateRange === "7d"
      ? activeUsersData7
      : dateRange === "90d"
      ? activeUsersData90
      : activeUsersData30;

  return (
    <div className="min-h-screen bg-[#0A0A14] text-white">
      {/* Page background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.04] rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[300px] bg-violet-600/[0.04] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Page Header ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Dashboard Overview
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Welcome back — here&apos;s what&apos;s happening with Pulse Analytics today.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <DateRangePicker value={dateRange} onChange={setDateRange} />
            <motion.button
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.07] transition-all text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </motion.button>
            <motion.button
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, rotate: 180 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.07] transition-all text-xs font-medium"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
        >
          {kpiCards.map((card, i) => (
            <KPIStatCard
              key={card.title}
              card={card}
              range={dateRange}
              index={i}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>

        {/* ── Revenue Line Chart + Traffic Donut ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4"
        >
          {/* Revenue Chart */}
          <ChartCard className="lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <SectionHeader
                title="Revenue Over Time"
                subtitle="Total revenue vs. MRR trend"
              />
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  Revenue
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
                  MRR
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={revenueChartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="url(#revenueGrad)"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5, fill: "#6366F1", strokeWidth: 0 }}
                />
                <Line
                  type="monotone"
                  dataKey="mrr"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  strokeDasharray="5 3"
                  dot={false}
                  activeDot={{ r: 4, fill: "#8B5CF6", strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Traffic Donut */}
          <ChartCard>
            <SectionHeader title="Traffic Sources" subtitle="Acquisition breakdown" />
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={trafficSourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {trafficSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Share"]}
                    contentStyle={{
                      background: "#1A1A2E",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {trafficSourceData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        </motion.div>

        {/* ── Signups Bar Chart + Active Users Area Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4"
        >
          {/* Signups Bar Chart */}
          <ChartCard>
            <div className="flex items-center justify-between mb-5">
              <SectionHeader title="New Signups" subtitle="By plan tier" />
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-indigo-500" />
                  Free
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-violet-500" />
                  Pro
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-cyan-500" />
                  Ent.
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={signupsChartData}
                margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                barSize={dateRange === "7d" ? 18 : 10}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="free" fill="#6366F1" radius={[3, 3, 0, 0]} stackId="a" />
                <Bar dataKey="pro" fill="#8B5CF6" radius={[0, 0, 0, 0]} stackId="a" />
                <Bar dataKey="enterprise" fill="#06B6D4" radius={[3, 3, 0, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Active Users Area Chart */}
          <ChartCard>
            <div className="flex items-center justify-between mb-5">
              <SectionHeader title="Active Users" subtitle="DAU / WAU / MAU" />
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                  DAU
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                  WAU
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart
                data={activeUsersChartData}
                margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="dauGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="wauGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818CF8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="wau"
                  stroke="#818CF8"
                  strokeWidth={2}
                  fill="url(#wauGrad)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="dau"
                  stroke="#06B6D4"
                  strokeWidth={2.5}
                  fill="url(#dauGrad)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </motion.div>

        {/* ── Recent Transactions Table ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-[#12121F] border border-white/[0.07] rounded-2xl overflow-hidden shadow-xl mb-8"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
            <SectionHeader
              title="Recent Transactions"
              subtitle="Latest billing activity across all plans"
            />
            <motion.button
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 transition-colors"
            >
              View all
              <ChevronDown className="w-3.5 h-3.5 -rotate-90" />
            </motion.button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.04]">
                  {["Transaction", "Customer", "Plan", "Amount", "Status", "Date"].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx, i) => (
                  <motion.tr
                    key={tx.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, x: -8 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    whileHover={shouldReduceMotion ? undefined : { backgroundColor: "rgba(255,255,255,0.02)" }}
                    className="border-b border-white/[0.03] last:border-0 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-mono text-slate-500">{tx.id}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="text-sm font-medium text-white">{tx.user}</p>
                        <p className="text-xs text-slate-500">{tx.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          tx.plan === "Enterprise"
                            ? "bg-violet-500/10 text-violet-400"
                            : tx.plan === "Pro"
                            ? "bg-indigo-500/10 text-indigo-400"
                            : "bg-slate-500/10 text-slate-400"
                        }`}
                      >
                        {tx.plan}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-semibold text-white">
                        {tx.amount === 0 ? "—" : `$${tx.amount.toLocaleString()}`}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs text-slate-500">{tx.date}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Quick Stats Footer Row ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { label: "Avg. Revenue / User", value: "$2.52", icon: Zap, color: "text-amber-400" },
            { label: "Trial Conversions", value: "34.8%", icon: TrendingUp, color: "text-emerald-400" },
            { label: "Support Tickets", value: "12 open", icon: AlertCircle, color: "text-red-400" },
            { label: "Uptime (30d)", value: "99.98%", icon: Activity, color: "text-cyan-400" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={shouldReduceMotion ? undefined : fadeInUp}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className="bg-[#12121F] border border-white/[0.07] rounded-xl px-4 py-3.5 flex items-center gap-3"
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${stat.color}`} />
                <div>
                  <p className="text-sm font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}