# Antigravity prompt: painted visuals, logo assets and animated icons for EM Rice Traders

Copy everything below the line into Antigravity.

---

## Role and goal

You are working in an existing, finished Next.js website for **EM Rice Traders**, a rice trading and supply business in South India (Tamil Nadu). They sell rice to households, retail shops, hotels/caterers and wholesale buyers.

Your job has three parts:

1. **Analyse the website**, then generate a consistent set of **hand-painted, canvas-style images** and place them where they make the site stronger.
2. **Produce the logo and brand image assets** (favicon, app icons, social share image) from the existing logo.
3. **Replace every icon on the site with animated icons from `pulsoicon-react`**, wired so they play when the visitor interacts with the *label, button, link or card* that contains them, plus click-, loop- and scroll-triggered motion where it adds meaning.

Do not redesign the site, rewrite the copy or change the colour palette. The layout, text and brand are approved. You are adding art and motion.

## Step 0: read the project first

- Stack: **Next.js 16.4.6** (App Router, `src/app`), React 19.3, **Tailwind CSS 4** loaded through `@tailwindcss/turbopack` (see `next.config.ts`; there is no PostCSS config). This version of Next has breaking changes, so read the relevant guide in `node_modules/next/dist/docs/` before using an API (especially `next/image`, metadata files and fonts).
- Read these files before generating anything:
  - `src/app/globals.css`: design tokens and the palette rationale in the header comment.
  - `src/constants/site.ts`: business data, rice varieties, audiences, work steps.
  - `src/components/brand/Logo.tsx`: the logo (seal + wordmark).
  - `src/components/art/Paddy.tsx`: the current SVG illustrations, which painted images will partly replace.
  - Every page in `src/app/*/page.tsx` and every component in `src/components/**`.
  - `public/brand/` (exported logo files) and `scripts/export-brand.mjs`.
- Run `npm run dev` and look at every page (`/`, `/about`, `/products`, `/wholesale`, `/contact`, `/brand`) at 1440px and 390px wide. Write a short list of the sections where a painted image would add the most, before you generate anything.

### Brand facts you must keep

- Palette (60/30/10):
  - **Rice ivory** `#F6F1E6` / `#FCFAF5` / `#EDE4D1`: page backgrounds.
  - **Paddy green** `#1F3D2B` (dark `#0F2116`, `#16301F`; mid `#2A5039`, `#3B674B`; light `#7F9E86`, `#C6D4C5`).
  - **Husk gold** `#D3A24E` (`#DDB163`, `#E9C987`, `#B8862B`, text-on-ivory `#8A6316`).
  - **Clay** `#A8532F`: tiny accents only.
- Fonts: Newsreader (display serif) and Manrope (sans). They are already loaded with `next/font`.
- Logo: a sack-stamp seal (a ring of 30 rice grains around an "EM" monogram) plus the wordmark "EM Rice Traders / RICE TRADING & SUPPLY".
- Contact: phone and WhatsApp +91 99529 30376, email emricetraders2025@gmail.com.
- Honesty rules: no invented statistics, customer counts, years in business, certifications, testimonials or awards. No people who look like real, identifiable individuals.

## Part 1: painted images

### Style reference: duna.com (analyse it, do not copy it)

Open https://duna.com and study how its imagery works. Use it only as a **style reference**. Do not copy its images, compositions, layout, wording or logo.

What to take from it:

- **Medium:** looks like gouache or oil paint on textured paper or canvas, in the tradition of hand-painted animated-film backgrounds. Visible brush strokes, soft dry-brush edges, painterly clouds, light film grain. Not photographic and not glossy 3D. No vector-flat look.
- **Light:** golden-hour or soft dawn/dusk light, warm highlights and cool shadows, atmospheric perspective (distant hills get lighter and bluer).
- **Composition:** wide, calm landscapes with a low horizon and a large quiet sky or water area where text can sit. Tiny human figures, if any, only for scale (for example one person resting on a bench far away). Plenty of negative space.
- **Integration with the page:** the images **melt into the page background**. The hero image fades to the page colour at the bottom so the headline and paragraph sit half on the painting and half on the page. The footer is a full painted scene with ivory links over it. Some sections use a **soft, blurred, painterly gradient** (no subject at all) as a background, with small floating white pill labels drifting across it.

### How to adapt it to this business

Translate that style into **South Indian rice country**, painted in the EM Rice Traders palette. Use greens from paddy, gold from ripe grain and husk, ivory and peach skies, and muted blue-green hills. A little soft lilac in far hills is fine for atmospheric depth, but the overall feel must stay green-gold-ivory.

