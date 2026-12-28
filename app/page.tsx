import Image from "next/image";
import Link from "next/link";
import Loader from "@/components/Loader";
import Slideshow from "@/components/Slideshow";
import Reveal from "@/components/Reveal";
import { NEWS, SITE } from "@/components/data";

const WHY = [
  ["Comprehensive Education", "Degree programmes with custom-built courses that prepare students for global leadership."],
  ["World-Class Resources", "A technology-driven university working towards a digital campus, where students gain the skills employers need."],
  ["Serene Environment", "A green, cool and secure campus in Iyin-Ekiti, near Ado-Ekiti, with good internet access and easy travel."],
];
const STUDY = [
  ["Undergraduate", "Apply to one of our departmental programmes.", "undergraduate", `${SITE}/admissions/regular-programs`],
  ["Pre-Degree", "Start through the Pre-Degree Admissions Portal.", "predegree", "https://portal.futes.edu.ng/foundation/"],
  ["International Students", "Join our international student community.", "international", `${SITE}/admissions/regular-programs`],
];
const H = "font-display text-4xl md:text-5xl leading-tight text-green";

export default function Home() {
  return (
    <>
      <Loader />
      <main>
        <h1 className="sr-only">Federal University of Technology and Environmental Sciences, Iyin-Ekiti</h1>
        <Slideshow />

        <section className="wrap py-20">
          <Reveal className="grid gap-10 lg:grid-cols-[3fr_2fr]">
            <div>
              <h2 className={H}>Raising a new generation of leaders for Africa</h2>
              <p className="mt-6 max-w-prose text-lg leading-8">FUTES-IYIN is a growing, vision-driven university founded on excellence and committed to innovation in education, through human development and an integrated curriculum.</p>
              <ul aria-label="Core values" className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-y py-4 font-display text-2xl">
                {["Excellence", "Innovation", "Service", "Integrity"].map((v) => <li key={v}>{v}</li>)}
              </ul>
            </div>
            <aside className="self-start border-t-8 border-orange bg-paper p-8">
              <h3 className="text-sm font-bold text-ink">Announcement</h3>
              <p className="mt-2 font-display text-3xl">Undergraduate admission</p>
              <p className="mt-3">Applications for the 2026/2027 academic session are in progress.</p>
              <a href="https://portal.futes.edu.ng/" className="btn mt-6 bg-green text-white">Apply now</a>
            </aside>
          </Reveal>
        </section>

        <section className="bg-green py-20 text-white">
          <Reveal className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-4xl md:text-5xl">Why choose FUTES-IYIN</h2>
            <dl className="divide-y divide-white/30 border-y border-white/30">
              {WHY.map(([t, d]) => (
                <div key={t} className="grid gap-2 py-6 md:grid-cols-2"><dt className="font-display text-2xl">{t}</dt><dd className="leading-7">{d}</dd></div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section className="wrap py-20">
          <h2 className={H}>Study at FUTES-IYIN</h2>
          <div className="mt-10 space-y-10">
            {STUDY.map(([t, d, img, href], n) => (
              <Reveal key={t} className="grid items-center gap-6 md:grid-cols-2">
                <Image src={`/study/${img}.jpg`} alt="" width={534} height={300} sizes="(min-width: 768px) 50vw, 100vw" className={`w-full ${n % 2 ? "md:order-2" : ""}`} />
                <div className="border-l-4 border-orange pl-6">
                  <h3 className="font-display text-3xl">{t}</h3>
                  <p className="my-3 text-lg">{d}</p>
                  <a href={href} className="btn border-2 border-green text-green">Apply for {t}</a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-paper py-20">
          <Reveal className="wrap">
            <div className="grid items-end gap-8 md:grid-cols-2">
              <h2 className={H}>FUTES-IYIN at a glance</h2>
              <p className="text-lg">Advancing sustainable solutions through teaching, research and innovation. <Link className="font-bold text-ink underline" href="/history">Read our history</Link></p>
            </div>
            <Image src={`${SITE}/images/webmain/futes-iyin-aerial-main.png`} alt="Aerial view of the campus master plan" width={1600} height={900} sizes="(min-width: 1216px) 1176px, 100vw" className="mt-8 aspect-[21/9] w-full object-cover" />
            <dl className="grid grid-cols-3 border-b-4 border-green bg-white text-center">
              {[["2025", "Established"], ["4+", "Faculties"], ["34+", "Departments"]].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse py-6"><dt>{l}</dt><dd className="font-display text-4xl text-green md:text-6xl">{v}</dd></div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section className="wrap py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className={H}>Latest news</h2>
            <a href={`${SITE}/news`} className="btn border-2 border-green text-green">See all news</a>
          </div>
          <Reveal className="mt-8 grid gap-8 lg:grid-cols-2">
            {NEWS.map((a, n) => (
              <a key={a.slug} href={`${SITE}/news/${a.slug}`} className={`group ${n === 0 ? "lg:row-span-2" : "grid grid-cols-[8rem_1fr] items-start gap-4"}`}>
                <Image src={`${SITE}/storage/news/${a.img}.jpg`} alt="" width={800} height={500} sizes={n === 0 ? "(min-width: 1024px) 50vw, 100vw" : "128px"} className={`w-full object-cover ${n === 0 ? "aspect-[4/3]" : "aspect-square"}`} />
                <div className={n === 0 ? "mt-4" : ""}>
                  <p className="text-sm text-ink">{a.date}</p>
                  <h3 className="font-display text-2xl group-hover:underline">{a.title}</h3>
                </div>
              </a>
            ))}
          </Reveal>
          <div className="mt-16 border-t pt-8">
            <h2 className="font-display text-3xl text-green">Upcoming events</h2>
            <p className="mt-2">No events are scheduled yet. <a href={`${SITE}/news`} className="underline">Check the bulletin for updates</a></p>
          </div>
        </section>
      </main>
    </>
  );
}
