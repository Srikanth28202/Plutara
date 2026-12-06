import type { BadgeVariant } from "@/components/dashboard/DashboardWidgets";

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  membershipPlan: string;
  membershipStatus: BadgeVariant;
  expiryDate: string;
  primaryPillar: string;
  selectedProgramme: string;
  overallProgress: number;
}

export const MOCK_CUSTOMER: CustomerProfile = {
  name: "Ananya Sharma",
  email: "ananya.sharma@example.com",
  phone: "+44 7700 900412",
  location: "London, United Kingdom",
  membershipPlan: "3-Month Integrated Membership",
  membershipStatus: "active",
  expiryDate: "14 March 2027",
  primaryPillar: "Mind & Move",
  selectedProgramme: "Mindful Nervous System Reset",
  overallProgress: 68,
};

export interface EnrolledProgramme {
  id: string;
  title: string;
  pillar: string;
  trainer: string;
  duration: string;
  status: BadgeVariant;
  statusLabel: string;
  progress: number;
  nextMilestone: string;
}

export const CUSTOMER_PROGRAMMES: EnrolledProgramme[] = [
  {
    id: "prog-1",
    title: "Mindful Nervous System Reset",
    pillar: "Mind",
    trainer: "Meera Nair",
    duration: "8 Weeks",
    status: "active",
    statusLabel: "In Progress",
    progress: 72,
    nextMilestone: "Week 6: Evening Breathwork Integration",
  },
  {
    id: "prog-2",
    title: "Somatic Alignment & Mobility",
    pillar: "Move",
    trainer: "Daniel Okafor",
    duration: "6 Weeks",
    status: "active",
    statusLabel: "In Progress",
    progress: 54,
    nextMilestone: "Week 4: Thoracic & Hip Release Flow",
  },
  {
    id: "prog-3",
    title: "Seasonal Nourishment Foundations",
    pillar: "Nourish",
    trainer: "Elena Rostova",
    duration: "4 Weeks",
    status: "completed",
    statusLabel: "Completed",
    progress: 100,
    nextMilestone: "Completion Reflection Downloaded",
  },
];

export interface PortalSession {
  id: string;
  title: string;
  programme: string;
  date: string;
  time: string;
  trainer: string;
  trainerRole: string;
  participant?: string;
  platform: "Zoom" | "Google Meet";
  meetingLink: string;
  status: BadgeVariant;
  statusLabel: string;
  attendance?: string;
}

export const CUSTOMER_SESSIONS: PortalSession[] = [
  {
    id: "sess-1",
    title: "Guided Breathwork & Down-Regulation",
    programme: "Mindful Nervous System Reset",
    date: "Monday, 08 Dec 2026",
    time: "08:00 – 08:50 GMT",
    trainer: "Meera Nair",
    trainerRole: "Senior Breathwork & Mindfulness Specialist",
    platform: "Zoom",
    meetingLink: "https://zoom.us/j/plutara-placeholder-01",
    status: "upcoming",
    statusLabel: "Upcoming",
  },
  {
    id: "sess-2",
    title: "Posture & Somatic Mobility Flow",
    programme: "Somatic Alignment & Mobility",
    date: "Wednesday, 10 Dec 2026",
    time: "18:30 – 19:15 GMT",
    trainer: "Daniel Okafor",
    trainerRole: "Somatic Movement Coach",
    platform: "Google Meet",
    meetingLink: "https://meet.google.com/plutara-move-02",
    status: "upcoming",
    statusLabel: "Upcoming",
  },
  {
    id: "sess-3",
    title: "Mid-Programme 1:1 Check-In",
    programme: "Mindful Nervous System Reset",
    date: "Monday, 01 Dec 2026",
    time: "08:00 – 08:45 GMT",
    trainer: "Meera Nair",
    trainerRole: "Senior Breathwork & Mindfulness Specialist",
    platform: "Zoom",
    meetingLink: "https://zoom.us/j/plutara-past-03",
    status: "completed",
    statusLabel: "Attended",
  },
  {
    id: "sess-4",
    title: "Warm Hydration & Digestion Workshop",
    programme: "Seasonal Nourishment Foundations",
    date: "Thursday, 26 Nov 2026",
    time: "19:00 – 19:50 GMT",
    trainer: "Elena Rostova",
    trainerRole: "Holistic Nutrition Practitioner",
    platform: "Google Meet",
    meetingLink: "https://meet.google.com/plutara-past-04",
    status: "completed",
    statusLabel: "Attended",
  },
];

