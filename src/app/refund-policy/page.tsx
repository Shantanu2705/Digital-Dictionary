import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Refund Policy | Digital Dictionary",
  description:
    "Clear refund, cancellation, milestone settlement, and third-party expense terms for Digital Dictionary digital engineering and marketing engagements.",
  alternates: {
    canonical: "/refund-policy",
  },
};

const REFUND_SECTIONS: LegalSection[] = [
  {
    id: "policy-principle",
    title: "Core Principle for Bespoke Digital Services",
    paragraphs: [
      "Digital Dictionary delivers custom-engineered software, websites, brand systems, and performance marketing campaigns that commit dedicated senior engineering hours, architectural planning, and reserved production bandwidth from day one.",
      "Accordingly, our Refund Policy is structured to protect both Client transparency and committed engineering capacity across each stage-gated project milestone.",
    ],
  },
  {
    id: "non-refundable-items",
    title: "Non-Refundable Advances & Third-Party Costs",
    paragraphs: [
      "The following payments and pass-through expenses are strictly non-refundable once incurred or initiated:",
    ],
    bullets: [
      "Project Onboarding & Discovery Advance: Once discovery workshops, UI wireframing, repository initialization, or design sprints have commenced, the initial onboarding advance is non-refundable.",
      "Completed & Approved Milestones: Payments tied to milestones already delivered, demonstrated on staging, or approved in writing by the Client.",
      "Third-Party Pass-Through Procurements: Domain name registrations, cloud/VPS hosting subscriptions, SSL certificates, commercial plugins/themes, API/SMS credits, and paid advertising spend remitted to Google, Meta, or other external platforms.",
      "Active Digital Marketing Retainers: Monthly management retainers for campaigns already configured, launched, or actively managed during the billing cycle.",
    ],
  },
  {
    id: "eligible-refunds",
    title: "Eligible Refund & Cancellation Scenarios",
    paragraphs: [
      "Digital Dictionary honors full or partial refunds cleanly in the following verified circumstances:",
    ],
    bullets: [
      "Pre-Kickoff Cancellation: If a Client requests cancellation in writing within 48 hours of advance payment AND before any discovery work, design drafting, coding, or third-party procurement has started, a full refund minus verified payment gateway transaction fees may be approved.",
      "Duplicate or Erroneous Billing: Any accidental double charge, overpayment, or technical billing discrepancy is refunded 100% upon verification.",
      "Unutilized Milestone Balance: If an ongoing project is mutually terminated mid-engagement for reasons attributable to Digital Dictionary's inability to deliver core contracted scope, only the unutilized advance balance for unstarted future phases will be evaluated for proportional refund.",
    ],
  },
  {
    id: "revision-first-guarantee",
    title: "Quality Assurance & Revision Resolution",
    paragraphs: [
      "Before requesting a cancellation due to deliverable dissatisfaction, Clients are encouraged to flag specific gaps against the approved Statement of Work within 7 calendar days of delivery. Digital Dictionary will prioritize corrective engineering revisions at no additional cost to align the deliverable with the agreed specification.",
    ],
  },
  {
    id: "refund-process-timeline",
    title: "How to Request a Refund & Processing Timelines",
    paragraphs: [
      "To submit a formal refund or billing review request, email admin07digitaldictionary@gmail.com from your registered Client email with your Invoice Number, Payment Reference ID, and reason for review (or call +91 62978 68104).",
    ],
    bullets: [
      "Review Acknowledgement: Our Accounts & Operations Desk acknowledges requests within 2 business days.",
      "Resolution Evaluation: Milestone logs, approval history, and gateway receipts are audited within 3–5 business days.",
      "Disbursement Window: Approved refunds are processed back to the original payment source (UPI / NEFT / Bank Transfer / Card) within 7–10 business days of final written approval.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      badge="Billing & Cancellation Clarity"
      title="Refund"
      highlightedTitle="Policy"
      subtitle="Fair, transparent guidelines governing milestone cancellations, third-party expenses, billing corrections, and resolution timelines."
      effectiveDate="December 2026"
      activePath="/refund-policy"
      sections={REFUND_SECTIONS}
    />
  );
}
