"use client";
import Image from "next/image";
import { useState } from "react";

const FACULTIES = [
  { name: "Natural and Applied Sciences", img: "sciences", slug: "natural-and-applied-sciences", email: "nas@futes.edu.ng" },
  { name: "Engineering and Technology", img: "engineering", slug: "engineering-and-technology", email: "engtech@futes.edu.ng" },
  { name: "Environmental Sciences", img: "environmental", slug: "environmental-sciences", email: "environmentalsciences@futes.edu.ng" },
  { name: "Computing", img: "computing", slug: "computing", email: "" },
];

export default function FacultyCards() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {FACULTIES.map((f, i) => {
        const isOpen = open === f.img;
        return (
          <li key={f.img} className="group relative flex flex-col overflow-hidden bg-deep text-white">
            <Image src={`/faculties/${f.img}.jpg`} alt={`Faculty of ${f.name} building`} width={671} height={399} priority={i < 2} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[5/3] w-full object-cover" />

            {/* phones and tablets: tap the name to open */}
            <h2>
              <button type="button" aria-expanded={isOpen} aria-controls={`panel-${f.img}`} onClick={() => setOpen(isOpen ? null : f.img)} className="flex w-full cursor-pointer items-center justify-between gap-4 border-t-8 border-orange p-5 text-left lg:pointer-events-none" tabIndex={0}>
                <span className="font-display text-2xl">Faculty of {f.name}</span>
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-orange text-2xl text-neutral-950 lg:hidden">{isOpen ? "−" : "+"}</span>
              </button>
            </h2>

            {/* laptops: slides over the card on hover or keyboard focus */}
            <div id={`panel-${f.img}`} className={`${isOpen ? "block" : "hidden"} px-5 pb-6 lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-end lg:bg-green/95 lg:p-8 lg:opacity-0 lg:transition-opacity lg:duration-200 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100`}>
              <p aria-hidden className="hidden font-display text-4xl lg:block">Faculty of {f.name}</p>
              {f.email && <p className="lg:mt-3">Contact: <a href={`mailto:${f.email}`} className="break-all underline">{f.email}</a></p>}
              <a href={`/faculties/${f.slug}`} className="btn mt-4 self-start bg-orange text-neutral-950">See details<span className="sr-only">: Faculty of {f.name}</span></a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
