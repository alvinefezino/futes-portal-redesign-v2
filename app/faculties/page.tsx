import type { Metadata } from "next";
import FacultyCards from "@/components/FacultyCards";

export const metadata: Metadata = { title: "Faculties | FUTES-IYIN" };

export default function Faculties() {
  return (
    <main>
      <header className="wrap border-b-4 border-green py-12">
        <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / Academics / <span aria-current="page">Faculties</span></nav>
        <h1 className="mt-4 font-display text-5xl text-green md:text-7xl">All Faculties</h1>
      </header>
      <div className="wrap py-12">
        <FacultyCards />
      </div>
    </main>
  );
}
