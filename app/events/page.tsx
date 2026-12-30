import type { Metadata } from "next";
import EventList from "@/components/EventList";
import { getEvents } from "@/components/events";

export const metadata: Metadata = { title: "Events | FUTES-IYIN" };

export default async function Events() {
  return (
    <main>
      <header className="bg-deep text-white">
        <div className="wrap border-b-8 border-orange py-12">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / <span aria-current="page">All Events</span></nav>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">FUTES-IYIN Events</h1>
        </div>
      </header>
      <EventList events={await getEvents()} />
      <a href="#" aria-label="Back to top" className="fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full bg-orange text-neutral-950 shadow-lg">
        <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </a>
    </main>
  );
}
