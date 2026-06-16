"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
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
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Filter, Download, Calendar, ChevronDown, ArrowUpRight, ArrowDownRight, Eye, MousePointer, Clock, Globe } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", mrr: 28400, arr: 340800, churn: 1200, expansion: 3200 },
  { month: "Feb", mrr: 31200, arr: 374400, churn: 980, expansion: 4100 },
  { month: "Mar", mrr: 34800, arr: 417600, churn: 1450, expansion: 5200 },
  { month: "Apr", mrr: 37100, arr: 445200, churn: 1100, expansion: 3900 },
  { month: "May", mrr: 41500, arr: 498000, churn: 870, expansion: 6200 },
  { month: "Jun", mrr: 44200, arr: 530400, churn: 1300, expansion: 4800 },
  { month: "Jul", mrr: 47800, arr: 573600, churn: 950, expansion: 5600 },
  { month: "Aug", mrr: 51200, arr: 614400, churn: 1100, expansion: 6800 },
  { month: "Sep", mrr: 53900, arr: 646800, churn: 1400, expansion: 5200 },
  { month: "Oct", mrr: 57400, arr: 688800, churn: 890, expansion: 7100 },
  { month: "Nov", mrr: 61800, arr: 741600, churn: 1200, expansion: 8200 },
  { month: "Dec", mrr: 66500, arr: 798000, churn: 980, expansion: 9100 },
];

const userGrowthData = [
  { month: "Jan", newUsers: 420, churned: 38, active: 2100 },
  { month: "Feb", newUsers: 510, churned: 42, active: 2568 },
  { month: "Mar", newUsers: 680, churned: 55, active: 3193 },
  { month: "Apr", newUsers: 590, churned: 48, active: 3735 },
  { month: "May", newUsers: 740, churned: 61, active: 4414 },
  { month: "Jun", newUsers: 820, churned: 70, active: 5164 },
  { month: "Jul", newUsers: 910, churned: 65, active: 6009 },
  { month: "Aug", newUsers: 1050, churned: 88, active: 6971 },
  { month: "Sep", newUsers: 980, churned: 72, active: 7879 },
  { month: "Oct", newUsers: 1120, churned: 95, active: 8904 },
  { month: "Nov", newUsers: 1280, churned: 102, active: 10082 },
  { month: "Dec", newUsers: 1450, churned: 118, active: 11414 },
];

const planDistribution = [
  { name: "Enterprise", value: 18, color: "#6366F1" },
  { name: "Pro", value: 45, color: "#8B5CF6" },
  { name: "Starter", value: 27, color: "#A78BFA" },
  { name: "Free", value: 10, color: "#C4B5FD" },
];

const conversionFunnelData = [
  { stage: "Visitors", count: 48200, rate: 100 },
  { stage: "Sign-ups", count: 9640, rate: 20 },
  { stage: "Activated", count: 5784, rate: 12 },
  { stage: "Trial", count: 2892, rate: 6 },
  { stage: "Paid", count: 1157, rate: 2.4 },
];

const trafficSourceData = [
  { source: "Organic Search", sessions: 18400, conversions: 412, rate: 2.24 },
  { source: "Direct", sessions: 12100, conversions: 363, rate: 3.0 },
  { source: "Referral", sessions: 8700, conversions: 261, rate: 3.0 },
  { source: "Social Media", sessions: 5200, conversions: 104, rate: 2.0 },
  { source: "Email", sessions: 3800, conversions: 152, rate: 4.0 },
  { source: "Paid Ads", sessions: 2900, conversions: 87, rate: 3.0 },
];

const weeklyEngagementData = [
  { day: "Mon", sessions: 3200, pageviews: 12800, avgDuration: 4.2 },
  { day: "Tue", sessions: 3800, pageviews: 15200, avgDuration: 4.5 },
  { day: "Wed", sessions: 4100, pageviews: 16400, avgDuration: 4.8 },
  { day: "Thu", sessions: 3900, pageviews: 15600, avgDuration: 4.6 },
  { day: "Fri", sessions: 3500, pageviews: 14000, avgDuration: 4.1 },
  { day: "Sat", sessions: 2100, pageviews: 8400, avgDuration: 3.8 },
  { day: "Sun", sessions: 1800, pageviews: 7200, avgDuration: 3.5 },
];

const topPagesData = [
  { page: "/dashboard", views: 28400, bounce: "24%", avgTime: "5m 12s", trend: "up" },
  { page: "/analytics", views: 19200, bounce: "31%", avgTime: "4m 38s", trend: "up" },
  { page: "/pricing", views: 14800, bounce: "42%", avgTime: "2m 55s", trend: "down" },
  { page: "/integrations", views: 11200, bounce: "28%", avgTime: "3m 44s", trend: "up" },
  { page: "/docs/quickstart", views: 9800, bounce: "19%", avgTime: "6m 20s", trend: "up" },
  { page: "/settings", views: 8400, bounce: "22%", avgTime: "4m 10s", trend: "down" },
  { page: "/users", views: 7600, bounce: "26%", avgTime: "3m 58s", trend: "up" },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type TimeRange = "7d" | "30d" | "90d" | "12m";
type ChartTab = "revenue" | "users" | "engagement";

// ─── Sub-components ───────────────────────────────────────────────────────────

interface KPIProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  color: string;
}

