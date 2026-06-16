"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Users, AlertTriangle, ArrowUpRight, ArrowDownRight, Calendar, Download, Filter, ChevronDown } from 'lucide-react';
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
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ── Mock Data ──────────────────────────────────────────────────────────────────

const mrrHistory = [
  { month: "Jan", mrr: 28400, arr: 340800, newMrr: 4200, churnedMrr: 1100, expansionMrr: 800 },
  { month: "Feb", mrr: 31200, arr: 374400, newMrr: 4800, churnedMrr: 1400, expansionMrr: 1200 },
  { month: "Mar", mrr: 33800, arr: 405600, newMrr: 5100, churnedMrr: 900, expansionMrr: 1500 },
  { month: "Apr", mrr: 36500, arr: 438000, newMrr: 5600, churnedMrr: 1200, expansionMrr: 1100 },
  { month: "May", mrr: 39200, arr: 470400, newMrr: 6200, churnedMrr: 1800, expansionMrr: 1300 },
  { month: "Jun", mrr: 42100, arr: 505200, newMrr: 6800, churnedMrr: 1400, expansionMrr: 1500 },
  { month: "Jul", mrr: 45600, arr: 547200, newMrr: 7200, churnedMrr: 1100, expansionMrr: 1400 },
  { month: "Aug", mrr: 48300, arr: 579600, newMrr: 6900, churnedMrr: 1600, expansionMrr: 1400 },
  { month: "Sep", mrr: 51800, arr: 621600, newMrr: 7400, churnedMrr: 1200, expansionMrr: 1300 },
  { month: "Oct", mrr: 54200, arr: 650400, newMrr: 6800, churnedMrr: 1900, expansionMrr: 1100 },
  { month: "Nov", mrr: 57600, arr: 691200, newMrr: 7800, churnedMrr: 1400, expansionMrr: 1000 },
  { month: "Dec", mrr: 61400, arr: 736800, newMrr: 8200, churnedMrr: 1200, expansionMrr: 1600 },
];

const churnByPlan = [
  { name: "Free → Paid", value: 12, color: "#6366F1" },
  { name: "Pro Churn", value: 34, color: "#F59E0B" },
  { name: "Enterprise Churn", value: 8, color: "#EF4444" },
  { name: "Downgrades", value: 18, color: "#8B5CF6" },
];

const cohortData = [
  { cohort: "Jan '24", m0: 100, m1: 88, m2: 81, m3: 76, m4: 72, m5: 69, m6: 66 },
  { cohort: "Feb '24", m0: 100, m1: 91, m2: 84, m3: 79, m4: 75, m5: 71, m6: 68 },
  { cohort: "Mar '24", m0: 100, m1: 89, m2: 83, m3: 77, m4: 73, m5: 70, m6: null },
  { cohort: "Apr '24", m0: 100, m1: 92, m2: 85, m3: 80, m4: 76, m5: null, m6: null },
  { cohort: "May '24", m0: 100, m1: 90, m2: 84, m3: 79, m4: null, m5: null, m6: null },
  { cohort: "Jun '24", m0: 100, m1: 93, m2: 87, m3: null, m4: null, m5: null, m6: null },
];

const recentChurns = [
  { id: "CHR-001", company: "Acme Corp", plan: "Enterprise", mrr: 2400, reason: "Budget cuts", date: "Dec 28, 2024", risk: "High" },
  { id: "CHR-002", company: "Bright Labs", plan: "Pro", mrr: 149, reason: "Switched to competitor", date: "Dec 26, 2024", risk: "Medium" },
  { id: "CHR-003", company: "Nova Systems", plan: "Pro", mrr: 149, reason: "No longer needed", date: "Dec 24, 2024", risk: "Low" },
  { id: "CHR-004", company: "Pixel Studio", plan: "Pro", mrr: 149, reason: "Price sensitivity", date: "Dec 22, 2024", risk: "High" },
  { id: "CHR-005", company: "Orbit Tech", plan: "Enterprise", mrr: 1800, reason: "Acquisition", date: "Dec 20, 2024", risk: "Low" },
  { id: "CHR-006", company: "Spark Media", plan: "Pro", mrr: 149, reason: "Feature gaps", date: "Dec 18, 2024", risk: "Medium" },
  { id: "CHR-007", company: "Crest Analytics", plan: "Pro", mrr: 149, reason: "Budget cuts", date: "Dec 15, 2024", risk: "High" },
];

const mrrBreakdown = [
  { label: "New Business", value: 8200, change: 5.1, color: "#6366F1", icon: "new" },
  { label: "Expansion", value: 1600, change: 14.3, color: "#10B981", icon: "expansion" },
  { label: "Reactivation", value: 420, change: -8.2, color: "#F59E0B", icon: "reactivation" },
  { label: "Contraction", value: -680, change: -12.1, color: "#F97316", icon: "contraction" },
  { label: "Churn", value: -1200, change: 6.4, color: "#EF4444", icon: "churn" },
];

