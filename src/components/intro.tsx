import { tagline } from "@/lib/site";

export function Intro() {
  return (
    <section className="page pt-6 pb-6">
      <h1 className="group text-2xl font-semibold tracking-tighter">
        <span>i&apos;m avan</span>
        <span className="opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
          sear (vishruth)
        </span>
      </h1>
      <p>{tagline()}</p>
    </section>
  );
}
