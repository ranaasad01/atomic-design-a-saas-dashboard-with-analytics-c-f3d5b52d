"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, MousePointerClick, Filter, ChevronDown, ArrowUpRight, ArrowDownRight, BarChart as BarChartIcon, Zap } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", mrr: 18400, arr: 220800, expansion: 2100, churn: 800, net: 17600 },
  { month: "Feb", mrr: 21200, arr: 254400, expansion: 3400, churn: 600, net: 20600 },
  { month: "Mar", mrr: 24800, arr: 297600, expansion: 4100, churn: 500, net: 24300 },
  { month: "Apr", mrr: 27300, arr: 327600, expansion: 3200, churn: 1100, net: 26200 },
  { month: "May", mrr: 31500, arr: 378000, expansion: 5600, churn: 900, net: 30600 },
  { month: "Jun", mrr: 35800, arr: 429600, expansion: 6200, churn: 700, net: 35100 },
  { month: "Jul", mrr: 39200, arr: 470400, expansion: 4800, churn: 1400, net: 37800 },
  { month: "Aug", mrr: 43600, arr: 523200, expansion: 6100, churn: 1200, net: 42400 },
  { month: "Sep", mrr: 47100, arr: 565200, expansion: 5300, churn: 800, net: 46300 },
  { month: "Oct", mrr: 50400, arr: 604800, expansion: 4900, churn: 1600, net: 48800 },
  { month: "Nov", mrr: 54200, arr: 650400, expansion: 6800, churn: 1000, net: 53200 },
  { month: "Dec", mrr: 58900, arr: 706800, expansion: 7200, churn: 1500, net: 57400 },
];

const signupsData = [
  { month: "Jan", organic: 142, paid: 89, referral: 34, total: 265 },
  { month: "Feb", organic: 168, paid: 112, referral: 41, total: 321 },
  { month: "Mar", organic: 195, paid: 134, referral: 58, total: 387 },
  { month: "Apr", organic: 178, paid: 156, referral: 62, total: 396 },
  { month: "May", organic: 224, paid: 178, referral: 79, total: 481 },
  { month: "Jun", organic: 261, paid: 201, referral: 94, total: 556 },
  { month: "Jul", organic: 289, paid: 188, referral: 88, total: 565 },
  { month: "Aug", organic: 312, paid: 224, referral: 103, total: 639 },
  { month: "Sep", organic: 298, paid: 241, referral: 117, total: 656 },
  { month: "Oct", organic: 334, paid: 267, referral: 128, total: 729 },
  { month: "Nov", organic: 361, paid: 289, referral: 142, total: 792 },
  { month: "Dec", organic: 398, paid: 312, referral: 159, total: 869 },
];

const engagementData = [
  { month: "Jan", dau: 1240, wau: 4800, mau: 9200, sessions: 18400, avgSession: 4.2 },
  { month: "Feb", dau: 1480, wau: 5600, mau: 10800, sessions: 21600, avgSession: 4.5 },
  { month: "Mar", dau: 1720, wau: 6400, mau: 12400, sessions: 25600, avgSession: 4.8 },
  { month: "Apr", dau: 1650, wau: 6200, mau: 12100, sessions: 24800, avgSession: 4.6 },
  { month: "May", dau: 1940, wau: 7200, mau: 14200, sessions: 29400, avgSession: 5.1 },
  { month: "Jun", dau: 2180, wau: 8100, mau: 16400, sessions: 33200, avgSession: 5.4 },
  { month: "Jul", dau: 2340, wau: 8800, mau: 17800, sessions: 36400, avgSession: 5.2 },
  { month: "Aug", dau: 2560, wau: 9600, mau: 19600, sessions: 40800, avgSession: 5.7 },
  { month: "Sep", dau: 2480, wau: 9200, mau: 18900, sessions: 38600, avgSession: 5.5 },
  { month: "Oct", dau: 2720, wau: 10200, mau: 21200, sessions: 43600, avgSession: 5.9 },
  { month: "Nov", dau: 2940, wau: 11000, mau: 23000, sessions: 47200, avgSession: 6.1 },
  { month: "Dec", dau: 3180, wau: 11900, mau: 25400, sessions: 52000, avgSession: 6.4 },
];

const channelOptions = ["All Channels", "Organic", "Paid", "Referral", "Direct"];
const periodOptions = ["Last 12 Months", "Last 6 Months", "Last 3 Months", "This Year"];

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = "revenue" | "signups" | "engagement";

