"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface FormNoticeProps {
  message: string;
  onReset: () => void;
}

function FormNotice({ message, onReset }: FormNoticeProps) {
  return (
    <div className="rounded-2xl border border-sage-300 bg-sage-50 p-6 text-ink-900">
      <div className="flex items-start gap-3">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-sage-700"
          strokeWidth={1.75}
        />
        <div>
          <p className="text-sm font-medium text-ink-900">
            Skeleton Form Preview Confirmed
          </p>
          <p className="mt-1 text-sm text-ink-500 font-light">{message}</p>
          <button
            type="button"
            onClick={onReset}
            className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-sage-700 underline underline-offset-4 hover:text-ink-900"
          >
            Reset Form Preview
          </button>
        </div>
      </div>
    </div>
  );
}

const INPUT_CLASS =
  "w-full rounded-xl border border-beige-300 bg-beige-50/70 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-sage-700 focus:bg-white focus:outline-none";

const LABEL_CLASS =
  "mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-700";

export function EnquiryFormCard() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormNotice
        message="This frontend skeleton captures enquiry fields cleanly. Connect your preferred email or CRM endpoint when ready."
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={LABEL_CLASS}>
            Full Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            placeholder="[Your Name]"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="enquiry-email" className={LABEL_CLASS}>
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            placeholder="[you@example.com]"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-topic" className={LABEL_CLASS}>
          Topic of Interest
        </label>
        <select id="enquiry-topic" className={INPUT_CLASS} defaultValue="">
          <option value="" disabled>
            Select an area
          </option>
          <option value="programmes">Programmes &amp; Memberships</option>
          <option value="wellness">Our Wellness Pillars</option>
          <option value="community">Community &amp; Events</option>
          <option value="general">General Correspondence</option>
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={LABEL_CLASS}>
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          required
          placeholder="[Share your question or note here...]"
          className={INPUT_CLASS}
        />
      </div>

      <Button type="submit" variant="primary" size="md">
        Send Enquiry
      </Button>
    </form>
  );
}

export function BookSessionCard() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormNotice
        message="Booking request preview recorded. Scheduling integration (e.g., calendar booking link or API) can be wired here later."
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="book-name" className={LABEL_CLASS}>
            Full Name
          </label>
          <input
            id="book-name"
            type="text"
            required
            placeholder="[Your Name]"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="book-email" className={LABEL_CLASS}>
            Email Address
          </label>
          <input
            id="book-email"
            type="email"
            required
            placeholder="[you@example.com]"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="book-pillar" className={LABEL_CLASS}>
            Session Focus
          </label>
          <select id="book-pillar" className={INPUT_CLASS} defaultValue="">
            <option value="" disabled>
              Choose a pathway
            </option>
            <option value="mentorship">Personal Mentorship</option>
            <option value="mind">Mind &amp; Breathwork</option>
            <option value="move">Move &amp; Somatic Practice</option>
            <option value="nourish">Nourish Consultation</option>
            <option value="discovery">Introductory Discovery Call</option>
          </select>
        </div>
        <div>
          <label htmlFor="book-timezone" className={LABEL_CLASS}>
            Preferred Format / Timezone
          </label>
          <input
            id="book-timezone"
            type="text"
            placeholder="[Online / In-Person · Timezone]"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="book-notes" className={LABEL_CLASS}>
          Intentions or Preferences
        </label>
        <textarea
          id="book-notes"
          rows={3}
          placeholder="[Preferred days, goals, or practitioner preference...]"
          className={INPUT_CLASS}
        />
      </div>

      <Button type="submit" variant="champagne" size="md">
        Request Session Slot
      </Button>
    </form>
  );
}

export function PartnerFormCard() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormNotice
        message="Partnership enquiry preview confirmed. Ready to connect to your partnership intake workflow later."
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-org" className={LABEL_CLASS}>
            Organisation / Practice Name
          </label>
          <input
            id="partner-org"
            type="text"
            required
            placeholder="[Organisation Name]"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="partner-category" className={LABEL_CLASS}>
            Partnership Category
          </label>
          <select id="partner-category" className={INPUT_CLASS} defaultValue="">
            <option value="" disabled>
              Select category
            </option>
            <option value="gyms">Gyms &amp; Fitness Centres</option>
            <option value="schools">Schools &amp; Colleges</option>
            <option value="corporate">Corporate Organisations</option>
            <option value="professionals">Wellness Professionals</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-contact" className={LABEL_CLASS}>
            Contact Person
          </label>
          <input
            id="partner-contact"
            type="text"
            required
            placeholder="[Name & Role]"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="partner-email" className={LABEL_CLASS}>
            Work Email
          </label>
          <input
            id="partner-email"
            type="email"
            required
            placeholder="[name@organisation.com]"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="partner-brief" className={LABEL_CLASS}>
          Collaboration Brief
        </label>
        <textarea
          id="partner-brief"
          rows={3}
          required
          placeholder="[Outline your community, location, or collaboration idea...]"
          className={INPUT_CLASS}
        />
      </div>

      <Button type="submit" variant="primary" size="md">
        Submit Partnership Enquiry
      </Button>
    </form>
  );
}

