"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Bell, Palette, Globe, Shield, CreditCard, Trash2, Save, Eye, EyeOff, Check, AlertTriangle, Smartphone, Monitor, Moon, Sun, Volume2, VolumeX, ChevronRight, Camera, Key, LogOut, Download } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

interface ProfileForm {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  company: string;
  bio: string;
  timezone: string;
  language: string;
}

interface NotificationPrefs {
  emailDigest: boolean;
  revenueAlerts: boolean;
  churnAlerts: boolean;
  newSignups: boolean;
  weeklyReport: boolean;
  productUpdates: boolean;
  securityAlerts: boolean;
  browserPush: boolean;
  mobilePush: boolean;
  slackIntegration: boolean;
}

interface SecurityForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const activeSessions = [
  {
    id: "s1",
    device: "MacBook Pro 16",
    browser: "Chrome 124",
    location: "San Francisco, CA",
    ip: "192.168.1.42",
    lastActive: "Active now",
    current: true,
    icon: "monitor",
  },
  {
    id: "s2",
    device: "iPhone 15 Pro",
    browser: "Safari Mobile",
    location: "San Francisco, CA",
    ip: "192.168.1.55",
    lastActive: "2 hours ago",
    current: false,
    icon: "mobile",
  },
  {
    id: "s3",
    device: "Windows PC",
    browser: "Firefox 125",
    location: "New York, NY",
    ip: "10.0.0.88",
    lastActive: "3 days ago",
    current: false,
    icon: "monitor",
  },
];

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "danger", label: "Danger Zone", icon: AlertTriangle },
];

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
      className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 mb-6"
    >
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        {description && (
          <p className="text-sm text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      {children}
    </motion.div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        {description && (
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
          checked ? "bg-indigo-500" : "bg-white/10"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition duration-200 ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? ""}
        className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
      />
      {hint && <p className="text-xs text-slate-600 mt-1">{hint}</p>}
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<string>("profile");
  const [savedBanner, setSavedBanner] = useState(false);

  const [profile, setProfile] = useState<ProfileForm>({
    firstName: "Alex",
    lastName: "Rivera",
    email: "alex.rivera@acmecorp.io",
    jobTitle: "Head of Growth",
    company: "Acme Corp",
    bio: "Building data-driven growth loops at Acme. Passionate about SaaS metrics and product-led growth.",
    timezone: "America/Los_Angeles",
    language: "en-US",
  });

  const [notifs, setNotifs] = useState<NotificationPrefs>({
    emailDigest: true,
    revenueAlerts: true,
    churnAlerts: true,
    newSignups: false,
    weeklyReport: true,
    productUpdates: false,
    securityAlerts: true,
    browserPush: true,
    mobilePush: false,
    slackIntegration: true,
  });

  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [accentColor, setAccentColor] = useState<string>("indigo");
  const [compactMode, setCompactMode] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const [security, setSecurity] = useState<SecurityForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);
  const [sessions, setSessions] = useState(activeSessions);

  const setNotif = (key: keyof NotificationPrefs) => (val: boolean) =>
    setNotifs((prev) => ({ ...prev, [key]: val }));

  const setProfileField = (key: keyof ProfileForm) => (val: string) =>
    setProfile((prev) => ({ ...prev, [key]: val }));

  const setSecurityField = (key: keyof SecurityForm) => (val: string) =>
    setSecurity((prev) => ({ ...prev, [key]: val }));

  const handleSave = () => {
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const accentOptions = [
    { id: "indigo", label: "Indigo", color: "bg-indigo-500" },
    { id: "violet", label: "Violet", color: "bg-violet-500" },
    { id: "cyan", label: "Cyan", color: "bg-cyan-500" },
    { id: "emerald", label: "Emerald", color: "bg-emerald-500" },
    { id: "rose", label: "Rose", color: "bg-rose-500" },
    { id: "amber", label: "Amber", color: "bg-amber-500" },
  ];

  const timezones = [
    "America/Los_Angeles",
    "America/Denver",
    "America/Chicago",
    "America/New_York",
    "Europe/London",
    "Europe/Paris",
    "Asia/Tokyo",
    "Asia/Singapore",
    "Australia/Sydney",
  ];

  const languages = [
    { value: "en-US", label: "English (US)" },
    { value: "en-GB", label: "English (UK)" },
    { value: "es-ES", label: "Español" },
    { value: "fr-FR", label: "Français" },
    { value: "de-DE", label: "Deutsch" },
    { value: "ja-JP", label: "日本語" },
  ];

  const billingHistory = [
    { date: "Dec 15, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-012" },
    { date: "Nov 15, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-011" },
    { date: "Oct 15, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-010" },
    { date: "Sep 15, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-009" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Saved Banner */}
      {savedBanner && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500/90 backdrop-blur-sm text-white text-sm font-medium px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg"
        >
          <Check className="w-4 h-4" />
          Settings saved successfully
        </motion.div>
      )}

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <motion.h1 variants={fadeInUp} className="text-2xl font-bold text-white">
            Settings
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-sm text-slate-500 mt-1">
            Manage your account preferences and configuration
          </motion.p>
        </motion.div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-52 shrink-0">
            <nav className="space-y-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                    } ${
                      tab.id === "danger" && !isActive ? "hover:text-rose-400" : ""
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${ tab.id === "danger" ? (isActive ? "text-rose-400" : "") : "" }`} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <motion.div
              key={activeTab}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {/* ── Profile ── */}
              {activeTab === "profile" && (
                <>
                  <SectionCard title="Profile Photo">
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-2xl font-bold text-white">
                          A
                        </div>
                        <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-indigo-500 rounded-lg flex items-center justify-center hover:bg-indigo-400 transition-colors">
                          <Camera className="w-3 h-3 text-white" />
                        </button>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">Alex Rivera</p>
                        <p className="text-xs text-slate-500 mt-0.5">JPG, PNG or GIF. Max 2MB.</p>
                        <button className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Upload new photo</button>
                      </div>
                    </div>
                  </SectionCard>

                  <SectionCard title="Personal Information" description="Update your name and contact details">
                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="First Name" value={profile.firstName} onChange={setProfileField("firstName")} />
                      <InputField label="Last Name" value={profile.lastName} onChange={setProfileField("lastName")} />
                      <InputField label="Email Address" value={profile.email} onChange={setProfileField("email")} type="email" />
                      <InputField label="Job Title" value={profile.jobTitle} onChange={setProfileField("jobTitle")} />
                      <div className="col-span-2">
                        <InputField label="Company" value={profile.company} onChange={setProfileField("company")} />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Bio</label>
                        <textarea
                          value={profile.bio}
                          onChange={(e) => setProfileField("bio")(e.target.value)}
                          rows={3}
                          className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 resize-none"
                        />
                      </div>
                    </div>
                  </SectionCard>

                  <SectionCard title="Localization" description="Timezone and language preferences">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Timezone</label>
                        <select
                          value={profile.timezone}
                          onChange={(e) => setProfileField("timezone")(e.target.value)}
                          className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        >
                          {timezones.map((tz) => (
                            <option key={tz} value={tz} className="bg-[#1a1a2e]">{tz}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Language</label>
                        <select
                          value={profile.language}
                          onChange={(e) => setProfileField("language")(e.target.value)}
                          className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        >
                          {languages.map((lang) => (
                            <option key={lang.value} value={lang.value} className="bg-[#1a1a2e]">{lang.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </SectionCard>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                </>
              )}

              {/* ── Notifications ── */}
              {activeTab === "notifications" && (
                <>
                  <SectionCard title="Email Notifications" description="Choose what emails you receive">
                    <Toggle checked={notifs.emailDigest} onChange={setNotif("emailDigest")} label="Daily Email Digest" description="A summary of your key metrics every morning" />
                    <Toggle checked={notifs.revenueAlerts} onChange={setNotif("revenueAlerts")} label="Revenue Alerts" description="Get notified on significant revenue changes" />
                    <Toggle checked={notifs.churnAlerts} onChange={setNotif("churnAlerts")} label="Churn Alerts" description="Alerts when churn rate exceeds threshold" />
                    <Toggle checked={notifs.newSignups} onChange={setNotif("newSignups")} label="New Signups" description="Email for each new user signup" />
                    <Toggle checked={notifs.weeklyReport} onChange={setNotif("weeklyReport")} label="Weekly Report" description="Comprehensive weekly performance report" />
                    <Toggle checked={notifs.productUpdates} onChange={setNotif("productUpdates")} label="Product Updates" description="News about new features and improvements" />
                    <Toggle checked={notifs.securityAlerts} onChange={setNotif("securityAlerts")} label="Security Alerts" description="Important security and account alerts" />
                  </SectionCard>

                  <SectionCard title="Push Notifications">
                    <Toggle checked={notifs.browserPush} onChange={setNotif("browserPush")} label="Browser Push" description="Desktop browser notifications" />
                    <Toggle checked={notifs.mobilePush} onChange={setNotif("mobilePush")} label="Mobile Push" description="Push notifications on mobile devices" />
                  </SectionCard>

                  <SectionCard title="Integrations">
                    <Toggle checked={notifs.slackIntegration} onChange={setNotif("slackIntegration")} label="Slack Integration" description="Send alerts to your Slack workspace" />
                  </SectionCard>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </button>
                  </div>
                </>
              )}

              {/* ── Appearance ── */}
              {activeTab === "appearance" && (
                <>
                  <SectionCard title="Theme" description="Choose your preferred color scheme">
                    <div className="grid grid-cols-3 gap-3">
                      {(["dark", "light", "system"] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                            theme === t
                              ? "border-indigo-500/50 bg-indigo-500/10"
                              : "border-white/[0.07] hover:border-white/20"
                          }`}
                        >
                          {t === "dark" && <Moon className="w-5 h-5 text-slate-300" />}
                          {t === "light" && <Sun className="w-5 h-5 text-slate-300" />}
                          {t === "system" && <Monitor className="w-5 h-5 text-slate-300" />}
                          <span className="text-xs font-medium text-slate-300 capitalize">{t}</span>
                          {theme === t && <Check className="w-3 h-3 text-indigo-400" />}
                        </button>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="Accent Color">
                    <div className="flex flex-wrap gap-3">
                      {accentOptions.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setAccentColor(opt.id)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
                            accentColor === opt.id
                              ? "border-white/30 text-white"
                              : "border-white/[0.07] text-slate-400 hover:border-white/20"
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full ${opt.color}`} />
                          {opt.label}
                          {accentColor === opt.id && <Check className="w-3 h-3" />}
                        </button>
                      ))}
                    </div>
                  </SectionCard>

                  <SectionCard title="Interface Preferences">
                    <Toggle checked={compactMode} onChange={setCompactMode} label="Compact Mode" description="Reduce spacing for denser information display" />
                    <Toggle checked={animationsEnabled} onChange={setAnimationsEnabled} label="Animations" description="Enable interface animations and transitions" />
                    <Toggle
                      checked={soundEnabled}
                      onChange={setSoundEnabled}
                      label="Sound Effects"
                      description="Play sounds for notifications and actions"
                    />
                  </SectionCard>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      Save Appearance
                    </button>
                  </div>
                </>
              )}

              {/* ── Security ── */}
              {activeTab === "security" && (
                <>
                  <SectionCard title="Change Password">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Current Password</label>
                        <div className="relative">
                          <input
                            type={showCurrentPw ? "text" : "password"}
                            value={security.currentPassword}
                            onChange={(e) => setSecurityField("currentPassword")(e.target.value)}
                            className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-3.5 py-2.5 text-sm text-slate-200 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPw(!showCurrentPw)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                          >
                            {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">New Password</label>
                        <div className="relative">
                          <input
                            type={showNewPw ? "text" : "password"}
                            value={security.newPassword}
                            onChange={(e) => setSecurityField("newPassword")(e.target.value)}
                            className="w-full bg-white/[0.04] border border-white/[0.09] rounded-xl px-3.5 py-2.5 text-sm text-slate-200 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPw(!showNewPw)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                          >
                            {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <InputField
                        label="Confirm New Password"
                        value={security.confirmPassword}
                        onChange={setSecurityField("confirmPassword")}
                        type="password"
                      />
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                      >
                        <Key className="w-4 h-4" />
                        Update Password
                      </button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Two-Factor Authentication" description="Add an extra layer of security to your account">
                    <Toggle
                      checked={twoFAEnabled}
                      onChange={setTwoFAEnabled}
                      label="Enable 2FA"
                      description="Require a verification code when signing in"
                    />
                    {twoFAEnabled && (
                      <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400" />
                          <p className="text-sm font-medium text-emerald-300">Two-factor authentication is active</p>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 ml-6">Authenticator app configured</p>
                      </div>
                    )}
                  </SectionCard>

                  <SectionCard title="Active Sessions" description="Devices currently signed into your account">
                    <div className="space-y-3">
                      {sessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl border border-white/[0.05]"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
                              {session.icon === "mobile" ? (
                                <Smartphone className="w-4 h-4 text-slate-400" />
                              ) : (
                                <Monitor className="w-4 h-4 text-slate-400" />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-200">
                                {session.device}
                                {session.current && (
                                  <span className="ml-2 text-xs text-emerald-400 font-normal">current</span>
                                )}
                              </p>
                              <p className="text-xs text-slate-500">{session.browser} · {session.location} · {session.lastActive}</p>
                            </div>
                          </div>
                          {!session.current && (
                            <button
                              onClick={() => revokeSession(session.id)}
                              className="text-xs text-rose-400 hover:text-rose-300 transition-colors px-2 py-1 rounded-lg hover:bg-rose-500/10"
                            >
                              Revoke
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                </>
              )}

              {/* ── Billing ── */}
              {activeTab === "billing" && (
                <>
                  <SectionCard title="Current Plan">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-semibold text-white">Pro Plan</p>
                        <p className="text-sm text-slate-500 mt-0.5">$49/month · Renews Dec 15, 2025</p>
                      </div>
                      <span className="px-3 py-1 bg-indigo-500/15 text-indigo-300 text-xs font-medium rounded-full border border-indigo-500/20">
                        Active
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                      {[
                        { label: "Team Members", value: "5 / 10" },
                        { label: "Data Sources", value: "8 / 20" },
                        { label: "API Calls", value: "45k / 100k" },
                      ].map((item) => (
                        <div key={item.label} className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.05]">
                          <p className="text-xs text-slate-500">{item.label}</p>
                          <p className="text-sm font-medium text-slate-200 mt-1">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors font-medium">Upgrade Plan</button>
                      <span className="text-slate-700">·</span>
                      <button className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Cancel Subscription</button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Payment Method">
                    <div className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl border border-white/[0.05]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-800 rounded-md flex items-center justify-center">
                          <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-200">Visa ending in 4242</p>
                          <p className="text-xs text-slate-500">Expires 08/2027</p>
                        </div>
                      </div>
                      <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Update</button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Billing History">
                    <div className="space-y-2">
                      {billingHistory.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2.5 border-b border-white/[0.05] last:border-0"
                        >
                          <div>
                            <p className="text-sm text-slate-200">{item.date}</p>
                            <p className="text-xs text-slate-500">{item.invoice}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-slate-200">{item.amount}</span>
                            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs rounded-full">{item.status}</span>
                            <button className="text-slate-500 hover:text-slate-300 transition-colors">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                </>
              )}

              {/* ── Danger Zone ── */}
              {activeTab === "danger" && (
                <>
                  <SectionCard title="Export Data" description="Download a copy of all your data">
                    <p className="text-sm text-slate-400 mb-4">
                      Export all your analytics data, settings, and account information in JSON or CSV format.
                    </p>
                    <div className="flex gap-3">
                      <button className="flex items-center gap-2 bg-white/[0.05] hover:bg-white/[0.08] text-slate-200 text-sm font-medium px-4 py-2.5 rounded-xl border border-white/[0.09] transition-colors">
                        <Download className="w-4 h-4" />
                        Export as JSON
                      </button>
                      <button className="flex items-center gap-2 bg-white/[0.05] hover:bg-white/[0.08] text-slate-200 text-sm font-medium px-4 py-2.5 rounded-xl border border-white/[0.09] transition-colors">
                        <Download className="w-4 h-4" />
                        Export as CSV
                      </button>
                    </div>
                  </SectionCard>

                  <SectionCard title="Sign Out Everywhere" description="Revoke all active sessions">
                    <p className="text-sm text-slate-400 mb-4">
                      This will sign you out from all devices and browsers. You will need to sign in again.
                    </p>
                    <button className="flex items-center gap-2 bg-white/[0.05] hover:bg-white/[0.08] text-slate-200 text-sm font-medium px-4 py-2.5 rounded-xl border border-white/[0.09] transition-colors">
                      <LogOut className="w-4 h-4" />
                      Sign Out All Devices
                    </button>
                  </SectionCard>

                  <motion.div
                    variants={fadeInUp}
                    className="bg-rose-500/[0.05] border border-rose-500/20 rounded-2xl p-6 mb-6"
                  >
                    <div className="mb-5">
                      <h2 className="text-base font-semibold text-rose-300 flex items-center gap-2">
                        <Trash2 className="w-4 h-4" />
                        Delete Account
                      </h2>
                      <p className="text-sm text-slate-500 mt-0.5">
                        Permanently delete your account and all associated data
                      </p>
                    </div>
                    <p className="text-sm text-slate-400 mb-4">
                      Once you delete your account, there is no going back. All your data, integrations, and settings will be permanently removed.
                    </p>
                    <button className="flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-sm font-medium px-4 py-2.5 rounded-xl border border-rose-500/20 transition-colors">
                      <Trash2 className="w-4 h-4" />
                      Delete My Account
                    </button>
                  </motion.div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
