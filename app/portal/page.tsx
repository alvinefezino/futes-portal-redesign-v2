import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "UG EduPortal | FUTES-IYIN" };

const MODULES = [
  { title: "Admissions", who: "New and existing applicants", text: "Submit a new application or track one you have started.", img: "admissions", href: "/portal/admissions", cta: "Go to Admissions" },
  { title: "Regular Students", who: "Admitted and regular students", text: "Pay school fees, register courses and download your forms.", img: "students", href: "/portal/students", cta: "Go to Students" },
];
const PHONES = ["07033281680", "08023628913"];

export default function Portal() {
  return (
    <main className="bg-deep text-white">
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[18rem_1fr] lg:py-16">
        <div className="flex flex-col">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / <span aria-current="page">UG EduPortal</span></nav>
          <h1 className="mt-4 font-display text-5xl">Who are you today?</h1>
          <p className="mt-4 text-lg">FUTES UG EduPortal. Pick one to continue.</p>
          <div className="mt-8 border-t border-white/30 pt-6 lg:mt-auto">
            <h2 className="font-bold text-orange">Portal Support Centre</h2>
            <a href="mailto:portal.support@futes.edu.ng" className="flex min-h-11 items-center break-all underline">portal.support@futes.edu.ng</a>
            {PHONES.map((n) => <a key={n} href={`https://wa.me/234${n.slice(1)}`} className="flex min-h-11 items-center underline">WhatsApp {n}</a>)}
          </div>
        </div>

        <ul className="grid gap-4 md:flex md:h-[34rem]">
          {MODULES.map((m, i) => (
            <li key={m.title} className="flex md:flex-1 md:transition-[flex-grow] md:duration-300 md:hover:grow-[1.6] md:focus-within:grow-[1.6]">
              <a href={m.href} className="group flex w-full flex-col bg-white text-neutral-900">
                <span className="relative block h-56 md:h-auto md:flex-1">
                  <Image src={`/portal/${m.img}.jpg`} alt="" fill priority={i === 0} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
                </span>
                <span className="block border-t-8 border-orange p-6">
                  <span className="block font-bold text-ink">{m.who}</span>
                  <span className="mt-1 block font-display text-3xl text-green">{m.title}</span>
                  <span className="mt-2 block">{m.text}</span>
                  <span className="btn mt-4 bg-green text-white group-hover:bg-deep">{m.cta}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
