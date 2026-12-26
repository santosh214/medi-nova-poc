import { ArrowUpRight, Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-24 bg-[#f7fbfa] py-20">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-600 shadow-sm">
          <Quote size={22} aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">Patient stories</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Testimonials</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
          Explore patient testimonials and experiences shared by The Medinova Retreat.
        </p>
        <a href="https://medinova.in/testimonials.html" className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700">
          View testimonials <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
