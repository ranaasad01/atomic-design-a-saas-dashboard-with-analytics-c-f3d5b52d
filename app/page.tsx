"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowRight, BarChart2, Bell, Check, ChevronRight, Clock, Download, Eye, GitBranch, Globe, Heart, Layout, Lock, Mail, Search, Settings, Sparkles, Star, TrendingUp, User, Users, Zap } from 'lucide-react';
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
} from "recharts";
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline mock data ────────────────────────────────────────────────────────

const kpiCards = [
  {
    title: "Monthly Recurring Revenue",
    value: "$52,840",
    change: +18.4,
    icon: TrendingUp,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/25",
  },
  {
    title: "Active Users",
    value: "14,382",
    change: +9.2,
    icon: Users,
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/25",
  },
  {
    title: "Churn Rate",
    value: "2.1%",
    change: -0.4,
    icon: Activity,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/25",
  },
  {
    title: "Avg. Session Duration",
    value: "8m 34s",
    change: +5.7,
    icon: Clock,
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/25",
  },
];

const revenueData = [
  { month: "Jan", mrr: 28400, arr: 340800 },
  { month: "Feb", mrr: 31200, arr: 374400 },
  { month: "Mar", mrr: 33800, arr: 405600 },
  { month: "Apr", mrr: 36100, arr: 433200 },
  { month: "May", mrr: 39500, arr: 474000 },
  { month: "Jun", mrr: 42300, arr: 507600 },
  { month: "Jul", mrr: 44900, arr: 538800 },
  { month: "Aug", mrr: 47200, arr: 566400 },
  { month: "Sep", mrr: 49600, arr: 595200 },
  { month: "Oct", mrr: 51100, arr: 613200 },
  { month: "Nov", mrr: 52840, arr: 634080 },
];

const userGrowthData = [
  { month: "Jan", new: 420, churned: 85 },
  { month: "Feb", new: 580, churned: 92 },
  { month: "Mar", new: 710, churned: 78 },
  { month: "Apr", new: 640, churned: 110 },
  { month: "May", new: 890, churned: 95 },
  { month: "Jun", new: 1020, churned: 88 },
  { month: "Jul", new: 960, churned: 102 },
  { month: "Aug", new: 1140, churned: 76 },
  { month: "Sep", new: 1280, churned: 91 },
  { month: "Oct", new: 1190, churned: 84 },
  { month: "Nov", new: 1350, churned: 79 },
];

const planDistribution = [
  { name: "Enterprise", value: 18, color: "#6366F1" },
  { name: "Pro", value: 47, color: "#8B5CF6" },
  { name: "Free", value: 35, color: "#1E1E3A" },
];

