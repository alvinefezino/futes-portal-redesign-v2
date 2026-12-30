"use client";
import Image from "next/image";
import { useState } from "react";
import { formatDate, postUrl, type Post } from "./news";

const SHARE = [
  ["Twitter", "https://twitter.com/intent/tweet?url=", "M22 5.8a8 8 0 01-2.4.7 4 4 0 001.8-2.3 8 8 0 01-2.6 1A4.1 4.1 0 0011.8 9 11.6 11.6 0 013.4 4.8a4.1 4.1 0 001.3 5.5 4 4 0 01-1.9-.5 4.1 4.1 0 003.3 4 4 4 0 01-1.8.1 4.1 4.1 0 003.8 2.9A8.2 8.2 0 012 18.5 11.6 11.6 0 008.3 20c7.6 0 11.7-6.3 11.7-11.7v-.5a8 8 0 002-2z"],
  ["Facebook", "https://www.facebook.com/sharer/sharer.php?u=", "M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.5V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z"],
  ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url=", "M4 9h4v12H4zM6 3a2.3 2.3 0 110 4.6A2.3 2.3 0 016 3zm5 6h3.8v1.7c.5-1 1.8-2 3.7-2 4 0 4.5 2.6 4.5 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z"],
];

function Story({ post, lead }: { post: Post; lead: boolean }) {
  const url = postUrl(post.slug);
  return (
    <article className={`border-t-4 border-green ${lead ? "grid gap-6 pt-6 md:col-span-2 md:grid-cols-[3fr_2fr] lg:col-span-3" : "flex flex-col gap-4 pt-4"}`}>
      <Image src={post.image} alt="" width={1098} height={600} priority={lead} sizes={lead ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"} className="aspect-[11/6] w-full bg-paper object-cover" />
      <div className="flex flex-1 flex-col">
        <p className="text-sm font-bold text-ink"><time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <h2 className={`mt-1 font-display text-green ${lead ? "text-3xl md:text-4xl" : "text-2xl"}`}><a href={url} className="hover:underline">{post.title}</a></h2>
        <p className="mt-3 leading-7">{post.excerpt}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-4">
          <a href={url} aria-label={`Read more: ${post.title}`} className="btn border-2 border-orange text-ink hover:bg-orange hover:text-neutral-950">Read More</a>
          {post.pdf && <a href={`${url}/download-pdf`} className="btn bg-orange text-neutral-950">Download PDF</a>}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-1">
          <span className="text-sm">{post.views.toLocaleString("en-GB")} views</span>
          <span className="flex">
            {SHARE.map(([name, base, d]) => (
              <a key={name} href={base + encodeURIComponent(url)} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}: ${post.title}`} className="grid size-11 place-items-center rounded text-green hover:bg-paper">
                <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d={d} /></svg>
              </a>
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function NewsList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = posts.filter((p) => `${p.title} ${p.excerpt}`.toLowerCase().includes(q));

  return (
    <>
      <div className="border-b border-neutral-200 bg-paper py-6">
        <div className="wrap">
          <label htmlFor="news-search" className="font-bold">Search news</label>
          <input id="news-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="mt-2 block min-h-12 w-full max-w-xl rounded border-2 border-green bg-white px-4 text-base" />
          <p role="status" className="mt-2 text-sm">{q ? `${results.length} of the ${posts.length} latest posts match` : `Showing the ${posts.length} latest posts`}</p>
        </div>
      </div>
      <div className="wrap grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-3">
        {results.map((p, i) => <Story key={p.slug} post={p} lead={!q && i === 0} />)}
        {!results.length && <p className="md:col-span-2 lg:col-span-3">No match in the latest posts. Try another word, or look through the older pages below.</p>}
      </div>
    </>
  );
}
