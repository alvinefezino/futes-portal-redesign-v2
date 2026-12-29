import Link from "next/link";

export default function NotBuilt({ back, backLabel }: { back: string; backLabel: string }) {
  return (
    <main className="wrap py-24 text-center">
      <h1 className="font-display text-4xl text-green">Page not built yet</h1>
      <p className="mt-3">We are still working on this page.</p>
      <Link href={back} className="btn mt-8 bg-green text-white">{backLabel}</Link>
    </main>
  );
}