// ── Helpers ────────────────────────────────────────────────────────────────────

function fmt(n: number): string {
  return (n ?? 0).toLocaleString("en-US");
}

function fmtK(n: number): string {
  if (Math.abs(n) >= 1000) return `$${((n ?? 0) / 1000).toFixed(1)}k`;
  return `$${(n ?? 0).toLocaleString("en-US")}`;
}

function getCohortColor(val: number | null): string {
  if (val === null) return "bg-white/[0.03] text-slate-600";
  if (val >= 90) return "bg-emerald-500/20 text-emerald-300";
  if (val >= 80) return "bg-indigo-500/20 text-indigo-300";
  if (val >= 70) return "bg-amber-500/20 text-amber-300";
  return "bg-red-500/20 text-red-300";
}

function getRiskColor(risk: string): string {
  if (risk === "High") return "bg-red-500/15 text-red-400 border-red-500/20";
  if (risk === "Medium") return "bg-amber-500/15 text-amber-400 border-amber-500/20";
  return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
}

function getPlanColor(plan: string): string {
  if (plan === "Enterprise") return "bg-violet-500/15 text-violet-300 border-violet-500/20";
  if (plan === "Pro") return "bg-indigo-500/15 text-indigo-300 border-indigo-500/20";
  return "bg-slate-500/15 text-slate-400 border-slate-500/20";
}

