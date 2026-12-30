"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DEPARTMENTS } from "./departments";
import { departmentImage } from "./departmentImages";

const FACULTY_NAMES = [...new Set(DEPARTMENTS.map((d) => d.faculty))];
const short = (name: string) => name.replace(", Design and Management", "");

export default function DepartmentDirectory() {
  const [query, setQuery] = useState("");
  const [faculty, setFaculty] = useState("");
  const q = query.trim().toLowerCase();
  const results = DEPARTMENTS.filter((d) => (!faculty || d.faculty === faculty) && d.name.toLowerCase().includes(q));
  const filters = [["", "All faculties"], ...FACULTY_NAMES.map((f) => [f, short(f)])];

  return (
    <>
      <div className="border-b border-neutral-200 bg-paper py-6">
        <div className="wrap">
          <label htmlFor="department-search" className="font-bold">Search departments</label>
          <input id="department-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="mt-2 block min-h-12 w-full max-w-xl rounded border-2 border-green bg-white px-4 text-base" />
          <div role="group" aria-label="Filter by faculty" className="mt-4 flex flex-wrap gap-2">
            {filters.map(([value, label]) => (
              <button key={label} type="button" aria-pressed={faculty === value} onClick={() => setFaculty(value)} className={`min-h-11 cursor-pointer touch-manipulation rounded border-2 border-green px-4 font-semibold active:translate-y-px ${faculty === value ? "bg-green text-white underline decoration-orange decoration-4 underline-offset-4" : "bg-white text-green hover:bg-paper"}`}>
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4">Showing {results.length} of {DEPARTMENTS.length} departments</p>
        </div>
      </div>

      <div className="wrap space-y-12 py-12">
        {FACULTY_NAMES.map((name) => {
          const list = results.filter((d) => d.faculty === name).sort((a, b) => a.name.localeCompare(b.name));
          if (!list.length) return null;
          return (
            <section key={name} aria-label={`Faculty of ${short(name)}`}>
              <h2 className="border-b-4 border-green pb-3 font-display text-3xl text-green">Faculty of {short(name)}</h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {list.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/departments/${d.slug}`} className="group flex h-full items-stretch border-2 border-green bg-white transition-colors duration-200 hover:bg-green hover:text-white active:bg-deep active:text-white">
                      <Image {...departmentImage(d)} alt="" sizes="256px" className={`h-24 w-28 shrink-0 self-center object-cover sm:w-32 ${departmentImage(d).src.startsWith("/slides") ? "object-right" : ""}`} />
                      <span className="flex min-w-0 items-center border-l-4 border-orange p-4 text-lg font-bold">{d.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {!results.length && (
          <div>
            <p className="text-lg">No department matches your search.</p>
            <button type="button" onClick={() => { setQuery(""); setFaculty(""); }} className="btn mt-4 cursor-pointer bg-green text-white">Show all departments</button>
          </div>
        )}
      </div>
    </>
  );
}
