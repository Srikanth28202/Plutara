import type { CardAccent } from "@/components/ui/Card";

export interface WellnessCategory {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  focusAreas: string[];
  accent: CardAccent;
  imageSrc?: string;
}

export const WELLNESS_CATEGORIES: WellnessCategory[] = [
  {
    id: "mind",
    title: "Mind",
    eyebrow: "01 · Stillness & Clarity",
    summary:
      "[Placeholder description — Breathwork, guided contemplation, nervous system regulation, and cognitive rest practices designed for modern pace.]",
    focusAreas: [
      "[Mindfulness & Breathwork Placeholder]",
      "[Stress Resilience Placeholder]",
      "[Guided Rest & Sleep Rituals Placeholder]",
    ],
    accent: "lavender",
    imageSrc: "/images/pillar-mind.jpg",
  },
  {
    id: "move",
    title: "Move",
    eyebrow: "02 · Intentional Movement",
    summary:
      "[Placeholder description — Low-impact somatic conditioning, mobility, posture alignment, and restorative physical practices tailored to sustainable longevity.]",
    focusAreas: [
      "[Mobility & Alignment Placeholder]",
      "[Somatic Flow Placeholder]",
      "[Strength & Recovery Placeholder]",
    ],
    accent: "sage",
    imageSrc: "/images/pillar-move.jpg",
  },
  {
    id: "nourish",
    title: "Nourish",
    eyebrow: "03 · Restorative Nutrition",
    summary:
      "[Placeholder description — Seasonal whole-food philosophy, mindful eating rhythms, and balanced hydration guidance rooted in gentle sustainability.]",
    focusAreas: [
      "[Nutritional Foundations Placeholder]",
      "[Mindful Eating Habits Placeholder]",
      "[Seasonal Rituals Placeholder]",
    ],
    accent: "rose",
    imageSrc: "/images/pillar-nourish.jpg",
  },
  {
    id: "kids",
    title: "Kids",
    eyebrow: "04 · Young Foundations",
    summary:
      "[Placeholder description — Age-appropriate movement, emotional awareness, and playful calm designed to nurture confidence and curiosity early in life.]",
    focusAreas: [
      "[Playful Movement Placeholder]",
      "[Emotional Literacy Placeholder]",
      "[Family Routines Placeholder]",
    ],
    accent: "neutral",
  },
  {
    id: "student",
    title: "Student",
    eyebrow: "05 · Focus & Balance",
    summary:
      "[Placeholder description — Practical wellbeing tools for academic transitions, concentration, digital boundaries, and restorative rest.]",
    focusAreas: [
      "[Study Focus & Calm Placeholder]",
      "[Campus Wellbeing Placeholder]",
      "[Transition Support Placeholder]",
    ],
    accent: "lavender",
  },
  {
    id: "women",
    title: "Women",
    eyebrow: "06 · Cyclical & Life-Stage Care",
    summary:
      "[Placeholder description — Thoughtful holistic support honouring hormonal rhythms, maternal transitions, energy management, and restorative community.]",
    focusAreas: [
      "[Cyclical Rhythm Support Placeholder]",
      "[Life-Stage Transitions Placeholder]",
      "[Restorative Circles Placeholder]",
    ],
    accent: "rose",
  },
  {
    id: "corporate",
    title: "Corporate",
    eyebrow: "07 · Workplace Resilience",
    summary:
      "[Placeholder description — Structured organisational wellbeing frameworks supporting leadership clarity, team cohesion, and sustainable performance.]",
    focusAreas: [
      "[Executive & Team Sessions Placeholder]",
      "[Preventative Burnout Frameworks Placeholder]",
      "[Workplace Culture Design Placeholder]",
    ],
    accent: "sage",
  },
];

export interface ProgrammeItem {
  id: string;
  title: string;
  format: string;
  duration: string;
  summary: string;
  highlights: string[];
  accent: CardAccent;
  imageSrc?: string;
}

export const PROGRAMMES_LIST: ProgrammeItem[] = [
  {
    id: "personal-mentorship",
    title: "Personal Mentorship",
    format: "1:1 Guided Pathway",
    duration: "[Duration Placeholder]",
    summary:
      "[Placeholder description — Individualised holistic mentorship integrating assessment, personalised rituals, and ongoing practitioner check-ins.]",
    highlights: [
      "[Initial holistic consultation placeholder]",
      "[Tailored weekly cadence placeholder]",
      "[Ongoing reflection & adjustment placeholder]",
    ],
    accent: "champagne",
    imageSrc: "/images/hero-sanctuary.jpg",
  },
  {
    id: "group-programmes",
    title: "Group Programmes",
    format: "Small Cohort Format",
    duration: "[Duration Placeholder]",
    summary:
      "[Placeholder description — Curated small-group cohorts combining structured education, shared practice, and supportive accountability.]",
    highlights: [
      "[Live guided sessions placeholder]",
      "[Peer reflection circles placeholder]",
      "[Guided workbook resources placeholder]",
    ],
    accent: "sage",
    imageSrc: "/images/community-gathering.jpg",
  },
  {
    id: "wellness-challenges",
    title: "Wellness Challenges",
    format: "Seasonal Reset",
    duration: "[Duration Placeholder]",
    summary:
      "[Placeholder description — Accessible multi-week thematic challenges encouraging steady daily habits across sleep, movement, and nourishment.]",
    highlights: [
      "[Daily micro-practice prompts placeholder]",
      "[Community check-ins placeholder]",
      "[Completion reflection guide placeholder]",
    ],
    accent: "lavender",
  },
  {
    id: "workshops",
    title: "Workshops",
    format: "Focused Intensives",
    duration: "[Duration Placeholder]",
    summary:
      "[Placeholder description — Single-session or weekend deep dives hosted in-person and online with specialist facilitators.]",
    highlights: [
      "[Interactive thematic immersion placeholder]",
      "[Q&A with specialist practitioners placeholder]",
      "[Take-home practice notes placeholder]",
    ],
    accent: "rose",
  },
];

export interface MembershipTier {
  name: string;
  tagline: string;
  pricePlaceholder: string;
  cadencePlaceholder: string;
  featured?: boolean;
  inclusions: string[];
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    name: "Essential Tier",
    tagline: "[Foundational Sanctuary Access Placeholder]",
    pricePlaceholder: "[Price Placeholder]",
    cadencePlaceholder: "[Per Month / Cycle]",
    inclusions: [
      "[Inclusion 01 — Digital library access placeholder]",
      "[Inclusion 02 — Monthly community session placeholder]",
      "[Inclusion 03 — Wellness journal notes placeholder]",
    ],
  },
  {
    name: "Signature Tier",
    tagline: "[Integrated Holistic Practice Placeholder]",
    pricePlaceholder: "[Price Placeholder]",
    cadencePlaceholder: "[Per Month / Cycle]",
    featured: true,
    inclusions: [
      "[Inclusion 01 — Full programme & challenge access placeholder]",
      "[Inclusion 02 — Small-group live practices placeholder]",
      "[Inclusion 03 — Priority workshop registration placeholder]",
      "[Inclusion 04 — Seasonal check-in placeholder]",
    ],
  },
  {
    name: "Private Atelier",
    tagline: "[Bespoke Mentorship & Concierge Placeholder]",
    pricePlaceholder: "[Price Placeholder]",
    cadencePlaceholder: "[Custom Arrangement]",
    inclusions: [
      "[Inclusion 01 — Dedicated 1:1 mentorship placeholder]",
      "[Inclusion 02 — Custom cross-pillar plan placeholder]",
      "[Inclusion 03 — Private event invitations placeholder]",
    ],
  },
];
