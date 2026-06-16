"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Bell, CreditCard, Upload, Check, ChevronRight, Download, Sparkles, Shield, Zap, Building2, AlertCircle } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME } from "@/lib/data";

type TabId = "profile" | "notifications" | "billing";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
  { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
  { id: "billing", label: "Billing", icon: <CreditCard className="w-4 h-4" /> },
];

const INVOICES = [
  { id: "INV-2024-012", date: "Dec 1, 2024", amount: 99, status: "Paid", plan: "Pro" },
  { id: "INV-2024-011", date: "Nov 1, 2024", amount: 99, status: "Paid", plan: "Pro" },
  { id: "INV-2024-010", date: "Oct 1, 2024", amount: 99, status: "Paid", plan: "Pro" },
  { id: "INV-2024-009", date: "Sep 1, 2024", amount: 49, status: "Paid", plan: "Starter" },
  { id: "INV-2024-008", date: "Aug 1, 2024", amount: 49, status: "Paid", plan: "Starter" },
];

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    icon: <Zap className="w-5 h-5" />,
    color: "from-slate-500 to-slate-600",
    features: ["Up to 1,000 events/mo", "1 workspace", "7-day data retention", "Basic charts"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 99,
    icon: <Sparkles className="w-5 h-5" />,
    color: "from-indigo-500 to-violet-600",
    features: ["Up to 500k events/mo", "5 workspaces", "90-day retention", "Advanced analytics", "Priority support"],
    current: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 399,
    icon: <Building2 className="w-5 h-5" />,
    color: "from-amber-500 to-orange-600",
    features: ["Unlimited events", "Unlimited workspaces", "1-year retention", "Custom integrations", "Dedicated CSM", "SLA guarantee"],
  },
];

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0F0F1A] ${
          checked ? "bg-indigo-600" : "bg-white/10"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden"
    >
      <div className="px-6 py-5 border-b border-white/[0.06]">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        {description && (
          <p className="text-sm text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      <div className="px-6 py-5">{children}</div>
    </motion.div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");

  // Profile state
  const [profileName, setProfileName] = useState("Jordan Rivera");
  const [profileEmail, setProfileEmail] = useState("jordan.rivera@acmecorp.com");
  const [profileRole, setProfileRole] = useState("Product Manager");
  const [profileCompany, setProfileCompany] = useState("Acme Corp");
  const [profileTimezone, setProfileTimezone] = useState("America/New_York");
  const [profileSaved, setProfileSaved] = useState(false);

  // Notification state
  const [notifEmailAlerts, setNotifEmailAlerts] = useState(true);
  const [notifPushAlerts, setNotifPushAlerts] = useState(true);
  const [notifWeeklyDigest, setNotifWeeklyDigest] = useState(true);
  const [notifChurnAlerts, setNotifChurnAlerts] = useState(true);
  const [notifRevenueAlerts, setNotifRevenueAlerts] = useState(false);
  const [notifProductUpdates, setNotifProductUpdates] = useState(true);
  const [notifSaved, setNotifSaved] = useState(false);

  const handleProfileSave = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleNotifSave = () => {
    setNotifSaved(true);
    setTimeout(() => setNotifSaved(false), 2500);
  };

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Page header */}
      <div className="border-b border-white/[0.06] bg-[#0F0F1A]/60 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-1"
            >
              {APP_NAME}
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="text-3xl font-bold text-white tracking-tight"
            >
              Settings
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-slate-400 mt-1 text-sm">
              Manage your account, notifications, and billing preferences.
            </motion.p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar tabs */}
          <motion.aside
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="lg:w-52 flex-shrink-0"
          >
            <nav className="flex lg:flex-col gap-1">
              {TABS.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 w-full text-left ${
                    activeTab === tab.id
                      ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                      : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <span
                    className={
                      activeTab === tab.id ? "text-indigo-400" : "text-slate-500"
                    }
                  >
                    {tab.icon}
                  </span>
                  {tab.label}
                  {activeTab === tab.id && (
                    <ChevronRight className="w-3.5 h-3.5 ml-auto text-indigo-400" />
                  )}
                </motion.button>
              ))}
            </nav>

            {/* Version badge */}
            <div className="mt-6 px-3 py-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-400">Secure</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your data is encrypted at rest and in transit.
              </p>
            </div>
          </motion.aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {/* Avatar */}
                <SectionCard
                  title="Profile Photo"
                  description="Upload a photo to personalize your account."
                >
                  <div className="flex items-center gap-5">
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-indigo-500/25">
                        {(profileName ?? "U").charAt(0).toUpperCase()}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#0F0F1A] flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    </div>
                    <div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] border border-white/[0.1] text-sm text-white hover:bg-white/[0.1] transition-all duration-200"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Photo
                      </motion.button>
                      <p className="text-xs text-slate-600 mt-2">
                        JPG, PNG or GIF. Max size 2MB.
                      </p>
                    </div>
                  </div>
                </SectionCard>

                {/* Personal info */}
                <SectionCard
                  title="Personal Information"
                  description="Update your name, email, and role details."
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="email"
                          value={profileEmail}
                          onChange={(e) => setProfileEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">
                        Job Title
                      </label>
                      <input
                        type="text"
                        value={profileRole}
                        onChange={(e) => setProfileRole(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        value={profileCompany}
                        onChange={(e) => setProfileCompany(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">
                        Timezone
                      </label>
                      <select
                        value={profileTimezone}
                        onChange={(e) => setProfileTimezone(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 appearance-none"
                      >
                        <option value="America/New_York" className="bg-[#1a1a2e]">Eastern Time (UTC-5)</option>
                        <option value="America/Chicago" className="bg-[#1a1a2e]">Central Time (UTC-6)</option>
                        <option value="America/Denver" className="bg-[#1a1a2e]">Mountain Time (UTC-7)</option>
                        <option value="America/Los_Angeles" className="bg-[#1a1a2e]">Pacific Time (UTC-8)</option>
                        <option value="Europe/London" className="bg-[#1a1a2e]">London (UTC+0)</option>
                        <option value="Europe/Paris" className="bg-[#1a1a2e]">Paris (UTC+1)</option>
                        <option value="Asia/Tokyo" className="bg-[#1a1a2e]">Tokyo (UTC+9)</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleProfileSave}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-all duration-200 shadow-lg shadow-indigo-500/25"
                    >
                      {profileSaved ? (
                        <>
                          <Check className="w-4 h-4" />
                          Saved!
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </motion.button>
                    {profileSaved && (
                      <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs text-emerald-400"
                      >
                        Profile updated successfully.
                      </motion.span>
                    )}
                  </div>
                </SectionCard>

                {/* Danger zone */}
                <SectionCard title="Danger Zone">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/[0.06] border border-red-500/20">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-red-300">Delete Account</p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        Permanently delete your account and all associated data. This action cannot be undone.
                      </p>
                    </div>
                    <button className="flex-shrink-0 px-3 py-1.5 rounded-lg border border-red-500/30 text-xs font-medium text-red-400 hover:bg-red-500/10 transition-all duration-200">
                      Delete
                    </button>
                  </div>
                </SectionCard>
              </motion.div>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === "notifications" && (
              <motion.div
                key="notifications"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <SectionCard
                  title="Email Notifications"
                  description="Choose which events trigger email alerts to your inbox."
                >
                  <div className="divide-y divide-white/[0.05]">
                    <Toggle
                      checked={notifEmailAlerts}
                      onChange={setNotifEmailAlerts}
                      label="Email Alerts"
                      description="Receive important account alerts and security notices via email."
                    />
                    <Toggle
                      checked={notifWeeklyDigest}
                      onChange={setNotifWeeklyDigest}
                      label="Weekly Digest"
                      description="A summary of your key metrics, top events, and growth trends every Monday."
                    />
                    <Toggle
                      checked={notifRevenueAlerts}
                      onChange={setNotifRevenueAlerts}
                      label="Revenue Milestones"
                      description="Get notified when you hit MRR milestones like $10k, $25k, $50k, and beyond."
                    />
                    <Toggle
                      checked={notifProductUpdates}
                      onChange={setNotifProductUpdates}
                      label="Product Updates"
                      description="Stay informed about new features, improvements, and release notes."
                    />
                  </div>
                </SectionCard>

                <SectionCard
                  title="Push Notifications"
                  description="Real-time alerts delivered directly to your browser or mobile device."
                >
                  <div className="divide-y divide-white/[0.05]">
                    <Toggle
                      checked={notifPushAlerts}
                      onChange={setNotifPushAlerts}
                      label="Push Alerts"
                      description="Enable browser push notifications for real-time event updates."
                    />
                    <Toggle
                      checked={notifChurnAlerts}
                      onChange={setNotifChurnAlerts}
                      label="Churn Alerts"
                      description="Instant notification when a paying customer cancels or downgrades their plan."
                    />
                  </div>
                </SectionCard>

                <motion.div variants={fadeInUp} className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleNotifSave}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-all duration-200 shadow-lg shadow-indigo-500/25"
                  >
                    {notifSaved ? (
                      <>
                        <Check className="w-4 h-4" />
                        Saved!
                      </>
                    ) : (
                      "Save Preferences"
                    )}
                  </motion.button>
                  {notifSaved && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xs text-emerald-400"
                    >
                      Notification preferences updated.
                    </motion.span>
                  )}
                </motion.div>
              </motion.div>
            )}

            {/* BILLING TAB */}
            {activeTab === "billing" && (
              <motion.div
                key="billing"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {/* Current plan */}
                <SectionCard
                  title="Current Plan"
                  description="You are on the Pro plan. Your next billing date is January 1, 2025."
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PLANS.map((plan) => (
                      <motion.div
                        key={plan.id}
                        variants={scaleIn}
                        whileHover={{ y: -2, scale: 1.01 }}
                        className={`relative rounded-xl p-4 border transition-all duration-200 ${
                          plan.current
                            ? "border-indigo-500/50 bg-indigo-500/[0.08]"
                            : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12]"
                        }`}
                      >
                        {plan.current && (
                          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-[10px] font-bold text-white uppercase tracking-wider">
                              Current
                            </span>
                          </div>
                        )}
                        <div
                          className={`w-9 h-9 rounded-lg bg-gradient-to-br ${plan.color} flex items-center justify-center text-white mb-3 shadow-lg`}
                        >
                          {plan.icon}
                        </div>
                        <p className="text-sm font-bold text-white">{plan.name}</p>
                        <p className="text-xl font-bold text-white mt-1">
                          {plan.price === 0 ? (
                            "Free"
                          ) : (
                            <>
                              ${plan.price}
                              <span className="text-xs font-normal text-slate-500">/mo</span>
                            </>
                          )}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {(plan.features ?? []).map((f) => (
                            <li key={f} className="flex items-start gap-1.5">
                              <Check className="w-3 h-3 text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span className="text-xs text-slate-400 leading-tight">{f}</span>
                            </li>
                          ))}
                        </ul>
                        {!plan.current && (
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className={`mt-4 w-full py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                              plan.id === "enterprise"
                                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20"
                                : "bg-white/[0.06] border border-white/[0.1] text-slate-300 hover:bg-white/[0.1]"
                            }`}
                          >
                            {plan.id === "free" ? "Downgrade" : "Upgrade"}
                          </motion.button>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </SectionCard>

                {/* Payment method */}
                <SectionCard
                  title="Payment Method"
                  description="Manage your saved payment methods."
                >
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-7 rounded-md bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Visa ending in 4242</p>
                        <p className="text-xs text-slate-500">Expires 08 / 2027</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-[10px] font-semibold text-emerald-400">
                        Default
                      </span>
                      <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-3 flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm text-slate-400 hover:text-white hover:bg-white/[0.07] transition-all duration-200"
                  >
                    <CreditCard className="w-4 h-4" />
                    Add Payment Method
                  </motion.button>
                </SectionCard>

                {/* Invoice history */}
                <SectionCard
                  title="Invoice History"
                  description="Download past invoices for your records."
                >
                  <div className="space-y-2">
                    {(INVOICES ?? []).map((inv, i) => (
                      <motion.div
                        key={inv.id}
                        variants={fadeInUp}
                        custom={i}
                        className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.09] transition-all duration-200 group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center">
                            <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{inv.id}</p>
                            <p className="text-xs text-slate-500">{inv.date} · {inv.plan} Plan</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-white">
                            ${(inv.amount ?? 0).toLocaleString()}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-[10px] font-semibold text-emerald-400">
                            {inv.status}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-slate-500 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/30 transition-all duration-200 opacity-0 group-hover:opacity-100"
                            aria-label={`Download ${inv.id}`}
                          >
                            <Download className="w-3.5 h-3.5" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </SectionCard>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}