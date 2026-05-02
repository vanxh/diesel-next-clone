# Diesel UAE Homepage Clone (Next.js)

Visual clone of the Diesel UAE homepage (`ae.diesel.com`) built with Next.js 14 App Router + TypeScript. Educational / portfolio project — not affiliated with Diesel S.p.A.

## Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Plain CSS (no Tailwind)
- Local image assets in `public/assets/`

## What's in it

- Full-viewport hero with the iconic red Diesel logo block top-left
- Compact red/white top navigation (Sale, What's New, Denim, Men, Women, Kids)
- Hover mega-menu preview with promo image
- Slide-down cart panel with live count badge
- Sale CTA card positioned at the spec coordinate (x=582, y=352, w=400, h=115 on 1563-px viewport)
- "Our Picks" horizontal carousel with arrow scroll buttons
- Men's / Women's split image tiles with hover zoom
- "Most Wanted" red-bordered product cards: heart wishlist, size selector, price (with old price strike-through), Add-to-Bag with counter feedback
- Black footer with newsletter signup
- Responsive: mobile/tablet breakpoints at 1100px and 720px

## Run

```bash
npm install
npm run dev -- --port 3100      # local dev: http://localhost:3100
npm run build                   # production build
npm run start -- --port 3100    # production server for tunnel hosting
```

## Hosted demo

- Public URL: https://diesel.coolcoders.xyz/
- Local production server: `http://localhost:3100`
- Cloudflare Tunnel config: `~/.cloudflared/diesel-next-clone.yml`
- macOS LaunchAgents keep both processes alive on login:
  - `com.pengu.diesel-next-clone.next`
  - `com.pengu.diesel-next-clone.tunnel`

## Layout reference widths

The site is tuned to look pixel-aligned to the Diesel reference at:

- Desktop: 1280 px and 1563 px viewport widths
- Tablet: 1100 px down
- Mobile: 720 px down

## Brand tokens

| Token        | Value     |
| ------------ | --------- |
| Diesel red   | `#e4002b` |
| Diesel black | `#000`    |
| Body font    | Helvetica Neue / Arial |
| Display font | Impact (condensed fallback) |

## Files

```
app/
  layout.tsx
  page.tsx
  globals.css
components/
  CartContext.tsx   – cart state via Context
  Header.tsx        – logo + topbar + nav + mega-menu + cart panel
  Hero.tsx          – full-viewport hero + sale CTA
  Carousel.tsx      – horizontal heritage-fits carousel
  CategoryTiles.tsx – men/women split tiles
  MostWanted.tsx    – red-bordered product cards
  Footer.tsx
public/assets/      – logo, hero, carousel, category, sale images
```

## Notes

- All marketing copy is original placeholder text. No copyrighted Diesel campaign text is reproduced.
- Images are sourced from public Diesel CDN URLs and copied locally for demo purposes only.
- The fallback sale background image was unavailable on the source CDN, so the sale CTA uses a solid red card per the spec coordinates.
