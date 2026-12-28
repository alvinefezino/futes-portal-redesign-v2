import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Vision, Mission & Objectives | FUTES-IYIN" };

const OBJECTIVES = [
  "Provide world-class education in technology and environmental sciences",
  "Foster innovation and creativity among students and staff",
  "Develop sustainable solutions to environmental challenges",
  "Promote ethical values and social responsibility",
];

export default function VisionMission() {
  return (
    <main>
      <PageHeader title="Vision, Mission and Objectives" intro="What the university aims to be, what it does, and how it gets there." />
      <section className="wrap grid gap-8 py-16 md:grid-cols-2">
        <Reveal className="border-t-8 border-green bg-paper p-8">
          <h2 className="font-display text-4xl text-green">Vision</h2>
          <p className="mt-4 text-xl leading-9">To be a reputable citadel of learning, a global player in knowledge production and dissemination.</p>
        </Reveal>
        <Reveal className="border-t-8 border-orange bg-paper p-8">
          <h2 className="font-display text-4xl text-green">Mission</h2>
          <p className="mt-4 text-xl leading-9">To contribute to the progress of humanity by transformative learning through cutting edge teaching and research.</p>
        </Reveal>
      </section>
      <section className="wrap pb-16">
        <h2 className="font-display text-4xl text-green">Objectives</h2>
        <ol className="mt-6 border-t-2 border-green">
          {OBJECTIVES.map((o, i) => (
            <li key={o} className="border-b">
              <Reveal className="flex items-baseline gap-6 py-6">
                <span aria-hidden className="w-10 font-display text-4xl text-ink">{i + 1}</span>
                <p className="text-xl">{o}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-green py-16 text-center text-white">
        <h2 className="text-sm font-bold">Motto</h2>
        <p className="wrap mt-3 font-display text-4xl md:text-5xl">“Innovation for sustainable future”</p>
      </section>
    </main>
  );
}
