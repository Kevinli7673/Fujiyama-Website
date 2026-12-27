const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Fujiyama+Japanese+Steakhouse+2571+E+County+Road+48+Bushnell+FL+33513";

const hours = [
  ["Tuesday – Saturday", "11 AM – 9:30 PM"],
  ["Sunday", "Noon – 9 PM"],
  ["Monday", "Closed"],
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-label="Hours and location"
      className="mx-auto grid max-w-6xl scroll-mt-16 gap-8 px-6 pt-12 md:grid-cols-2 md:px-8 md:pt-20"
    >
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Hours</h2>
        <dl className="mt-3 divide-y divide-ink/10 text-[0.9375rem]">
          {hours.map(([day, time]) => (
            <div
              key={day}
              className="flex flex-wrap justify-between gap-2 py-3"
            >
              <dt className="text-body">{day}</dt>
              <dd className="tabular-nums">{time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Location</h2>
        <address className="mt-5 not-italic leading-relaxed">
          2571 E County Road 48
          <br />
          Bushnell, FL 33513
        </address>
        <div className="mt-3 flex flex-wrap gap-x-6 text-[0.9375rem] font-medium">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 text-primary underline underline-offset-4 hover:text-ink"
          >
            Open in Maps
          </a>
          <a
            href="tel:+13525691017"
            className="py-3 underline decoration-ink/30 underline-offset-4 hover:text-primary"
          >
            (352) 569-1017
          </a>
        </div>
      </div>
    </section>
  );
}
