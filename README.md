# Alanwar Al Shmalyt Travel

Marketing site for a travel agency in Oman. Next.js (App Router), TypeScript, React.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

## Structure

```
src/
  app/          Routes: /, /packages, /packages/[slug], /policies/[slug]; server action in actions/
  components/   layout/ home/ packages/ package-details/ inquiry/ ui/
  data/         All content: packages, itineraries, policies, homepage, contact details
  hooks/        Language, currency, wishlist and account (saved in the browser)
  i18n/         English and Arabic strings
  lib/          Search, pricing and date helpers
  styles/       One stylesheet per section, imported in order by app/globals.css
public/images/
```

## Common edits

- **Add a package:** add an entry to `src/data/packages.ts`. Its page, search results and counts update themselves. Its `gallery` can hold any number of photos; the desktop grid shows the first five and the viewer shows them all.
- **Add a day-by-day programme:** copy `src/data/itineraries/oman-experience.ts` and set it as the package's `details`. Without one, the page offers the itinerary on request.
- **Change the search dropdown:** edit the regions and cities in `src/data/locations.ts`. Package counts update themselves.
- **Change contact details:** `src/data/site.ts`.
- **Translate text:** add the key to both `src/i18n/en.ts` and `src/i18n/ar.ts`, then use `<T k="key" />`.

## Before going live

- Set `INQUIRY_WEBHOOK_URL` (see `.env.example`). Until then, production inquiries show an error with a WhatsApp link.
- Replace the placeholder functions in `src/lib/auth.ts` with a real service. `authenticate()` does not check passwords. `requestPasswordReset()` and `resetPassword()` only pretend to work in development and show an error in production.
- Add the social media links in `src/data/site.ts`.
