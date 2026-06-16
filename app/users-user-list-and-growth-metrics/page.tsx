"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, TrendingUp, TrendingDown, UserPlus, UserCheck, UserX, Search, Filter, ChevronUp, ChevronDown, ArrowUpDown, Star, Activity, Calendar, Mail, MoreHorizontal, Download, Eye } from 'lucide-react';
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
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import type { PlanType, StatusType } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const userGrowthData = [
  { month: "Jan", total: 1240, new: 180, churned: 42 },
  { month: "Feb", total: 1380, new: 210, churned: 70 },
  { month: "Mar", total: 1520, new: 195, churned: 55 },
  { month: "Apr", total: 1710, new: 240, churned: 50 },
  { month: "May", total: 1890, new: 230, churned: 50 },
  { month: "Jun", total: 2080, new: 260, churned: 70 },
  { month: "Jul", total: 2310, new: 290, churned: 60 },
  { month: "Aug", total: 2540, new: 310, churned: 80 },
  { month: "Sep", total: 2760, new: 280, churned: 60 },
  { month: "Oct", total: 2990, new: 300, churned: 70 },
  { month: "Nov", total: 3220, new: 320, churned: 90 },
  { month: "Dec", total: 3480, new: 350, churned: 90 },
];

const planDistribution = [
  { name: "Free", value: 1820, color: "#6366F1" },
  { name: "Pro", value: 1140, color: "#8B5CF6" },
  { name: "Enterprise", value: 520, color: "#A78BFA" },
];

const acquisitionData = [
  { channel: "Organic", users: 1240 },
  { channel: "Referral", users: 860 },
  { channel: "Paid Ads", users: 620 },
  { channel: "Social", users: 440 },
  { channel: "Email", users: 320 },
];

interface MockUser {
  id: string;
  name: string;
  email: string;
  plan: PlanType;
  status: StatusType;
  mrr: number;
  joinedAt: string;
  avatar: string;
  country: string;
  sessions: number;
}

