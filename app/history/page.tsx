import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "History | FUTES-IYIN" };

const FACTS = [["2025", "University founded"], ["2025", "First academic session"], ["2025", "First campus"]];
const SECTIONS = [
  ["establishment", "Establishment"],
  ["mission", "Mission and Vision"],
  ["legislation", "Legislative Journey"],
  ["assent", "Presidential Assent and Inauguration"],
  ["land", "Land and Community Support"],
  ["ahead", "Looking Ahead"],
];
const AREAS = ["Sustainable Technology Development", "Environmental Science and Ecology", "Environmental Engineering", "AI-Driven Climate Modelling", "Biotechnology for Ecological Restoration"];
const TEAM = [
  ["Vice-Chancellor", "Professor James Olugbenga Aribisala"],
  ["Registrar", "Mr. Oluwole Olalere Dada"],
  ["Bursar", "Mrs. Adeniyi Rachael Ajayi"],
  ["Librarian", "Professor Isaac Oluwadare Busayo"],
];

function Section({ i, children }: { i: number; children: React.ReactNode }) {
  const [id, title] = SECTIONS[i];
  return (
    <section id={id} className="scroll-mt-24 border-t py-10 first:border-0 first:pt-0">
      <Reveal>
        <h2 className="mb-4 font-display text-3xl text-green">{title}</h2>
        <div className="max-w-prose space-y-4 text-lg leading-8">{children}</div>
      </Reveal>
    </section>
  );
}

export default function History() {
  return (
    <main>
      <PageHeader title="History" intro="History of the Federal University of Technology and Environmental Sciences, Iyin-Ekiti (FUTES-IYIN)." />
      <dl className="wrap grid gap-px bg-neutral-300 px-0 sm:grid-cols-3">
        {FACTS.map(([year, label]) => (
          <div key={label} className="flex flex-col-reverse border-b-4 border-orange bg-white px-5 py-6">
            <dt>{label}</dt><dd className="font-display text-5xl text-green">{year}</dd>
          </div>
        ))}
      </dl>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-bold">On this page</p>
          <ul className="mt-2 border-l-4 border-green">
            {SECTIONS.map(([id, title]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center px-4 hover:bg-paper">{title}</a></li>)}
          </ul>
        </nav>

        <article>
          <Section i={0}>
            <p>The Federal University of Technology and Environmental Sciences (FUTES), Iyin-Ekiti, was formally established on 20 February 2025 following the signing of its establishment bill into law by His Excellency President Bola Ahmed Tinubu, GCFR.</p>
          </Section>
          <Section i={1}>
            <blockquote className="border-l-8 border-orange bg-paper p-6 font-display text-2xl">FUTES was founded to be a reputable citadel of learning, a global player in knowledge production and dissemination.</blockquote>
            <p>Our mission is to contribute to the progress of humanity by transformative learning through cutting edge teaching and research.</p>
            <p>To achieve its vision and mission, FUTES integrates cutting-edge technological innovation with environmental stewardship, addressing pressing global challenges through interdisciplinary education and research. The university specialises in key areas such as:</p>
            <ul className="divide-y border-y">{AREAS.map((a) => <li key={a} className="py-3">{a}</li>)}</ul>
            <p>Our programmes are designed to equip graduates with the skills to tackle critical issues like climate change, resource scarcity, and sustainable development, aligning with the United Nations Sustainable Development Goals (SDGs).</p>
          </Section>
          <Section i={2}>
            <p>The establishment of FUTES traces its origins to a bill sponsored by Senator Michael Opeyemi Bamidele, representing Ekiti Central Senatorial District. Initially proposed in 2021 as the Federal University of Medical and Health Sciences, the institution’s scope was later refined to focus on technology and environmental sciences.</p>
            <p>After passing its second reading in the Senate on 16 March 2021, the bill underwent further deliberation. On 17 October 2023, Senator Bamidele, now Senate Leader, reintroduced the bill, which received accelerated approval on 27 October 2023. The Senate subsequently referred it to the Committee on Tertiary Institutions and TETFund for final legislative action.</p>
          </Section>
          <Section i={3}>
            <p>On 20 February 2025, President Tinubu signed the bill into law alongside the establishment of the Federal University of Agriculture and Development Studies, Iragbiji.</p>
            <p>Subsequently, a five-member Governing Council was inaugurated by the president, chaired by Senator Binta Masi Garba as Pro-Chancellor and Chairperson. Other members of the Council include Professor Joseph Olurotimi Sanya, Mr. Efe Emefienin Emmanuel, Dr. Joyce Ogunyemi and Alhaji Dahiru Abdullahi Ruma.</p>
            <p>On 25 March 2025, the President appointed FUTES’s pioneer management team, including:</p>
            <dl className="border-t">{TEAM.map(([role, name]) => <div key={role} className="grid gap-1 border-b py-3 sm:grid-cols-[11rem_1fr]"><dt className="font-bold text-ink">{role}</dt><dd>{name}</dd></div>)}</dl>
          </Section>
          <Section i={4}>
            <p>FUTES operates from a 200-hectare site generously facilitated by the Iyin-Ekiti community. The land donation was spearheaded by His Royal Majesty, Oba Adeola Adeniyi Ajakaye, CFR, the Oluyin of Iyin-Ekiti, who convened a Land Search Committee chaired by the late Professor Adeyinka Adeyemi. The community’s unwavering commitment and unity were instrumental in securing the university’s foundation.</p>
          </Section>
          <Section i={5}>
            <p>As a beacon of innovation and sustainability, FUTES is poised to become a global leader in technology-driven environmental solutions. We invite collaboration with academia, industry, and policymakers to shape a greener, more sustainable future.</p>
            <div className="flex flex-wrap gap-3 pt-4">
              <a href="/vision-mission" className="btn bg-green text-white">Vision, Mission & Objectives</a>
              <a href="https://futes.edu.ng/faculties" className="btn border-2 border-green text-green">Our Faculties</a>
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}
