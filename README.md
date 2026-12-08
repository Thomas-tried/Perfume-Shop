# Perfume Shop (React)

1. Start the perfume backend (http://localhost:3009).
2. `yarn install` (first time only), then `yarn start` -> http://localhost:3000
3. The API address is in `.env` (REACT_APP_API_URL).

## Where to edit things
- Colours and fonts: `src/css/index.css` (the palette block at the top) and `src/app/MaterialTheme/index.ts` (button colours)
- Sponsors, Paris address: top of `src/app/screens/productsPage/Products.tsx`
- Shop address, phone, email: top of `src/app/components/footer/index.tsx`
- Atelier events: top of `src/app/screens/homePage/Events.tsx`
- Brand film: top of `src/app/screens/homePage/Advertisement.tsx`

## Fill in before launch
- Footer address, phone, email: `src/app/components/footer/index.tsx`
- Sponsors and the Paris address: top of `src/app/screens/productsPage/Products.tsx`
- Events: top of `src/app/screens/homePage/Events.tsx`
- Brand film: top of `src/app/screens/homePage/Advertisement.tsx` (put the video in `public/video`)
- Help texts: `src/lib/data/faq.ts` and `src/lib/data/terms.ts` (replace the [BRACKETS])
