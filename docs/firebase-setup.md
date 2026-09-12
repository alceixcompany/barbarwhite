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

`firestore.rules` restricts bootstrap access to the Light Barbershop administrator UID and email above. `storage.rules` permits public reads of editorial images and image uploads/deletion by administrators only; JPEG, PNG, WebP and AVIF uploads are limited to 8 MB. Storage must be initialized to use this optional legacy upload path. The first deployment of Storage rules that consult Firestore may ask to enable the necessary cross-service permissions. See [Firebase Storage rule conditions](https://firebase.google.com/docs/storage/security/rules-conditions).

The prepared starter images are local `/light/` assets. The gallery and journal editors now use the device photo flow below; Firebase Storage is not required.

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
- The admin editor supports draft/published status, ordering, categories, illustration labels and device photo selection with previews. Existing HTTPS images remain compatible; there is no image URL input.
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

## Device photo uploads (2026-09-12)

The gallery and journal share a file picker. Choose a photo from a computer or phone, or drop one onto the desktop picker. The preview appears before saving. Supported inputs: JPEG, PNG, WebP, AVIF and HEIC/HEIF, up to 20 MB. HEIC conversion is loaded only when the browser cannot open the photo natively. Unreadable HEIC variants produce a retry message; native device photo-library pickers may also supply JPEG automatically.

The browser preserves aspect ratio, limits the longest edge to 2400 px, and compresses to WebP (JPEG fallback), capped at 700 KiB. Canvas re-encoding excludes source EXIF/GPS metadata. Original full-resolution files are not retained. Prepared stock images remain available under a collapsed section. Selecting a personal photo clears the illustrative flag; selecting a stock asset sets it.

This project's billing is disabled and its configured Storage bucket does not exist. To avoid requiring a new service or billing setup, optimized images are stored as Firestore Bytes in separate `media/{uuid}` documents. This is intended for this small site's photos, not an original-photo archive or a large media library. Each document stays below Firestore's [1 MiB document limit](https://firebase.google.com/docs/firestore/quotas); normal content queries only retrieve image paths. Image bytes are excluded from indexing. Firestore storage/read quotas still apply.

Photos and their content record are saved atomically, including the unique-slug transaction for new journal posts. Cancelling, changing the selection before saving, and failed content writes leave no uploaded media. Previously saved photos are retained when replacing/deleting content, so an existing shared image URL cannot be accidentally broken. Unreferenced historical images may be removed separately by an administrator if storage reclamation becomes necessary.

`GET /api/media/{uuid}` serves validated WebP/JPEG bytes with browser/CDN caching. UUIDs are immutable; replacements get new URLs. Direct photo reads are public, just like the previous Storage policy; draft article text stays private. Only administrators may create/delete media, listing requires an administrator, and overwriting a media document is denied. No server filesystem writes, service-account keys or extra environment variables are needed.

Deploy `firestore.rules` and `firestore.indexes.json` when installing this version elsewhere. Both were applied to `whitebarbar-3b688` on 2026-09-12, after confirming the existing remote rules matched the repository baseline. The isolated rules suite now covers 45 checks, including photo size/type restrictions, immutable media and atomic save rollback.

Production-build browser validation passed in desktop Chrome and an iPhone-sized Chrome context: real administrator login, gallery WebP and journal HEIC uploads, invalid/corrupt-file rejection, previews, atomic draft saves, direct media responses, Next image optimization, reopening saved photos, cancellation preserving the prior photo, and no horizontal overflow or browser exceptions. Temporary drafts and their media were deleted after testing. This checks mobile layout and HEIC decoding, not a physical iOS device. TypeScript, ESLint and the production build also passed.
