import Image from "next/image";
import { LOGO } from "./data";

// CSS only: it never waits for JavaScript or images, and shows once per session.
export default function Loader() {
  return (
    <div aria-hidden className="loader fixed inset-0 z-50 grid place-content-center justify-items-center gap-6 bg-white">
      <Image src={LOGO} alt="" width={310} height={77} priority className="h-auto w-72" />
      <div className="h-2 w-64 overflow-hidden rounded bg-neutral-200">
        <div className="loader-bar h-full origin-left bg-green" />
      </div>
    </div>
  );
}
