"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOGO, NAV } from "./data";

const Chevron = ({ up }: { up: boolean }) => (
  <svg aria-hidden viewBox="0 0 12 12" className={`size-3 transition-transform duration-200 ${up ? "rotate-180" : ""}`}><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
);
const item = "flex min-h-11 cursor-pointer items-center gap-2 rounded px-3 font-semibold hover:bg-paper hover:text-green";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const close = () => { setOpen(null); setMenu(false); };
  useEffect(close, [path]);

  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const scroll = () => {
      const y = window.scrollY;
      if (y < 120) setHidden(false);
      else if (Math.abs(y - last) < 8) return;
      else setHidden(y > last);
      last = y;
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const away = hidden && !menu && !open;

  return (
    <header
      className={`sticky top-0 z-40 border-b border-neutral-200 bg-white transition-[opacity,translate] duration-300 has-focus-visible:pointer-events-auto has-focus-visible:translate-y-0 has-focus-visible:opacity-100 ${away ? "pointer-events-none -translate-y-full opacity-0" : ""}`}
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
    >
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/"><Image src={LOGO} alt="FUTES-IYIN home" width={310} height={77} priority className="h-12 w-auto xl:h-14" /></Link>
        <button type="button" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} onClick={() => setMenu(!menu)} className="grid size-11 cursor-pointer place-items-center rounded text-green lg:hidden">
          <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2"><path d={menu ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} /></svg>
        </button>

        <nav aria-label="Main" className={`${menu ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[75vh] flex-col overflow-y-auto border-b bg-white p-4 shadow-lg lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none`}>
          <Link href="/" onClick={close} aria-current={path === "/" ? "page" : undefined} className={`${item} ${path === "/" ? "text-green underline decoration-orange decoration-4 underline-offset-8" : ""}`}>Home</Link>
          {NAV.map((g) => {
            const isOpen = open === g.label;
            const active = g.links.some(([, h]) => h === path);
            const wide = g.links.length > 4;
            return (
              <div key={g.label} className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(g.label)} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen && menu ? null : g.label)} className={`${item} w-full justify-between ${active ? "text-green underline decoration-orange decoration-4 underline-offset-8" : ""}`}>
                  {g.label}<Chevron up={isOpen} />
                </button>
                {isOpen && (
                  <div className={`lg:absolute lg:top-full lg:pt-2 ${wide ? "lg:left-1/2 lg:w-[34rem] lg:-translate-x-1/2" : "lg:left-0 lg:w-72"}`}>
                    <ul className={`grid gap-1 rounded-lg bg-paper p-2 lg:border lg:border-t-4 lg:border-t-green lg:bg-white lg:shadow-lg ${wide ? "sm:grid-cols-2" : ""}`}>
                      {g.links.map(([label, href]) => (
                        <li key={label}>
                          <Link href={href} onClick={close} aria-current={href === path ? "page" : undefined} className={`flex min-h-11 items-center rounded px-3 hover:bg-green hover:text-white ${href === path ? "border-l-4 border-orange font-bold" : ""}`}>{label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
          <a href="https://recruitment.futes.edu.ng" className={item}>Vacancies</a>
          <a href="https://portal.futes.edu.ng/" className="btn mt-2 justify-center bg-green text-white lg:ml-3 lg:mt-0">Apply now</a>
        </nav>
      </div>
    </header>
  );
}