// ── Custom Tooltip ─────────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl p-3 shadow-2xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-300">{entry.name}:</span>
          <span className="text-white font-semibold">${(entry.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function RevenueMrrArrChurnPage() {
  const [timeRange, setTimeRange] = useState<"6m" | "12m">("12m");
  const [activeTab, setActiveTab] = useState<"overview" | "breakdown" | "cohort">("overview");

  const displayData = timeRange === "6m" ? mrrHistory.slice(6) : mrrHistory;
  const latestMonth = mrrHistory[mrrHistory.length - 1];
  const prevMonth = mrrHistory[mrrHistory.length - 2];

  const mrrGrowth = (((latestMonth?.mrr ?? 0) - (prevMonth?.mrr ?? 0)) / (prevMonth?.mrr ?? 1)) * 100;
  const netNewMrr = (latestMonth?.newMrr ?? 0) + (latestMonth?.expansionMrr ?? 0) - (latestMonth?.churnedMrr ?? 0);
  const churnRate = (((latestMonth?.churnedMrr ?? 0) / (prevMonth?.mrr ?? 1)) * 100);

  const kpis = [
    {
      label: "Current MRR",
      value: `$${fmt(latestMonth?.mrr ?? 0)}`,
      change: mrrGrowth,
      sub: "Monthly Recurring Revenue",
      color: "from-indigo-500/20 to-indigo-600/5",
      border: "border-indigo-500/20",
      icon: DollarSign,
      iconColor: "text-indigo-400",
      iconBg: "bg-indigo-500/15",
    },
    {
      label: "ARR",
      value: `$${fmt(latestMonth?.arr ?? 0)}`,
      change: mrrGrowth,
      sub: "Annual Run Rate",
      color: "from-violet-500/20 to-violet-600/5",
      border: "border-violet-500/20",
      icon: TrendingUp,
      iconColor: "text-violet-400",
      iconBg: "bg-violet-500/15",
    },
    {
      label: "Net New MRR",
      value: `$${fmt(netNewMrr)}`,
      change: 8.4,
      sub: "New + Expansion − Churn",
      color: "from-emerald-500/20 to-emerald-600/5",
      border: "border-emerald-500/20",
      icon: ArrowUpRight,
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-500/15",
    },
    {
      label: "MRR Churn Rate",
      value: `${churnRate.toFixed(2)}%`,
      change: -0.3,
      sub: "Revenue churn this month",
      color: "from-rose-500/20 to-rose-600/5",
      border: "border-rose-500/20",
      icon: AlertTriangle,
      iconColor: "text-rose-400",
      iconBg: "bg-rose-500/15",
      invertChange: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.05] rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-violet-600/[0.04] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Header ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Revenue Intelligence</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              MRR, ARR & Churn Breakdown
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Full-funnel revenue analytics — track growth, expansion, and churn in real time.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1 bg-white/[0.05] border border-white/[0.08] rounded-lg p-1">
              {(["6m", "12m"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
                    timeRange === r
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {r === "6m" ? "6 Months" : "12 Months"}
                </button>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.08] transition-all text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </motion.button>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            const isPositive = kpi.invertChange ? kpi.change <= 0 : kpi.change >= 0;
            return (
              <motion.div
                key={kpi.label}
                variants={scaleIn}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl bg-gradient-to-br ${kpi.color} border ${kpi.border} p-5 overflow-hidden`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl ${kpi.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-4.5 h-4.5 ${kpi.iconColor}`} style={{ width: 18, height: 18 }} />
                  </div>
                  <span
                    className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(kpi.change).toFixed(1)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">{kpi.value}</p>
                <p className="text-xs font-semibold text-slate-300 mt-0.5">{kpi.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{kpi.sub}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Tabs ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1 w-fit mb-6"
        >
          {(["overview", "breakdown", "cohort"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                activeTab === tab
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab === "overview" ? "MRR Overview" : tab === "breakdown" ? "MRR Breakdown" : "Cohort Retention"}
            </button>
          ))}
        </motion.div>

        {/* ── Overview Tab ── */}
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* MRR Growth Chart */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">MRR Growth Trend</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Monthly recurring revenue over time</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-indigo-400 inline-block rounded" />MRR</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-violet-400 inline-block rounded" />ARR ÷ 12</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="arrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="mrr" name="MRR" stroke="#6366F1" strokeWidth={2.5} fill="url(#mrrGrad)" dot={false} activeDot={{ r: 5, fill: "#6366F1" }} />
                  <Area type="monotone" dataKey="expansionMrr" name="Expansion MRR" stroke="#10B981" strokeWidth={2} fill="none" dot={false} activeDot={{ r: 4, fill: "#10B981" }} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* New vs Churned MRR */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                variants={fadeInUp}
                className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
              >
                <h2 className="text-lg font-bold text-white mb-1">New vs Churned MRR</h2>
                <p className="text-xs text-slate-500 mb-5">Monthly comparison of acquired vs lost revenue</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="newMrr" name="New MRR" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="churnedMrr" name="Churned MRR" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Churn by Plan Pie */}
              <motion.div
                variants={fadeInUp}
                className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
              >
                <h2 className="text-lg font-bold text-white mb-1">Churn by Category</h2>
                <p className="text-xs text-slate-500 mb-5">Distribution of churned revenue by type</p>
                <div className="flex items-center gap-4">
                  <ResponsiveContainer width="55%" height={200}>
                    <PieChart>
                      <Pie
                        data={churnByPlan}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {churnByPlan.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
                        labelStyle={{ color: "#94a3b8" }}
                        itemStyle={{ color: "#fff" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-2.5">
                    {churnByPlan.map((item) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                          <span className="text-xs text-slate-400">{item.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-white">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Recent Churns Table */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
                <div>
                  <h2 className="text-lg font-bold text-white">Recent Churns</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Customers who cancelled in the last 30 days</p>
                </div>
                <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07]">
                  <Filter className="w-3.5 h-3.5" />
                  Filter
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.05]">
                      {["ID", "Company", "Plan", "MRR Lost", "Reason", "Date", "Risk"].map((h) => (
                        <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(recentChurns ?? []).map((row, i) => (
                      <motion.tr
                        key={row.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                        className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-6 py-3.5 text-xs text-slate-500 font-mono">{row.id}</td>
                        <td className="px-6 py-3.5 text-sm font-semibold text-white">{row.company}</td>
                        <td className="px-6 py-3.5">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${getPlanColor(row.plan)}`}>
                            {row.plan}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 text-sm font-bold text-red-400">
                          −${(row.mrr ?? 0).toLocaleString()}
                        </td>
                        <td className="px-6 py-3.5 text-xs text-slate-400">{row.reason}</td>
                        <td className="px-6 py-3.5 text-xs text-slate-500">{row.date}</td>
                        <td className="px-6 py-3.5">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${getRiskColor(row.risk)}`}>
                            {row.risk}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ── Breakdown Tab ── */}
        {activeTab === "breakdown" && (
          <motion.div
            key="breakdown"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* MRR Waterfall */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
            >
              <h2 className="text-lg font-bold text-white mb-1">MRR Movement — December 2024</h2>
              <p className="text-xs text-slate-500 mb-6">How MRR changed from last month to this month</p>
              <div className="space-y-3">
                {(mrrBreakdown ?? []).map((item, i) => {
                  const isNeg = item.value < 0;
                  const absVal = Math.abs(item.value ?? 0);
                  const maxVal = 8200;
                  const barWidth = Math.min((absVal / maxVal) * 100, 100);
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-28 text-xs font-semibold text-slate-300 flex-shrink-0">{item.label}</div>
                      <div className="flex-1 h-8 bg-white/[0.04] rounded-lg overflow-hidden relative">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${barWidth}%` }}
                          transition={{ delay: i * 0.08 + 0.2, duration: 0.6, ease: "easeOut" }}
                          className="h-full rounded-lg"
                          style={{ background: item.color, opacity: 0.85 }}
                        />
                      </div>
                      <div className="w-24 text-right">
                        <span className={`text-sm font-bold ${isNeg ? "text-red-400" : "text-emerald-400"}`}>
                          {isNeg ? "−" : "+"}${absVal.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-16 text-right">
                        <span className={`text-xs font-semibold ${item.change >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                          {item.change >= 0 ? "+" : ""}{(item.change ?? 0).toFixed(1)}%
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-300">Net New MRR</span>
                <span className="text-xl font-bold text-emerald-400">
                  +${(netNewMrr ?? 0).toLocaleString()}
                </span>
              </div>
            </motion.div>

            {/* Expansion vs Contraction */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
            >
              <h2 className="text-lg font-bold text-white mb-1">Expansion vs Contraction MRR</h2>
              <p className="text-xs text-slate-500 mb-5">Revenue from upgrades and downgrades over time</p>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="expansionMrr" name="Expansion MRR" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4, fill: "#10B981" }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="churnedMrr" name="Churned MRR" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4, fill: "#EF4444" }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="newMrr" name="New MRR" stroke="#6366F1" strokeWidth={2.5} dot={{ r: 4, fill: "#6366F1" }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Summary stats */}
            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { label: "Total New MRR (YTD)", value: `$${fmt(mrrHistory.reduce((s, m) => s + (m.newMrr ?? 0), 0))}`, color: "text-indigo-400" },
                { label: "Total Expansion (YTD)", value: `$${fmt(mrrHistory.reduce((s, m) => s + (m.expansionMrr ?? 0), 0))}`, color: "text-emerald-400" },
                { label: "Total Churned (YTD)", value: `$${fmt(mrrHistory.reduce((s, m) => s + (m.churnedMrr ?? 0), 0))}`, color: "text-red-400" },
                { label: "Avg Monthly Growth", value: `${mrrGrowth.toFixed(1)}%`, color: "text-violet-400" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-4 text-center"
                >
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* ── Cohort Tab ── */}
        {activeTab === "cohort" && (
          <motion.div
            key="cohort"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
            >
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white">Revenue Retention by Cohort</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Percentage of original MRR retained per cohort month-over-month
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-left pb-3 pr-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cohort</th>
                      {["M0", "M1", "M2", "M3", "M4", "M5", "M6"].map((m) => (
                        <th key={m} className="text-center pb-3 px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">{m}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="space-y-1">
                    {(cohortData ?? []).map((row, i) => (
                      <motion.tr
                        key={row.cohort}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.07, duration: 0.35 }}
                      >
                        <td className="py-2 pr-4 text-xs font-semibold text-slate-300 whitespace-nowrap">{row.cohort}</td>
                        {[row.m0, row.m1, row.m2, row.m3, row.m4, row.m5, row.m6].map((val, j) => (
                          <td key={j} className="py-2 px-2 text-center">
                            <span className={`inline-block w-14 py-1 rounded-lg text-xs font-bold ${getCohortColor(val)}`}>
                              {val !== null ? `${val}%` : "—"}
                            </span>
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Legend */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-3">
                {[
                  { label: "≥ 90% (Excellent)", color: "bg-emerald-500/20 text-emerald-300" },
                  { label: "80–89% (Good)", color: "bg-indigo-500/20 text-indigo-300" },
                  { label: "70–79% (Fair)", color: "bg-amber-500/20 text-amber-300" },
                  { label: "< 70% (At Risk)", color: "bg-red-500/20 text-red-300" },
                ].map((l) => (
                  <span key={l.label} className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${l.color}`}>
                    {l.label}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Cohort insight cards */}
            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {[
                {
                  title: "Best Cohort",
                  value: "Jun '24",
                  sub: "93% M1 retention — highest ever",
                  color: "border-emerald-500/20 bg-emerald-500/[0.04]",
                  badge: "bg-emerald-500/15 text-emerald-400",
                  badgeText: "Top Performer",
                },
                {
                  title: "Avg M3 Retention",
                  value: "78.5%",
                  sub: "Across all 2024 cohorts",
                  color: "border-indigo-500/20 bg-indigo-500/[0.04]",
                  badge: "bg-indigo-500/15 text-indigo-400",
                  badgeText: "Benchmark",
                },
                {
                  title: "Churn Risk Cohort",
                  value: "Jan '24",
                  sub: "66% M6 retention — needs attention",
                  color: "border-amber-500/20 bg-amber-500/[0.04]",
                  badge: "bg-amber-500/15 text-amber-400",
                  badgeText: "Monitor",
                },
              ].map((card) => (
                <motion.div
                  key={card.title}
                  variants={scaleIn}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className={`rounded-2xl border p-5 ${card.color}`}
                >
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${card.badge}`}>
                    {card.badgeText}
                  </span>
                  <p className="text-2xl font-bold text-white mt-3">{card.value}</p>
                  <p className="text-sm font-semibold text-slate-300 mt-0.5">{card.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}