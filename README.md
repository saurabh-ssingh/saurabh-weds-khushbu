# Saurabh & Khushbu · Wedding Invitation

A mobile-first, single-page invitation built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to type-check and create a production build and `npm run preview` to inspect it locally.

## Personalize the invitation

- Edit [weddingConfig.ts](src/data/weddingConfig.ts) for the couple’s names, copy, story, events, venue, gallery, and audio path. The confirmed February 2027 dates are configured. The event times are pending. Set the wedding time in 24-hour format when confirmed. Until then, both countdowns target the start of the wedding day in India.
- Replace the placeholder images and music in [public/media](public/media), and update the corresponding alternative text and captions. The images depict a fictional couple and were generated for this invitation. The invitation plays the supplied Mangal Rang track from public/media/mangal-rang.m4a.
- Set the venue map and directions URLs. Each event can have its own destination.
- RSVP validates and previews the response in memory. It clears on reload. To collect replies, connect [the RSVP service](src/services/rsvp.ts) to a backend and update the form copy and confirmation to reflect the real submission result.
- The page title and social sharing details are set directly in [index.html](index.html) so crawlers can read them from the initial HTML.

## Deploy and share

1. If the production domain changes, update the absolute canonical, page, and preview image URLs in `index.html`.
2. Run `npm ci` and `npm run build`, then publish `dist/` to any static host. For a Git-connected static host, set the build command to `npm run build` and the output directory to `dist`.
3. Check the public link and its WhatsApp preview before forwarding it to guests. The preview uses [wedding-preview.jpg](public/wedding-preview.jpg), a 1200 × 630 image composed using the site’s existing floral and placeholder portrait assets.

## Placeholder artwork

The built-in image generator created the artwork in `public/media/florals.jpg`, `portrait.jpg`, `walk.jpg`, and `hands.jpg`. The favicon uses the same floral artwork.

> Generate a landscape 3:2 luxury Indian wedding visual contact sheet in a precise 2x2 grid with no gutters, no typography. Top left: antique deep oxblood red invitation paper with elaborate softly lit vintage Indian miniature-style dusty rose, terracotta and gold peony flower branches entering from all four corners; leave entire middle empty flat dark burgundy, very dark and readable under white text, elegant grain. Other three equal quadrants are distinct photoreal wedding photos of the same fictional Indian couple, groom in ivory sherwani with dark hair and bride in deep maroon lehenga with gold jewelry: top right waist-up romantic portrait in sandstone palace arch, bottom left full-length walking together through a warm sandstone colonnade, bottom right intimate close-up of intertwined henna hands and jewelry. Warm luxury editorial film photography. Each quadrant is separately cropped for a website. No borders, no watermarks.

### Floral cover backdrop

The built-in image generator produced the cover backdrop at `public/media/invitation-florals.jpg`.

> Generate a wide 3:2 photographic luxury Indian wedding invitation styling background, top-down flat lay, full bleed. Deep plum-burgundy handmade paper with velvet-like fine fibre texture; softly illuminated antique Indian zari gold thread embroidery along sides, winding branches with dusty blush garden roses, dark rose and ivory jasmine, richly detailed leaf veins, arranged in balanced but organic corner clusters. Put the most beautiful blooms in the outer left and right third, especially top left and bottom right, and a few scattered small petals near upper and lower edges. Middle 48% mostly quiet deep wine surface, designed to be obscured by a centered tall ivory invitation in a website. Realistic physical objects, elegant quiet luxury, muted colors, diffuse editorial light from upper left. No invitation, no envelope, no paper card, no text, no lines, no borders, no watermark.