export interface HabitItem {
  id: string;
  label: string;
  pillar: string;
  daysCompleted: boolean[]; // Mon..Sun
}

export const INITIAL_HABITS: HabitItem[] = [
  {
    id: "h-1",
    label: "10-Minute Morning Stillness & Breath",
    pillar: "Mind",
    daysCompleted: [true, true, true, true, false, true, false],
  },
  {
    id: "h-2",
    label: "25-Minute Gentle Mobility Sequence",
    pillar: "Move",
    daysCompleted: [true, false, true, true, true, false, false],
  },
  {
    id: "h-3",
    label: "Warm Herbal Infusion & Screen-Free Dinner",
    pillar: "Nourish",
    daysCompleted: [true, true, false, true, true, true, false],
  },
  {
    id: "h-4",
    label: "Evening Wind-Down Journaling",
    pillar: "Mind",
    daysCompleted: [false, true, true, false, true, true, false],
  },
];

export interface MembershipPlanOption {
  id: string;
  name: string;
  duration: string;
  price: string;
  billingNote: string;
  features: string[];
  recommended?: boolean;
}

export const MEMBERSHIP_PLANS: MembershipPlanOption[] = [
  {
    id: "plan-trial",
    name: "Trial Sanctuary Pass",
    duration: "14 Days",
    price: "£29",
    billingNote: "One-time introduction",
    features: [
      "2 live group sessions",
      "Introductory wellness assessment",
      "Guided audio library preview",
    ],
  },
  {
    id: "plan-1m",
    name: "1-Month Rhythm",
    duration: "1 Month",
    price: "£89 / mo",
    billingNote: "Flexible monthly renewal",
    features: [
      "Weekly group sessions across Mind & Move",
      "Monthly seasonal nutrition notes",
      "Community circle invitations",
    ],
  },
  {
    id: "plan-3m",
    name: "3-Month Integrated",
    duration: "3 Months",
    price: "£240 / term",
    billingNote: "Equivalent to £80 / mo",
    recommended: true,
    features: [
      "Full access to 2 concurrent programmes",
      "Bi-weekly 1:1 practitioner check-in",
      "All seasonal challenges & workshops",
    ],
  },
  {
    id: "plan-6m",
    name: "6-Month Atelier",
    duration: "6 Months",
    price: "£450 / term",
    billingNote: "Equivalent to £75 / mo",
    features: [
      "Unlimited live group & workshop access",
      "Dedicated personal mentorship track",
      "Priority retreat & event invitations",
    ],
  },
];

/* ================= TRAINER PORTAL DATA ================= */

export const MOCK_TRAINER = {
  name: "Meera Nair",
  title: "Senior Breathwork & Holistic Mindfulness Specialist",
  email: "meera.nair@plutara.placeholder",
  location: "London & Online (GMT)",
  qualifications: [
    "MSc Integrative Health & Wellbeing",
    "Certified Somatic Breathwork Facilitator (600 hrs)",
    "Trauma-Informed Mindfulness Practitioner",
  ],
  expertise: ["Mind", "Women", "Corporate", "Stress & Nervous System Regulation"],
  bio: "Guiding individuals and corporate teams through sustainable nervous system care, intentional breathwork, and restorative daily rituals.",
};

export interface AssignedParticipant {
  id: string;
  name: string;
  programme: string;
  membership: string;
  status: BadgeVariant;
  statusLabel: string;
  progress: number;
  lastSession: string;
  attendanceRate: string;
}

