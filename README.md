# Jeep Aruba by Chance

Website built with [Next.js](https://nextjs.org) (App Router, TypeScript), exported as static files.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Where to edit

- `data/fleet.ts` – cars, prices and seasons
- `data/booking.ts`, `data/countries.ts` – booking form options
- `data/site.ts` – phone, email, address, social links, destinations
- `components/` – one file per page section
- `app/globals.css` – all styling
- `public/assets/` – photos, logos and video

## Bookings

The form emails bookings through [Web3Forms](https://web3forms.com) (see `lib/booking.ts`).
They go to the inbox that `bookingFormKey` in `data/site.ts` was created for; to change the inbox, create a new key there.
If sending fails, customers get WhatsApp and email buttons with their booking filled in.

## Deploying

- **GitHub Pages:** in Settings → Pages set Source to "GitHub Actions", then run the workflow once from the Actions tab. After that, every push to the default branch deploys.
- **Vercel:** import the repository; no settings needed.
