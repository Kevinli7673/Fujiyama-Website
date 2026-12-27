import type { GoogleRating } from "../lib/rating";

export default function Story({
  googleRating,
}: {
  googleRating: GoogleRating;
}) {
  return (
    <section
      id="story"
      className="mx-auto max-w-6xl scroll-mt-12 px-6 py-16 md:px-8 md:py-24"
    >
      <div className="grid gap-4 border-t border-ink/15 pt-8 md:grid-cols-2 md:gap-8">
        <h2 className="text-2xl font-semibold tracking-tight">Our story</h2>
        <div>
          <p className="max-w-lg text-pretty leading-relaxed text-body">
            Our family opened Fujiyama Japanese Steakhouse in 2016. We still run
            the restaurant today, rolling sushi by hand and cooking hibachi to
            order.
          </p>
          <p className="mt-4 text-sm font-medium">
            {googleRating.rating.toFixed(1)} on Google &middot;{" "}
            {googleRating.count.toLocaleString("en-US")}+ reviews
          </p>
        </div>
      </div>
    </section>
  );
}