export const TRAINER_PARTICIPANTS: AssignedParticipant[] = [
  {
    id: "part-1",
    name: "Ananya Sharma",
    programme: "Mindful Nervous System Reset",
    membership: "3-Month Integrated",
    status: "active",
    statusLabel: "Active",
    progress: 72,
    lastSession: "01 Dec 2026",
    attendanceRate: "92%",
  },
  {
    id: "part-2",
    name: "Liam Gallagher-Chen",
    programme: "Corporate Focus & Clarity Cohort",
    membership: "6-Month Atelier",
    status: "active",
    statusLabel: "Active",
    progress: 85,
    lastSession: "03 Dec 2026",
    attendanceRate: "100%",
  },
  {
    id: "part-3",
    name: "Nadia Al-Mansoor",
    programme: "Women's Restorative Rhythm",
    membership: "3-Month Integrated",
    status: "active",
    statusLabel: "Active",
    progress: 60,
    lastSession: "29 Nov 2026",
    attendanceRate: "88%",
  },
  {
    id: "part-4",
    name: "Claire Beaumont",
    programme: "Mindful Nervous System Reset",
    membership: "1-Month Rhythm",
    status: "trial",
    statusLabel: "New Intake",
    progress: 24,
    lastSession: "02 Dec 2026",
    attendanceRate: "100%",
  },
  {
    id: "part-5",
    name: "Rohan Kulkarni",
    programme: "Student Exam Calm Circle",
    membership: "Trial Sanctuary Pass",
    status: "completed",
    statusLabel: "Completed",
    progress: 100,
    lastSession: "22 Nov 2026",
    attendanceRate: "95%",
  },
];

export const TRAINER_SESSIONS: PortalSession[] = [
  {
    id: "ts-1",
    title: "Guided Breathwork & Down-Regulation",
    programme: "Mindful Nervous System Reset",
    date: "Monday, 08 Dec 2026",
    time: "08:00 – 08:50 GMT",
    trainer: "Meera Nair",
    trainerRole: "Lead Facilitator",
    participant: "Cohort A (8 Participants)",
    platform: "Zoom",
    meetingLink: "https://zoom.us/j/plutara-breath-08",
    status: "upcoming",
    statusLabel: "Scheduled",
  },
  {
    id: "ts-2",
    title: "Executive Stillness & Deep Work Reset",
    programme: "Corporate Focus & Clarity Cohort",
    date: "Tuesday, 09 Dec 2026",
    time: "12:30 – 13:15 GMT",
    trainer: "Meera Nair",
    trainerRole: "Lead Facilitator",
    participant: "Atelier Corporate Group (14)",
    platform: "Google Meet",
    meetingLink: "https://meet.google.com/plutara-corp-09",
    status: "upcoming",
    statusLabel: "Scheduled",
  },
  {
    id: "ts-3",
    title: "Cyclical Rest & Evening Contemplation",
    programme: "Women's Restorative Rhythm",
    date: "Thursday, 11 Dec 2026",
    time: "19:00 – 19:55 GMT",
    trainer: "Meera Nair",
    trainerRole: "Lead Facilitator",
    participant: "Women's Circle (11)",
    platform: "Zoom",
    meetingLink: "https://zoom.us/j/plutara-women-11",
    status: "upcoming",
    statusLabel: "Scheduled",
  },
  {
    id: "ts-4",
    title: "Mid-Programme 1:1 Check-In — Ananya Sharma",
    programme: "Mindful Nervous System Reset",
    date: "Monday, 01 Dec 2026",
    time: "08:00 – 08:45 GMT",
    trainer: "Meera Nair",
    trainerRole: "Lead Facilitator",
    participant: "Ananya Sharma",
    platform: "Zoom",
    meetingLink: "https://zoom.us/j/plutara-past-01",
    status: "completed",
    statusLabel: "Completed",
    attendance: "1 / 1 Attended",
  },
  {
    id: "ts-5",
    title: "Week 4 Group Breath Integration",
    programme: "Corporate Focus & Clarity Cohort",
    date: "Friday, 28 Nov 2026",
    time: "12:30 – 13:15 GMT",
    trainer: "Meera Nair",
    trainerRole: "Lead Facilitator",
    participant: "13 / 14 Attended",
    platform: "Google Meet",
    meetingLink: "https://meet.google.com/plutara-past-02",
    status: "completed",
    statusLabel: "Completed",
    attendance: "93% Attendance",
  },
];

