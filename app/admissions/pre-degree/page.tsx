import type { Metadata } from "next";
import LoginPage from "@/components/LoginPage";

export const metadata: Metadata = { title: "Pre-Degree Login | FUTES-IYIN" };

export default function PreDegree() {
  return <LoginPage crumbs={[["Admissions"], ["Pre-Degree"]]} image="/slides/slide-3.jpg" title="Pre-Degree login" subtitle="Sign in to continue your Foundation Programme application." />;
}