Subject vocabulary: ripe golden paddy bowing in the breeze, flooded young green paddy fields with mirror reflections, field bunds (raised paths), coconut and palmyra palms, distant blue-green hills, a village threshing yard, a rice mill or godown (warehouse) with stacked jute sacks in warm window light, a bullock cart or small lorry loaded with sacks on a country road, brass and wooden rice measures, heaps of grain.

Never include in any generated image:

- text, letters, numbers, watermarks or signatures
- logos or brand names
- modern clutter: billboards, plastic, power lines in the foreground
- recognisable faces; figures stay small, from behind or in silhouette
- wheat (it must read as rice or paddy)

### Consistency

1. Generate the **home hero first**. Iterate until it is right, then use it as the **style reference image** for every other generation so the whole set looks painted by one hand.
2. Keep one style suffix on every prompt, for example: *"hand-painted gouache and oil on textured canvas, soft dry-brush strokes, painted animated-film background style, golden-hour light, atmospheric perspective, gentle film grain, muted paddy green, harvest gold and warm ivory palette, calm and premium, no text, no logos"*.
3. Generate at the largest size your tool allows, then export optimised files (see Technical rules).

### Image list (filenames, placement, framing)

Save to `public/images/`. In each composition, leave the space listed as "text-safe" quiet: sky, water or haze, with no detail.

| # | File | Where it goes | Ratio | Scene | Text-safe area | Edge treatment |
|---|------|---------------|-------|-------|----------------|----------------|
| 1 | `hero-paddy-dawn` | Home hero, full-bleed behind the headline | 16:9 desktop, plus a 4:5 crop for mobile | Wide view across ripe golden paddy at dawn, a winding flooded channel reflecting a peach-gold sky, a few coconut palms, layered blue-green hills, birds far away | Centre and lower centre | Bottom ~30% fades into `#F6F1E6` |
| 2 | `footer-dusk-field` | Full footer background | 16:9 (footer is about 880px tall on desktop) | Dusk over green paddy, one large neem or banyan tree on the left, distant hills, a tiny farmer resting on a field bund in the middle distance | Top 45% (links sit there), so keep the sky calm | Top edge darkened toward `#16301F` for legible ivory links |
| 3 | `haze-green-gold` | Background of a new "what we handle" section with floating pills (see Part 3) | 16:9 | No subject: a soft, heavily blurred painterly sky in sage green, husk gold and grey-teal, like clouds out of focus | Whole image | None (it sits in a rounded or full-bleed band) |
| 4 | `about-godown` | About page hero (right side, or full-bleed with a fade) | 4:3 | Inside a rice godown: stacked jute sacks, warm light from a high window, dust in the light beam, wooden weighing scale | Left third | Left edge fades to ivory |
| 5 | `products-still-life` | Products page hero | 4:3 | Still life on a wooden table: brass and wooden rice measures filled with different rice (long slender, short bold, tiny aromatic), loose grains spilled, a jute sack corner | Right third | Soft vignette |
| 6 | `wholesale-mill-yard` | Wholesale page hero | 4:3 | Morning at a mill yard: a small lorry or bullock cart loaded with sacks, paddy drying on a yard, palms behind | Upper sky | Bottom fades to ivory |
| 7 | `contact-village-road` | Contact page hero | 4:3 | Quiet village road between paddy fields at golden hour, a small shop with an open shutter far away | Sky | Bottom fades to ivory |
| 8–13 | `variety-<slug>` (one per rice in `site.ts`: ponni-raw, ponni-boiled, sona-masoori, idli-rice, seeraga-samba, basmati) | Inside each product tag card, replacing the grain drawing area | 4:3, small | A close, painterly still life of that rice in a brass measure or on a banana leaf. Grain shape must match the variety (Basmati extra-long and slender, Seeraga Samba tiny, Idli short and bold, boiled rice slightly creamier in colour) | None | Rounded corners in CSS |
| 14 | `cta-dusk-haze` | The green "enquiries" call-to-action band | 21:9 | Abstract painterly dusk sky in deep paddy green and gold haze | Left 60% | Rounded via CSS |
| 15 | `404-scarecrow` | Not-found page | 1:1 | A lone scarecrow in an empty harvested field at dusk | Bottom | None |

Show me the hero (1) and footer (2) before you generate the rest. If something on this list does not fit the site once you have analysed it, say so and propose an alternative instead of forcing it in.

### Technical rules for images