const mockUsers: MockUser[] = [
  { id: "u001", name: "Sophia Hartwell", email: "sophia@acmecorp.io", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2024-01-12", avatar: "SH", country: "US", sessions: 142 },
  { id: "u002", name: "Marcus Chen", email: "m.chen@techflow.com", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-02-08", avatar: "MC", country: "SG", sessions: 87 },
  { id: "u003", name: "Priya Nair", email: "priya@startuplab.in", plan: "Pro", status: "Trial", mrr: 79, joinedAt: "2024-11-28", avatar: "PN", country: "IN", sessions: 23 },
  { id: "u004", name: "James Okafor", email: "james@growthco.ng", plan: "Free", status: "Active", mrr: 0, joinedAt: "2024-03-15", avatar: "JO", country: "NG", sessions: 34 },
  { id: "u005", name: "Elena Vasquez", email: "elena@cloudnine.es", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2023-11-22", avatar: "EV", country: "ES", sessions: 201 },
  { id: "u006", name: "Liam Thornton", email: "liam@devhub.co.uk", plan: "Pro", status: "Churned", mrr: 0, joinedAt: "2024-04-01", avatar: "LT", country: "GB", sessions: 12 },
  { id: "u007", name: "Aiko Tanaka", email: "aiko@nextstep.jp", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-05-19", avatar: "AT", country: "JP", sessions: 65 },
  { id: "u008", name: "Ravi Patel", email: "ravi@scalex.io", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2023-09-07", avatar: "RP", country: "US", sessions: 178 },
  { id: "u009", name: "Chloe Dupont", email: "chloe@agenceparis.fr", plan: "Free", status: "Active", mrr: 0, joinedAt: "2024-07-30", avatar: "CD", country: "FR", sessions: 19 },
  { id: "u010", name: "Noah Williams", email: "noah@buildfast.ca", plan: "Pro", status: "Trial", mrr: 79, joinedAt: "2024-12-01", avatar: "NW", country: "CA", sessions: 8 },
  { id: "u011", name: "Fatima Al-Rashid", email: "fatima@innovate.ae", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2024-02-14", avatar: "FA", country: "AE", sessions: 156 },
  { id: "u012", name: "Diego Morales", email: "diego@launchpad.mx", plan: "Free", status: "Churned", mrr: 0, joinedAt: "2024-06-11", avatar: "DM", country: "MX", sessions: 5 },
];

const statCards = [
  { title: "Total Users", value: "3,480", change: 12.4, icon: Users, color: "from-indigo-500 to-violet-600", glow: "shadow-indigo-500/20" },
  { title: "New This Month", value: "350", change: 9.7, icon: UserPlus, color: "from-emerald-500 to-teal-600", glow: "shadow-emerald-500/20" },
  { title: "Active Users", value: "2,910", change: 5.2, icon: UserCheck, color: "from-sky-500 to-blue-600", glow: "shadow-sky-500/20" },
  { title: "Churned", value: "90", change: -3.1, icon: UserX, color: "from-rose-500 to-pink-600", glow: "shadow-rose-500/20" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const planColors: Record<PlanType, string> = {
  Free: "bg-slate-700/60 text-slate-300 border-slate-600/40",
  Pro: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  Enterprise: "bg-violet-500/15 text-violet-300 border-violet-500/30",
};

const statusColors: Record<StatusType, string> = {
  Active: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Churned: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  Trial: "bg-amber-500/15 text-amber-300 border-amber-500/30",
};

const avatarColors = [
  "from-indigo-500 to-violet-600",
  "from-emerald-500 to-teal-600",
  "from-sky-500 to-blue-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-fuchsia-500 to-purple-600",
];

function getAvatarColor(id: string): string {
  const index = parseInt(id.replace("u", ""), 10) % avatarColors.length;
  return avatarColors[index] ?? "from-indigo-500 to-violet-600";
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl p-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-semibold">{(entry.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<"All" | PlanType>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | StatusType>("All");
  const [sortField, setSortField] = useState<keyof MockUser>("mrr");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [activeTab, setActiveTab] = useState<"growth" | "acquisition">("growth");

  const handleSort = (field: keyof MockUser) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const filtered = (mockUsers ?? [])
    .filter((u) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        (u.name ?? "").toLowerCase().includes(q) ||
        (u.email ?? "").toLowerCase().includes(q) ||
        (u.country ?? "").toLowerCase().includes(q);
      const matchPlan = planFilter === "All" || u.plan === planFilter;
      const matchStatus = statusFilter === "All" || u.status === statusFilter;
      return matchSearch && matchPlan && matchStatus;
    })
    .sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      const as = String(av ?? "");
      const bs = String(bv ?? "");
      return sortDir === "asc" ? as.localeCompare(bs) : bs.localeCompare(as);
    });

  const SortIcon = ({ field }: { field: keyof MockUser }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 text-slate-600" />;
    return sortDir === "asc"
      ? <ChevronUp className="w-3 h-3 text-indigo-400" />
      : <ChevronDown className="w-3 h-3 text-indigo-400" />;
  };

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Page header */}
      <div className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#0F0F1A] to-[#0A0A14]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-96 h-48 bg-indigo-600/[0.07] rounded-full blur-3xl" />
          <div className="absolute top-0 right-1/4 w-72 h-40 bg-violet-600/[0.05] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">User Management</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Users &amp; Growth Metrics
              </h1>
              <p className="mt-1.5 text-slate-400 text-sm">
                Track user acquisition, retention, and lifecycle across all plans.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-colors duration-200 self-start sm:self-auto"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Stat Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {statCards.map((card) => {
            const Icon = card.icon;
            const isPositive = card.change >= 0;
            return (
              <motion.div
                key={card.title}
                variants={scaleIn}
                whileHover={{ y: -3, scale: 1.01 }}
                className={`relative overflow-hidden rounded-2xl bg-[#13131F] border border-white/[0.07] p-5 shadow-xl ${card.glow}`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 opacity-10 rounded-full blur-2xl bg-gradient-to-br pointer-events-none" />
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"}`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isPositive ? "+" : ""}{card.change}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">{card.value}</p>
                <p className="text-xs text-slate-500 mt-1">{card.title}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Growth Chart */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2 rounded-2xl bg-[#13131F] border border-white/[0.07] p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">User Growth</h2>
                <p className="text-xs text-slate-500 mt-0.5">Monthly new vs. churned users</p>
              </div>
              <div className="flex gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                {(["growth", "acquisition"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${activeTab === tab ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-white"}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === "growth" ? (
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={userGrowthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradNew" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradChurned" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="new" name="New" stroke="#6366F1" strokeWidth={2} fill="url(#gradNew)" dot={false} />
                  <Area type="monotone" dataKey="churned" name="Churned" stroke="#F43F5E" strokeWidth={2} fill="url(#gradChurned)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={acquisitionData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                  <XAxis dataKey="channel" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="users" name="Users" fill="#6366F1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Plan Distribution */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl bg-[#13131F] border border-white/[0.07] p-6 shadow-xl"
          >
            <div className="mb-6">
              <h2 className="text-base font-semibold text-white">Plan Distribution</h2>
              <p className="text-xs text-slate-500 mt-0.5">Users by subscription tier</p>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={planDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {planDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2.5 mt-2">
              {planDistribution.map((plan) => (
                <div key={plan.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: plan.color }} />
                    <span className="text-xs text-slate-400">{plan.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">{(plan.value ?? 0).toLocaleString()}</span>
                    <span className="text-xs text-slate-600">
                      {Math.round(((plan.value ?? 0) / 3480) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── User Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-[#13131F] border border-white/[0.07] shadow-xl overflow-hidden"
        >
          {/* Table header / filters */}
          <div className="p-5 border-b border-white/[0.06] flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">All Users</h2>
              <p className="text-xs text-slate-500 mt-0.5">{filtered.length} of {mockUsers.length} users</p>
            </div>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {/* Search */}
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search users…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-52 pl-8 pr-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.07] transition-all duration-200"
                />
              </div>
              {/* Plan filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <select
                  value={planFilter}
                  onChange={(e) => setPlanFilter(e.target.value as "All" | PlanType)}
                  className="pl-8 pr-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="All">All Plans</option>
                  <option value="Free">Free</option>
                  <option value="Pro">Pro</option>
                  <option value="Enterprise">Enterprise</option>
                </select>
              </div>
              {/* Status filter */}
              <div className="relative">
                <Activity className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as "All" | StatusType)}
                  className="pl-8 pr-3 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Trial">Trial</option>
                  <option value="Churned">Churned</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  {[
                    { label: "User", field: "name" as keyof MockUser },
                    { label: "Plan", field: "plan" as keyof MockUser },
                    { label: "Status", field: "status" as keyof MockUser },
                    { label: "MRR", field: "mrr" as keyof MockUser },
                    { label: "Sessions", field: "sessions" as keyof MockUser },
                    { label: "Joined", field: "joinedAt" as keyof MockUser },
                  ].map((col) => (
                    <th
                      key={col.field}
                      onClick={() => handleSort(col.field)}
                      className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors duration-150 select-none"
                    >
                      <span className="flex items-center gap-1.5">
                        {col.label}
                        <SortIcon field={col.field} />
                      </span>
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {(filtered ?? []).map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3, ease: "easeOut" }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.025] transition-colors duration-150 group"
                  >
                    {/* User */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${getAvatarColor(user.id)} flex items-center justify-center text-xs font-bold text-white shadow-md flex-shrink-0`}>
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-white text-sm leading-tight">{user.name}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <Mail className="w-3 h-3" />
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    {/* Plan */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${planColors[user.plan]}`}>
                        {user.plan === "Enterprise" && <Star className="w-3 h-3 mr-1" />}
                        {user.plan}
                      </span>
                    </td>
                    {/* Status */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusColors[user.status]}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === "Active" ? "bg-emerald-400" : user.status === "Trial" ? "bg-amber-400" : "bg-rose-400"}`} />
                        {user.status}
                      </span>
                    </td>
                    {/* MRR */}
                    <td className="px-5 py-4">
                      <span className="font-semibold text-white">
                        {user.mrr > 0 ? `$${(user.mrr ?? 0).toLocaleString()}` : <span className="text-slate-600">—</span>}
                      </span>
                    </td>
                    {/* Sessions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[60px] h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                            style={{ width: `${Math.min(((user.sessions ?? 0) / 210) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="text-slate-300 text-xs">{user.sessions ?? 0}</span>
                      </div>
                    </td>
                    {/* Joined */}
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Calendar className="w-3 h-3 text-slate-600" />
                        {user.joinedAt}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-indigo-500/20 border border-white/[0.07] hover:border-indigo-500/30 flex items-center justify-center text-slate-400 hover:text-indigo-300 transition-all duration-150"
                          aria-label="View user"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-white transition-all duration-150"
                          aria-label="More options"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <Users className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">No users match your filters.</p>
                <button
                  onClick={() => { setSearch(""); setPlanFilter("All"); setStatusFilter("All"); }}
                  className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {/* Table footer */}
          <div className="px-5 py-3.5 border-t border-white/[0.05] flex items-center justify-between">
            <p className="text-xs text-slate-600">
              Showing <span className="text-slate-400 font-medium">{filtered.length}</span> users
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all duration-150 ${page === 1 ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-white hover:bg-white/[0.06]"}`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Growth Insights ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              label: "Avg. Sessions / User",
              value: "74.3",
              sub: "Last 30 days",
              icon: Activity,
              trend: "+8.2%",
              positive: true,
            },
            {
              label: "Trial → Paid Conv.",
              value: "38.5%",
              sub: "Industry avg: 25%",
              icon: TrendingUp,
              trend: "+3.1pp",
              positive: true,
            },
            {
              label: "Monthly Churn Rate",
              value: "2.6%",
              sub: "Target: < 3%",
              icon: UserX,
              trend: "-0.4pp",
              positive: true,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-[#13131F] border border-white/[0.07] p-5 shadow-xl flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 truncate">{item.label}</p>
                  <p className="text-xl font-bold text-white mt-0.5">{item.value}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.sub}</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 ${item.positive ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"}`}>
                  {item.trend}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </main>
  );
}