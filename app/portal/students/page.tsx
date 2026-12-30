import type { Metadata } from "next";
import LoginPage from "@/components/LoginPage";

export const metadata: Metadata = { title: "Student Login | FUTES-IYIN" };

export default function StudentLogin() {
  return <LoginPage crumbs={[["EduPortal", "/portal"], ["Students"]]} image="/portal/students.jpg" title="Student login" subtitle="Use your matric number or JAMB registration number." idLabel="Matric Number or JAMB Registration No." idName="username" demo="/portal/student-dashboard" signUp="Don’t have an account? Sign up" portal="https://portal.futes.edu.ng/" />;
}