interface MetricSummary {
  label: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#13131F] border border-white/10 rounded-xl p-3 shadow-2xl min-w-[160px]">
      <p className="text-xs font-semibold text-slate-400 mb-2">{label ?? ""}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-slate-400 capitalize">{entry.name}</span>
          </div>
          <span className="text-xs font-semibold text-white">
            {(entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── Metric Card ──────────────────────────────────────────────────────────────

const MetricCard = ({
  label,
  value,
  change,
  icon,
}: MetricSummary) => {
  const isPositive = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 flex flex-col gap-3 hover:border-indigo-500/30 hover:bg-white/[0.05] transition-colors duration-200"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
          {icon}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
        <div className={`flex items-center gap-1 mt-1 ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
          {isPositive ? (
            <ArrowUpRight className="w-3.5 h-3.5" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5" />
          )}
          <span className="text-xs font-semibold">
            {isPositive ? "+" : ""}{change}% vs last period
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Filter Bar ───────────────────────────────────────────────────────────────

const FilterBar = ({
  period,
  setPeriod,
  channel,
  setChannel,
}: {
  period: string;
  setPeriod: (v: string) => void;
  channel: string;
  setChannel: (v: string) => void;
}) => (
  <div className="flex flex-wrap items-center gap-3">
    <div className="flex items-center gap-1.5 text-slate-500">
      <Filter className="w-3.5 h-3.5" />
      <span className="text-xs font-medium">Filters:</span>
    </div>
    <div className="relative">
      <select
        value={period}
        onChange={(e) => setPeriod(e.target.value)}
        className="appearance-none bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-medium rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] cursor-pointer transition-all duration-200"
      >
        {periodOptions.map((opt) => (
          <option key={opt} value={opt} className="bg-[#13131F]">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
    </div>
    <div className="relative">
      <select
        value={channel}
        onChange={(e) => setChannel(e.target.value)}
        className="appearance-none bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-medium rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] cursor-pointer transition-all duration-200"
      >
        {channelOptions.map((opt) => (
          <option key={opt} value={opt} className="bg-[#13131F]">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
    </div>
  </div>
);

// ─── Tab Content: Revenue ─────────────────────────────────────────────────────

const RevenueTab = ({ period, channel }: { period: string; channel: string }) => {
  const shouldReduceMotion = useReducedMotion();

  const metrics: MetricSummary[] = [
    {
      label: "Total MRR",
      value: "$58,900",
      change: 14.1,
      icon: <DollarSign className="w-4 h-4" />,
    },
    {
      label: "ARR",
      value: "$706,800",
      change: 16.8,
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      label: "Expansion MRR",
      value: "$7,200",
      change: 5.9,
      icon: <Zap className="w-4 h-4" />,
    },
    {
      label: "Churn MRR",
      value: "$1,500",
      change: -8.3,
      icon: <TrendingDown className="w-4 h-4" />,
    },
  ];

  return (
    <motion.div
      key="revenue"
      variants={shouldReduceMotion ? undefined : fadeIn}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="space-y-6"
    >
      {/* Metric row */}
      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {metrics.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </motion.div>

      {/* Chart */}
      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base font-semibold text-white">MRR Growth</h3>
            <p className="text-xs text-slate-500 mt-0.5">Monthly recurring revenue over time</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              MRR
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
              Expansion
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              Churn
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expansionGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="mrr"
              stroke="#6366F1"
              strokeWidth={2.5}
              fill="url(#mrrGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#6366F1", strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="expansion"
              stroke="#A78BFA"
              strokeWidth={2}
              fill="url(#expansionGrad)"
              dot={false}
              activeDot={{ r: 4, fill: "#A78BFA", strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="churn"
              stroke="#F87171"
              strokeWidth={2}
              fill="none"
              dot={false}
              activeDot={{ r: 4, fill: "#F87171", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Net Revenue Bar */}
      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6"
      >
        <div className="mb-6">
          <h3 className="text-base font-semibold text-white">Net New MRR</h3>
          <p className="text-xs text-slate-500 mt-0.5">New revenue after churn deductions</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="net" fill="#6366F1" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

// ─── Tab Content: Signups ─────────────────────────────────────────────────────

const SignupsTab = ({ period, channel }: { period: string; channel: string }) => {
  const shouldReduceMotion = useReducedMotion();

  const metrics: MetricSummary[] = [
    {
      label: "Total Signups",
      value: "6,656",
      change: 22.4,
      icon: <Users className="w-4 h-4" />,
    },
    {
      label: "Organic",
      value: "2,960",
      change: 18.2,
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      label: "Paid",
      value: "2,391",
      change: 28.7,
      icon: <MousePointerClick className="w-4 h-4" />,
    },
    {
      label: "Referral",
      value: "1,005",
      change: 31.5,
      icon: <Zap className="w-4 h-4" />,
    },
  ];

  return (
    <motion.div
      key="signups"
      variants={shouldReduceMotion ? undefined : fadeIn}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="space-y-6"
    >
      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {metrics.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </motion.div>

      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base font-semibold text-white">Signup Channels</h3>
            <p className="text-xs text-slate-500 mt-0.5">Breakdown by acquisition channel</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              Organic
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
              Paid
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              Referral
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={signupsData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="organic" stackId="a" fill="#6366F1" radius={[0, 0, 0, 0]} maxBarSize={40} />
            <Bar dataKey="paid" stackId="a" fill="#A78BFA" maxBarSize={40} />
            <Bar dataKey="referral" stackId="a" fill="#22D3EE" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6"
      >
        <div className="mb-6">
          <h3 className="text-base font-semibold text-white">Total Signups Trend</h3>
          <p className="text-xs text-slate-500 mt-0.5">Combined new user registrations per month</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={signupsData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="total"
              stroke="#22D3EE"
              strokeWidth={2.5}
              fill="url(#totalGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#22D3EE", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

// ─── Tab Content: Engagement ──────────────────────────────────────────────────

const EngagementTab = ({ period, channel }: { period: string; channel: string }) => {
  const shouldReduceMotion = useReducedMotion();

  const metrics: MetricSummary[] = [
    {
      label: "DAU",
      value: "3,180",
      change: 8.2,
      icon: <Activity className="w-4 h-4" />,
    },
    {
      label: "MAU",
      value: "25,400",
      change: 10.4,
      icon: <Users className="w-4 h-4" />,
    },
    {
      label: "Total Sessions",
      value: "52,000",
      change: 10.2,
      icon: <MousePointerClick className="w-4 h-4" />,
    },
    {
      label: "Avg Session",
      value: "6.4 min",
      change: 4.9,
      icon: <BarChartIcon className="w-4 h-4" />,
    },
  ];

  return (
    <motion.div
      key="engagement"
      variants={shouldReduceMotion ? undefined : fadeIn}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="space-y-6"
    >
      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {metrics.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </motion.div>

      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base font-semibold text-white">Active Users Over Time</h3>
            <p className="text-xs text-slate-500 mt-0.5">Daily, weekly, and monthly active users</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              DAU
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
              WAU
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              MAU
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={engagementData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="dau"
              stroke="#6366F1"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: "#6366F1", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="wau"
              stroke="#A78BFA"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#A78BFA", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="mau"
              stroke="#34D399"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#34D399", strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6"
      >
        <div className="mb-6">
          <h3 className="text-base font-semibold text-white">Session Volume</h3>
          <p className="text-xs text-slate-500 mt-0.5">Total sessions initiated per month</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={engagementData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="sessions" fill="#34D399" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "revenue", label: "Revenue", icon: <DollarSign className="w-4 h-4" /> },
  { id: "signups", label: "Signups", icon: <Users className="w-4 h-4" /> },
  { id: "engagement", label: "Engagement", icon: <Activity className="w-4 h-4" /> },
];

export default function AnalyticsPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>("revenue");
  const [period, setPeriod] = useState<string>("Last 12 Months");
  const [channel, setChannel] = useState<string>("All Channels");

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.06] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-violet-600/[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Page Header */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <BarChartIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
                Analytics
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Analytics Deep-Dive
            </h1>
            <p className="text-slate-500 mt-1.5 text-sm max-w-lg">
              Explore revenue trends, user acquisition, and engagement metrics across all channels and time periods.
            </p>
          </div>
          <FilterBar
            period={period}
            setPeriod={setPeriod}
            channel={channel}
            setChannel={setChannel}
          />
        </motion.div>

        {/* Tab Bar */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeIn}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] rounded-2xl p-1.5 w-fit"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600/80 to-violet-600/80 rounded-xl shadow-lg shadow-indigo-500/20"
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon}
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "revenue" && (
            <RevenueTab key="revenue" period={period} channel={channel} />
          )}
          {activeTab === "signups" && (
            <SignupsTab key="signups" period={period} channel={channel} />
          )}
          {activeTab === "engagement" && (
            <EngagementTab key="engagement" period={period} channel={channel} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}