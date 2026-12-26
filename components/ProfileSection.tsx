import { ArrowUpRight, HeartHandshake, Sparkles } from "lucide-react";
import { profile } from "@/data/hospitalData";

export default function ProfileSection() {
  return (
    <section id="profile" className="scroll-mt-24 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20 lg:px-8">
        <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-teal-50">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center" role="img" aria-label="A calm, light-filled wellness space" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#173b3b]/75 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/15 p-5 text-white backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-100">Established in Indore</p>
            <p className="mt-2 text-3xl font-bold">1997</p>
            <p className="mt-1 text-sm text-white/85">A multidisciplinary approach to care and rehabilitation.</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">Our story</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Medi Nova Profile</h2>
          <p className="mt-6 text-lg leading-8 text-ink/85">{profile.introduction}</p>
          <p className="mt-4 leading-7 text-muted">{profile.history}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800">
              <HeartHandshake size={16} aria-hidden="true" /> Integrated care
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800">
              <Sparkles size={16} aria-hidden="true" /> Holistic approach
            </span>
          </div>
          <a href="https://medinova.in/about.html" className="focus-ring mt-8 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-teal-700 hover:text-teal-600">
            Read more about Medinova <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
