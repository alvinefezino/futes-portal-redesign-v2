import type { Metadata } from "next";
import StudentPortal from "@/components/StudentPortal";

export const metadata: Metadata = { title: "Student Demo | FUTES-IYIN" };

export default async function Page({ params }: { params: Promise<{ screen: string }> }) {
  return <StudentPortal id={(await params).screen} />;
}