const features = [
  {
    icon: BarChart2,
    title: "Real-Time Analytics",
    description:
      "Monitor every metric as it happens. Live dashboards update in sub-second intervals so your team always acts on fresh data.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    icon: TrendingUp,
    title: "Revenue Intelligence",
    description:
      "Track MRR, ARR, LTV, and churn with cohort analysis. Spot revenue leaks before they compound into serious problems.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Users,
    title: "User Segmentation",
    description:
      "Slice your user base by plan, behavior, geography, or custom attributes. Build segments in seconds, not SQL queries.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Set threshold-based or anomaly-detection alerts. Get notified via Slack, email, or webhook the moment something shifts.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: GitBranch,
    title: "Funnel Analysis",
    description:
      "Visualize every step of your conversion funnel. Identify exactly where users drop off and run A/B tests to fix it.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. SSO, RBAC, audit logs, and data residency controls built in — not bolted on.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
];

const testimonials = [
  {
    quote:
      "Pulse Analytics replaced four separate tools for us. Our team went from spending 6 hours a week on reporting to under 30 minutes.",
    author: "Sarah Chen",
    role: "Head of Growth",
    company: "Loom",
    avatar: "/images/sarah-chen-head-of-growth.jpg",
    stars: 5,
  },
  {
    quote:
      "The revenue intelligence features are unmatched. We caught a billing issue that would have cost us $12k/month before it became a real problem.",
    author: "Marcus Webb",
    role: "CTO",
    company: "Notion",
    avatar: "/images/marcus-webb-cto.jpg",
    stars: 5,
  },
  {
    quote:
      "Onboarding took 20 minutes. The data was flowing, dashboards were live, and our investors were impressed at the next board meeting.",
    author: "Priya Nair",
    role: "CEO & Co-founder",
    company: "Linear",
    avatar: "/images/priya-nair-ceo-founder.jpg",
    stars: 5,
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    description: "Perfect for early-stage startups tracking core metrics.",
    features: [
      "Up to 5,000 MAU",
      "Core analytics dashboard",
      "7-day data retention",
      "Email alerts",
      "2 team seats",
    ],
    cta: "Start free trial",
    highlighted: false,
    badge: null,
  },
  {
    name: "Pro",
    price: "$149",
    period: "/mo",
    description: "For growing teams that need deeper insights and automation.",
    features: [
      "Up to 50,000 MAU",
      "Full analytics suite",
      "90-day data retention",
      "Slack + webhook alerts",
      "Unlimited team seats",
      "Funnel & cohort analysis",
      "Custom dashboards",
    ],
    cta: "Start free trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored for large orgs with compliance and scale needs.",
    features: [
      "Unlimited MAU",
      "Unlimited data retention",
      "SSO & RBAC",
      "SOC 2 compliance",
      "Dedicated CSM",
      "SLA guarantee",
      "Custom integrations",
    ],
    cta: "Contact sales",
    highlighted: false,
    badge: null,
  },
];

const integrations = [
  { name: "Stripe", icon: "💳", category: "Payments" },
  { name: "Segment", icon: "🔗", category: "Data" },
  { name: "Slack", icon: "💬", category: "Alerts" },
  { name: "HubSpot", icon: "🧲", category: "CRM" },
  { name: "Salesforce", icon: "☁️", category: "CRM" },
  { name: "Intercom", icon: "💭", category: "Support" },
  { name: "GitHub", icon: "🐙", category: "Dev" },
  { name: "Zapier", icon: "⚡", category: "Automation" },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-2">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name === "mrr"
            ? `$${(entry.value ?? 0).toLocaleString()}`
            : (entry.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"revenue" | "users">("revenue");

  const rm = shouldReduceMotion;

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-indigo-600/[0.08] rounded-full blur-[120px]" />
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-violet-600/[0.06] rounded-full blur-[80px]" />
          <div className="absolute top-32 right-1/4 w-48 h-48 bg-cyan-600/[0.05] rounded-full blur-[60px]" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div variants={rm ? undefined : fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-sm font-medium mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              Introducing Pulse Analytics 2.4 — Now with AI Forecasting
              <ChevronRight className="w-3.5 h-3.5" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={rm ? undefined : fadeInUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6"
            >
              <span className="text-white">Analytics that</span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                drive decisions
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={rm ? undefined : fadeInUp}
              className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10"
            >
              {APP_TAGLINE} Unify your revenue, user, and product data into one
              beautiful dashboard — and stop guessing what to build next.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={rm ? undefined : fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <motion.div
                whileHover={rm ? undefined : { scale: 1.03, y: -2 }}
                whileTap={rm ? undefined : { scale: 0.97 }}
              >
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow duration-300"
                >
                  Start free trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={rm ? undefined : { scale: 1.03, y: -2 }}
                whileTap={rm ? undefined : { scale: 0.97 }}
              >
                <Link
                  href="/analytics"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white font-semibold text-base hover:bg-white/[0.1] transition-colors duration-200"
                >
                  <Eye className="w-4 h-4" />
                  Live demo
                </Link>
              </motion.div>
            </motion.div>

            {/* Social proof bar */}
            <motion.div
              variants={rm ? undefined : fadeIn}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
            >
              {[
                { label: "No credit card required" },
                { label: "14-day free trial" },
                { label: "Cancel anytime" },
              ].map((item, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  {item.label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Dashboard preview */}
          <motion.div
            variants={rm ? undefined : scaleIn}
            initial="hidden"
            animate="visible"
            className="mt-16 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A14] z-10 pointer-events-none rounded-2xl" />
            <div className="relative bg-[#0F0F1A] border border-white/[0.08] rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden">
              {/* Fake browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#0D0D1E]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="max-w-xs mx-auto bg-white/[0.04] border border-white/[0.06] rounded-md px-3 py-1 text-xs text-slate-500 text-center">
                    app.pulseanalytics.io/dashboard
                  </div>
                </div>
              </div>

              {/* Mini dashboard */}
              <div className="p-6">
                {/* KPI row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                  {kpiCards.map((card, i) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={i}
                        className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-xs text-slate-500 truncate">{card.title}</p>
                          <div
                            className={`w-7 h-7 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg ${card.glow}`}
                          >
                            <Icon className="w-3.5 h-3.5 text-white" />
                          </div>
                        </div>
                        <p className="text-xl font-bold text-white">{card.value}</p>
                        <p
                          className={`text-xs mt-1 font-medium ${
                            card.change > 0 ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {card.change > 0 ? "+" : ""}
                          {card.change}% vs last month
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Chart */}
                <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-semibold text-white">Revenue Growth</p>
                    <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      +18.4% YTD
                    </span>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="mrr" stroke="#6366F1" strokeWidth={2} fill="url(#mrrGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── KPI Stats ────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-white/[0.05]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { value: "14,000+", label: "Active teams worldwide" },
              { value: "$2.4B+", label: "Revenue tracked monthly" },
              { value: "99.98%", label: "Uptime SLA" },
              { value: "<200ms", label: "Avg. query latency" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={rm ? undefined : fadeInUp}
                className="text-center"
              >
                <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <Zap className="w-3 h-3" />
              Everything you need
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              Built for SaaS teams
              <br />
              <span className="text-slate-400">who move fast</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              From early-stage startups to public companies — Pulse gives every team the
              analytics infrastructure they need to grow with confidence.
            </p>
          </motion.div>

          <motion.div
            variants={rm ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  variants={rm ? undefined : fadeInUp}
                  whileHover={rm ? undefined : { y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className={`group relative bg-[#0F0F1A] border ${feature.border} rounded-2xl p-6 hover:border-opacity-60 transition-all duration-300`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Analytics Preview ─────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D0D1E]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <BarChart2 className="w-3 h-3" />
              Live charts
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              Your metrics, beautifully
              <br />
              <span className="text-slate-400">visualized</span>
            </h2>
          </motion.div>

          {/* Tab switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white/[0.04] border border-white/[0.08] rounded-xl p-1 gap-1">
              {(["revenue", "users"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 capitalize ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab === "revenue" ? "Revenue Growth" : "User Growth"}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            variants={rm ? undefined : scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Main chart */}
            <div className="lg:col-span-2 bg-[#0F0F1A] border border-white/[0.08] rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-base font-bold text-white">
                    {activeTab === "revenue" ? "MRR Trend" : "New vs Churned Users"}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Last 11 months</p>
                </div>
                <motion.button
                  whileHover={rm ? undefined : { scale: 1.05 }}
                  whileTap={rm ? undefined : { scale: 0.95 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <Download className="w-3 h-3" />
                  Export
                </motion.button>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                {activeTab === "revenue" ? (
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="mrrGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="mrr" name="mrr" stroke="#6366F1" strokeWidth={2.5} fill="url(#mrrGrad2)" />
                  </AreaChart>
                ) : (
                  <BarChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="new" name="new" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="churned" name="churned" fill="#EF4444" radius={[4, 4, 0, 0]} opacity={0.7} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* Plan distribution */}
            <div className="bg-[#0F0F1A] border border-white/[0.08] rounded-2xl p-6 flex flex-col">
              <p className="text-base font-bold text-white mb-1">Plan Distribution</p>
              <p className="text-xs text-slate-500 mb-6">By active subscribers</p>
              <div className="flex-1 flex items-center justify-center">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={planDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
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
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5 mt-2">
                {planDistribution.map((plan, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: plan.color === "#1E1E3A" ? "#4B5563" : plan.color }}
                      />
                      <span className="text-xs text-slate-400">{plan.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-white">{plan.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Integrations ─────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col lg:flex-row items-center gap-16"
          >
            <motion.div variants={rm ? undefined : slideInLeft} className="lg:w-1/2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
                <Globe className="w-3 h-3" />
                Integrations
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
                Connects with your
                <br />
                <span className="text-slate-400">entire stack</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Pulse plugs into the tools you already use. One-click integrations with
                Stripe, Segment, HubSpot, and 40+ more — no engineering required.
              </p>
              <motion.div
                whileHover={rm ? undefined : { scale: 1.03, y: -2 }}
                whileTap={rm ? undefined : { scale: 0.97 }}
                className="inline-block"
              >
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow duration-300"
                >
                  Browse all integrations
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={rm ? undefined : slideInRight}
              className="lg:w-1/2 grid grid-cols-4 gap-3"
            >
              {integrations.map((integration, i) => (
                <motion.div
                  key={i}
                  whileHover={rm ? undefined : { scale: 1.08, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#0F0F1A] border border-white/[0.08] rounded-2xl p-4 flex flex-col items-center gap-2 cursor-default hover:border-indigo-500/30 transition-colors duration-200"
                >
                  <span className="text-2xl">{integration.icon}</span>
                  <p className="text-xs font-semibold text-white text-center">{integration.name}</p>
                  <p className="text-[10px] text-slate-600 text-center">{integration.category}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D0D1E]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <Heart className="w-3 h-3" />
              Loved by teams
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              Trusted by 14,000+
              <br />
              <span className="text-slate-400">SaaS companies</span>
            </h2>
          </motion.div>

          <motion.div
            variants={rm ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={rm ? undefined : fadeInUp}
                whileHover={rm ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-[#0F0F1A] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-9 h-9 rounded-full object-cover bg-indigo-500/20"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-slate-500">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={rm ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <Layout className="w-3 h-3" />
              Pricing
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              Simple, transparent
              <br />
              <span className="text-slate-400">pricing</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Start free, scale as you grow. No hidden fees, no surprise invoices.
            </p>
          </motion.div>

          <motion.div
            variants={rm ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          >
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                variants={rm ? undefined : fadeInUp}
                whileHover={rm ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className={`relative rounded-2xl p-7 flex flex-col gap-5 ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-indigo-600/20 to-violet-600/10 border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/20"
                    : "bg-[#0F0F1A] border border-white/[0.08]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/40">
                      <Sparkles className="w-3 h-3" />
                      {plan.badge}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-400 mb-1">{plan.name}</p>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    {plan.period && (
                      <span className="text-slate-500 text-sm mb-1">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{plan.description}</p>
                </div>
                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.div
                  whileHover={rm ? undefined : { scale: 1.02 }}
                  whileTap={rm ? undefined : { scale: 0.97 }}
                >
                  <Link
                    href="/dashboard"
                    className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
                        : "bg-white/[0.06] border border-white/[0.1] text-white hover:bg-white/[0.1]"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={rm ? undefined : scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-cyan-600/10 border border-indigo-500/30 rounded-3xl p-12 text-center overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-indigo-600/20 rounded-full blur-[60px]" />
            </div>
            <div className="relative">
              <motion.div
                animate={rm ? undefined : { rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 items-center justify-center shadow-2xl shadow-indigo-500/40 mb-6"
              >
                <Activity className="w-7 h-7 text-white" />
              </motion.div>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
                Ready to see your data
                <br />
                come alive?
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
                Join 14,000+ SaaS teams using Pulse to make faster, smarter decisions.
                Set up in under 20 minutes — no engineers needed.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.div
                  whileHover={rm ? undefined : { scale: 1.04, y: -2 }}
                  whileTap={rm ? undefined : { scale: 0.97 }}
                >
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-base shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/60 transition-shadow duration-300"
                  >
                    Start your free trial
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={rm ? undefined : { scale: 1.04, y: -2 }}
                  whileTap={rm ? undefined : { scale: 0.97 }}
                >
                  <Link
                    href="/analytics"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/[0.08] border border-white/[0.15] text-white font-bold text-base hover:bg-white/[0.12] transition-colors duration-200"
                  >
                    <Mail className="w-5 h-5" />
                    Talk to sales
                  </Link>
                </motion.div>
              </div>
              <p className="text-slate-600 text-sm mt-6">
                No credit card required · 14-day free trial · Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}