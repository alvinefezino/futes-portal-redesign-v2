import type { Metadata } from "next";
import Dashboard from "@/components/Dashboard";

export const metadata: Metadata = { title: "Admissions Demo | FUTES-IYIN" };

export default async function Page({ params }: { params: Promise<{ screen: string }> }) {
  return <Dashboard id={(await params).screen} />;
}
