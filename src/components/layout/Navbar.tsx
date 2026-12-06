"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAVIGATION, type NavItem } from "@/lib/navigation";
import { Button } from "@/components/ui/Button";

function PlutaraMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="14" cy="14" r="12.5" stroke="#bfa473" strokeWidth="1" />
      <path
        d="M14 5.5C16.8 9.2 16.8 18.8 14 22.5C11.2 18.8 11.2 9.2 14 5.5Z"
        stroke="#465548"
        strokeWidth="1.15"
      />
      <path
        d="M7 14C10.5 11.4 17.5 11.4 21 14C17.5 16.6 10.5 16.6 7 14Z"
        stroke="#465548"
        strokeWidth="1.15"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{
    dropdown: string | null;
    mobile: boolean;
    path: string;
  }>({
    dropdown: null,
    mobile: false,
    path: pathname,
  });
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = menuState.path === pathname ? menuState.dropdown : null;
  const mobileOpen = menuState.path === pathname ? menuState.mobile : false;

  const setOpenDropdown = (dropdown: string | null) => {
    setMenuState((prev) => ({
      dropdown,
      mobile: prev.path === pathname ? prev.mobile : false,
      path: pathname,
    }));
  };

  const setMobileOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    setMenuState((prev) => {
      const currentMobile = prev.path === pathname ? prev.mobile : false;
      const nextMobile =
        typeof updater === "function" ? updater(currentMobile) : updater;
      return {
        dropdown: prev.path === pathname ? prev.dropdown : null,
        mobile: nextMobile,
        path: pathname,
      };
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuState((prev) => ({ ...prev, dropdown: null, mobile: false }));
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuState((prev) => ({ ...prev, dropdown: null }));
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    return pathname.startsWith(item.href);
  };

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-beige-300/80 bg-beige-50/95 backdrop-blur-md"
          : "border-b border-beige-300/40 bg-beige-50/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-700"
          aria-label="PLUTARA Home"
        >
          <PlutaraMark />
          <span className="font-display text-xl sm:text-2xl font-medium tracking-[0.18em] text-ink-900 transition-colors group-hover:text-sage-700">
            PLUTARA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
        >
          {MAIN_NAVIGATION.map((item) => {
            const active = isActive(item);
            const isOpen = openDropdown === item.label;
            const hasChildren = Boolean(item.children && item.children.length > 0);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 xl:px-3 py-2 text-[12px] xl:text-[13px] tracking-[0.04em] transition-colors whitespace-nowrap ${
                      active
                        ? "font-medium text-sage-700 bg-sage-100/70"
                        : "text-ink-700 hover:text-ink-900 hover:bg-beige-200/50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`h-3 w-3 opacity-70 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </div>

                {hasChildren && isOpen && (
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    className="absolute left-0 top-full pt-2.5 w-64"
                  >
                    <div className="rounded-2xl border border-beige-300/90 bg-beige-50/98 p-2 shadow-[0_14px_34px_-12px_rgba(30,35,31,0.12)] backdrop-blur-md">
                      <div className="px-3 pt-2 pb-1.5 border-b border-beige-200/80 mb-1 flex items-center justify-between">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-700">
                          {item.label}
                        </span>
                        <Link
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="text-[10px] uppercase tracking-[0.14em] text-sage-700 hover:text-ink-900"
                        >
                          View Page
                        </Link>
                      </div>
                      <ul className="space-y-0.5">
                        {item.children?.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-xl px-3 py-2 transition-colors hover:bg-sage-50"
                            >
                              <div className="text-[13px] font-medium text-ink-900">
                                {sub.label}
                              </div>
                              {sub.description && (
                                <div className="text-[11px] text-ink-400">
                                  {sub.description}
                                </div>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/portal"
            className="hidden xl:inline-flex items-center rounded-full border border-beige-300 bg-white/75 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-700 transition-colors hover:border-sage-500 hover:text-ink-900"
          >
            Portals
          </Link>
          <div className="hidden lg:block">
            <Button href="/contact#book-a-session" variant="primary" size="sm">
              Book a Session
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige-300 bg-beige-100/80 text-ink-900 transition-colors hover:bg-beige-200 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-beige-300/80 bg-beige-50 lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-6 py-6 space-y-2">
            {MAIN_NAVIGATION.map((item) => {
              const active = isActive(item);
              const expanded = mobileExpanded === item.label;
              const hasChildren = Boolean(item.children && item.children.length > 0);

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-beige-200 bg-white/60 overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-sm tracking-[0.04em] ${
                        active ? "font-medium text-sage-700" : "text-ink-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        aria-expanded={expanded}
                        aria-label={`Toggle ${item.label} sections`}
                        className="rounded-full p-1.5 text-ink-500 hover:bg-beige-100 hover:text-ink-900"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && expanded && (
                    <div className="border-t border-beige-200/80 bg-beige-50/70 px-4 py-2.5">
                      <ul className="space-y-1">
                        {item.children?.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-2.5 py-2 text-[13px] text-ink-700 hover:bg-sage-50 hover:text-ink-900"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Button
                href="/portal"
                variant="champagne"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Portal Preview
              </Button>
              <Button
                href="/contact#book-a-session"
                variant="primary"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book a Session
              </Button>
              <Button
                href="/programmes"
                variant="outline"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Explore Programmes
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