- Convert to **AVIF and WebP**. Keep the hero under ~350 KB and the others under ~200 KB at 2x display size. Keep the originals in `design/source-art/` (outside `public/`).
- Use `next/image` with correct `sizes`, `priority` only on the hero, and `placeholder="blur"` (static imports give the blur automatically).
- Do the fade-into-page in **CSS**, not baked into the file, so the image still works if the background colour changes: `mask-image: linear-gradient(to bottom, #000 60%, transparent)`. Also add a light grain overlay (reuse the `.paper` texture idea in `globals.css`).
- Every image gets real `alt` text describing the scene. Purely decorative hazes use `alt=""`.
- For text placed over images, check contrast (WCAG AA). Add a gradient scrim behind text if needed; never lower the text colour's contrast to make it fit.
- Mobile: supply art-directed crops (`<picture>` or separate `next/image` per breakpoint) so the subject stays visible at 390px.
- Retire the old SVG `PaddyScene` where the painting replaces it. Keep `StalkPair` and `Grain` only where they still look right next to the paintings, and delete unused code.

## Part 2: logo and brand assets

The logo concept is approved. Do not invent a new logo, and keep the logo **flat vector**, not painted.

- Convert the "EM" monogram and the wordmark text to **outlined paths**, so `public/brand/*.svg` no longer depend on embedded fonts. Use the exact Newsreader and Manrope glyphs and keep the current spacing. Keep the five existing variants: `em-mark`, `em-mark-ivory`, `em-mark-gold`, `em-logo`, `em-logo-light`.
- Add a **stacked lockup** (seal above the wordmark) and a **one-colour version** (paddy green) for stamping on jute sacks and printing.
- Generate `src/app/icon.svg` from the outlined mark, `src/app/apple-icon.png` (180×180) and `src/app/favicon.ico` (16/32/48). At 16–32px, use a simplified seal with fewer, larger grains, so the icon stays legible.
- Create `src/app/opengraph-image.png` (1200×630): the hero painting with an ivory band and the logo lockup. The only text allowed is the wordmark, from the vector logo, not generated.
- Optional, painted: a small painterly "seal stamped on a jute sack" image for the About page "Our mark" section, if it looks better than the current flat seal there.
- Update `scripts/export-brand.mjs` and the `/brand` page so they list and show every asset.

## Part 3: animated icons with pulsoicon-react

Docs and live gallery: https://pulsoicon.com. Install with `npm install pulsoicon-react`. Read `node_modules/pulsoicon-react/README.md` fully before writing code.

### How the library works (use this, do not reinvent it)

- Same names and props as lucide-react. Import each icon by path to keep the bundle small: `import { Phone } from "pulsoicon-react/icons/phone"`.
- The icons use hooks. Re-export them from one **client module** (`"use client"`) so server components can use them. Replace the current hand-drawn `src/components/ui/icons.tsx` with that module and keep the existing export names (`ArrowRight`, `ArrowUpRight`, `Phone`, `Mail`, `Menu`, `Close`, `Plus`, `WhatsApp`) so imports elsewhere keep working. Map WhatsApp to the brand icon (`brand-whatsapp`). Check on pulsoicon.com that it exists, and pick a close alternative if it does not.
- **An icon plays automatically when the pointer enters, or keyboard focus moves into, its closest `button`, `a`, `label`, `summary`, `[role=button]`, `[role=link]`, `[role=tab]` or `[role=menuitem]`.**
- For any other container (cards, list rows, stat blocks), add `data-icon-trigger` to the container.
- Ref API: `startAnimation()` and `stopAnimation()`, both returning promises. `autoAnimated={false}` hands control to your code. The `play` prop drives the icon from state. Reduced motion is respected automatically; make sure your custom loops respect it too.
- A reference pattern for "play once when scrolled into view" already exists in another project: `D:\NextGen\Softwares\Velmurugan Website\src\components\ui\InViewIcon.tsx`. Read it and follow the same approach.

### Rule 1: the label is the trigger, not the icon

Hovering or focusing **anywhere** on the button, link, label, tab, card or row must play its icon. Never wire hover to the icon element alone. Check every placement: the icon must sit *inside* the interactive element, or the element must carry `data-icon-trigger`.

### Rule 2: use each trigger type where it means something

