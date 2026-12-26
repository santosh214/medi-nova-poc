"use client";

import Image from "next/image";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { services } from "@/data/hospitalData";
import type { ServiceName } from "@/data/hospitalData";

interface ServicesSectionProps {
  searchTerm: string;
  activeService: ServiceName | "All";
  onFilter: (service: ServiceName | "All") => void;
  onBook: (service: ServiceName) => void;
}

export default function ServicesSection({ searchTerm, activeService, onFilter, onBook }: ServicesSectionProps) {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredServices = services.filter((service) => {
    const matchesService = activeService === "All" || service.name === activeService;
    const matchesSearch = !normalizedSearch || `${service.name} ${service.description}`.toLowerCase().includes(normalizedSearch);
    return matchesService && matchesSearch;
  });

  return (
    <section id="services" className="scroll-mt-24 bg-[#f7fbfa] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">Wellness, your way</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Our Services</h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted">Explore the therapies and treatments offered at The Medinova Retreat.</p>
          </div>
          <a href="https://medinova.in/services.html" className="focus-ring inline-flex items-center gap-2 self-start rounded-lg text-sm font-semibold text-teal-700 hover:text-teal-600 md:self-auto">
            View all services <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="mb-7 max-w-full overflow-x-auto pb-1">
          <div className="flex min-w-max gap-2" role="group" aria-label="Filter services">
            <button type="button" onClick={() => onFilter("All")} aria-pressed={activeService === "All"} className={`focus-ring rounded-full px-4 py-2.5 text-sm font-semibold transition ${activeService === "All" ? "bg-teal-600 text-white" : "bg-white text-ink hover:bg-teal-100"}`}>
              All services
            </button>
            {services.map(({ name }) => (
              <button type="button" key={name} onClick={() => onFilter(name)} aria-pressed={activeService === name} className={`focus-ring rounded-full px-4 py-2.5 text-sm font-semibold transition ${activeService === name ? "bg-teal-600 text-white" : "bg-white text-ink hover:bg-teal-100"}`}>
                {name}
              </button>
            ))}
          </div>
        </div>

        {searchTerm && <p className="mb-5 text-sm text-muted" role="status">Showing matches for “{searchTerm}”</p>}
        {filteredServices.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, index) => (
              <article key={service.name} className="group overflow-hidden rounded-2xl border border-teal-900/5 bg-white shadow-[0_6px_25px_rgba(27,73,69,0.04)] transition hover:-translate-y-1 hover:shadow-soft">
                <a href="https://medinova.in/services.html" aria-label={`Learn more about ${service.name}`} className="focus-ring relative block h-56 overflow-hidden bg-teal-50">
                  <Image src={service.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-sm">0{index + 1}</span>
                </a>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-ink">{service.name}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{service.description}</p>
                  <button type="button" onClick={() => onBook(service.name)} className="focus-ring mt-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-teal-700 hover:text-teal-600">
                    Request an appointment <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-teal-900/20 bg-white px-6 py-12 text-center">
            <Search className="mx-auto text-teal-600" size={28} aria-hidden="true" />
            <p className="mt-3 font-semibold text-ink">No matching services found</p>
            <p className="mt-1 text-sm text-muted">Try another treatment or choose a different service.</p>
            <button type="button" onClick={() => onFilter("All")} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-teal-700 underline underline-offset-4">
              <Sparkles size={15} aria-hidden="true" /> Show all services
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