function KPICard({ title, value, change, icon, color }: KPIProps) {
  const isPositive = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5 group"
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${color} blur-3xl`} />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color.replace("bg-", "bg-").replace("/5", "/15")}`}>
            {icon}
          </div>
          <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(change)}%
          </span>
        </div>
        <p className="text-2xl font-bold text-white mb-1">{value}</p>
        <p className="text-xs text-slate-500">{title}</p>
      </div>
    </motion.div>
  );
}

const CustomTooltipStyle = {
  backgroundColor: "#1A1A2E",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "12px",
  padding: "10px 14px",
  color: "#E2E8F0",
  fontSize: "12px",
};

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={CustomTooltipStyle}>
      <p className="font-semibold text-slate-300 mb-2">{label}</p>
      {(payload ?? []).map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-400">{entry.name}:</span>
          <span className="text-white font-medium">
            {typeof entry.value === "number"
              ? entry.value >= 1000
                ? `${(entry.value / 1000).toFixed(1)}k`
                : entry.value.toLocaleString()
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AnalyticsDeepDivePage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("12m");
  const [chartTab, setChartTab] = useState<ChartTab>("revenue");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");

  const timeRanges: { label: string; value: TimeRange }[] = [
    { label: "7 days", value: "7d" },
    { label: "30 days", value: "30d" },
    { label: "90 days", value: "90d" },
    { label: "12 months", value: "12m" },
  ];

  const chartTabs: { label: string; value: ChartTab }[] = [
    { label: "Revenue", value: "revenue" },
    { label: "Users", value: "users" },
    { label: "Engagement", value: "engagement" },
  ];

  const slicedRevenue = useMemo(() => {
    if (timeRange === "7d") return revenueData.slice(-2);
    if (timeRange === "30d") return revenueData.slice(-3);
    if (timeRange === "90d") return revenueData.slice(-6);
    return revenueData;
  }, [timeRange]);

  const slicedUsers = useMemo(() => {
    if (timeRange === "7d") return userGrowthData.slice(-2);
    if (timeRange === "30d") return userGrowthData.slice(-3);
    if (timeRange === "90d") return userGrowthData.slice(-6);
    return userGrowthData;
  }, [timeRange]);

  return (
    <div className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.06] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[300px] bg-violet-600/[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Header ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight mb-1">
                Analytics Deep Dive
              </h1>
              <p className="text-slate-400 text-sm">
                Comprehensive metrics, charts, and filters for data-driven decisions.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Time range selector */}
              <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1">
                {timeRanges.map((tr) => (
                  <button
                    key={tr.value}
                    onClick={() => setTimeRange(tr.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                      timeRange === tr.value
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tr.label}
                  </button>
                ))}
              </div>

              {/* Filter button */}
              <button
                onClick={() => setFilterOpen((v) => !v)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] text-slate-300 hover:text-white hover:bg-white/[0.07] transition-all duration-200 text-xs font-medium"
              >
                <Filter className="w-3.5 h-3.5" />
                Filters
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${filterOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Export */}
              <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-200 text-xs font-medium shadow-lg shadow-indigo-500/25">
                <Download className="w-3.5 h-3.5" />
                Export
              </button>
            </div>
          </div>

          {/* Filter panel */}
          {filterOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex flex-wrap gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-500 font-medium">Plan</label>
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50"
                >
                  <option value="all">All Plans</option>
                  <option value="enterprise">Enterprise</option>
                  <option value="pro">Pro</option>
                  <option value="starter">Starter</option>
                  <option value="free">Free</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-500 font-medium">Region</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50"
                >
                  <option value="all">All Regions</option>
                  <option value="na">North America</option>
                  <option value="eu">Europe</option>
                  <option value="apac">APAC</option>
                  <option value="latam">LATAM</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-500 font-medium">Date Range</label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    defaultValue="2024-01-01"
                    className="bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50"
                  />
                  <span className="text-slate-500 text-xs">to</span>
                  <input
                    type="date"
                    defaultValue="2024-12-31"
                    className="bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => { setSelectedPlan("all"); setSelectedRegion("all"); }}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white border border-white/[0.07] hover:border-white/[0.15] transition-all duration-200"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <KPICard
            title="Monthly Recurring Revenue"
            value="$66,500"
            change={14.2}
            icon={<DollarSign className="w-5 h-5 text-indigo-400" />}
            color="bg-indigo-500/5"
          />
          <KPICard
            title="Active Users"
            value="11,414"
            change={12.8}
            icon={<Users className="w-5 h-5 text-violet-400" />}
            color="bg-violet-500/5"
          />
          <KPICard
            title="Avg Session Duration"
            value="4m 22s"
            change={6.4}
            icon={<Clock className="w-5 h-5 text-sky-400" />}
            color="bg-sky-500/5"
          />
          <KPICard
            title="Conversion Rate"
            value="2.4%"
            change={-1.2}
            icon={<Activity className="w-5 h-5 text-emerald-400" />}
            color="bg-emerald-500/5"
          />
        </motion.div>

        {/* ── Main Chart ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Performance Overview</h2>
              <p className="text-xs text-slate-500 mt-0.5">Trends across revenue, users, and engagement</p>
            </div>
            <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1">
              {chartTabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setChartTab(tab.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    chartTab === tab.value
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {chartTab === "revenue" ? (
                <AreaChart data={slicedRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expansionGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "11px", color: "#94A3B8" }} />
                  <Area type="monotone" dataKey="mrr" name="MRR" stroke="#6366F1" strokeWidth={2} fill="url(#mrrGrad)" dot={false} />
                  <Area type="monotone" dataKey="expansion" name="Expansion" stroke="#8B5CF6" strokeWidth={2} fill="url(#expansionGrad)" dot={false} />
                </AreaChart>
              ) : chartTab === "users" ? (
                <BarChart data={slicedUsers} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "11px", color: "#94A3B8" }} />
                  <Bar dataKey="newUsers" name="New Users" fill="#6366F1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="churned" name="Churned" fill="#EF4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={weeklyEngagementData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "11px", color: "#94A3B8" }} />
                  <Line type="monotone" dataKey="sessions" name="Sessions" stroke="#6366F1" strokeWidth={2} dot={{ fill: "#6366F1", r: 3 }} />
                  <Line type="monotone" dataKey="pageviews" name="Pageviews" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: "#8B5CF6", r: 3 }} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── Row: Pie + Funnel ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          {/* Plan Distribution */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-1">Plan Distribution</h2>
            <p className="text-xs text-slate-500 mb-6">Revenue share by subscription tier</p>
            <div className="flex items-center gap-6">
              <div className="w-40 h-40 flex-shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={planDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={68}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {planDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={CustomTooltipStyle}
                      formatter={(value: any) => [`${value}%`, "Share"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {planDistribution.map((plan) => (
                  <div key={plan.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: plan.color }} />
                      <span className="text-sm text-slate-300">{plan.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${plan.value}%`, backgroundColor: plan.color }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-white w-8 text-right">{plan.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Conversion Funnel */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-1">Conversion Funnel</h2>
            <p className="text-xs text-slate-500 mb-6">Visitor to paid customer journey</p>
            <div className="space-y-3">
              {conversionFunnelData.map((stage, i) => {
                const widthPct = (stage.count / conversionFunnelData[0].count) * 100;
                return (
                  <div key={stage.stage}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-slate-400 font-medium">{stage.stage}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">{stage.rate}%</span>
                        <span className="text-sm font-semibold text-white">{stage.count.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, #6366F1, #8B5CF6)`,
                          opacity: 1 - i * 0.15,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Traffic Sources Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Traffic Sources</h2>
              <p className="text-xs text-slate-500 mt-0.5">Sessions and conversions by acquisition channel</p>
            </div>
            <Globe className="w-5 h-5 text-slate-600" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Source</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Sessions</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Conversions</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Conv. Rate</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Share</th>
                </tr>
              </thead>
              <tbody>
                {trafficSourceData.map((row, i) => {
                  const totalSessions = trafficSourceData.reduce((s, r) => s + r.sessions, 0);
                  const share = ((row.sessions / totalSessions) * 100).toFixed(1);
                  return (
                    <motion.tr
                      key={row.source}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.35 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors duration-150"
                    >
                      <td className="py-3 text-sm text-slate-300 font-medium">{row.source}</td>
                      <td className="py-3 text-sm text-slate-400 text-right">{row.sessions.toLocaleString()}</td>
                      <td className="py-3 text-sm text-slate-400 text-right">{row.conversions.toLocaleString()}</td>
                      <td className="py-3 text-right">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${row.rate >= 3 ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                          {row.rate.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-indigo-500"
                              style={{ width: `${share}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500 w-8 text-right">{share}%</span>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Top Pages ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Top Pages</h2>
              <p className="text-xs text-slate-500 mt-0.5">Most visited pages with engagement metrics</p>
            </div>
            <Eye className="w-5 h-5 text-slate-600" />
          </div>
          <div className="space-y-2">
            {topPagesData.map((page, i) => (
              <motion.div
                key={page.page}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ x: 4, transition: { duration: 0.15 } }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-colors duration-150 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-white/[0.05] flex items-center justify-center text-xs font-bold text-slate-500 flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm text-slate-300 font-mono truncate">{page.page}</span>
                </div>
                <div className="flex items-center gap-6 flex-shrink-0 ml-4">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
                    <Eye className="w-3 h-3" />
                    {page.views.toLocaleString()}
                  </div>
                  <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500">
                    <MousePointer className="w-3 h-3" />
                    {page.bounce} bounce
                  </div>
                  <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {page.avgTime}
                  </div>
                  <span className={`flex items-center gap-0.5 text-xs font-semibold ${page.trend === "up" ? "text-emerald-400" : "text-red-400"}`}>
                    {page.trend === "up" ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}