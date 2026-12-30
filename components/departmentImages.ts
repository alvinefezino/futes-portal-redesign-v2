// Header and card photos, matched to the original site's department pages.
export const AERIAL = ["data-science", "computer-science", "software-engineering", "cybersecurity", "information-and-communications-technology", "chemistry", "biotechnology", "science-laboratory-technology"];
export const AUDITORIUM = ["urban-and-regional-planning", "forestry-and-wildlife-management", "environmental-chemistry-and-toxicology", "building-technology", "estate-management", "environmental-science-and-management", "industrial-design", "quantity-surveying", "surveying-and-geoinformatics"];

export function departmentImage({ slug, faculty }: { slug: string; faculty: string }) {
  if (faculty === "Engineering and Technology" || slug === "architecture")
    return { src: "/departments/engineering-building.jpg", alt: "Proposed administrative building", width: 664, height: 382 };
  if (AUDITORIUM.includes(slug)) return { src: "/departments/auditorium.jpg", alt: "Proposed auditorium", width: 1096, height: 736 };
  if (AERIAL.includes(slug)) return { src: "/departments/campus-aerial.jpg", alt: "Proposed campus seen from above", width: 664, height: 322 };
  return { src: "/slides/slide-2.jpg", alt: "Proposed university main gate", width: 1568, height: 630 };
}
