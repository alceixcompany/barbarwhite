# Light Barbershop — Firebase

## Connected project

- Project: `whitebarbar-3b688`
- Auth domain: `whitebarbar-3b688.firebaseapp.com`
- Storage bucket: `whitebarbar-3b688.firebasestorage.app`
- Client configuration: `.env.local`; non-secret template: `.env.example`.
- Server cookie: `light_admin_session`. `ADMIN_SESSION_SECRET` is server-only and must be generated separately in each deployment environment.

The provided web API key identifies the project; it does not grant administrator writes. The server validates a Firebase ID token and reads that user's `admins/{uid}` record before creating an HTTP-only session. Firestore independently checks the Firebase user's administrator role for each content write.

## First administrator

The supplied Firestore rules allow exactly this bootstrap identity:

- UID: `light_4129b167-7437-48d7-945e-35718b93651e`
- Email: `admin@lightbarbershop.com`

This matching user must already exist in **this Firebase project's Authentication service**, with email/password sign-in enabled. An email match alone is insufficient. The login flow can create the matching user's initial administrator document under the provided rules. Existing users with `admins/{uid}.isAdmin === true` are also supported; server login is not restricted to the bootstrap account.

## Publish rules

From the project directory, with a Google account authorized for this project:

```sh
firebase login --reauth
firebase deploy --only firestore:rules,firestore:indexes --project whitebarbar-3b688
firebase deploy --only storage --project whitebarbar-3b688
```

`firestore.rules` restricts bootstrap access to the Light Barbershop administrator UID and email above. `storage.rules` permits public reads of editorial images and image uploads/deletion by administrators only; JPEG, PNG, WebP and AVIF uploads are limited to 8 MB. Storage must be initialized. The first deployment of Storage rules that consult Firestore may ask to enable the necessary cross-service permissions. See [Firebase Storage rule conditions](https://firebase.google.com/docs/storage/security/rules-conditions).

The prepared starter images are local `/light/` assets, so importing and using them does not require a Storage upload. File uploads from the editor require the Storage service and rules above.

## Import the prepared content

Log into `/admin`, review **Light içerik koleksiyonu**, and choose **Hazır içerikleri içe aktar**. The transaction adds 4 published blog articles, 6 published gallery items and 3 published gallery categories. Existing document IDs are skipped without changes. Repeating the import is safe and will not reset edited content.

Alternatively, `npm run seed:firebase` uses an existing Firebase email/password administrator. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in ignored `.env.local` or your local command environment, never in a committed file. The script refuses to target a project other than `whitebarbar-3b688`.

The canonical import data is `src/data/starter-content.json`.

## Provision the requested branded administrator and content

With Firebase CLI signed in to a Google account authorized to manage Authentication and Firestore in this project:

```sh
npm run provision:firebase -- --check
npm run provision:firebase
```

The first command checks access without changing any data. The second creates `admin@lightbarbershop.com`, generates a random password, and atomically adds the administrator role and missing starter documents. It refuses to reset an existing account or overwrite existing documents. An interrupted run can resume using its local credential file. Email/password sign-in must be enabled in Firebase Authentication.

The generated credentials are saved in `.firebase-admin-credentials.local.json`, ignored by Git and readable only by the local owner. They are never included in the web app. The command verifies password sign-in, administrator document access and public content queries. A failed permission check creates no account, content or credential file. This command does not change security rules.

## Public and admin behavior

- `/blog` and `/blog/[slug]` render published articles from `haberler`.
- `/gallery` and the home lookbook read active `gallery_items` within active `gallery_categories`.
- Home gallery entries use `isFeatured`; home articles prioritize `featured` records.
- Reads use `isActive == true` queries, compatible with the supplied rules, and do not require composite indexes.
- Hidden/deleted records are not replaced with hardcoded preview content. An empty collection remains empty.
- Blog text is rendered as text and paragraphs; arbitrary HTML is not executed.
- The admin editor supports draft/published status, ordering, categories, illustration labels, local image selection, HTTPS image URLs and Storage uploads.
- Admin collections update live. Public pages read uncached Firestore data on the next request.
- Article slugs remain fixed after creation so published links do not break.
- Inbox controls change read/archive states. Reply links open the user's email app; they do not claim to send mail.

## Validation performed

- Production build and TypeScript checks.
- ESLint on the rewritten admin, authentication API and public content components.
- Desktop/mobile browser checks for public pages and admin login: no horizontal overflow, no browser exceptions, all public image assets load.
- Invalid and missing ID tokens rejected; anonymous sessions rejected; protected routes redirect to login.
- 25 isolated Firestore emulator checks passed: administrator bootstrap restrictions, complete starter import, filtered public reads, draft privacy, admin create/update/delete, and visitor-message access rules.

Live provisioning completed on 2026-09-11 after project access was granted: 4 published articles, 6 gallery items, 3 categories and the requested branded administrator role were created. Password sign-in and administrator document access passed; anonymous queries returned all 13 starter content records. Existing records were preserved. Credentials are stored only in the ignored owner-readable local credential file. Security rules were not changed by provisioning.

## Repeat the isolated rules test

With Java and Firebase CLI installed, run `npm run test:rules`. It starts a local Firestore emulator on port 8085 for the `demo-light-barbershop` project and stops it after testing. It does not read or write the production project.

## Local homepage design preview

While running `npm run dev`, open `http://localhost:3000/?preview=1` to review the homepage gallery and journal with the prepared sample content. The gallery, journal index, and linked articles preserve this explicit preview mode. A visible banner distinguishes samples from published content. This mode is disabled in production and never writes to Firestore. Normal URLs continue to show only published database records, including intentional empty states.

## Branded administrator credentials

The login email is `admin@lightbarbershop.com`. The local `ADMIN_PASSWORD` in ignored `.env.local` matches the Firebase Authentication password. `.firebase-admin-credentials.local.json` holds the same local credential for provisioning. Both files are owner-readable only and must remain outside Git. Never expose `ADMIN_PASSWORD` through a `NEXT_PUBLIC_` variable or hardcode it in the login page.

The login form authenticates against Firebase; changing `.env.local` alone does not reset the live password. The branded account has an existing administrator record, and both bootstrap variables and Firestore rules use its UID and email.
