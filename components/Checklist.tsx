"use client";
import { useState } from "react";

const link = "font-bold text-green underline";
const Warning = ({ children }: { children: React.ReactNode }) => <strong className="mt-2 block font-bold text-red-700">{children}</strong>;

const STEPS: { title: string; body: React.ReactNode }[] = [
  { title: "Eligibility and first choice", body: <>UTME candidates who made <b>FUTES</b> their FIRST Choice of Institution and scored <b>160</b> and above in the <b>2026 UTME</b> are eligible for the <b>2026/2027 POST UTME Screening Exercise</b>. In addition, candidates who chose <b>FUTES</b> as Second choice or did not choose it at all are advised to do a <b>Change of Institution</b> to <b>FUTES</b> as FIRST Choice on JAMB CAPS.</> },
  { title: "O’Level requirements", body: <>Candidates must possess five (5) ‘O’ Level credit passes in relevant subjects including Mathematics and English Language at not more than two (2) sittings. However, some programmes may also have specific requirements. Please visit the <a className={link} href="/admissions/regular-programs">University website</a> for more details.</> },
  { title: "Email address", body: <>A <b>valid email address</b> is required to sign up for the activation token. If you don’t have a valid email address or can’t remember the password to your email account, please create a new one with either <a className={link} href="https://mail.google.com">GMail</a> or <a className={link} href="https://mail.yahoo.com">Yahoo</a> for FREE!</> },
  { title: "Account activation", body: <>After Sign Up, an activation link will be sent to the supplied email address. You may be required to log in to your email account and activate your account before you can proceed. Please check your SPAM folder if you do not receive the confirmation email in your Inbox.<Warning>UNACTIVATED ACCOUNTS ARE AUTOMATICALLY DELETED AFTER 48 HOURS!</Warning></> },
  { title: "Forms and passport photograph", body: <>Check and fill out your information meticulously and correctly in the subsequent forms presented and submit as appropriate. You will be required to upload a passport photograph image of yourself which should not be more than <b>100 Kilobyte (Kb)</b> in size.<Warning>NOTE: You cannot change the uploaded passport photograph throughout your stay in the University.</Warning></> },
  { title: "Your responsibility", body: <>You are liable for any incorrect or incomplete information submitted during the registration.</> },
];

export default function Checklist() {
  const [done, setDone] = useState<number[]>([]);
  return (
    <div>
      <h2 className="font-display text-4xl text-green">Registration instructions</h2>
      <p role="status" className="mt-2">{done.length} of {STEPS.length} ticked</p>
      <div aria-hidden className="mt-2 h-2 overflow-hidden rounded bg-neutral-200">
        <div className="h-full origin-left bg-green transition-transform duration-200" style={{ transform: `scaleX(${done.length / STEPS.length})` }} />
      </div>
      <ol className="mt-6 space-y-3">
        {STEPS.map(({ title, body }, i) => (
          <li key={title} className={`border-l-8 p-4 ${done.includes(i) ? "border-green bg-white" : "border-orange bg-paper"}`}>
            <label className="flex min-h-11 cursor-pointer items-center gap-4 text-lg font-bold">
              <input type="checkbox" className="size-6 shrink-0 accent-green" checked={done.includes(i)} onChange={() => setDone((d) => (d.includes(i) ? d.filter((n) => n !== i) : [...d, i]))} />
              {i + 1}. {title}
            </label>
            <div className="mt-1 pl-10 leading-7">{body}</div>
          </li>
        ))}
      </ol>
      <p className="mt-6">If you run into any hitch while completing your form or any other portal-related issues, <a className={link} href="mailto:portal.support@futes.edu.ng">contact the Support Centre</a>.</p>
    </div>
  );
}
