import { NAV, SITE } from "./data";

export default function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="bg-orange text-neutral-950">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="font-display text-3xl">Admissions are open for 2026/2027</p>
          <a href="https://portal.futes.edu.ng/" className="btn bg-deep text-white">Start your application</a>
        </div>
      </div>
      <div className="wrap grid gap-10 py-14 md:grid-cols-[2fr_3fr]">
        <div>
          <p className="font-display text-4xl">FUTES-IYIN</p>
          <p className="mt-2 text-orange">Innovation for Sustainable Future</p>
          <address className="mt-6 not-italic leading-7">PMB 001, Iyin-Ekiti, Ekiti State, Nigeria<br /><a className="underline" href="mailto:info@futes.edu.ng">info@futes.edu.ng</a></address>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {NAV.filter((g) => g.label !== "Administration").map((g) => (
            <div key={g.label}>
              <h2 className="border-b border-white/25 pb-2 font-bold">{g.label}</h2>
              <ul>{g.links.map(([l, h]) => <li key={l}><a href={h} className="flex min-h-11 items-center hover:underline">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <p className="wrap border-t border-white/20 py-5 text-sm">© {new Date().getFullYear()} <a href={SITE}>Federal University of Technology and Environmental Sciences, Iyin-Ekiti</a></p>
    </footer>
  );
}
