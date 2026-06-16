export const APP_NAME = "Pulse Analytics";
export const APP_TAGLINE = "Real-time intelligence for modern SaaS teams.";
export const APP_VERSION = "2.4.1";

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
  badge?: string;
}

export const navLinks: NavLink[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Analytics", href: "/analytics" },
  { label: "Users", href: "/users" },
  { label: "Revenue", href: "/revenue" },
  { label: "Settings", href: "/settings" },
];

export const footerLinks = {
  product: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Analytics", href: "/analytics" },
    { label: "Users", href: "/users" },
    { label: "Revenue", href: "/revenue" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  support: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export interface KPICard {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  prefix?: string;
  suffix?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Enterprise";
  status: "Active" | "Churned" | "Trial";
  mrr: number;
  joinedAt: string;
  avatar: string;
}

export interface Transaction {
  id: string;
  user: string;
  email: string;
  amount: number;
  plan: string;
  status: "Paid" | "Pending" | "Failed" | "Refunded";
  date: string;
}

export type PlanType = "Free" | "Pro" | "Enterprise";
export type StatusType = "Active" | "Churned" | "Trial";