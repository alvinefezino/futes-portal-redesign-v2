export const SITE = "https://futes.edu.ng";
export const LOGO = `${SITE}/images/webmain/futes-iyin-web-logo.png`;
const p = (path: string) => SITE + path;
export type Link = [label: string, href: string];
export const NAV: { label: string; links: Link[] }[] = [
  { label: "About", links: [["History", "/history"], ["Vision, Mission & Objectives", "/vision-mission"]] },
  { label: "Administration", links: [["The Visitor", "/officials/visitor"], ["The Pro-Chancellor", "/officials/pro-chancellor"], ["Council Members", p("/administration/council-members")], ["The Vice-Chancellor", p("/officials/vice-chancellor")], ["The Registrar", p("/officials/registrar")], ["The Bursar", p("/officials/bursar")], ["The University Librarian", p("/officials/university-librarian")]] },
  { label: "Admissions", links: [["Undergraduate", p("/admissions/regular-programs")], ["Pre-Degree", "https://portal.futes.edu.ng/foundation/"]] },
  { label: "Academics", links: [["Faculties", p("/faculties")], ["Departments", p("/departments")], ["Bulletin", p("/news")], ["Publications", p("/events")]] },
  { label: "Reach Us", links: [["Contact Us", p("/contact")], ["FAQs", p("/faq")]] },
];
export const NEWS = [
  { date: "Dec 25, 2026", title: "Christmas Message from the Vice-Chancellor", img: "kF5VBXiNcqTrZbkZUrNTJ2jlyffCK5FL6bKdr2Vo", slug: "christmas-message-from-the-vice-chancellor" },
  { date: "Dec 18, 2026", title: "FUTES-IYIN VC Honours Staff, Says Hard Work Must Not Go Unnoticed", img: "JrCZM0kgKAzVUyEBvhWnWHfwZUaAwtQFh8D9JT5B", slug: "futes-iyin-vc-honours-staff-says-hard-work-must-not-go-unnoticed" },
  { date: "Dec 09, 2026", title: "VC Tasks Lecturers on 21st-Century Skills", img: "qmmLVsUGauQBMvrOHGuWoZqEE31Oxs0rwJw1W107", slug: "futes-iyin-vc-tasks-lecturers-on-21st-century-skills-says-training-must-reflect-in-students-learning" },
];
