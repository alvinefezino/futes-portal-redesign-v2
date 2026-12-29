import type { Metadata } from "next";
import Image from "next/image";
import FoundationSignIn from "@/components/FoundationSignIn";

export const metadata: Metadata = { title: "Pre-Degree (Foundation Programme) | FUTES-IYIN" };

export default function PreDegree() {
  return (
    <main className="grid lg:grid-cols-2">
      <section className="bg-deep text-white">
        <Image src="/slides/slide-3.jpg" alt="Campus master plan seen from above" width={1884} height={757} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-44 w-full border-b-8 border-orange object-cover lg:h-80" />
        <div className="px-5 py-8 lg:px-12 lg:py-12">
          <nav aria-label="Breadcrumb" className="text-sm"><a href="/" className="underline">Home</a> / Admissions / <span aria-current="page">Pre-Degree</span></nav>
          <h1 className="mt-4 font-display text-4xl md:text-6xl">Foundation Programme</h1>
          <p className="mt-4 max-w-prose text-lg">Start your journey to a FUTES-IYIN degree through the Pre-Degree programme.</p>
        </div>
      </section>
      <section className="flex justify-center px-5 py-12 lg:items-center">
        <FoundationSignIn />
      </section>
    </main>
  );
}
