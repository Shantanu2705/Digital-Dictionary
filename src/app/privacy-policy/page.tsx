import type { Metadata } from "next";
import { LegalPageShell, LegalSection } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | Digital Dictionary",
  description:
    "How Digital Dictionary collects, protects, processes, and governs personal, business, and client portal data under Indian data protection standards.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "Institutional Commitment & Scope",
    paragraphs: [
      "Digital Dictionary (Government of India MSME Registered Enterprise, UDYAM-WB-10-0098465), headquartered at Kawakhali Road, Kawakhali Bazar, Siliguri, West Bengal - 734012, India, is committed to safeguarding the confidentiality, integrity, and security of information entrusted to us by prospective clients, enterprise partners, website visitors, employees, and interns.",
      "This Privacy Policy explains how we collect, store, process, and protect information across digitaldictionary.in, our inquiry channels, and our authenticated corporate portals.",
    ],
  },
  {
    id: "information-collected",
    title: "Information We Collect",
    paragraphs: [
      "We collect only the information necessary to respond to project inquiries, deliver contracted engineering or marketing services, process career applications, and maintain secure portal operations.",
    ],
    bullets: [
      "Contact & Business Inquiry Details: Full name, company or brand name, email address, phone/WhatsApp number, service interest, and project requirements submitted via our inquiry forms, email, or WhatsApp (+91 62978 68104).",
      "Client Delivery & Billing Records: GST/tax details (where applicable), authorized signatory information, invoicing records, and technical assets (such as domain, hosting, or analytics credentials shared under active project agreements).",
      "Careers & Internship Applications: Academic background, college/university affiliation, portfolio links, and professional resumes shared with hr@digitaldictionary.in.",
      "Portal Authentication & Security Logs: Encrypted authentication tokens, role assignments, and security audit timestamps required to run authorized Employee, Intern, and Administrative workspaces.",
      "Technical Diagnostics: Non-intrusive browser metadata, device viewport metrics, and Core Web Vitals performance telemetry used strictly to preserve site speed and security.",
    ],
  },
  {
    id: "purpose-of-use",
    title: "How We Use Collected Information",
    paragraphs: [
      "Digital Dictionary does not sell, rent, or trade client or visitor data to third-party data brokers or advertisers. Your information is processed strictly for legitimate operational purposes:",
    ],
    bullets: [
      "Preparing technical proposals, service quotations, commercial agreements, and project delivery roadmaps.",
      "Executing contracted web development, custom software/CRM builds, mobile app engineering, SEO, and paid digital campaigns.",
      "Issuing verified invoices, receipts, institutional internship documentation, and corporate compliance communications.",
      "Protecting our web infrastructure and client portals from unauthorized access, abuse, and automated threats.",
    ],
  },
  {
    id: "data-security",
    title: "Data Storage, Encryption & Third-Party Infrastructure",
    paragraphs: [
      "All public traffic and portal sessions operate over HTTPS/TLS encryption. Authentication and cloud records are hosted on hardened enterprise cloud infrastructure (including Google Firebase / Vercel edge environments) with strict role-based access controls.",
      "Where third-party tools—such as payment gateways, domain registrars, cloud hosts, Google Ads, or Meta Business platforms—are required for client execution, data is shared strictly to the extent authorized by the client for project fulfillment.",
    ],
  },
  {
    id: "retention-and-rights",
    title: "Data Retention & Your Rights (DPDP Act Compliance)",
    paragraphs: [
      "We retain project, financial, and compliance records only for as long as needed to deliver ongoing services, honor warranties, or fulfill statutory accounting and legal obligations in India. In alignment with India's Digital Personal Data Protection (DPDP) Act, you retain the right to:",
    ],
    bullets: [
      "Request confirmation and a summary of personal contact records held by Digital Dictionary.",
      "Request correction or updating of inaccurate business or contact information.",
      "Request deletion of inquiry or marketing contact details where no active contract or legal retention obligation applies.",
      "Withdraw consent for non-essential communication at any time by writing to admin07digitaldictionary@gmail.com.",
    ],
  },
  {
    id: "grievance-redressal",
    title: "Policy Updates & Grievance Contact",
    paragraphs: [
      "We may revise this Privacy Policy periodically to reflect regulatory updates or service enhancements. Any material update takes effect immediately upon publication with an updated effective date on this page.",
      "Questions, privacy requests, or security disclosures may be directed to our Compliance Desk at admin07digitaldictionary@gmail.com or by calling +91 62978 68104 during business hours (Monday to Saturday, 9:30 AM – 7:00 PM IST).",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      badge="Data Governance & Privacy"
      title="Privacy"
      highlightedTitle="Policy"
      subtitle="Transparent standards governing how Digital Dictionary collects, secures, and respects your personal, commercial, and enterprise data."
      effectiveDate="December 2026"
      activePath="/privacy-policy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
