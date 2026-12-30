import type { Metadata } from "next";
import StudentPortal from "@/components/StudentPortal";

export const metadata: Metadata = { title: "Student Demo | FUTES-IYIN" };

export default function Page() {
  return <StudentPortal id="" />;
}
