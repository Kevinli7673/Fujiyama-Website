import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/menu",
  "Hibachi & Sushi Menu | Fujiyama Japanese Steakhouse, Bushnell, FL",
  "Explore Fujiyama’s menu and prices in Bushnell, FL. Search hibachi dinners, signature rolls, sashimi, kids’ plates and drinks. Call (352) 569-1017 to order.",
);

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
