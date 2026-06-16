"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, UserMinus, Search, ChevronLeft, ChevronRight, ArrowUpDown, TrendingUp, Filter } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const userGrowthData = [
  { month: "Jan", users: 1240, newUsers: 180, churned: 42 },
  { month: "Feb", users: 1380, newUsers: 210, churned: 70 },
  { month: "Mar", users: 1520, newUsers: 195, churned: 55 },
  { month: "Apr", users: 1710, newUsers: 240, churned: 50 },
  { month: "May", users: 1890, newUsers: 230, churned: 50 },
  { month: "Jun", users: 2080, newUsers: 260, churned: 70 },
  { month: "Jul", users: 2310, newUsers: 290, churned: 60 },
  { month: "Aug", users: 2540, newUsers: 310, churned: 80 },
  { month: "Sep", users: 2780, newUsers: 295, churned: 55 },
  { month: "Oct", users: 3020, newUsers: 320, churned: 80 },
  { month: "Nov", users: 3280, newUsers: 340, churned: 80 },
  { month: "Dec", users: 3540, newUsers: 380, churned: 120 },
];

type PlanType = "Free" | "Pro" | "Enterprise";
type StatusType = "Active" | "Churned" | "Trial";

interface MockUser {
  id: string;
  name: string;
  email: string;
  plan: PlanType;
  status: StatusType;
  mrr: number;
  joinedAt: string;
  avatar: string;
}

