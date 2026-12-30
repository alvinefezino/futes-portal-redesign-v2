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
  heading: Heading = "h2",
  demo,
}: { subtitle?: string; signUp?: string;  title?: string; heading?: "h1" | "h2"; demo?: string; idLabel?: string; idName?: string; portal?: string }) {
  const [show, setShow] = useState(false);
  const connected = ACTION !== "";
  return (
    <div className="w-full max-w-md">
      <Heading className="font-display text-4xl text-green">{title}</Heading>
      <p className="mt-2">{subtitle}</p>
      {demo && !connected && (
        <form action={demo} className="mt-6 space-y-4 border-l-4 border-orange bg-paper p-4">
          <p className="font-bold">Demo login with a made-up student</p>
          <label className="block">{idLabel}<input readOnly value="DEMO-0001" className={`${input} mt-1`} /></label>
          <label className="block">Password<input readOnly type="password" value="demo-only" className={`${input} mt-1`} /></label>
          <button className="btn w-full cursor-pointer justify-center bg-green text-white">Sign in to the demo</button>
        </form>
      )}
      {!demo && <form action={ACTION || undefined} method="post" className="mt-6">
        <fieldset disabled={!connected} className="space-y-5">
          <label className="block font-bold">{idLabel}
            <input name={idName} autoComplete="username" required className={`${input} mt-1 font-normal`} />
          </label>
          <div>
            <label htmlFor="password" className="font-bold">Password</label>
            <div className="mt-1 flex gap-2">
              <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required className={`${input} min-w-0`} />
              <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="btn cursor-pointer border border-green text-green">{show ? "Hide" : "Show"}</button>
            </div>
          </div>
          {connected && <button className="btn w-full justify-center bg-green text-white">Sign in</button>}
        </fieldset>
      </form>}
      {!connected && (
        <>
          <a href={portal} className="btn mt-5 w-full justify-center bg-green text-white">Sign in on the university portal</a>
          {!demo && <p className="mt-2 text-sm">The boxes above are switched off until this site is connected to the portal.</p>}
        </>
      )}
      <ul className="mt-6 divide-y divide-neutral-200 border-t border-neutral-200">
        <li><a href={portal} className="flex min-h-12 items-center underline">Forgot password?</a></li>
        <li><a href={portal} className="flex min-h-12 items-center underline">{signUp}</a></li>
      </ul>
    </div>
  );
}
