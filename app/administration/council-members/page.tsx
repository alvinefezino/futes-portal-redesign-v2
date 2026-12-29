import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { OFFICIALS } from "@/components/officials";

export const metadata: Metadata = { title: "Council Members | FUTES-IYIN" };

const COUNCIL = [
  ["pro-chancellor", "Pro-Chancellor"],
  ["joyce-ogunyemi", "Council Member"],
  ["joseph-sanya", "Council Member"],
  ["dahiru-ruma", "Council Member"],
];

export default function CouncilMembers() {
  return (
    <main>
      <PageHeader section="Administration" title="Council Members" intro="The Governing Council of FUTES-IYIN." />
      <ul className="wrap grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {COUNCIL.map(([slug, position]) => {
          const person = OFFICIALS[slug];
          return (
            <li key={slug}>
              <Reveal className="h-full">
                <Link href={`/officials/${slug}`} className="group flex h-full flex-col border-b-8 border-green bg-paper transition-colors duration-200 hover:border-orange">
                  <Image src={person.photo} alt="" width={441} height={593} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-display text-2xl text-green">{person.name}</span>
                    <span className="mt-1">{position}</span>
                    <span className="mt-auto pt-4 font-bold text-ink group-hover:underline">View profile</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
