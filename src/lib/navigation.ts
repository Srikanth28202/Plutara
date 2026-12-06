export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Introduction", href: "/#introduction", description: "Brand philosophy overview" },
      { label: "Wellness Categories", href: "/#categories", description: "Seven holistic dimensions" },
      { label: "Featured Programmes", href: "/#programmes", description: "Curated pathways" },
      { label: "Membership Plans", href: "/#memberships", description: "Flexible access tiers" },
      { label: "Testimonials", href: "/#testimonials", description: "Community reflections" },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about#our-story", description: "Origins & intention" },
      { label: "Vision & Mission", href: "/about#vision-mission", description: "Guiding principles" },
      { label: "Founder", href: "/about#founder", description: "Leadership note" },
      { label: "Our Team", href: "/about#our-team", description: "Practitioners & specialists" },
    ],
  },
  {
    label: "Our Wellness",
    href: "/wellness",
    children: [
      { label: "Mind", href: "/wellness#mind", description: "Stillness, breath & clarity" },
      { label: "Move", href: "/wellness#move", description: "Intentional movement" },
      { label: "Nourish", href: "/wellness#nourish", description: "Restorative nutrition" },
      { label: "Kids", href: "/wellness#kids", description: "Youth mindfulness & play" },
      { label: "Student", href: "/wellness#student", description: "Focus & emotional balance" },
      { label: "Women", href: "/wellness#women", description: "Cyclical & life-stage care" },
      { label: "Corporate", href: "/wellness#corporate", description: "Workplace resilience" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    children: [
      { label: "Personal Mentorship", href: "/programmes#personal-mentorship", description: "1:1 tailored guidance" },
      { label: "Group Programmes", href: "/programmes#group-programmes", description: "Cohort-based practice" },
      { label: "Wellness Challenges", href: "/programmes#wellness-challenges", description: "Seasonal resets" },
      { label: "Workshops", href: "/programmes#workshops", description: "Deep-dive sessions" },
      { label: "Memberships", href: "/programmes#memberships", description: "Ongoing sanctuary access" },
    ],
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    children: [
      { label: "Gyms & Fitness Centres", href: "/partnerships#gyms-fitness", description: "Studio collaborations" },
      { label: "Schools & Colleges", href: "/partnerships#schools-colleges", description: "Campus wellbeing" },
      { label: "Corporate Organisations", href: "/partnerships#corporate-organisations", description: "Enterprise wellness" },
      { label: "Wellness Professionals", href: "/partnerships#wellness-professionals", description: "Practitioner network" },
    ],
  },
  {
    label: "Community",
    href: "/community",
    children: [
      { label: "Events", href: "/community#events", description: "Gatherings & retreats" },
      { label: "Gallery", href: "/community#gallery", description: "Visual moments" },
      { label: "Member Stories", href: "/community#member-stories", description: "Shared journeys" },
      { label: "Join Our Community", href: "/community#join-community", description: "Become part of PLUTARA" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Wellness Journal", href: "/resources#wellness-journal", description: "Editorial essays" },
      { label: "Articles", href: "/resources#articles", description: "Evidence-informed reads" },
      { label: "Videos", href: "/resources#videos", description: "Guided practices" },
      { label: "Wellness Guides", href: "/resources#wellness-guides", description: "Downloadable handbooks" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    children: [
      { label: "Enquiry Form", href: "/contact#enquiry-form", description: "General correspondence" },
      { label: "Book a Session", href: "/contact#book-a-session", description: "Schedule a consultation" },
      { label: "Partner With Us", href: "/contact#partner-with-us", description: "Institutional enquiries" },
    ],
  },
];

