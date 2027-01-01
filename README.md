# Zoiko Enterprises website

Next.js 16 (App Router), TypeScript and Tailwind CSS 4, exported as a static site.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to /out
npm start        # serves /out
```

## Structure

- `app/`: one folder per route
- `components/home`, `components/about-us`, and so on: page sections, one file each
- `components/layout`: header, footer, opening loader, page transition
- `components/ui`: shared pieces
- `lib/`: all content data (brands, businesses, navigation, FAQs, corporate facts)
- `public/images`: artwork in several WebP sizes, listed in `lib/artwork.ts`
- `public/home`, `public/about-us`: original photos. `npm run images` compresses them to WebP in `public/images`; it also runs before `dev` and `build`

## Before launch

1. Copy `.env.example` to `.env.production` and set the domain and the enquiry form address.
2. Add verified company details in `lib/site.ts`. Empty values stay hidden on the site.
3. When a brand launches, change its status in `lib/brands.ts` and give it a page.
4. Replace concept artwork with approved photography where available.
5. Get legal review of the privacy, terms, disclaimer and accessibility pages.