export const TRAINER_PROGRAMMES = [
  {
    id: "tp-1",
    title: "Mindful Nervous System Reset",
    pillar: "Mind",
    duration: "8 Weeks",
    participants: 14,
    status: "active" as BadgeVariant,
    statusLabel: "Active Cohort",
    schedule: "Mondays · 08:00 GMT",
  },
  {
    id: "tp-2",
    title: "Women's Restorative Rhythm",
    pillar: "Women",
    duration: "6 Weeks",
    participants: 11,
    status: "active" as BadgeVariant,
    statusLabel: "Active Cohort",
    schedule: "Thursdays · 19:00 GMT",
  },
  {
    id: "tp-3",
    title: "Corporate Focus & Clarity Cohort",
    pillar: "Corporate",
    duration: "12 Weeks",
    participants: 18,
    status: "active" as BadgeVariant,
    statusLabel: "Active Cohort",
    schedule: "Tuesdays · 12:30 GMT",
  },
  {
    id: "tp-4",
    title: "Student Exam Calm Circle",
    pillar: "Student",
    duration: "4 Weeks",
    participants: 22,
    status: "completed" as BadgeVariant,
    statusLabel: "Completed",
    schedule: "Archive · Nov 2026",
  },
];

/* ================= ADMIN PORTAL DATA ================= */

export interface AdminCustomerRecord {
  id: string;
  name: string;
  email: string;
  city: string;
  membership: string;
  status: BadgeVariant;
  statusLabel: string;
  enrolledProgramme: string;
  joinedDate: string;
}

export const ADMIN_CUSTOMERS: AdminCustomerRecord[] = [
  {
    id: "cust-101",
    name: "Ananya Sharma",
    email: "ananya.sharma@example.com",
    city: "London, UK",
    membership: "3-Month Integrated",
    status: "active",
    statusLabel: "Active",
    enrolledProgramme: "Mindful Nervous System Reset",
    joinedDate: "14 Dec 2025",
  },
  {
    id: "cust-102",
    name: "Liam Gallagher-Chen",
    email: "liam.chen@example.com",
    city: "Singapore",
    membership: "6-Month Atelier",
    status: "active",
    statusLabel: "Active",
    enrolledProgramme: "Corporate Focus & Clarity Cohort",
    joinedDate: "02 Nov 2025",
  },
  {
    id: "cust-103",
    name: "Nadia Al-Mansoor",
    email: "nadia.m@example.com",
    city: "Dubai, UAE",
    membership: "3-Month Integrated",
    status: "active",
    statusLabel: "Active",
    enrolledProgramme: "Women's Restorative Rhythm",
    joinedDate: "19 Jan 2026",
  },
  {
    id: "cust-104",
    name: "Claire Beaumont",
    email: "claire.b@example.com",
    city: "Paris, France",
    membership: "1-Month Rhythm",
    status: "trial",
    statusLabel: "Trial",
    enrolledProgramme: "Mindful Nervous System Reset",
    joinedDate: "01 Dec 2026",
  },
  {
    id: "cust-105",
    name: "Rohan Kulkarni",
    email: "rohan.k@example.com",
    city: "Bengaluru, India",
    membership: "Trial Sanctuary Pass",
    status: "expired",
    statusLabel: "Expired",
    enrolledProgramme: "Student Exam Calm Circle",
    joinedDate: "12 Oct 2026",
  },
  {
    id: "cust-106",
    name: "Sofia Lindqvist",
    email: "sofia.l@example.com",
    city: "Stockholm, Sweden",
    membership: "6-Month Atelier",
    status: "active",
    statusLabel: "Active",
    enrolledProgramme: "Somatic Alignment & Mobility",
    joinedDate: "05 Sep 2026",
  },
];

export interface AdminTrainerRecord {
  id: string;
  name: string;
  specialisation: string;
  email: string;
  assignedProgrammes: number;
  scheduleSummary: string;
  status: BadgeVariant;
  statusLabel: string;
}

