import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FACULTIES } from "@/components/programmes";

type Props = { params: Promise<{ slug: string }> };

const slugify = (s: string) => s.toLowerCase().replace(/ /g, "-");
// Listed as programmes, but not among the faculty page's 12 departments.
const NOT_DEPARTMENTS = ["Environmental Chemistry and Toxicology", "Environmental Management and Toxicology", "Telecommunication Science"];
// Basic Medical Sciences is left out until the site has a page for that faculty.
const DEPARTMENTS = FACULTIES.filter((f) => f.name !== "Basic Medical Sciences").flatMap((f) =>
  f.programmes
    .filter(([name]) => !NOT_DEPARTMENTS.includes(name))
    .map(([name]) => ({ name, slug: slugify(name), faculty: f.name })),
);
const FACULTY_SLUGS: Record<string, string> = {
  "Natural and Applied Sciences": "natural-and-applied-sciences",
  "Engineering and Technology": "engineering-and-technology",
  "Environmental Sciences, Design and Management": "environmental-sciences",
  Computing: "computing",
};
// Add each department's own text here, keyed by slug.
const ABOUT: Record<string, string[]> = {
  biochemistry: [
    "The Federal University of Technology and Environmental Sciences, Iyin-Ekiti, was established by the Federal Government of Nigeria on 20 February 2025. Biochemistry was among the foundational departments of the Faculty of Natural and Applied Sciences.",
    "The department offers 42 domiciled undergraduate courses, which a student must take to graduate. Participation in SIWES and the presentation of seminars are also compulsory.",
    "The degree awarded is B.Tech. Biochemistry.",
  ],
};

export const dynamicParams = false;
export const generateStaticParams = () => DEPARTMENTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${DEPARTMENTS.find((d) => d.slug === slug)?.name ?? "Department"} | FUTES-IYIN` };
}

export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params;
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  if (!dept) notFound();

  const facultyHref = `/faculties/${FACULTY_SLUGS[dept.faculty]}`;
  const peers = DEPARTMENTS.filter((d) => d.faculty === dept.faculty);
  const at = peers.indexOf(dept);
  // The next three in the same faculty, wrapping round at the end.
  const related = [1, 2, 3].map((n) => peers[(at + n) % peers.length]);
  const about = ABOUT[slug];

  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link href="/" className="underline">Home</Link> / <Link href={facultyHref} className="underline">{dept.faculty}</Link> / <span aria-current="page">{dept.name}</span>
            </nav>
            <p className="mt-6 text-lg text-orange">Department of</p>
            <h1 className="font-display text-4xl md:text-6xl">{dept.name}</h1>
          </div>
          <Image src="/slides/slide-2.jpg" alt="Proposed university main gate" width={1568} height={630} priority sizes="(min-width: 1024px) 80vw, 160vw" className="aspect-[4/3] w-full border-b-8 border-orange object-cover object-right lg:aspect-[16/9]" />
        </div>
      </header>

      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-4xl text-green">About the department</h2>
        <div className="max-w-prose space-y-5 text-lg leading-8">
          {about ? about.map((text) => <p key={text}>{text}</p>) : <p>Details about this department will be added soon.</p>}
          <p className="border-l-8 border-orange bg-paper p-5 font-bold">Currently no HOD appointed for this department.</p>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="wrap">
          <h2 className="font-display text-3xl text-green">Related departments</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {related.map((d) => (
              <li key={d.slug}>
                <Link href={`/departments/${d.slug}`} className="group flex h-full flex-col border-2 border-green bg-white p-5 transition-colors duration-200 hover:bg-green hover:text-white">
                  <span className="font-display text-2xl text-green group-hover:text-white">{d.name}</span>
                  <span className="mt-2">Faculty of {d.faculty}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={facultyHref} className="btn mt-8 bg-green text-white">Back to the faculty</Link>
        </div>
      </section>
    </main>
  );
}
