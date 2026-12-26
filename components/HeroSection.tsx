"use client";

import { ArrowRight, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { services } from "@/data/hospitalData";
import type { ServiceName } from "@/data/hospitalData";

interface HeroSectionProps {
  onBook: () => void;
  onSearch: (query: string, service: ServiceName | "All") => void;
}

export default function HeroSection({ onBook, onSearch }: HeroSectionProps) {
  const [query, setQuery] = useState("");
  const [service, setService] = useState<ServiceName | "All">("All");

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query, service);
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="hero-photo relative overflow-hidden">
      <div className="absolute inset-0 bg-[#173b3b]/20" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[630px] max-w-7xl items-center px-5 py-20 lg:min-h-[680px] lg:px-8">
        <div className="max-w-3xl text-white">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-teal-300" />
            A holistic retreat in the heart of Indore
          </div>
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Welcome to <span className="text-teal-200">The Medinova Retreat.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
            {`The Medinova Retreat is a trusted name in the treatment and rehabilitation of bones and joints.`}
          </p>

          <form onSubmit={submitSearch} className="mt-9 flex max-w-3xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-soft sm:flex-row">
            <label className="flex min-w-0 flex-1 items-center gap-3 px-3">
              <Search size={20} className="shrink-0 text-teal-600" aria-hidden="true" />
              <span className="sr-only">Search treatments and services</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a therapy or treatment"
                className="min-w-0 flex-1 py-3 text-sm text-ink outline-none placeholder:text-muted"
              />
            </label>
            <label className="flex items-center gap-2 border-t border-teal-900/10 px-3 sm:border-l sm:border-t-0">
              <Sparkles size={18} className="shrink-0 text-teal-600" aria-hidden="true" />
              <span className="sr-only">Choose a service</span>
              <select
                value={service}
                onChange={(event) => setService(event.target.value as ServiceName | "All")}
                className="w-full cursor-pointer bg-transparent py-3 text-sm text-ink outline-none sm:w-48"
              >
                <option value="All">All services</option>
                {services.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
              </select>
            </label>
            <button type="submit" className="focus-ring flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-700">
              Explore services <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button type="button" onClick={onBook} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink">
              Book an appointment <ArrowRight size={16} aria-hidden="true" />
            </button>
            <p className="text-sm text-white/85">
              <span className="font-semibold text-white">Medi Slim</span> · Weight loss, inch loss, figure correction
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
