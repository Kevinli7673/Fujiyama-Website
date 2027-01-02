import Image from "next/image";
import Link from "next/link";
import dragonRoll from "../assets/reviews/dragon-roll.webp";

export default function Hero() {
  return (
    <section className="hero mx-auto grid max-w-6xl items-center gap-8 px-6 pt-9 md:grid-cols-2 md:px-8 md:pt-14">
      <div>
        <h1 className="text-balance text-[clamp(2.5rem,9vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] lg:text-[3.75rem]">
          Hibachi &amp; sushi
          <br />
          in Bushnell
        </h1>
        <p className="mt-4 max-w-sm text-pretty text-base leading-relaxed text-body md:text-lg">
          A family-owned Japanese steakhouse on County Road 48 since 2016.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href="/menu"
            className="inline-flex min-h-12 items-center justify-center bg-primary px-6 font-semibold text-white hover:bg-ink"
          >
            View menu
          </Link>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-ink/40 underline-offset-4 hover:text-primary"
          >
            Hours &amp; location
          </a>
        </div>
      </div>
      <Image
        src={dragonRoll}
        alt="Dragon roll topped with avocado, eel sauce and orange roe"
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="(min-width: 1152px) 528px, (min-width: 768px) 50vw, 100vw"
        className="aspect-[3/2] w-full object-cover md:aspect-[4/3]"
      />
    </section>
  );
}
