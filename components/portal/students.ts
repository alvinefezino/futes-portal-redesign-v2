// Demo records. Replace findStudent with a call to the portal's real student API.
export type Student = { matric: string; name: string; short: string; programme: string; level: number; session: string; semester: string; photo: string };
const base = { programme: 'B.Sc. Information and Communication Technology', level: 200, session: '2026/2027', semester: 'FIRST' };
const students: Student[] = [
  { ...base, matric: '2500000000', name: 'ADEYEMI, Tola Grace', short: 'ADEYEMI, Tola', photo: '/students/demo1.svg' },
  { ...base, matric: '2500000001', name: 'OKONKWO, Emeka David', short: 'OKONKWO, Emeka', photo: '/students/demo2.svg' },
];
export const findStudent = (matric?: string): Student | null => students.find(s => s.matric === matric) ?? null;