| Trigger | How | Use it for |
|---------|-----|------------|
| **Hover / focus** (default) | Automatic via the closest interactive parent or `data-icon-trigger` | All buttons, nav CTA, footer links with icons, contact cards, product tag cards, audience and promise cards |
| **Click** | `ref.startAnimation()` in the click handler (`autoAnimated={false}` if hover should not also play it) | Form submit buttons (send icon flies), "Send by email", filter tabs on Products, mobile menu toggle (menu ↔ x), copy-to-clipboard for phone and email (add a small copy button that plays a check icon and shows "Copied") |
| **State (`play`)** | Bind `play` to state | FAQ items (`plus` rotates while open), active filter tab, form validation error (alert icon), menu open state |
| **In view, once** | IntersectionObserver, then `startAnimation()` once, as in `InViewIcon` | Icons in the "Who we supply", "How we work", promises and wholesale benefit sections, staggered by about 120ms so a row plays in sequence |
| **Loop** | A small `LoopIcon` wrapper: `autoAnimated={false}`, plays every N seconds with a pause between, **stops when off-screen** (IntersectionObserver) and when the tab is hidden (`visibilitychange`), and does nothing under `prefers-reduced-motion` | Only 2–3 places, so it stays calm: the floating WhatsApp button (about every 6s), a small "scroll" cue under the hero, and the phone icon in the top contact bar |

### Suggested icon map (confirm the names on pulsoicon.com, choose the closest match)

- Audiences: Households `house`, Retailers `store`, Hotels & caterers `chef-hat`, Wholesale buyers `warehouse` or `container`.
- How we work: Sourced `sprout` or `wheat`*, Checked `scan-search`, Packed `package`, Delivered `truck`. (*Only use `wheat` if no rice or grain icon exists; prefer `sprout` or `leaf`.)
- Promises (About): Fair weight `scale`, Clear pricing `indian-rupee` or `receipt`, Consistent quality `badge-check`, On-time delivery `clock`.
- Wholesale benefits: Consistent lots `layers`, Packing `package-open`, Regular supply `calendar-sync` or `repeat`, Samples first `hand-platter` or `gift`.
- Contact cards: `brand-whatsapp`, `phone`, `mail`. Contact form: `send`, `mail`.
- Product filter tabs: All `layout-grid`, Raw `sun`, Boiled `flame` or `cooking-pot`, Aromatic `sparkles` or `flower`.
- Utility: `arrow-right`, `arrow-up-right`, `plus`, `menu`, `x`, `chevron-down`, `copy`, `check`, `circle-alert`.

Icon styling: inherit `currentColor`, `strokeWidth` about 1.6 to match the light display typography, sizes 16–24px. Gold (`text-husk-500`) icons inside green chips on dark sections, and paddy green on ivory.

## Part 4: new visual pieces

1. **"What we handle" floating-pill section** (inspired by Duna's third section, built in this brand). Full-bleed painted `haze-green-gold` background, a centred heading in Newsreader (for example "Everything between the mill and your shelf") and a short line, plus 8–10 small ivory pills with a dot and a pulsoicon, slowly drifting. Labels: Ponni & Sona Masoori, Idli rice, Seeraga Samba, Basmati, Retail packing, Bulk orders, Door delivery, Fair weight, Same-lot supply, WhatsApp quotes.
   - Each pill is a link to the right page or section, so hovering the pill plays its icon (Rule 1).
   - Drift is pure CSS transforms with different durations. It pauses on hover and stops under reduced motion.
   - On mobile, pills become a two-row horizontal marquee instead of scattered positions.
   - Place it on the home page between "Who we supply" and "How we work".
2. **Hero redesign around the painting:** a full-bleed image, the headline and paragraph centred and overlapping the fade, the existing CTA buttons, and a small pill above the headline (Duna-style) that links to `/products` with an arrow icon. Keep the current headline and copy.
3. **Footer redesign around the painting:** the painting fills the footer, the link columns sit over the sky, and the bottom row stays as it is. Keep every link and all contact details.

## Acceptance checklist (verify before you report back)

- [ ] `npm run build` and `npm run lint` pass with no errors or warnings.
- [ ] Every page checked at 1440px and 390px. Attach screenshots of each page, before and after.
- [ ] Hovering and keyboard-focusing the **label or button text** (not just the icon) plays the icon. Test with Tab key navigation.
- [ ] Click, state, in-view and loop triggers each work where specified. Loops stop when off-screen and under reduced motion (test with the OS or DevTools setting).
- [ ] All images optimised, with `alt` text, no layout shift (explicit sizes or `fill` with a sized parent), and the hero LCP image uses `priority`.
- [ ] Text over images passes WCAG AA contrast.
- [ ] No generated image contains text, logos, wheat or identifiable faces.
- [ ] Palette, fonts, copy and contact details unchanged. No invented claims.
- [ ] List every file you added or changed, every image prompt you used, and anything you could not do, with the reason.
