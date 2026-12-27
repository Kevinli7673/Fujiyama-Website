# Fujiyama Japanese Steakhouse

The homepage and searchable menu are a static Next.js export. The site builds without a database, email service, or API credentials.

## Development

1. Install dependencies with `npm ci`.
2. Run `npm run dev` to develop locally.
3. Run `npm run lint` and `npm run build` before publishing.
4. Use `npm start` to preview the generated `out/` directory.

Deploy the contents of `out/` on a static host with clean URLs. A direct request for `/menu` must serve `menu.html`. Missing paths should return HTTP 404.

## Content and search

- Edit dishes and prices in `src/app/menu/menu-data.ts`. The exported HTML includes every category.
- Keep the address in `src/lib/restaurant.ts`, the hours in `src/components/Contact.tsx`, and the restaurant details in `src/app/page.tsx` consistent with the Google Business Profile.
- The social preview is `public/og-image.jpg`. Update its dimensions and alt text in `src/lib/metadata.ts` when replacing it.
- For Google Search Console HTML tag verification, set `GOOGLE_SITE_VERIFICATION` to the tag's content value before building. It is public and optional.
- Once the configured domain serves the site, verify ownership in Search Console and submit `/sitemap.xml`. Set the Business Profile website and menu links to the homepage and `/menu` on that domain.
