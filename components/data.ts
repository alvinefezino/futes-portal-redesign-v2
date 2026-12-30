export const SITE = "https://futes.edu.ng";
export const LOGO = `${SITE}/images/webmain/futes-iyin-web-logo.png`;
const p = (path: string) => SITE + path;
export type Link = [label: string, href: string];
export const NAV: { label: string; links: Link[] }[] = [
  { label: "About", links: [["History", "/history"], ["Vision, Mission & Objectives", "/vision-mission"]] },
  { label: "Administration", links: [["The Visitor", "/officials/visitor"], ["The Pro-Chancellor", "/officials/pro-chancellor"], ["Council Members", "/administration/council-members"], ["The Vice-Chancellor", "/officials/vice-chancellor"], ["The Registrar", "/officials/registrar"], ["The Bursar", "/officials/bursar"], ["The University Librarian", "/officials/university-librarian"]] },
  { label: "Admissions", links: [["Undergraduate", "/admissions/regular-programs"], ["Pre-Degree", "/admissions/pre-degree"]] },
  { label: "Academics", links: [["Faculties", "/faculties"], ["Departments", "/departments"], ["Bulletin", "/news"], ["Publications", "/events"]] },
  { label: "Reach Us", links: [["Contact Us", p("/contact")], ["FAQs", p("/faq")]] },
];
