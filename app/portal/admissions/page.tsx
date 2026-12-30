import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import LoginPage from "@/components/LoginPage";

export const metadata: Metadata = { title: "Admissions Portal | FUTES-IYIN" };

export default function PortalAdmissions() {
  return (
    <LoginPage crumbs={[["EduPortal", "/portal"], ["Admissions"]]} image="/portal/admissions.jpg" title="Returning applicants" subtitle="Sign in to the 2026/2027 Post-UTME screening portal." idLabel="JAMB Registration No." idName="jambRegNo" demo="/portal/dashboard" signUp="Don’t have an account yet? Create one now" portal="https://portal.futes.edu.ng/apply">
      <div className="border-t-4 border-orange bg-white">
        <div className="wrap max-w-4xl py-10 md:py-14">
          <Checklist />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="mailto:portal.support@futes.edu.ng" className="btn justify-center break-all bg-green text-white">Email portal.support@futes.edu.ng</a>
            <a href="https://wa.me/2347033281680" className="btn justify-center border-2 border-green text-green">WhatsApp 07033281680</a>
          </div>
        </div>
      </div>
    </LoginPage>
  );
}
