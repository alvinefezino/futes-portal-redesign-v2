import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { LOGO } from "./data";
import FoundationSignIn from "./FoundationSignIn";

type Props = Omit<ComponentProps<typeof FoundationSignIn>, "heading"> & { crumbs: [label: string, href?: string][]; image: string; children?: ReactNode };

// The one login design. Every login page renders this and changes only the words and photo.
export default function LoginPage({ crumbs, image, children, ...form }: Props) {
  return (
    <main className="bg-paper">
      <div className="wrap py-6 md:py-12">
        <nav aria-label="Breadcrumb" className="text-sm">
          <a href="/" className="underline">Home</a>
          {crumbs.map(([label, href]) => (
            <span key={label}> / {href ? <a href={href} className="underline">{label}</a> : <span aria-current="page">{label}</span>}</span>
          ))}
        </nav>
        <div className="mx-auto mt-6 grid max-w-md overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm lg:max-w-4xl lg:grid-cols-2">
          <div className="relative hidden lg:block">
            <Image src={image} alt="" fill sizes="(min-width: 1024px) 448px, 1px" className="object-cover object-top" />
          </div>
          <div className="border-t-8 border-green p-5 sm:p-8">
            <Image src={LOGO} alt="FUTES-IYIN" width={310} height={77} className="mb-6 h-12 w-auto" />
            <FoundationSignIn heading="h1" {...form} />
            <a href="/portal" className="btn mt-4 w-full justify-center border-2 border-green text-green">Portal home</a>
          </div>
        </div>
      </div>
      {children}
    </main>
  );
}
