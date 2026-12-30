import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Faculty of Natural and Applied Sciences | FUTES-IYIN" };

// [symbol, department, slug]
const DEPARTMENTS = [
  ["Bc", "Biochemistry", "biochemistry"], ["Bi", "Biology", "biology"], ["Ma", "Mathematics", "mathematics"],
  ["Fs", "Forensic Science", "forensic-science"], ["Ge", "Geology", "geology"], ["Mb", "Microbiology", "microbiology"],
  ["Ph", "Physics", "physics"], ["St", "Statistics", "statistics"], ["Ae", "Animal and Environmental Biology", "animal-and-environmental-biology"],
  ["Ch", "Chemistry", "chemistry"], ["Bt", "Biotechnology", "biotechnology"], ["Sl", "Science Laboratory Technology", "science-laboratory-technology"],
];
const OTHERS = [
  ["Engineering and Technology", "engineering", "engineering-and-technology"],
  ["Environmental Sciences", "environmental", "environmental-sciences"],
  ["Computing", "computing", "computing"],
];

export default function Sciences() {
  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / <a href="/faculties" className="underline">Faculties</a> / <span aria-current="page">Natural and Applied Sciences</span></nav>
            <p className="mt-6 text-lg text-orange">Welcome to the Faculty of</p>
            <h1 className="font-display text-5xl md:text-6xl">Natural and Applied Sciences</h1>
            <a href="#departments" className="btn mt-8 bg-orange text-neutral-950">See the 12 departments</a>
          </div>
          <Image src="/faculties/sciences.jpg" alt="Faculty of Natural and Applied Sciences building" width={671} height={399} priority sizes="(min-width: 1024px) 50vw, 100vw" className="w-full border-b-8 border-orange" />
        </div>
      </header>

      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-4xl text-green">About the faculty</h2>
        <div className="space-y-5 text-lg leading-8">
          <p className="font-display text-2xl leading-10">The Faculty of Natural and Applied Sciences of Federal University of Technology and Environmental Sciences, Iyin-Ekiti, Nigeria, is a dynamic and research-driven academic unit dedicated to advancing knowledge in the core and emerging fields of science and technology. The faculty plays a central role in fostering scientific literacy, innovation, and interdisciplinary collaboration across the natural and applied sciences, with a commitment to excellence in teaching, research, and community service.</p>
          <p>The faculty’s programmes are designed to equip students with both theoretical understanding and practical skills, preparing them for successful careers in academia, industry, and research institutions. Through a blend of rigorous coursework, laboratory experience, and project-based learning, students are trained to apply scientific principles to solve real-world challenges in health, industry, environment, and technology.</p>
          <p>The faculty houses twelve departments with B.Tech. Degree, each contributing uniquely to the mission of producing globally competitive graduates.</p>
        </div>
      </section>

      <section id="departments" className="scroll-mt-24 bg-paper py-16">
        <div className="wrap">
          <h2 className="font-display text-4xl text-green">List of Departments</h2>
          <ol className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {DEPARTMENTS.map(([symbol, name, slug], i) => (
              <li key={slug}>
                <Link href={`/departments/${slug}`} className="group flex h-full flex-col border-2 border-green bg-white p-4 transition-colors duration-200 hover:bg-green hover:text-white">
                  <span aria-hidden className="text-sm">{i + 1}</span>
                  <span aria-hidden className="font-display text-5xl text-green group-hover:text-white">{symbol}</span>
                  <span className="mt-2 font-bold"><span className="sr-only">Department of </span>{name}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reveal className="wrap py-16">
        <p className="border-l-8 border-orange bg-paper p-5 font-bold">Currently no dean appointed for this faculty.</p>
        <h2 className="mt-12 font-display text-3xl text-green">Other Faculties</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {OTHERS.map(([name, img, slug]) => (
            <li key={slug}>
              <Link href={`/faculties/${slug}`} className="group block">
                <Image src={`/faculties/${img}.jpg`} alt="" width={671} height={399} sizes="(min-width: 768px) 33vw, 100vw" className="w-full" />
                <span className="mt-2 block font-display text-xl text-green group-hover:underline">{name}</span>
                <span className="block text-sm">View Faculty Details</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </main>
  );
}
