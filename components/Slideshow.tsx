"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = ["Welcome to FUTES-IYIN", "Proposed university main gate", "Aerial view of academic buildings", "University clinic"];

export default function Slideshow() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState<number[]>([0]);
  useEffect(() => setSeen((s) => (s.includes(i) ? s : [...s, i])), [i]);
  const go = (n: number) => setI((n + SLIDES.length) % SLIDES.length);
  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % SLIDES.length), 5000);
    return () => clearTimeout(t);
  }, [i, playing]);
  return (
    <section aria-roledescription="carousel" aria-label="Campus" className="bg-deep">
      <div className="relative mx-auto aspect-[1884/757] max-w-[1884px]">
        {SLIDES.map((alt, n) => (
          (n === i || seen.includes(n)) && <Image key={alt} src={`/slides/slide-${n + 1}.jpg`} alt={alt} fill priority={n === 0} sizes="(min-width: 1884px) 1884px, 100vw" quality={70} aria-hidden={n !== i} className={`object-cover transition-opacity duration-300 ${n === i ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-2 py-3 text-white">
        <div className="flex gap-2">
          {SLIDES.map((s, n) => (
            <button key={s} aria-label={`Slide ${n + 1}`} aria-current={n === i} onClick={() => go(n)} className="grid size-11 cursor-pointer place-items-center">
              <span className={`h-2 rounded ${n === i ? "w-8 bg-orange" : "w-4 bg-white/60"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button className="btn cursor-pointer border border-white/40" onClick={() => go(i - 1)}>Previous</button>
          <button className="btn cursor-pointer border border-white/40" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
          <button className="btn cursor-pointer border border-white/40" onClick={() => go(i + 1)}>Next</button>
        </div>
      </div>
    </section>
  );
}
