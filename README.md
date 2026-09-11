# Light Barbershop

A Next.js website and Firebase content studio for Light Barbershop, Centereach, New York. Charcoal, warm gold and editorial typography pair with full-width photographic heroes.

```sh
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` creates the production build, `npm start` serves it, `npx tsc --noEmit` checks types, and `npm run lint` runs ESLint.

Public pages: `/`, `/about`, `/services`, `/gallery`, `/blog`, `/blog/[slug]`, `/contact`.

The Turkish admin studio at `/admin` manages blog posts, gallery images, categories, visitor messages and account settings. It connects to Firebase project **whitebarbar-3b688**. See [Firebase setup and import instructions](docs/firebase-setup.md).

Prepared content: **4 journal articles, 6 gallery entries, 3 categories**, stored in `src/data/starter-content.json`. Import it through the admin dashboard without overwriting existing records. Public pages render only active Firestore content; hidden or deleted records stay hidden.

Brand/contact data: `src/data/light.ts`. Public sections: `src/components/light/`. Admin components: `src/components/admin/`. Styles: `src/app/globals.css`.

Photos are illustrative; the logo is a web reproduction of the supplied reference. Local assets and generation prompts are documented in [docs/light-assets.md](docs/light-assets.md).

Booking buttons call +1 (516) 274-2415. Directions use 2433 Middle Country Road, Centereach, NY 11720. Prices and availability are confirmed by phone. Set `NEXT_PUBLIC_LIGHT_SITE_URL` to the confirmed public origin before deployment, and configure all required Firebase and server-session variables from `.env.example`.

Legacy public routes redirect to the appropriate new pages. Prior electrical-business records are not imported into the new database.
