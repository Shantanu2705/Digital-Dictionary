import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ShieldCheck, Scale, RotateCcw, ArrowRight, Phone, Mail, MapPin, FileText } from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageShellProps {
  badge: string;
  title: string;
  highlightedTitle: string;
  subtitle: string;
  effectiveDate: string;
  activePath: "/privacy-policy" | "/terms-and-conditions" | "/refund-policy";
  sections: LegalSection[];
}

const LEGAL_NAV = [
  {
    href: "/privacy-policy" as const,
    label: "Privacy Policy",
    icon: ShieldCheck,
  },
  {
    href: "/terms-and-conditions" as const,
    label: "Terms & Conditions",
    icon: Scale,
  },
  {
    href: "/refund-policy" as const,
    label: "Refund Policy",
    icon: RotateCcw,
  },
];

export function LegalPageShell({
  badge,
  title,
  highlightedTitle,
  subtitle,
  effectiveDate,
  activePath,
  sections,
}: LegalPageShellProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-[#FAFAF8] overflow-hidden relative">
      <Navbar />

      {/* Subtle ambient lighting matching public brand pages */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header Banner */}
      <section className="w-full pt-40 pb-14 relative z-10 border-b border-[#E5E5E2]">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#A67C22] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            {badge}
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-medium tracking-tight text-[#101010] leading-[1.15] mb-5">
            {title}{" "}
            <span className="italic font-light text-[#A67C22]">{highlightedTitle}</span>
          </h1>

          <p className="text-base md:text-lg text-[#1B1B1B]/75 max-w-2xl mx-auto leading-relaxed mb-8">
            {subtitle}
          </p>

          {/* Meta Info Pills & Cross-Document Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#1B1B1B]/70 mb-8">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E2] font-medium">
              Effective Date: <strong className="text-[#101010]">{effectiveDate}</strong>
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E2] font-mono text-[11px]">
              MSME Reg: UDYAM-WB-10-0098465
            </span>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white border border-[#E5E5E2] shadow-2xs">
            {LEGAL_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#101010] text-[#E8D18A] shadow-sm"
                      : "text-[#1B1B1B]/70 hover:text-[#101010] hover:bg-[#FAFAF8]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Body with Sticky TOC */}
      <section className="w-full py-16 relative z-10">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Sidebar: Quick Navigation */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="bg-white border border-[#E5E5E2] rounded-2xl p-6 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#A67C22] border-b border-[#E5E5E2] pb-3">
                  <FileText className="w-3.5 h-3.5" />
                  Clause Directory
                </div>
                <nav className="space-y-1.5">
                  {sections.map((section, idx) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-start gap-2.5 text-xs text-[#1B1B1B]/75 hover:text-[#A67C22] py-1.5 px-2 rounded-lg hover:bg-[#FAFAF8] transition-colors font-medium"
                    >
                      <span className="font-mono text-[11px] text-[#A67C22] shrink-0">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{section.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Official Legal & Grievance Desk */}
              <div className="bg-[#101010] text-slate-300 border border-[#D4AF37]/30 rounded-2xl p-6 space-y-4 shadow-md">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#E8D18A] block">
                  Compliance &amp; Legal Desk
                </span>
                <p className="text-xs leading-relaxed text-slate-300">
                  For policy clarifications, data requests, or billing resolutions, reach Digital Dictionary directly:
                </p>
                <div className="space-y-2.5 text-xs pt-1">
                  <a
                    href="mailto:admin07digitaldictionary@gmail.com"
                    className="flex items-center gap-2 text-white hover:text-[#E8D18A] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    admin07digitaldictionary@gmail.com
                  </a>
                  <a
                    href="tel:+916297868104"
                    className="flex items-center gap-2 text-white hover:text-[#E8D18A] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    +91 62978 68104
                  </a>
                  <div className="flex items-start gap-2 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Kawakhali Road, Kawakhali Bazar, Siliguri, West Bengal - 734012</span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 w-full mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#A67C22] text-black font-semibold text-xs hover:brightness-110 transition-all"
                >
                  Contact Support Desk
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Right Main Clauses */}
            <div className="lg:col-span-8 space-y-6">
              {sections.map((section, idx) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 bg-white border border-[#E5E5E2] rounded-3xl p-7 md:p-9 shadow-2xs space-y-4"
                >
                  <div className="flex items-center gap-3 border-b border-[#E5E5E2] pb-3.5">
                    <span className="w-7 h-7 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#A67C22] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl md:text-2xl font-serif font-medium text-[#101010]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3 text-sm md:text-[15px] text-[#1B1B1B]/80 leading-relaxed">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pt-2">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm text-[#1B1B1B]/80 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
