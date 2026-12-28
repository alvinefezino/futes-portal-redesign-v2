import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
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
      <head><script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.seen)d.classList.add('seen');else{sessionStorage.seen=1;setTimeout(function(){d.classList.add('seen')},1000)}}catch(e){d.classList.add('seen')}" }} /></head>
      <body className="bg-white font-sans text-neutral-900 antialiased">
        <TopBar />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
