"use client";
import { useState } from "react";

const PORTAL = "https://portal.futes.edu.ng/foundation/";
// Set this to the portal's sign-in endpoint once the portal team provides it.
// While empty, the fields stay disabled so nobody types a password into a form that goes nowhere.
const ACTION = "";
const input = "min-h-12 w-full rounded border border-neutral-400 bg-white px-3 disabled:bg-neutral-100";

export default function FoundationSignIn({
  title = "Returning applicants",
  idLabel = "Application ID",
  idName = "applicationId",
  portal = PORTAL,
  subtitle = "Sign in to continue your application.",
  signUp = "New applicant? Create an account",
}: { subtitle?: string; signUp?: string;  title?: string; idLabel?: string; idName?: string; portal?: string }) {
  const [show, setShow] = useState(false);
  const connected = ACTION !== "";
  return (
    <div className="w-full max-w-md">
      <h2 className="font-display text-4xl text-green">{title}</h2>
      <p className="mt-2">{subtitle}</p>
      {!connected && (
        <div className="mt-6 border-l-4 border-orange bg-paper p-4">
          <p>Sign-in happens on the university portal for now.</p>
          <a href={portal} className="btn mt-3 bg-green text-white">Sign in on the portal</a>
        </div>
      )}
      <form action={ACTION || undefined} method="post" className="mt-6">
        <fieldset disabled={!connected} className="space-y-5">
          <label className="block font-bold">{idLabel}
            <input name={idName} autoComplete="username" required className={`${input} mt-1 font-normal`} />
          </label>
          <div>
            <label htmlFor="password" className="font-bold">Password</label>
            <div className="mt-1 flex gap-2">
              <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required className={input} />
              <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="btn cursor-pointer border border-green text-green">{show ? "Hide" : "Show"}</button>
            </div>
          </div>
          <button className="btn w-full justify-center bg-green text-white disabled:opacity-50">Sign in</button>
        </fieldset>
      </form>
      <ul className="mt-6 divide-y border-y">
        <li><a href={portal} className="flex min-h-12 items-center underline">Forgot your sign-in details?</a></li>
        <li><a href={portal} className="flex min-h-12 items-center underline">{signUp}</a></li>
        <li><a href="https://portal.futes.edu.ng/" className="flex min-h-12 items-center underline">Portal home</a></li>
      </ul>
    </div>
  );
}
