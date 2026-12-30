import type { Metadata } from "next";
import DepartmentDirectory from "@/components/DepartmentDirectory";
import { DEPARTMENTS } from "@/components/departments";

export const metadata: Metadata = { title: "Departments | FUTES-IYIN" };

export default function Departments() {
  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap border-b-8 border-orange py-12">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / Academics / <span aria-current="page">Departments</span></nav>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">All Departments</h1>
          <p className="mt-4 max-w-prose text-lg">Find your department among {DEPARTMENTS.length} in four faculties.</p>
        </div>
      </header>
      <DepartmentDirectory />
    </main>
  );
}
