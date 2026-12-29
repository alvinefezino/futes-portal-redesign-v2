import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import FoundationSignIn from "@/components/FoundationSignIn";

export const metadata: Metadata = { title: "Post-UTME Admissions | FUTES-IYIN" };

const APPLY = "https://portal.futes.edu.ng/apply";
const KEY = [["160+", "2026 UTME score"], ["5", "O’Level credits"], ["100 KB", "Passport photo limit"], ["48 hrs", "To activate your account"]];

export default function PortalAdmissions() {
  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap py-12">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / <a href="/portal" className="underline">EduPortal</a> / <span aria-current="page">Admissions</span></nav>
          <h1 className="mt-4 font-display text-4xl md:text-6xl">2026/2027 Post-UTME screening</h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={APPLY} className="btn bg-orange text-neutral-950">Create an account</a>
            <a href="#sign-in" className="btn border border-white">I already have one</a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-white/25 lg:grid-cols-4">
            {KEY.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse bg-deep py-4 pr-4"><dt>{label}</dt><dd className="font-display text-4xl text-orange">{value}</dd></div>
            ))}
          </dl>
        </div>
      </header>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[3fr_2fr]">
        <Checklist />
        <div id="sign-in" className="scroll-mt-6 border-t-8 border-green bg-white p-6 shadow-lg lg:sticky lg:top-6 lg:self-start">
          <FoundationSignIn title="Returning applicants" idLabel="JAMB Registration No." idName="jambRegNo" portal={APPLY} />
        </div>
      </div>

      <div className="border-t-4 border-orange bg-paper py-8">
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <p className="font-bold">Stuck on your form?</p>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:portal.support@futes.edu.ng" className="btn bg-green text-white">Email support</a>
            <a href="https://wa.me/2347033281680" className="btn border-2 border-green text-green">WhatsApp 07033281680</a>
          </div>
        </div>
      </div>
    </main>
  );
}
