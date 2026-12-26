import { ArrowUpRight, Play } from "lucide-react";
import { videos } from "@/data/hospitalData";

export default function VideosSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">Take a closer look</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Stories from Medinova</h2>
          </div>
          <a href="https://www.youtube.com/@themedinovaretreatindore7747" target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 self-start rounded-lg text-sm font-semibold text-teal-700 hover:text-teal-600 sm:self-auto">
            Visit our YouTube channel <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video, index) => (
            <a key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer" aria-label={`Watch Medinova video ${index + 1} on YouTube`} className="focus-ring group relative aspect-video overflow-hidden rounded-2xl bg-[#173b3b]">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                style={{ backgroundImage: `url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)` }}
                aria-hidden="true"
              />
              <span className="absolute inset-0 bg-[#102d2e]/20 transition group-hover:bg-[#102d2e]/5" />
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-teal-700 shadow-lg transition group-hover:scale-110">
                <Play size={18} fill="currentColor" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
