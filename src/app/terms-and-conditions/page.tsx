import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions | Digital Dictionary",
  description:
    "Commercial terms, intellectual property ownership, project governance, payment milestones, and legal conditions for Digital Dictionary services.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms & Relationship to Agreements",
    paragraphs: [
      "By accessing digitaldictionary.in, requesting a commercial quotation, or engaging Digital Dictionary (UDYAM-WB-10-0098465) for engineering, design, software, or marketing services, you agree to be bound by these Terms & Conditions.",
      "Where a dedicated Master Services Agreement (MSA), formal Quotation, or Statement of Work (SOW) is executed between Digital Dictionary and a Client, the specific commercial deliverables, milestones, and timelines stated in that signed document shall take precedence over general clauses here.",
    ],
  },
  {
    id: "scope-of-services",
    title: "Scope of Services & Change Requests",
    paragraphs: [
      "Digital Dictionary provides bespoke web engineering, custom CRM/ERP and SaaS development, mobile application development, e-commerce architecture, UI/UX branding, SEO, and performance advertising services.",
    ],
    bullets: [
      "Only deliverables, pages, integrations, and revision cycles explicitly listed in the approved proposal or invoice are included within base pricing.",
      "Additional features, architectural modifications, third-party API integrations, or design overhauls requested outside the finalized SOW will be scoped separately and billed via an addendum quotation.",
      "Delivery schedules depend on timely feedback, content assets, brand materials, and credential approvals from the Client; Client-side delays shift milestone dates proportionally.",
    ],
  },
  {
    id: "commercial-terms",
    title: "Pricing, Milestones & Third-Party Costs",
    paragraphs: [
      "All quotations are expressed in Indian Rupees (INR) unless specified otherwise, and remain valid for the duration indicated on the quotation (typically 30 days). Applicable statutory taxes (such as GST) are billed where applicable.",
    ],
    bullets: [
      "Project Onboarding Advance: Work commences upon receipt of the agreed onboarding advance payment and confirmation of technical requirements.",
      "Third-Party Pass-Through Expenses: Domain registration fees, cloud server/VPS hosting, paid SSL certificates, licensed themes/plugins, commercial stock media, SMS/WhatsApp API credits, and Meta/Google paid ad budgets are borne directly by the Client unless bundled explicitly in writing.",
      "Overdue Invoices: Digital Dictionary reserves the right to pause active staging access, maintenance sprints, or non-critical deployments if milestone payments remain overdue beyond agreed invoice terms.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property & Source Code Ownership",
    paragraphs: [
      "Digital Dictionary respects Client brand assets and safeguards proprietary client logic. Intellectual property transfer operates transparently upon commercial settlement:",
    ],
    bullets: [
      "Upon 100% settlement of all agreed project invoices, full commercial ownership of custom-written frontend/backend code, bespoke UI designs, and project deliverables transfers to the Client.",
      "Until final milestone payment is cleared in full, Digital Dictionary retains full intellectual property rights over draft designs, staging builds, and underlying custom codebases.",
      "Pre-existing internal frameworks, reusable open-source libraries, and generalized engineering utilities remain owned by Digital Dictionary or their respective open-source licenses.",
      "Unless restricted by a written Non-Disclosure Agreement (NDA), Digital Dictionary may showcase completed public-facing work as a portfolio reference.",
    ],
  },
  {
    id: "acceptable-use-portals",
    title: "Website & Corporate Portal Conduct",
    paragraphs: [
      "Access to Digital Dictionary's internal Employee, Intern, and Executive Portals is strictly restricted to authorized personnel holding valid credentials issued by Digital Dictionary.",
      "Users must not attempt unauthorized penetration testing, credential sharing, scraping, automated abuse, or tampering with proprietary PDF certificates, offer letters, or company systems.",
    ],
  },
  {
    id: "warranty-liability",
    title: "Post-Launch Support, Warranties & Limitation of Liability",
    paragraphs: [
      "Standard web and software deployments include our contracted post-launch technical warranty period strictly covering bug fixes within the originally delivered scope—excluding issues caused by unauthorized third-party code edits, expired hosting/domains, or external API breaking changes.",
      "To the maximum extent permitted by applicable law, Digital Dictionary shall not be liable for indirect, incidental, or consequential damages, lost ad revenue, search engine ranking fluctuations, or third-party cloud outages, and aggregate liability shall not exceed the total service fees actually paid by the Client for the specific deliverable giving rise to the claim.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law & Jurisdiction",
    paragraphs: [
      "These Terms & Conditions and all service engagements with Digital Dictionary are governed by and construed in accordance with the laws of India. Any dispute that cannot be resolved amicably through direct executive consultation shall be subject to the exclusive jurisdiction of the competent courts in Siliguri, West Bengal, India.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      badge="Legal & Commercial Framework"
      title="Terms &"
      highlightedTitle="Conditions"
      subtitle="Clear operational terms governing service engagements, intellectual property transfer, milestones, and platform use with Digital Dictionary."
      effectiveDate="December 2026"
      activePath="/terms-and-conditions"
      sections={TERMS_SECTIONS}
    />
  );
}
