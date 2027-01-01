import Image from "next/image";
import Link from "next/link";
import lunch from "../assets/reviews/hibachi-steak-shrimp.webp";
import dinner from "../assets/reviews/sushi-sashimi-combo.webp";

const highlights = [
  {
    title: "Hibachi Steak & Shrimp",
    meta: "Lunch · Tue–Sat, 11:00 AM – 3:00 PM",
    description: "Grilled steak and shrimp with fried rice and vegetables.",
    image: lunch,
    alt: "Hibachi steak and shrimp with fried rice and vegetables",
  },
  {
    title: "Sushi & Sashimi Combo",
    meta: "Dinner",
    description: "Hand-rolled sushi and fresh-cut sashimi, prepared to order.",
    image: dinner,
    alt: "Sushi rolls and sashimi combo platter",
  },
];

function Menu() {
  return (
    <section id="menu" className="pt-16 md:pt-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <h2 className="text-balance text-2xl sm:text-[1.75rem] font-semibold leading-tight tracking-tight md:text-4xl">
            Lunch &amp; dinner
          </h2>
          <Link
            href="/menu"
            className="py-3 text-sm font-medium text-primary underline underline-offset-4 hover:text-ink"
          >
            View full menu
          </Link>
        </div>

        <div className="mt-5 grid gap-10 md:mt-6 md:grid-cols-2 md:gap-8">
          {highlights.map(({ title, meta, description, image, alt }) => (
            <article key={title}>
              <div className="overflow-hidden">
                <Image
                  src={image}
                  alt={alt}
                  sizes="(min-width: 1152px) 528px, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[2/1] md:aspect-[3/2] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.02]"
                />
              </div>
              <p className="mt-3 text-sm text-body">{meta}</p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-1 leading-relaxed text-body">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
