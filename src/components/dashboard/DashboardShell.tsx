"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  Compass,
  CreditCard,
  FileEdit,
  Globe,
  Handshake,
  LayoutDashboard,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import { PORTAL_CONFIG, type PortalNavItem, type PortalRole } from "@/lib/portal-nav";

const ICON_MAP: Record<PortalNavItem["icon"], ReactNode> = {
  overview: <LayoutDashboard className="h-4 w-4" strokeWidth={1.65} />,
  programmes: <BookOpen className="h-4 w-4" strokeWidth={1.65} />,
  sessions: <Calendar className="h-4 w-4" strokeWidth={1.65} />,
  journey: <Compass className="h-4 w-4" strokeWidth={1.65} />,
  membership: <CreditCard className="h-4 w-4" strokeWidth={1.65} />,
  profile: <User className="h-4 w-4" strokeWidth={1.65} />,
  participants: <Users className="h-4 w-4" strokeWidth={1.65} />,
  reports: <BarChart3 className="h-4 w-4" strokeWidth={1.65} />,
  customers: <Users className="h-4 w-4" strokeWidth={1.65} />,
  trainers: <ShieldCheck className="h-4 w-4" strokeWidth={1.65} />,
  enquiries: <Mail className="h-4 w-4" strokeWidth={1.65} />,
  partnerships: <Handshake className="h-4 w-4" strokeWidth={1.65} />,
  content: <FileEdit className="h-4 w-4" strokeWidth={1.65} />,
};

interface DashboardShellProps {
  role: PortalRole;
  children: ReactNode;
}

export function DashboardShell({ role, children }: DashboardShellProps) {
  const pathname = usePathname();
  const config = PORTAL_CONFIG[role];

  const [mobileState, setMobileState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(config.notifications.length);

  const notifRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;

  const setMobileOpen = (open: boolean) => {
    setMobileState({ open, path: pathname });
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNotifOpen(false);
        setProfileOpen(false);
        setMobileState((prev) => ({ ...prev, open: false }));
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const currentNav =
    config.nav.find((item) => item.href === pathname) ?? config.nav[0];

  const initials = config.userName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-beige-100/95 border-r border-beige-300/80 px-4 py-6">
      <div>
        {/* Brand Header */}
        <div className="px-2 pb-5 border-b border-beige-300/70">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/70 bg-beige-50 text-sage-700">
              <Sparkles className="h-4 w-4" strokeWidth={1.6} />
            </span>
            <span className="font-display text-2xl font-medium tracking-[0.18em] text-ink-900">
              PLUTARA
            </span>
          </Link>
          <div className="mt-3 inline-flex items-center rounded-full border border-sage-300/70 bg-sage-50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-sage-900">
            {config.badge}
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label={`${config.badge} navigation`} className="mt-5 space-y-1">
          {config.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-all duration-200 ${
                  active
                    ? "bg-sage-700 text-beige-50 font-medium shadow-xs"
                    : "text-ink-700 hover:bg-beige-200/70 hover:text-ink-900"
                }`}
              >
                <span className={active ? "text-gold-300" : "text-sage-700"}>
                  {ICON_MAP[item.icon]}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Demo Switcher & Public Site Links */}
      <div className="mt-6 space-y-2 border-t border-beige-300/70 pt-4">
        <Link
          href="/portal"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-xl border border-gold-300/80 bg-gold-100/50 px-3 py-2.5 text-xs font-medium text-ink-900 transition-colors hover:bg-gold-100"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-gold-700" />
          <span>Switch Role Preview</span>
        </Link>
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-ink-500 transition-colors hover:bg-beige-200/60 hover:text-ink-900"
        >
          <Globe className="h-3.5 w-3.5 text-sage-700" />
          <span>Back to Public Website</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-beige-50 text-ink-900 lg:flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-68 lg:shrink-0">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {SidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard sidebar"
        >
          <div
            className="fixed inset-0 bg-ink-900/35 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-3 top-5 rounded-full border border-beige-300 bg-beige-50 p-1.5 text-ink-700"
            >
              <X className="h-4 w-4" />
            </button>
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-beige-300/80 bg-beige-50/92 px-4 sm:px-8 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-beige-300 bg-beige-100 text-ink-900 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-700">
                <span>{config.badge}</span>
                <span aria-hidden="true">/</span>
                <span className="text-ink-400">Preview Mode</span>
              </div>
              <h1 className="truncate font-display text-xl sm:text-2xl font-normal text-ink-900">
                {currentNav.label}
              </h1>
            </div>
          </div>

          {/* Right Controls: Role Switch Pill, Notifications, Profile */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/portal"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-beige-300 bg-white/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-700 transition-colors hover:border-sage-500 hover:text-ink-900"
            >
              <ArrowLeftRight className="h-3 w-3 text-sage-700" />
              <span>Demo Roles</span>
            </Link>

            {/* Notifications Placeholder */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-beige-300 bg-white/85 text-ink-700 transition-colors hover:border-sage-500 hover:text-ink-900"
              >
                <Bell className="h-4 w-4" strokeWidth={1.65} />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-medium text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl border border-beige-300 bg-beige-50 p-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-beige-200 pb-2.5 px-2">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-900">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={() => setUnreadCount(0)}
                      className="text-[11px] text-sage-700 hover:text-ink-900"
                    >
                      Mark read
                    </button>
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {config.notifications.map((note) => (
                      <li
                        key={note.id}
                        className="rounded-xl bg-white/80 p-3 border border-beige-200/70"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-ink-900">
                            {note.title}
                          </span>
                          <span className="text-[10px] text-ink-400">
                            {note.time}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-ink-500 font-light">
                          {note.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Profile Placeholder Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                aria-label="Account profile menu"
                className="flex items-center gap-2.5 rounded-full border border-beige-300 bg-white/85 py-1 pl-1.5 pr-3 transition-colors hover:border-sage-500"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage-700 text-[11px] font-medium text-beige-50">
                  {initials}
                </span>
                <span className="hidden md:block text-left">
                  <span className="block text-xs font-medium leading-none text-ink-900">
                    {config.userName}
                  </span>
                  <span className="mt-0.5 block text-[10px] leading-none text-ink-400">
                    {config.userMeta}
                  </span>
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-beige-300 bg-beige-50 p-2 shadow-lg">
                  <div className="border-b border-beige-200 px-3 py-2.5">
                    <div className="text-xs font-medium text-ink-900">
                      {config.userName}
                    </div>
                    <div className="text-[11px] text-ink-400">
                      {config.userMeta}
                    </div>
                  </div>
                  <div className="mt-1.5 space-y-0.5 text-xs">
                    <Link
                      href={config.profileHref}
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-xl px-3 py-2 text-ink-700 hover:bg-sage-50 hover:text-ink-900"
                    >
                      Profile &amp; Settings
                    </Link>
                    <Link
                      href="/portal"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-xl px-3 py-2 text-ink-700 hover:bg-sage-50 hover:text-ink-900"
                    >
                      Switch Portal Role
                    </Link>
                    <Link
                      href="/"
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-xl px-3 py-2 text-ink-500 hover:bg-beige-200/70 hover:text-ink-900"
                    >
                      Exit to Public Site
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Workspace Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl space-y-6 animate-page-reveal">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

