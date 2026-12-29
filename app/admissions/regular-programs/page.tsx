import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Undergraduate Admissions | FUTES-IYIN" };

const APPLY = "/portal";
const OTHERS = [
  ["Postgraduate Studies", "To pursue graduate study at FUTES-IYIN, apply to one of our departmental programs.", "predegree", APPLY],
  ["International Studies", "Join our international student community.", "international", APPLY],
];

export default function Undergraduate() {
  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / Academics / <span aria-current="page">Regular Programmes</span></nav>
            <h1 className="mt-4 font-display text-5xl md:text-7xl">Regular Programmes</h1>
            <p className="mt-4 text-xl">Admission at FUTES-IYIN</p>
            <a href={APPLY} className="btn mt-8 bg-orange text-neutral-950">Apply now</a>
          </div>
          <Image src="/admissions/banner.jpg" alt="Admission" width={672} height={218} priority sizes="(min-width: 1024px) 50vw, 100vw" className="w-full border-b-8 border-orange" />
        </div>
      </header>

      <Reveal className="wrap py-16">
        <blockquote className="mx-auto max-w-4xl text-center font-display text-2xl leading-10 text-green md:text-4xl md:leading-[1.4]">
          Federal University of Technology and Environmental Sciences is attracting brilliant innovators, visionary leaders, and resourceful experts across all disciplines who are committed to pioneering excellence in sustainable technologies and environmental solutions to transform our world.
        </blockquote>
        <div aria-hidden className="mx-auto mt-8 h-1.5 w-24 bg-orange" />
      </Reveal>

      <section aria-labelledby="study" className="bg-paper py-16">
        <div className="wrap">
          <h2 id="study" className="font-display text-4xl text-green">Choose your path</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[3fr_2fr]">
            <Reveal className="flex flex-col bg-green text-white">
              <Image src="/study/undergraduate.jpg" alt="" width={534} height={300} sizes="(min-width: 1024px) 60vw, 100vw" className="w-full flex-1 object-cover" />
              <div className="p-8">
                <h3 className="font-display text-4xl">Undergraduate Studies</h3>
                <p className="mt-3 text-lg">Apply through our Undergraduate Admissions office.</p>
                <a href={APPLY} className="btn mt-6 bg-orange text-neutral-950">Visit site<span className="sr-only">: Undergraduate Studies</span></a>
              </div>
            </Reveal>
            <div className="grid gap-6">
              {OTHERS.map(([title, text, img, href]) => (
                <Reveal key={title} className="border-b-8 border-green bg-white">
                  <Image src={`/study/${img}.jpg`} alt="" width={534} height={300} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[5/2] w-full object-cover" />
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-green">{title}</h3>
                    <p className="mt-2">{text}</p>
                    <a href={href} className="btn mt-4 border-2 border-green text-green">Visit site<span className="sr-only">: {title}</span></a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
