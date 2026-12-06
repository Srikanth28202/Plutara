export type PortalRole = "customer" | "trainer" | "admin";

export interface PortalNavItem {
  label: string;
  href: string;
  icon:
    | "overview"
    | "programmes"
    | "sessions"
    | "journey"
    | "membership"
    | "profile"
    | "participants"
    | "reports"
    | "customers"
    | "trainers"
    | "enquiries"
    | "partnerships"
    | "content";
}

export interface PortalNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
}

export const PORTAL_CONFIG: Record<
  PortalRole,
  {
    badge: string;
    userName: string;
    userMeta: string;
    profileHref: string;
    nav: PortalNavItem[];
    notifications: PortalNotification[];
  }
> = {
  customer: {
    badge: "Customer Sanctuary",
    userName: "Ananya Sharma",
    userMeta: "3-Month Integrated Member",
    profileHref: "/dashboard/profile",
    nav: [
      { label: "Dashboard", href: "/dashboard", icon: "overview" },
      { label: "My Programmes", href: "/dashboard/programmes", icon: "programmes" },
      { label: "My Sessions", href: "/dashboard/sessions", icon: "sessions" },
      { label: "My Wellness Journey", href: "/dashboard/journey", icon: "journey" },
      { label: "Membership & Pricing", href: "/dashboard/membership", icon: "membership" },
      { label: "Profile & Settings", href: "/dashboard/profile", icon: "profile" },
    ],
    notifications: [
      {
        id: "cn-1",
        title: "Upcoming Session Reminder",
        detail: "Guided Breathwork with Meera Nair on Monday at 08:00 GMT.",
        time: "2h ago",
      },
      {
        id: "cn-2",
        title: "Weekly Habit Reflection",
        detail: "You have completed 18 of 28 mindful habit check-ins this week.",
        time: "Yesterday",
      },
      {
        id: "cn-3",
        title: "Seasonal Guide Ready",
        detail: "Winter Nervous System Rituals handbook is available in Resources.",
        time: "3d ago",
      },
    ],
  },
  trainer: {
    badge: "Trainer Portal",
    userName: "Meera Nair",
    userMeta: "Breathwork & Mindfulness Lead",
    profileHref: "/trainer/dashboard/profile",
    nav: [
      { label: "Dashboard", href: "/trainer/dashboard", icon: "overview" },
      {
        label: "My Participants",
        href: "/trainer/dashboard/participants",
        icon: "participants",
      },
      {
        label: "Session Management",
        href: "/trainer/dashboard/sessions",
        icon: "sessions",
      },
      {
        label: "My Programmes",
        href: "/trainer/dashboard/programmes",
        icon: "programmes",
      },
      {
        label: "Progress & Reports",
        href: "/trainer/dashboard/reports",
        icon: "reports",
      },
      {
        label: "Trainer Profile",
        href: "/trainer/dashboard/profile",
        icon: "profile",
      },
    ],
    notifications: [
      {
        id: "tn-1",
        title: "New Participant Assigned",
        detail: "Claire Beaumont joined Mindful Nervous System Reset.",
        time: "1h ago",
      },
      {
        id: "tn-2",
        title: "Session Link Confirmed",
        detail: "Zoom room active for Monday 08:00 GMT cohort.",
        time: "Yesterday",
      },
      {
        id: "tn-3",
        title: "Weekly Progress Summary",
        detail: "94% average attendance recorded across your 3 active cohorts.",
        time: "2d ago",
      },
    ],
  },
  admin: {
    badge: "Founder & Admin",
    userName: "PLUTARA Founder",
    userMeta: "Owner Workspace",
    profileHref: "/admin/dashboard/content",
    nav: [
      { label: "Admin Overview", href: "/admin/dashboard", icon: "overview" },
      { label: "Customer Management", href: "/admin/dashboard/customers", icon: "customers" },
      { label: "Trainer Management", href: "/admin/dashboard/trainers", icon: "trainers" },
      { label: "Programme Management", href: "/admin/dashboard/programmes", icon: "programmes" },
      { label: "Membership Management", href: "/admin/dashboard/memberships", icon: "membership" },
      { label: "Session Management", href: "/admin/dashboard/sessions", icon: "sessions" },
      { label: "Enquiries & Registrations", href: "/admin/dashboard/enquiries", icon: "enquiries" },
      { label: "Partnership Management", href: "/admin/dashboard/partnerships", icon: "partnerships" },
      { label: "Reports & Analytics", href: "/admin/dashboard/reports", icon: "reports" },
      { label: "Website Content", href: "/admin/dashboard/content", icon: "content" },
    ],
    notifications: [
      {
        id: "an-1",
        title: "New Discovery Booking",
        detail: "Marcus Lind requested a 1:1 Personal Mentorship call.",
        time: "45m ago",
      },
      {
        id: "an-2",
        title: "Partnership Enquiry",
        detail: "Alden International School submitted a Term 2 campus brief.",
        time: "5h ago",
      },
      {
        id: "an-3",
        title: "Membership Renewal Notice",
        detail: "4 memberships are scheduled for renewal within 14 days.",
        time: "1d ago",
      },
    ],
  },
};

