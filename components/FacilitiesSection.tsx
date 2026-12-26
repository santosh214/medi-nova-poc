import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { facilities, profile } from "@/data/hospitalData";

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">A space for restoration</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Our Facilities</h2>
          <p className="mt-4 leading-7 text-muted">{profile.facilitiesPhilosophy}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => (
            <a key={facility.name} href="https://medinova.in/services.html#folio" className="focus-ring group relative isolate min-h-72 overflow-hidden rounded-2xl bg-ink">
              <Image src={facility.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#102d2e]/85 via-[#102d2e]/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                <span className="text-xl font-bold">{facility.name}</span>
                <ArrowUpRight size={20} className="mb-1 shrink-0 text-teal-200" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
        <div className="mt-9 text-center">
          <a href="https://medinova.in/services.html#folio" className="focus-ring inline-flex items-center gap-2 rounded-full border border-teal-700/20 px-5 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white">
            View all facilities <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
