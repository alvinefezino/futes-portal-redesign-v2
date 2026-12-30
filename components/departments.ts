import { COMPUTING_DEPARTMENTS, ENVIRONMENTAL_DEPARTMENTS, FACULTIES } from "./programmes";

const slugify = (s: string) => s.toLowerCase().replace(/ /g, "-");
// Listed as programmes, but not among the faculty page's 12 departments.
const NOT_DEPARTMENTS = ["Environmental Chemistry and Toxicology", "Environmental Management and Toxicology", "Telecommunication Science"];

// Basic Medical Sciences is left out until the site has a page for that faculty.
export const DEPARTMENTS = FACULTIES.filter((f) => f.name !== "Basic Medical Sciences").flatMap((f) =>
  (f.name === "Environmental Sciences, Design and Management"
    ? ENVIRONMENTAL_DEPARTMENTS
    : f.name === "Computing"
    ? COMPUTING_DEPARTMENTS
    : f.programmes.map(([name]) => name).filter((name) => !NOT_DEPARTMENTS.includes(name))
  ).map((name) => ({ name, slug: slugify(name), faculty: f.name })),
);
