import Hero from "../components/Hero";
import Story from "../components/Story";
import Menu from "../components/Menu";
import Contact from "../components/Contact";
import Nav from "../components/Nav";
import { pageMetadata } from "@/lib/metadata";
import { MAPS_URL, NAME, SITE_URL, STREET } from "@/lib/restaurant";

export const metadata = pageMetadata(
  "/",
  "Fujiyama Japanese Steakhouse | Hibachi & Sushi in Bushnell, FL",
  `Visit Fujiyama in Bushnell, Florida for hibachi, hand-rolled sushi and sashimi. Browse the menu, check hours and get directions to ${STREET}.`,
);

function RestaurantJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: NAME,
    image: SITE_URL + "/og-image.jpg",
    url: SITE_URL,
    hasMap: MAPS_URL,
    telephone: "+1-352-569-1017",
    priceRange: "$$",
    servesCuisine: ["Japanese", "Sushi", "Hibachi", "Steakhouse"],
    address: {
      "@type": "PostalAddress",
      streetAddress: STREET,
      addressLocality: "Bushnell",
      addressRegion: "FL",
      postalCode: "33513",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6682687,
      longitude: -82.1466783,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "11:00",
        closes: "21:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "12:00",
        closes: "21:00",
      },
    ],
    hasMenu: SITE_URL + "/menu",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function Home() {
  return (
    <>
      <RestaurantJsonLd />
      <main className="bg-white text-ink">
        <Nav />
        <Hero />
        <Contact />
        <Menu />
        <Story />
      </main>
    </>
  );
}
