"use client";
import { useState } from "react";
import { FACULTIES } from "./programmes";

export default function ProgrammeFinder() {
  const [query, setQuery] = useState("");
  const [faculty, setFaculty] = useState("");
  const [score, setScore] = useState("");
  const results = FACULTIES.filter((f) => !faculty || f.name === faculty)
    .map((f) => ({
      ...f,
      programmes: f.programmes
        .filter(([name, cut]) => name.toLowerCase().includes(query.trim().toLowerCase()) && (!score || Number(score) >= cut))
        .sort(([a], [b]) => a.localeCompare(b)),
    }))
    .filter((f) => f.programmes.length);
  const count = results.reduce((n, f) => n + f.programmes.length, 0);
  const field = "mt-1 min-h-11 w-full rounded border border-neutral-400 bg-white px-3";

  return (
    <div>
      <div className="grid gap-4 bg-paper p-5 md:grid-cols-3">
        <label className="font-bold">Programme name
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={`${field} font-normal`} />
        </label>
        <label className="font-bold">Faculty
          <select value={faculty} onChange={(e) => setFaculty(e.target.value)} className={`${field} font-normal`}>
            <option value="">All faculties</option>
            {FACULTIES.map((f) => <option key={f.name}>{f.name}</option>)}
          </select>
        </label>
        <label className="font-bold">Your UTME score
          <input type="number" inputMode="numeric" min={0} max={400} value={score} onChange={(e) => setScore(e.target.value)} className={`${field} font-normal`} />
        </label>
      </div>
      <p role="status" className="mt-4">{count ? `${count} programme${count === 1 ? "" : "s"} found` : "No programmes match. Change the name, faculty or score."}</p>
      {results.map((f) => (
        <section key={f.name} className="mt-8">
          <h3 className="border-b-4 border-green pb-2 font-display text-2xl text-green">{f.name}</h3>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {f.programmes.map(([name, cut]) => (
              <li key={name} className="flex items-center justify-between gap-4 border-b py-3">
                <span>{name}</span><span className="font-bold text-ink">{cut}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
