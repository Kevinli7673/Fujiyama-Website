import type { Metadata } from "next";
import { NAME, SITE_URL } from "./restaurant";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, SITE_URL).href;
  const image = {
    url: new URL("/og-image.jpg", SITE_URL).href,
    width: 1200,
    height: 560,
    alt: "Dragon roll at Fujiyama Japanese Steakhouse in Bushnell, Florida",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: NAME,
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
