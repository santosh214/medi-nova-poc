import { ArrowUpRight } from "lucide-react";
import { conditions } from "@/data/hospitalData";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-[#173b3b] py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">A broad spectrum of care</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">About Us</h2>
            <p className="mt-5 leading-7 text-white/75">
              Medinova provides integrated healthcare and rehabilitation through a multidisciplinary approach. The conditions listed reflect the scope described on the original Medinova website.
            </p>
            <a href="https://medinova.in/about.html" className="focus-ring mt-7 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-teal-200 hover:text-white">
              Read more <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-wrap content-start gap-2.5" aria-label="Conditions listed by Medinova">
            {conditions.map((condition) => (
              <span key={condition} className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm text-white/85">
                {condition}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-5 text-white/55">
          This list reflects conditions named on Medinova’s source website and is not medical advice. Please contact the centre to confirm current services and suitability.
        </p>
      </div>
    </section>
  );
}
