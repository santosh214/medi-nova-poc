"use client";

import { ArrowUpRight, HeartPulse, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { hospitalInfo } from "@/data/hospitalData";

interface SiteHeaderProps {
  onBook: () => void;
}

const links = [
  { label: "Services", href: "#services" },
  { label: "Our profile", href: "#profile" },
  { label: "About us", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader({ onBook }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="hidden bg-[#173b3b] text-white/85 md:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-xs lg:px-8">
          <a href="https://maps.google.com/?q=PNB+Bank+Service+Road+Indore" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-teal-200">
            <MapPin size={14} aria-hidden="true" /> {hospitalInfo.location}
          </a>
          <div className="flex items-center gap-5">
            <a href={`tel:${hospitalInfo.phoneLink}`} className="inline-flex items-center gap-2 hover:text-teal-200">
              <Phone size={14} aria-hidden="true" /> {hospitalInfo.phone}
            </a>
            <a href={hospitalInfo.whatsapp} target="_blank" rel="noreferrer" className="hover:text-teal-200">WhatsApp</a>
            <a href={`mailto:${hospitalInfo.email}`} className="hover:text-teal-200">{hospitalInfo.email}</a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-teal-900/5 bg-white/95 backdrop-blur md:top-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
          <a href="#" className="focus-ring flex shrink-0 items-center gap-2.5 rounded-lg" aria-label="The Medinova Retreat home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
              <HeartPulse size={23} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-lg font-bold leading-tight tracking-tight text-ink sm:text-xl">
              The Medinova
              <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Retreat · Indore</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="focus-ring whitespace-nowrap rounded text-xs font-semibold text-ink/75 transition hover:text-teal-700">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a href={`tel:${hospitalInfo.phoneLink}`} className="hidden whitespace-nowrap text-right lg:block xl:hidden">
              <span className="block text-[11px] text-muted">Call the retreat</span>
              <span className="text-sm font-bold text-ink">{hospitalInfo.phone}</span>
            </a>
            <button
              type="button"
              onClick={onBook}
              className="focus-ring hidden items-center gap-2 whitespace-nowrap rounded-full bg-teal-600 px-4 py-3 text-xs font-semibold text-white transition hover:bg-teal-700 sm:flex"
            >
              Book an appointment <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-ink xl:hidden"
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 z-40 border-t border-teal-900/10 bg-white p-4 shadow-soft xl:hidden">
            <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu} className="focus-ring rounded-xl px-4 py-3 text-sm font-medium text-ink hover:bg-teal-50">
                  {link.label}
                </a>
              ))}
              <button type="button" onClick={() => { closeMenu(); onBook(); }} className="mt-1 rounded-xl bg-teal-600 px-4 py-3 text-left text-sm font-semibold text-white sm:col-span-2">
                Book an appointment
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
