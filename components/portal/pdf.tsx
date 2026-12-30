'use client';
import type { ReactNode } from 'react';
import { toast } from 'sonner';
import { useStudent } from './student';
import * as I from './icons';
export type Row = (string | number)[];
export type PdfProps = { title: string; head: string[]; body: Row[] };
export async function makePdf(title: string, head: string[], body: Row[], student: string) {
  try {
    const { jsPDF } = await import('jspdf');
    const { default: table } = await import('jspdf-autotable');
    const d = new jsPDF();
    table(d, { head: [head], body, startY: 46, margin: { top: 46 }, headStyles: { fillColor: [0, 100, 0] }, didDrawPage: () => {
      d.setTextColor(0, 100, 0).setFontSize(13).text('Federal University of Technology & Environmental Sciences, Iyin-Ekiti', 14, 16, { maxWidth: 182 });
      d.setTextColor(30).setFontSize(12).text(title, 14, 29);
      d.setFontSize(9).text(student, 14, 36);
      d.setTextColor(200, 40, 50).text('SAMPLE ONLY. Dummy data. Not a valid university document.', 14, 42);
    } });
    d.save(title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.pdf');
    toast.success('PDF downloaded', { description: title });
  } catch {
    toast.error('Could not create the PDF', { description: 'Check your connection, then try again.' });
  }
}
export function PdfButton({ title, head, body, children = 'Download PDF' }: PdfProps & { children?: ReactNode }) {
  const s = useStudent();
  return <button type="button" className="btn pdf" onClick={() => makePdf(title, head, body, `${s.name} (${s.matric}) - ${s.programme}`)}><I.Download size={18} />{children}</button>;
}
