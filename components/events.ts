export type Event = { title: string; start: string; end: string; category: string; venue?: string; href?: string };

export const CATEGORIES = ["Convocation", "Matriculation", "Inaugural Lecture", "Guest Lecture", "University Lecture", "Distinguished Lecture", "Others"];

// Backend hook: return events from a database or API. Dates are YYYY-MM-DD.
// The original site listed no events on 30 December 2026.
export async function getEvents(): Promise<Event[]> {
  return [];
}
