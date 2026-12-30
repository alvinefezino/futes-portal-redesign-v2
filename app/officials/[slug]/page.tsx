import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { OFFICIALS } from "@/components/officials";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(OFFICIALS).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const person = OFFICIALS[(await params).slug];
  return { title: `${person?.role ?? "Officials"} | FUTES-IYIN` };
}

export default async function OfficialPage({ params }: Props) {
  const person = OFFICIALS[(await params).slug];
  if (!person) notFound();
  return (
    <main>
      <PageHeader section="Administration" title={person.role} intro={person.name} />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[22rem_1fr]">
        <aside className="order-last lg:order-none lg:sticky lg:top-24 lg:self-start">
          <Image src={person.photo} alt={person.name} width={441} height={593} priority className="w-full max-w-sm border-b-8 border-orange" />
          <div className="mt-6 max-w-sm border-t-2 border-green pt-4">
            <h2 className="font-bold">{person.role.replace("The ", "")}’s Office</h2>
            <p className="mt-1">{person.office}</p>
          </div>
        </aside>
        <article className="max-w-prose">
          <p className="font-display text-2xl leading-10 text-green">{person.lead}</p>
          {person.body.map((text) => (
            <Reveal key={text.slice(0, 30)} className="mt-6 border-t pt-6">
              <p className="text-lg leading-8">{text}</p>
            </Reveal>
          ))}
          {person.list && (
            <ol className="mt-6 list-[lower-roman] space-y-3 pl-6 text-lg marker:font-bold marker:text-ink">
              {person.list.map((entry) => <li key={entry}>{entry}</li>)}
            </ol>
          )}
          {person.closing && <p className="mt-6 border-t pt-6 text-lg leading-8">{person.closing}</p>}
        </article>
      </div>
    </main>
  );
}
