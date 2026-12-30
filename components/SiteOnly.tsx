"use client";
import { usePathname } from "next/navigation";

// The portal dashboards have their own navigation, so the public header and footer step aside.
export default function SiteOnly({ children }: { children: React.ReactNode }) {
  return /^\/portal\/(dashboard|student-dashboard)/.test(usePathname()) ? null : children;
}
