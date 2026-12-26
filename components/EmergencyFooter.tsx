"use client";

import { ArrowUpRight, HeartPulse, Mail, MapPin, Phone, Send } from "lucide-react";
import type { FormEvent } from "react";
import { hospitalInfo, profile } from "@/data/hospitalData";

export default function EmergencyFooter() {
  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const message = String(formData.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\nMobile: ${phone}\n\n${message}`;
    window.location.href = `mailto:${hospitalInfo.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <section className="bg-teal-50 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">Here when you need us</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">A holistic approach to wellbeing.</h2>
            <p className="mt-3 leading-7 text-muted">{profile.whatsNew}</p>
          </div>
          <a href="https://medinova.in/about.html" className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-teal-700 shadow-sm transition hover:bg-teal-600 hover:text-white">
            Read more <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer id="contact" className="scroll-mt-24 bg-[#102d2e] text-white/75">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1.2fr_0.8fr] lg:px-8">
          <div>
            <a href="#" className="focus-ring inline-flex items-center gap-2 rounded-lg text-xl font-bold text-white" aria-label="The Medinova Retreat home">
              <HeartPulse className="text-teal-300" size={24} aria-hidden="true" /> The Medinova Retreat
            </a>
            <h2 className="mt-8 font-semibold text-white">What’s New</h2>
            <p className="mt-3 text-sm leading-6">{profile.whatsNew}</p>
            <a href="https://medinova.in/about.html" className="focus-ring mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-200 hover:text-white">
              Read more <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="font-semibold text-white">Contact Us</h2>
            <a href="https://maps.google.com/?q=PNB+Bank+Service+Road+Indore" target="_blank" rel="noreferrer" className="mt-4 flex items-start gap-2 text-sm leading-6 hover:text-teal-200">
              <MapPin className="mt-1 shrink-0 text-teal-300" size={17} aria-hidden="true" />
              {hospitalInfo.location}
            </a>
            <div className="mt-4 space-y-3">
              <a href={`tel:${hospitalInfo.phoneLink}`} className="flex items-center gap-2 text-sm hover:text-teal-200">
                <Phone size={15} className="text-teal-300" aria-hidden="true" /> {hospitalInfo.phone}
              </a>
              {hospitalInfo.additionalPhones.map((phone) => (
                <a key={phone.link} href={`tel:${phone.link}`} className="flex items-center gap-2 text-sm hover:text-teal-200">
                  <Phone size={15} className="text-teal-300" aria-hidden="true" /> {phone.label}
                </a>
              ))}
              <a href={`mailto:${hospitalInfo.email}`} className="flex items-center gap-2 break-all text-sm hover:text-teal-200">
                <Mail size={15} className="shrink-0 text-teal-300" aria-hidden="true" /> {hospitalInfo.email}
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-white">Get In Touch</h2>
            <form onSubmit={openEmailDraft} className="mt-4 space-y-3">
              <label className="sr-only" htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" required minLength={2} placeholder="Name" autoComplete="name" className="focus-ring w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-white/50" />
              <label className="sr-only" htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" required placeholder="Email" autoComplete="email" className="focus-ring w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-white/50" />
              <label className="sr-only" htmlFor="contact-phone">Mobile number</label>
              <input id="contact-phone" name="phone" type="tel" inputMode="tel" placeholder="Mobile No" autoComplete="tel" className="focus-ring w-full rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-white/50" />
              <label className="sr-only" htmlFor="contact-message">Write your query</label>
              <textarea id="contact-message" name="message" required rows={3} placeholder="Write Your Query" className="focus-ring w-full resize-y rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-white/50" />
              <button type="submit" className="focus-ring inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
                Prepare email <Send size={14} aria-hidden="true" />
              </button>
              <p className="text-xs leading-5 text-white/50">Your default email app will open with your message addressed to Medinova.</p>
            </form>
          </div>

          <div>
            <h2 className="font-semibold text-white">Stay Connected</h2>
            <p className="mt-3 text-sm leading-6">Follow The Medinova Retreat for news and updates.</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm">
              <a href={hospitalInfo.facebook} target="_blank" rel="noreferrer" className="hover:text-teal-200">Facebook <ArrowUpRight size={13} className="inline" aria-hidden="true" /></a>
              <a href={hospitalInfo.instagram} target="_blank" rel="noreferrer" className="hover:text-teal-200">Instagram <ArrowUpRight size={13} className="inline" aria-hidden="true" /></a>
              <a href={hospitalInfo.youtube} target="_blank" rel="noreferrer" className="hover:text-teal-200">YouTube <ArrowUpRight size={13} className="inline" aria-hidden="true" /></a>
              <a href={hospitalInfo.whatsapp} target="_blank" rel="noreferrer" className="hover:text-teal-200">WhatsApp <ArrowUpRight size={13} className="inline" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <span>© {new Date().getFullYear()} The Medinova Retreat. All rights reserved.</span>
            <a href="http://www.foursguru.com" target="_blank" rel="noreferrer" className="hover:text-teal-200">Website maintained by Foursguru</a>
          </div>
        </div>
      </footer>
    </>
  );
}