export const ADMIN_TRAINERS: AdminTrainerRecord[] = [
  {
    id: "tr-1",
    name: "Meera Nair",
    specialisation: "Mind & Breathwork",
    email: "meera.nair@plutara.placeholder",
    assignedProgrammes: 3,
    scheduleSummary: "Mon, Tue, Thu · GMT",
    status: "active",
    statusLabel: "Active",
  },
  {
    id: "tr-2",
    name: "Daniel Okafor",
    specialisation: "Move & Somatic Alignment",
    email: "daniel.okafor@plutara.placeholder",
    assignedProgrammes: 2,
    scheduleSummary: "Mon, Wed, Fri · GMT",
    status: "active",
    statusLabel: "Active",
  },
  {
    id: "tr-3",
    name: "Elena Rostova",
    specialisation: "Nourish & Holistic Nutrition",
    email: "elena.rostova@plutara.placeholder",
    assignedProgrammes: 2,
    scheduleSummary: "Tue, Thu · CET",
    status: "active",
    statusLabel: "Active",
  },
  {
    id: "tr-4",
    name: "Hana Sato",
    specialisation: "Kids & Youth Mindfulness",
    email: "hana.sato@plutara.placeholder",
    assignedProgrammes: 1,
    scheduleSummary: "Wed, Sat · SGT",
    status: "paused",
    statusLabel: "On Sabbatical",
  },
];

export interface AdminProgrammeRecord {
  id: string;
  title: string;
  pillar: string;
  duration: string;
  price: string;
  trainer: string;
  enrolledCount: number;
  availability: BadgeVariant;
  availabilityLabel: string;
  description: string;
}

export const ADMIN_PROGRAMMES: AdminProgrammeRecord[] = [
  {
    id: "ap-1",
    title: "Mindful Nervous System Reset",
    pillar: "Mind",
    duration: "8 Weeks",
    price: "£240",
    trainer: "Meera Nair",
    enrolledCount: 28,
    availability: "active",
    availabilityLabel: "Open",
    description: "Guided breathwork and stillness integration for calm daily regulation.",
  },
  {
    id: "ap-2",
    title: "Somatic Alignment & Mobility",
    pillar: "Move",
    duration: "6 Weeks",
    price: "£195",
    trainer: "Daniel Okafor",
    enrolledCount: 22,
    availability: "active",
    availabilityLabel: "Open",
    description: "Low-impact joint longevity, posture care, and mindful movement flow.",
  },
  {
    id: "ap-3",
    title: "Seasonal Nourishment Foundations",
    pillar: "Nourish",
    duration: "4 Weeks",
    price: "£150",
    trainer: "Elena Rostova",
    enrolledCount: 19,
    availability: "active",
    availabilityLabel: "Open",
    description: "Whole-food seasonal rhythms and gentle digestive balance.",
  },
  {
    id: "ap-4",
    title: "Women's Restorative Rhythm",
    pillar: "Women",
    duration: "6 Weeks",
    price: "£210",
    trainer: "Meera Nair",
    enrolledCount: 16,
    availability: "upcoming",
    availabilityLabel: "Next Cohort",
    description: "Supportive holistic circles honouring cyclical vitality and rest.",
  },
  {
    id: "ap-5",
    title: "Young Explorers Calm Studio",
    pillar: "Kids",
    duration: "4 Weeks",
    price: "£120",
    trainer: "Hana Sato",
    enrolledCount: 0,
    availability: "draft",
    availabilityLabel: "Draft",
    description: "Playful movement and emotional literacy sessions for ages 7–11.",
  },
];

export interface AdminEnquiryRecord {
  id: string;
  type: "Enquiry" | "Registration" | "Booking";
  name: string;
  email: string;
  subject: string;
  date: string;
  status: BadgeVariant;
  statusLabel: string;
}

export const ADMIN_ENQUIRIES: AdminEnquiryRecord[] = [
  {
    id: "enq-1",
    type: "Booking",
    name: "Marcus Lind",
    email: "marcus.lind@example.com",
    subject: "1:1 Personal Mentorship Discovery Call",
    date: "06 Dec 2026",
    status: "pending",
    statusLabel: "New",
  },
  {
    id: "enq-2",
    type: "Registration",
    name: "Priya Deshmukh",
    email: "priya.d@example.com",
    subject: "3-Month Integrated Membership Sign-Up",
    date: "05 Dec 2026",
    status: "active",
    statusLabel: "Onboarded",
  },
  {
    id: "enq-3",
    type: "Enquiry",
    name: "Alden International School",
    email: "wellbeing@alden.edu.example",
    subject: "Term 2 Student & Faculty Mindfulness Series",
    date: "04 Dec 2026",
    status: "upcoming",
    statusLabel: "In Review",
  },
  {
    id: "enq-4",
    type: "Enquiry",
    name: "Amina Yusuf",
    email: "amina.y@example.com",
    subject: "Women's Circle Schedule Question",
    date: "02 Dec 2026",
    status: "completed",
    statusLabel: "Resolved",
  },
];