const mockUsers: MockUser[] = [
  { id: "u1", name: "Sophia Hartwell", email: "sophia@acmecorp.io", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2024-01-12", avatar: "SH" },
  { id: "u2", name: "Marcus Chen", email: "m.chen@devstudio.co", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-02-03", avatar: "MC" },
  { id: "u3", name: "Priya Nair", email: "priya@startupxyz.com", plan: "Free", status: "Trial", mrr: 0, joinedAt: "2024-11-28", avatar: "PN" },
  { id: "u4", name: "James Okafor", email: "james.o@techwave.net", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-03-17", avatar: "JO" },
  { id: "u5", name: "Elena Vasquez", email: "elena@cloudpeak.io", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2023-11-05", avatar: "EV" },
  { id: "u6", name: "Tom Ridley", email: "tom.r@freelance.dev", plan: "Free", status: "Churned", mrr: 0, joinedAt: "2024-04-22", avatar: "TR" },
  { id: "u7", name: "Aisha Kamara", email: "aisha@nexusai.com", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-05-09", avatar: "AK" },
  { id: "u8", name: "Luca Ferretti", email: "luca@designlab.it", plan: "Pro", status: "Trial", mrr: 0, joinedAt: "2024-12-01", avatar: "LF" },
  { id: "u9", name: "Rachel Kim", email: "rachel@growthco.io", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2023-09-14", avatar: "RK" },
  { id: "u10", name: "David Osei", email: "d.osei@buildfast.dev", plan: "Free", status: "Active", mrr: 0, joinedAt: "2024-06-30", avatar: "DO" },
  { id: "u11", name: "Nina Patel", email: "nina@saasmetrics.com", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-07-11", avatar: "NP" },
  { id: "u12", name: "Carlos Mendez", email: "carlos@launchpad.mx", plan: "Free", status: "Churned", mrr: 0, joinedAt: "2024-08-19", avatar: "CM" },
  { id: "u13", name: "Yuki Tanaka", email: "yuki@pixelcraft.jp", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-09-02", avatar: "YT" },
  { id: "u14", name: "Fatima Al-Rashid", email: "fatima@ventures.ae", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2024-01-28", avatar: "FA" },
  { id: "u15", name: "Ben Thornton", email: "ben@codesmith.uk", plan: "Free", status: "Trial", mrr: 0, joinedAt: "2024-12-10", avatar: "BT" },
  { id: "u16", name: "Mei Lin", email: "mei@dataflow.sg", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-10-05", avatar: "ML" },
  { id: "u17", name: "Omar Hassan", email: "omar@techbridge.eg", plan: "Free", status: "Churned", mrr: 0, joinedAt: "2024-05-25", avatar: "OH" },
  { id: "u18", name: "Sara Johansson", email: "sara@nordic.dev", plan: "Enterprise", status: "Active", mrr: 1200, joinedAt: "2023-12-01", avatar: "SJ" },
  { id: "u19", name: "Alex Rivera", email: "alex@webcraft.us", plan: "Pro", status: "Active", mrr: 79, joinedAt: "2024-11-14", avatar: "AR" },
  { id: "u20", name: "Chloe Dupont", email: "chloe@agence.fr", plan: "Free", status: "Active", mrr: 0, joinedAt: "2024-10-22", avatar: "CD" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const PLAN_COLORS: Record<PlanType, string> = {
  Free: "bg-slate-500/15 text-slate-400 border-slate-500/20",
  Pro: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
  Enterprise: "bg-violet-500/15 text-violet-300 border-violet-500/25",
};

const STATUS_COLORS: Record<StatusType, string> = {
  Active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  Churned: "bg-red-500/15 text-red-400 border-red-500/25",
  Trial: "bg-amber-500/15 text-amber-400 border-amber-500/25",
};

const AVATAR_COLORS = [
  "from-indigo-500 to-violet-600",
  "from-violet-500 to-purple-600",
  "from-sky-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
];

function getAvatarColor(id: string): string {
  const index = id.charCodeAt(1) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index] ?? AVATAR_COLORS[0];
}

function formatDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length < 3) return dateStr;
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthIndex = parseInt(parts[1] ?? "1", 10) - 1;
  const month = months[monthIndex] ?? "Jan";
  return `${month} ${parseInt(parts[2] ?? "1", 10)}, ${parts[0]}`;
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl p-3 shadow-2xl min-w-[160px]">
      <p className="text-xs font-semibold text-slate-400 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 text-xs">
          <span className="text-slate-400">{entry.name}</span>
          <span className="font-semibold" style={{ color: entry.color }}>
            {(entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: React.ReactNode;
  iconBg: string;
}

function StatCard({ title, value, change, changeLabel, icon, iconBg }: StatCardProps) {
  const isPositive = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative bg-[#12121F] border border-white/[0.07] rounded-2xl p-5 overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
            isPositive
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
              : "bg-red-500/10 text-red-400 border-red-500/20"
          }`}
        >
          {isPositive ? "+" : ""}{change}%
        </span>
      </div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className="text-xs text-slate-500">{title}</p>
      <p className="text-xs text-slate-600 mt-0.5">{changeLabel}</p>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const PAGE_SIZE = 8;

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | StatusType>("All");
  const [planFilter, setPlanFilter] = useState<"All" | PlanType>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<keyof MockUser>("joinedAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = useMemo(() => {
    let rows = [...mockUsers];

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      rows = rows.filter(
        (u) =>
          (u.name ?? "").toLowerCase().includes(q) ||
          (u.email ?? "").toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "All") {
      rows = rows.filter((u) => u.status === statusFilter);
    }

    if (planFilter !== "All") {
      rows = rows.filter((u) => u.plan === planFilter);
    }

    rows.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDir === "asc" ? aVal - bVal : bVal - aVal;
      }
      const aStr = String(aVal ?? "");
      const bStr = String(bVal ?? "");
      return sortDir === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
    });

    return rows;
  }, [search, statusFilter, planFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function handleSort(field: keyof MockUser) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setCurrentPage(1);
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleStatusFilter(e: React.ChangeEvent<HTMLSelectElement>) {
    setStatusFilter(e.target.value as "All" | StatusType);
    setCurrentPage(1);
  }

  function handlePlanFilter(e: React.ChangeEvent<HTMLSelectElement>) {
    setPlanFilter(e.target.value as "All" | PlanType);
    setCurrentPage(1);
  }

  const totalUsers = mockUsers.length;
  const activeUsers = mockUsers.filter((u) => u.status === "Active").length;
  const newThisMonth = mockUsers.filter((u) => (u.joinedAt ?? "").startsWith("2024-12")).length;
  const churned = mockUsers.filter((u) => u.status === "Churned").length;

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/[0.05] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-violet-600/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Header ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Users className="w-4.5 h-4.5 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              User Management
            </h1>
          </div>
          <p className="text-slate-400 text-sm ml-12">
            Track growth, monitor churn, and manage your entire user base.
          </p>
        </motion.div>

        {/* ── Stat Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          <StatCard
            title="Total Users"
            value={totalUsers.toLocaleString()}
            change={12.4}
            changeLabel="vs last month"
            icon={<Users className="w-5 h-5 text-indigo-300" />}
            iconBg="bg-indigo-500/15"
          />
          <StatCard
            title="New This Month"
            value={newThisMonth.toLocaleString()}
            change={8.7}
            changeLabel="vs last month"
            icon={<UserPlus className="w-5 h-5 text-emerald-300" />}
            iconBg="bg-emerald-500/15"
          />
          <StatCard
            title="Churned Users"
            value={churned.toLocaleString()}
            change={-3.2}
            changeLabel="vs last month"
            icon={<UserMinus className="w-5 h-5 text-red-300" />}
            iconBg="bg-red-500/15"
          />
        </motion.div>

        {/* ── Growth Chart ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#12121F] border border-white/[0.07] rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                User Growth
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Monthly active users over the past year</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-indigo-400 rounded-full inline-block" />
                Total Users
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-emerald-400 rounded-full inline-block" />
                New Users
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-red-400 rounded-full inline-block" />
                Churned
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={userGrowthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34D399" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis
                dataKey="month"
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
              <Area
                type="monotone"
                dataKey="users"
                name="Total Users"
                stroke="#6366F1"
                strokeWidth={2}
                fill="url(#gradUsers)"
                dot={false}
                activeDot={{ r: 4, fill: "#6366F1", strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="newUsers"
                name="New Users"
                stroke="#34D399"
                strokeWidth={2}
                fill="url(#gradNew)"
                dot={false}
                activeDot={{ r: 4, fill: "#34D399", strokeWidth: 0 }}
              />
              <Line
                type="monotone"
                dataKey="churned"
                name="Churned"
                stroke="#F87171"
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 4, fill: "#F87171", strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Table Section ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#12121F] border border-white/[0.07] rounded-2xl overflow-hidden"
        >
          {/* Table Header / Filters */}
          <div className="p-5 border-b border-white/[0.06] flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <h2 className="text-base font-semibold text-white">All Users</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {filtered.length} user{filtered.length !== 1 ? "s" : ""} found
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search users…"
                  value={search}
                  onChange={handleSearch}
                  className="w-full sm:w-52 bg-white/[0.04] border border-white/[0.08] rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
                />
              </div>
              {/* Status filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={handleStatusFilter}
                  className="appearance-none bg-white/[0.04] border border-white/[0.08] rounded-lg pl-8 pr-6 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Trial">Trial</option>
                  <option value="Churned">Churned</option>
                </select>
              </div>
              {/* Plan filter */}
              <div className="relative">
                <select
                  value={planFilter}
                  onChange={handlePlanFilter}
                  className="appearance-none bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                >
                  <option value="All">All Plans</option>
                  <option value="Free">Free</option>
                  <option value="Pro">Pro</option>
                  <option value="Enterprise">Enterprise</option>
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
                    { label: "Joined", field: "joinedAt" as keyof MockUser },
                  ].map(({ label, field }) => (
                    <th
                      key={field}
                      className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors select-none"
                      onClick={() => handleSort(field)}
                    >
                      <span className="flex items-center gap-1.5">
                        {label}
                        <ArrowUpDown className="w-3 h-3 opacity-50" />
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-16 text-slate-500 text-sm">
                      No users match your filters.
                    </td>
                  </tr>
                ) : (
                  pageRows.map((user, i) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="border-b border-white/[0.04] hover:bg-white/[0.025] transition-colors group"
                    >
                      {/* User */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(user.id)} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                          >
                            {user.avatar}
                          </div>
                          <div>
                            <p className="font-medium text-white text-sm leading-tight">{user.name}</p>
                            <p className="text-xs text-slate-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      {/* Plan */}
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${PLAN_COLORS[user.plan]}`}
                        >
                          {user.plan}
                        </span>
                      </td>
                      {/* Status */}
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold border ${STATUS_COLORS[user.status]}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === "Active"
                                ? "bg-emerald-400"
                                : user.status === "Trial"
                                ? "bg-amber-400"
                                : "bg-red-400"
                            }`}
                          />
                          {user.status}
                        </span>
                      </td>
                      {/* MRR */}
                      <td className="px-5 py-3.5">
                        <span className="text-white font-medium">
                          {user.mrr > 0 ? `$${(user.mrr).toLocaleString()}` : "—"}
                        </span>
                      </td>
                      {/* Joined */}
                      <td className="px-5 py-3.5 text-slate-400 text-xs">
                        {formatDate(user.joinedAt)}
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-4 border-t border-white/[0.05] flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="text-slate-300 font-medium">
                {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filtered.length)}
              </span>{" "}
              of <span className="text-slate-300 font-medium">{filtered.length}</span> users
            </p>
            <div className="flex items-center gap-1">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold border transition-all ${
                    page === safePage
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/25"
                      : "bg-white/[0.04] border-white/[0.07] text-slate-400 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  {page}
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── Active Users Breakdown ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {(
            [
              { plan: "Enterprise" as PlanType, count: mockUsers.filter((u) => u.plan === "Enterprise").length, color: "from-violet-500 to-purple-600", pct: "15%" },
              { plan: "Pro" as PlanType, count: mockUsers.filter((u) => u.plan === "Pro").length, color: "from-indigo-500 to-blue-600", pct: "40%" },
              { plan: "Free" as PlanType, count: mockUsers.filter((u) => u.plan === "Free").length, color: "from-slate-500 to-slate-600", pct: "45%" },
            ] as Array<{ plan: PlanType; count: number; color: string; pct: string }>
          ).map(({ plan, count, color, pct }) => (
            <motion.div
              key={plan}
              variants={scaleIn}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="bg-[#12121F] border border-white/[0.07] rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PLAN_COLORS[plan]}`}>
                  {plan}
                </span>
                <span className="text-2xl font-bold text-white">{count}</span>
              </div>
              <div className="w-full bg-white/[0.05] rounded-full h-1.5 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: pct }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  className={`h-1.5 rounded-full bg-gradient-to-r ${color}`}
                />
              </div>
              <p className="text-xs text-slate-500">{pct} of total users</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </main>
  );
}