"use client";
import { useState } from "react";
import { CATEGORIES, type Event } from "./events";

const STATUSES = ["See All", "Upcoming", "Ongoing", "Past"];
const status = (e: Event, today: string) => (e.start > today ? "Upcoming" : e.end < today ? "Past" : "Ongoing");

function Item({ e }: { e: Event }) {
  return (
    <li className="border-b border-neutral-200 py-4">
      <p className="text-sm font-bold text-ink"><time dateTime={e.start}>{e.start}</time>, {e.category}</p>
      <h3 className="font-display text-2xl text-green">{e.href ? <a href={e.href} className="flex min-h-11 items-center underline">{e.title}</a> : e.title}</h3>
      {e.venue && <p>{e.venue}</p>}
    </li>
  );
}

export default function EventList({ events }: { events: Event[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [tab, setTab] = useState(STATUSES[0]);
  const today = new Date().toISOString().slice(0, 10);
  const q = query.trim().toLowerCase();
  const results = events.filter((e) => (tab === "See All" || status(e, today) === tab) && (!category || e.category === category) && e.title.toLowerCase().includes(q));
  const upcoming = events.filter((e) => status(e, today) === "Upcoming");
  const field = "mt-2 block min-h-12 w-full rounded border-2 border-green bg-white px-3 text-base";

  return (
    <div className="wrap grid gap-10 py-12 lg:grid-cols-[18rem_1fr]">
      <aside className="self-start border-t-8 border-orange bg-paper p-5">
        <label htmlFor="event-search" className="font-bold">Search events</label>
        <input id="event-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={field} />
        <label htmlFor="event-category" className="mt-5 block font-bold">Category</label>
        <select id="event-category" value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <h2 className="mt-6 font-bold">Event categories</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(category === c ? "" : c)} className={`min-h-11 cursor-pointer rounded border-2 border-green px-3 text-sm font-bold ${category === c ? "bg-orange text-neutral-950" : "bg-green text-white"}`}>{c}</button>
          ))}
        </div>
      </aside>

      <div>
        <div role="group" aria-label="Filter events by time" className="grid grid-cols-4 border-b-4 border-green">
          {STATUSES.map((s) => (
            <button key={s} type="button" aria-pressed={tab === s} onClick={() => setTab(s)} className={`min-h-12 cursor-pointer font-bold ${tab === s ? "bg-green text-white" : "text-green hover:bg-paper"}`}>{s}</button>
          ))}
        </div>
        <div role="status">
          {!results.length && <p className="mt-6 border-l-8 border-orange bg-paper p-6">No events found matching your criteria. Please try different filters.</p>}
        </div>
        <ul>{results.map((e) => <Item key={e.title + e.start} e={e} />)}</ul>

        <section aria-labelledby="upcoming" className="mt-14">
          <h2 id="upcoming" className="font-display text-3xl text-green">Upcoming Events</h2>
          {upcoming.length ? <ul>{upcoming.map((e) => <Item key={e.title + e.start} e={e} />)}</ul> : <p className="mt-2 border-t border-neutral-200 pt-4">No upcoming events yet.</p>}
        </section>
      </div>
    </div>
  );
}
