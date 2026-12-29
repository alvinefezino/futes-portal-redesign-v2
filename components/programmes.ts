// Source: the May 2026 Post-UTME notice, plus programmes added in the November 2026 supplementary notice.
// Each entry is [programme, minimum UTME score].
type Faculty = { name: string; programmes: [string, number][] };
const at160 = (...names: string[]) => names.map((n) => [n, 160] as [string, number]);
const at180 = (...names: string[]) => names.map((n) => [n, 180] as [string, number]);

export const FACULTIES: Faculty[] = [
  { name: "Natural and Applied Sciences", programmes: [...at180("Biochemistry", "Microbiology", "Science Laboratory Technology"), ...at160("Animal and Environmental Biology", "Biology", "Biotechnology", "Chemistry", "Environmental Chemistry and Toxicology", "Environmental Management and Toxicology", "Forensic Science", "Geology", "Mathematics", "Physics", "Statistics", "Telecommunication Science")] },
  { name: "Engineering and Technology", programmes: [...at180("Civil and Environmental Engineering", "Computer Engineering", "Electrical and Electronics Engineering", "Mechanical Engineering", "Mechatronics Engineering"), ...at160("Agricultural and Biosystems Engineering", "Biomedical Engineering", "Mining Engineering")] },
  { name: "Environmental Sciences, Design and Management", programmes: [...at180("Architecture"), ...at160("Building Technology", "Environmental Science and Management", "Estate Management", "Forestry and Environmental Management", "Industrial Design", "Quantity Surveying", "Surveying and Geoinformatics", "Tourism and Hospitality Management", "Urban and Regional Planning")] },
  { name: "Computing", programmes: [...at180("Computer Science", "Cyber Security", "Software Engineering"), ...at160("Artificial Intelligence", "Data Science", "Information and Communication Technology")] },
  { name: "Basic Medical Sciences", programmes: at160("Human Anatomy", "Physiology") },
];
