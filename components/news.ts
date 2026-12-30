import { SITE } from "./data";

export type Post = { slug: string; date: string; title: string; excerpt: string; image: string; views: number; pdf?: boolean };

export const postUrl = (slug: string) => `${SITE}/news/${slug}`;
const img = (id: string) => `${SITE}/storage/news/${id}.jpg`;
const UNI = "Federal University of Technology and Environmental Sciences, Iyin-Ekiti";

// Snapshot of page 1 of futes.edu.ng/news on 30 December 2026, newest first.
const POSTS: Post[] = [
  { slug: "end-of-year-break-futes-iyin-reschedules-students-resumption-fixes-january-18-for-commencement-of-lectures", date: "2026-12-29", title: "End-of-Year Break: FUTES-IYIN Reschedules Students' Resumption, Fixes January 18 for Commencement of Lectures", excerpt: `The Management of the ${UNI} (FUTES-IYIN), has announced Monday, January 18, 2027, as...`, image: img("qAp5fanAlHfkSjxutnJfHYUpAjly5UkWJxtLRaAT"), views: 1277 },
  { slug: "christmas-message-from-the-vice-chancellor", date: "2026-12-25", title: "Christmas Message from the Vice-Chancellor", excerpt: "Christmas is a time to reflect, give thanks and appreciate the people who make our lives meaningful. As we celebrate this special season, I wish ever...", image: img("kF5VBXiNcqTrZbkZUrNTJ2jlyffCK5FL6bKdr2Vo"), views: 156 },
  { slug: "futes-iyin-vc-honours-staff-says-hard-work-must-not-go-unnoticed", date: "2026-12-18", title: "FUTES-IYIN VC Honours Staff, Says Hard Work Must Not Go Unnoticed", excerpt: `The Vice-Chancellor of the ${UNI} (FUTES-IYIN), Prof. Gbenga Aribisala has reaffirmed...`, image: img("JrCZM0kgKAzVUyEBvhWnWHfwZUaAwtQFh8D9JT5B"), views: 239 },
  { slug: "futes-iyin-vc-tasks-lecturers-on-21st-century-skills-says-training-must-reflect-in-students-learning", date: "2026-12-09", title: "FUTES-IYIN VC Tasks Lecturers on 21st-Century Skills, Says Training Must Reflect in Students’ Learning", excerpt: `The Vice-Chancellor of the ${UNI}, Professor Gbenga Aribisala, has urged academic sta...`, image: img("qmmLVsUGauQBMvrOHGuWoZqEE31Oxs0rwJw1W107"), views: 344 },
  { slug: "approved-academic-calendar-for-the-2026-2027-academic-session", date: "2026-12-04", title: "Approved Academic Calendar for the 2026/2027 Academic Session", excerpt: "Senate-approved 2026/2027 Academic Calendar", image: `${SITE}/images/news/FUTES-IYIN-EKITI.jpg`, views: 750, pdf: true },
  { slug: "yuletide-futes-iyin-announces-end-of-year-break-schedule", date: "2026-11-30", title: "Yuletide: FUTES-IYIN Announces End-of-Year Break Schedule", excerpt: `The ${UNI} (FUTES-IYIN), has announced Tuesday, December 22, 2026, as the commencemen...`, image: img("R1Ac1gFUwIIPu1QDYrtEr5P002PVKQGTRppWItsa"), views: 557 },
  { slug: "ssanu-at-31-futes-iyin-vc-aribisala-receives-outstanding-leadership-award", date: "2026-11-30", title: "SSANU At 31: FUTES-IYIN VC, Aribisala Receives Outstanding Leadership Award", excerpt: `The Vice-Chancellor of the ${UNI} (FUTES-IYIN), Professor Gbenga Aribisala, has recei...`, image: img("kpiWyQekah2iKKHghtWVJ4sh5e2jCrOmvrTxHAxK"), views: 372 },
  { slug: "futes-iyin-seeks-more-tetfund-support-as-echono-delivers-maiden-university-lecture", date: "2026-11-27", title: "FUTES-IYIN Seeks More TETFund Support as Echono Delivers Maiden University Lecture", excerpt: `The ${UNI} (FUTES-IYIN), has called for increased support from the Tertiary Education...`, image: img("tEG5GZq1DCE8On1GPsPEPW2StSJnQm3xBJOkBvn8"), views: 352 },
  { slug: "nuj-to-aribisala-you-are-a-round-peg-in-a-round-hole", date: "2026-11-25", title: "NUJ to Aribisala: ‘You Are a Round Peg in a Round Hole’", excerpt: "The Correspondents' Chapel of the Nigeria Union of Journalists (NUJ), Ekiti State Council has described the Vice-Chancellor of the Federal University...", image: img("v214stksk8epVogBYTy7VWBDcNqpVsccrCpf7NMy"), views: 444 },
  { slug: "aribisala-s-devt-strides-at-futes-iyin-evident-across-board-says-high-flyers-varsity-management", date: "2026-11-25", title: "Aribisala’s Devt. Strides at FUTES-IYIN Evident Across Board, Says High-Flyers Varsity Management", excerpt: "The management of High-Flyers University, Ikere-Ekiti, have commended the remarkable growth recorded by the Federal University of Technology and Envir...", image: img("WaVfp7Q9N8sPVLQE3btIjctFXX4JzP9mQudEtZW6"), views: 382 },
];

// Backend hook: replace the body with a database or API read. The pages stay as they are.
export async function getNews(): Promise<Post[]> {
  return POSTS;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" });
