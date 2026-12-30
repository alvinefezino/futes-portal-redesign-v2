import type { Metadata } from "next";
import NewsList from "@/components/NewsList";
import { SITE } from "@/components/data";
import { formatDate, getNews, postUrl } from "@/components/news";

export const metadata: Metadata = { title: "News | FUTES-IYIN" };

export default async function News() {
  const posts = await getNews();
  const page = "grid size-11 place-items-center rounded border-2 border-green font-bold";
  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap border-b-8 border-orange py-12">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / News / <span aria-current="page">All News</span></nav>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">FUTES-IYIN News</h1>
        </div>
      </header>
      <NewsList posts={posts} />

      <section aria-labelledby="latest" className="bg-paper py-12">
        <div className="wrap">
          <h2 id="latest" className="font-display text-4xl text-green">Latest News</h2>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug} className="border-t border-neutral-300">
                <a href={postUrl(p.slug)} className="block py-4 hover:underline">
                  <span className="block text-sm text-ink">{formatDate(p.date)}</span>
                  <span className="font-bold">{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label="News pages" className="wrap flex flex-wrap justify-center gap-2 py-10">
        <span aria-current="page" className={`${page} bg-green text-white`}>1</span>
        {Array.from({ length: 10 }, (_, i) => i + 2).map((n) => (
          <a key={n} href={`${SITE}/news?page=${n}`} aria-label={`Page ${n}, on the original site`} className={`${page} text-green hover:bg-paper`}>{n}</a>
        ))}
      </nav>

      <a href="#" aria-label="Back to top" className="fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full bg-orange text-neutral-950 shadow-lg">
        <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </a>
    </main>
  );
}
