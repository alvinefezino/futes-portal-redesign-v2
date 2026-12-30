"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { LOGO } from "./data";

// Shown only while <html> has the "slow" class. The first page load is timed by the script in app/layout.tsx;
// this component times link clicks.
export default function Loader() {
  const path = usePathname();
  const done = useRef(() => {});

  useEffect(() => {
    let wait = 0, limit = 0;
    const html = document.documentElement;
    const stop = () => { clearTimeout(wait); clearTimeout(limit); html.classList.remove("slow"); };
    done.current = stop;
    const click = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !a.protocol.startsWith("http") || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.href.includes("download")) return;
      if (a.origin === location.origin && a.pathname === location.pathname && a.search === location.search) return;
      stop();
      wait = window.setTimeout(() => html.classList.add("slow"), 500);
      limit = window.setTimeout(stop, 20000);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && stop();
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key);
    window.addEventListener("pageshow", stop);
    return () => {
      stop();
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key);
      window.removeEventListener("pageshow", stop);
    };
  }, []);

  useEffect(() => done.current(), [path]);

  return (
    <div role="status" className="loader fixed inset-0 z-50 place-content-center justify-items-center gap-6 bg-white">
      <Image src={LOGO} alt="" width={310} height={77} priority className="h-auto w-72" />
      <div className="h-2 w-64 overflow-hidden rounded bg-neutral-200">
        <div className="loader-bar h-full w-1/2 bg-green" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
