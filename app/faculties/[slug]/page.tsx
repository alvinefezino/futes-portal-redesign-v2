import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPUTING_DEPARTMENTS, ENVIRONMENTAL_DEPARTMENTS, FACULTIES } from "@/components/programmes";

type Props = { params: Promise<{ slug: string }> };

// Natural and Applied Sciences has its own page next to this folder.
const PAGES = [
  { slug: "engineering-and-technology", name: "Engineering and Technology", key: "Engineering and Technology", img: "engineering", email: "engtech@futes.edu.ng" },
  { slug: "environmental-sciences", name: "Environmental Sciences", key: "Environmental Sciences, Design and Management", img: "environmental", email: "environmentalsciences@futes.edu.ng" },
  { slug: "computing", name: "Computing", key: "Computing", img: "computing", email: "" },
];
const ALL = [{ slug: "natural-and-applied-sciences", name: "Natural and Applied Sciences", img: "sciences" }, ...PAGES];

// Add each faculty's About text here, keyed by slug.
const ABOUT: Record<string, string[]> = {
  "computing": [
    "It is my pleasure to welcome you to the Faculty of Computing at the Federal University of Technology and Environmental Sciences (FUTES), Iyin-Ekiti. As one of Nigeria’s newest federal universities, FUTES is strategically positioned to champion academic excellence, innovation and national development through science, technology and digital transformation, and the Faculty of Computing plays a central role in achieving this mission.",
    "The Faculty was established to address the growing demand for skilled professionals in emerging fields of computing and information technology. Our commitment is to produce graduates who are not only grounded in theoretical knowledge but also equipped with the practical expertise required to lead and innovate in today’s technology-driven world.",
    "The programmes in this faculty are designed to provide robust academic training and to foster research and innovation that address both local and global challenges. Our curriculum integrates core computing principles with practical application, interdisciplinary collaboration and ethical problem-solving.",
    "The Faculty of Computing is home to a dedicated team of academics, researchers and professionals committed to shaping the next generation of technology leaders. Through our teaching, research and community engagement, we strive to advance digital knowledge, promote sustainable technological solutions, and contribute to national and global development.",
    "We encourage our staff and students to actively engage with reputable academic and professional platforms, as well as collaborative research networks, to enhance the visibility and global impact of their work and that of the university.",
    "Our commitment extends beyond teaching and research. We foster a culture of innovation, collaboration and ethical responsibility in technology development. Our students are trained not only to excel technically but to act as responsible digital citizens and changemakers in an increasingly interconnected world.",
    "We invite prospective students, academic partners and industry collaborators to join us on this transformative journey. Together, we can build a future powered by knowledge, creativity and technology that drives sustainable development and societal impact. Welcome to the Faculty of Computing, where innovation meets impact.",
    "We currently offer the undergraduate programmes of the departments listed below.",
  ],
  "engineering-and-technology": [
    "The Faculty of Engineering and Technology was created following the establishment of the Federal University of Technology and Environmental Sciences, Iyin-Ekiti, on 20 February 2025. It is one of the four faculties established at the inception of the University. The faculty is positioned to play a crucial role in advancing technology, solving complex real-world problems, creating cutting-edge tools and technologies, and transforming research into reality for a sustainable and resilient society.",
    "The faculty will provide high-quality engineering education through teaching and research excellence. It will produce the next generation of engineers with the skills to lead, plan, design, construct and maintain infrastructural facilities, and to conduct groundbreaking research that contributes to sustainable economic development and social progress.",
    "This will be achieved through lecturers with deep knowledge backed by significant experience in industry or academia, with exceptional communication, organizational, critical thinking and technical skills, and through state-of-the-art facilities for training students. The National Universities Commission approved the take-off of eight programmes.",
  ],
  "environmental-sciences": [
    "The Faculty of Environmental Sciences, Design and Management is one of the four faculties in the Federal University of Technology and Environmental Sciences, Iyin-Ekiti, established by the Federal Government of Nigeria in April 2025 to cater for rapid advancements in science and technology in the country, and in particular the host communities. Science and technology continue to drive economic development through innovation and to ensure the sustainability of the built environment through the connection of town (industry) and gown (university).",
    "The faculty is positioned within the vision of the University to be a reputable citadel of learning and a global player in knowledge production, and within its mission to ceaselessly contribute to the progress of humanity by transformative learning through cutting-edge teaching and research.",
    "Following its facilities verification exercise, the NUC Resource Verification Team granted the University approval to mount the programmes of the departments listed below in the Faculty of Environmental Sciences, Design and Management.",
  ],
};
// The original lists Engineering departments in this order.
const ORDER = ["Agricultural and Biosystems Engineering", "Biomedical Engineering", "Mining Engineering"];

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Faculty of ${PAGES.find((f) => f.slug === slug)?.name} | FUTES-IYIN` };
}

export default async function FacultyPage({ params }: Props) {
  const { slug } = await params;
  const faculty = PAGES.find((f) => f.slug === slug);
  if (!faculty) notFound();
  const listed = slug === "environmental-sciences"
    ? ENVIRONMENTAL_DEPARTMENTS
    : slug === "computing"
    ? COMPUTING_DEPARTMENTS
    : FACULTIES.find((f) => f.name === faculty.key)!.programmes.map(([name]) => name);
  const departments = [...listed]
    .sort((a, b) => Number(ORDER.includes(b)) - Number(ORDER.includes(a)));
  const about = ABOUT[slug];

  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm"><Link href="/" className="underline">Home</Link> / <Link href="/faculties" className="underline">Faculties</Link> / <span aria-current="page">{faculty.name}</span></nav>
            <p className="mt-6 text-lg text-orange">Welcome to the Faculty of</p>
            <h1 className="font-display text-4xl md:text-6xl">{faculty.name}</h1>
            {faculty.email && <p className="mt-4">Contact: <a href={`mailto:${faculty.email}`} className="break-all underline">{faculty.email}</a></p>}
            <a href="#departments" className="btn mt-8 bg-orange text-neutral-950">See the {departments.length} departments</a>
          </div>
          <Image src={`/faculties/${faculty.img}.jpg`} alt={`Faculty of ${faculty.name} building`} width={671} height={399} priority sizes="(min-width: 1024px) 50vw, 100vw" className="w-full border-b-8 border-orange" />
        </div>
      </header>

      {about && (
        <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
          <h2 className="font-display text-4xl text-green">About the faculty</h2>
          <div className="max-w-prose space-y-5 text-lg leading-8">
            {about.map((text) => <p key={text}>{text}</p>)}
          </div>
        </section>
      )}

      <section id="departments" className="scroll-mt-24 bg-paper py-16">
        <div className="wrap">
          <h2 className="font-display text-4xl text-green">List of Departments</h2>
          <ol className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {departments.map((name, i) => (
              <li key={name}>
                <Link href={`/departments/${name.toLowerCase().replace(/ /g, "-")}`} className="group flex h-full flex-col border-2 border-green bg-white p-4 transition-colors duration-200 hover:bg-green hover:text-white">
                  <span aria-hidden className="font-display text-4xl text-green group-hover:text-white">{i + 1}</span>
                  <span className="mt-2 font-bold"><span className="sr-only">Department of </span>{name}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-16">
        {about && <p className="mb-12 border-l-8 border-orange bg-paper p-5 font-bold">Currently no dean appointed for this faculty.</p>}
        <h2 className="font-display text-3xl text-green">Other Faculties</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {ALL.filter((f) => f.slug !== slug).map((f) => (
            <li key={f.slug}>
              <Link href={`/faculties/${f.slug}`} className="group block">
                <Image src={`/faculties/${f.img}.jpg`} alt="" width={671} height={399} sizes="(min-width: 768px) 33vw, 100vw" className="w-full" />
                <span className="mt-2 block font-display text-xl text-green group-hover:underline">{f.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
