import type { Metadata } from "next";
import FoundationSignIn from "@/components/FoundationSignIn";

export const metadata: Metadata = { title: "Student Login | FUTES-IYIN" };

const TASKS = [["School fees", "Pay fees and related charges."], ["Course registration", "Register your courses."], ["Forms", "Download the documents you need."]];

export default function StudentLogin() {
  return (
    <main className="bg-green">
      <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
        <div className="text-white">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / <a href="/portal" className="underline">EduPortal</a> / <span aria-current="page">Students</span></nav>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">Welcome back</h1>
          <p className="mt-4 text-xl">Everything for your semester in one place.</p>
          <dl className="mt-10 hidden divide-y divide-white/30 border-y border-white/30 lg:block">
            {TASKS.map(([t, d]) => <div key={t} className="py-4"><dt className="font-display text-2xl">{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>

        {/* styled as a student ID card */}
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="bg-orange px-6 pb-5 pt-3 text-neutral-950">
            <div aria-hidden className="mx-auto h-3 w-20 rounded-full bg-green" />
            <p className="mt-4 font-display text-2xl">FUTES-IYIN Student Pass</p>
          </div>
          <div className="p-6">
            <FoundationSignIn title="Log in to your account" subtitle="Use your matric number or JAMB registration number." idLabel="Matric Number or JAMB Registration No." idName="username" signUp="Don’t have an account? Sign up" portal="https://portal.futes.edu.ng/" />
          </div>
        </div>
      </div>
    </main>
  );
}
