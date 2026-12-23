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
  app/          Routes: /, /packages, /packages/[slug], /policies/[slug], /account; server action in actions/
  components/   layout/ home/ packages/ package-details/ inquiry/ account/ ui/
  data/         All content: packages, itineraries, policies, homepage, contact details
  hooks/        Language, currency and account (saved in the browser)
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

- Set `RESEND_API_KEY` or `INQUIRY_WEBHOOK_URL` (see `.env.example`). Until then, production inquiries show an error with a WhatsApp link.
- Accounts (`src/lib/accounts.ts`) and sent enquiries (`src/lib/enquiries.ts`) are saved in the visitor's browser only. They don't sync between devices and there is no admin view. Connect a database and auth service there for that, and for password reset emails.
- Add the social media links in `src/data/site.ts`.
