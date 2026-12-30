import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import SiteOnly from "@/components/SiteOnly";
import Loader from "@/components/Loader";
import "./globals.css";

const head = Fraunces({ subsets: ["latin"], variable: "--f-head" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--f-body" });

export const metadata: Metadata = {
  title: "FUTES-IYIN | Federal University of Technology and Environmental Sciences",
  description: "Innovation for sustainable future. Iyin-Ekiti, Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');var t=setTimeout(function(){if(document.readyState!=='complete')d.classList.add('slow')},700);function f(){clearTimeout(t);d.classList.remove('slow')}addEventListener('load',f);setTimeout(f,8000)" }} /></head>
      <body className="bg-white font-sans text-neutral-900 antialiased">
        <Loader />
        <SiteOnly><TopBar /><Navbar /></SiteOnly>
        {children}
        <SiteOnly><Footer /></SiteOnly>
      </body>
    </html>
  );
}