export interface AdminPartnershipRecord {
  id: string;
  organisation: string;
  category:
    | "Gyms & Fitness Centres"
    | "Schools & Colleges"
    | "Corporate Organisations"
    | "Wellness Professionals";
  contactName: string;
  location: string;
  status: BadgeVariant;
  statusLabel: string;
  scope: string;
}

export const ADMIN_PARTNERSHIPS: AdminPartnershipRecord[] = [
  {
    id: "partn-1",
    organisation: "Kanso Movement Studio",
    category: "Gyms & Fitness Centres",
    contactName: "Jonas Weber",
    location: "Zurich, Switzerland",
    status: "active",
    statusLabel: "Active Partner",
    scope: "Weekend breathwork & recovery residency",
  },
  {
    id: "partn-2",
    organisation: "Alden International College",
    category: "Schools & Colleges",
    contactName: "Dr. Kavita Rao",
    location: "Singapore",
    status: "upcoming",
    statusLabel: "Proposal Sent",
    scope: "Exam-season calm workshops for Year 11–13",
  },
  {
    id: "partn-3",
    organisation: "Northbridge Advisory Group",
    category: "Corporate Organisations",
    contactName: "Hannah Mercer",
    location: "London, UK",
    status: "active",
    statusLabel: "Active Partner",
    scope: "Bi-weekly hybrid mindfulness & ergonomics series",
  },
  {
    id: "partn-4",
    organisation: "Dr. Samira Haddad (Somatic Therapist)",
    category: "Wellness Professionals",
    contactName: "Dr. Samira Haddad",
    location: "Amsterdam, Netherlands",
    status: "pending",
    statusLabel: "Interviewing",
    scope: "Guest facilitator for Spring 2027 workshops",
  },
];

export interface ContentSlotRecord {
  id: string;
  area: "Homepage" | "Programme Copy" | "Pricing" | "Article" | "Event & Gallery";
  title: string;
  lastUpdated: string;
  status: BadgeVariant;
  statusLabel: string;
  summary: string;
}

export const ADMIN_CONTENT_SLOTS: ContentSlotRecord[] = [
  {
    id: "cms-1",
    area: "Homepage",
    title: "Hero Sanctuary Statement & Visual",
    lastUpdated: "06 Dec 2026",
    status: "active",
    statusLabel: "Published",
    summary: "Main hero headline, CTA buttons, and sunlit sanctuary imagery.",
  },
  {
    id: "cms-2",
    area: "Programme Copy",
    title: "Personal Mentorship & Group Curricula",
    lastUpdated: "04 Dec 2026",
    status: "draft",
    statusLabel: "Awaiting Final Copy",
    summary: "Syllabus details and durations for Q1 2027 cohorts.",
  },
  {
    id: "cms-3",
    area: "Pricing",
    title: "Membership Plan Tiers (Trial, 1M, 3M, 6M)",
    lastUpdated: "02 Dec 2026",
    status: "draft",
    statusLabel: "Placeholder Pricing",
    summary: "Regional currency formatting and billing copy placeholders.",
  },
  {
    id: "cms-4",
    area: "Article",
    title: "Winter Nervous System Rituals — Journal Essay",
    lastUpdated: "01 Dec 2026",
    status: "upcoming",
    statusLabel: "Scheduled",
    summary: "Editorial dispatch queued for the Resources Wellness Journal.",
  },
  {
    id: "cms-5",
    area: "Event & Gallery",
    title: "Seasonal Gathering Conservatory Archive",
    lastUpdated: "29 Nov 2026",
    status: "active",
    statusLabel: "Published",
    summary: "Community gallery visuals and upcoming circle dates.",
  },
];

