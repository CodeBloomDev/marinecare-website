# Marinecare website

## Run and build

Use Node 26 and pnpm 10. Run `pnpm install --frozen-lockfile` and `pnpm dev`. The local site and the email endpoint share http://127.0.0.1:3030. Use `PORT` to select another port. Run `pnpm lint`, `pnpm test` and `pnpm build`. The production build type-checks the app and writes static pages to `out/`. Run `pnpm start` to serve the export and email endpoint after building. Rebuild after edits, or use `pnpm dev:ui` for front-end hot reload.

## Deploy

Vercel is the default target. Import the repository, use Node 26 and the settings in `vercel.json`. The static build is served from `out/`. Vercel discovers the Node function at `api/contact.mjs`. The same URL serves general enquiries and survey requests and issues a short-lived security cookie, including when JavaScript is disabled.

**File uploads.** The contact form has no upload field at present. The endpoint still accepts and validates attachments on survey requests, so the notes below apply only if the field returns.

**Full 5 MB uploads on Vercel.** The default function request limit is 4.5 MB including multipart overhead. Enable Fluid Compute, Performance (4 GB) memory on an eligible Pro or Enterprise project, and set `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1`, then redeploy. The application enforces a 5,000,000-byte file total on every host. [Vercel function limits](https://vercel.com/docs/functions/limitations#request-body-size)

**Cloudflare Pages.** Build with `pnpm build`, publish `out/` and enable the `nodejs_compat` compatibility flag with a recent compatibility date. The included `functions/api/contact.js` invokes the same handler. Configure encrypted secrets and test the 5 MB boundary on the deployment.

**Netlify.** Publish `out/`. In a modern Node function, pass the Request, runtime environment and Netlify context IP to `handle` from `server/handler.mjs`. Map the function to `/api/contact` for GET and POST. Verify the host's effective binary upload limit before launch. Other static hosts need a same-origin proxy to the function. Apply the 301 rules in `public/_redirects` on the chosen host.

## Contact form setup

1. Create a Resend account. Add `marinecare-bd.com` as a sending domain and publish the SPF and DKIM DNS records shown by Resend. Wait for verification.
2. Create a sending API key scoped to that domain. Copy `.env.example` to `.env.local` for local development. Set the same variables in each hosting environment.
3. Set `CONTACT_FROM` to the verified-domain sender and `CONTACT_TO` to the office mailbox. Optional `CONTACT_CC` accepts comma-separated recipients. Visitor acknowledgement is off unless `SEND_ACKNOWLEDGEMENT=true`.
4. Restart the local server or redeploy. During testing, direct recipients to authorised test mailboxes. Check inbox delivery and the visitor reply-to address. [Resend sending API](https://resend.com/docs/api-reference/emails/send-email)

The endpoint retains basic IP counters in memory per running instance for 15 minutes. Cold starts clear counters. Use host-level throttling if a shared limit is required. Submission text, addresses, attachments and keys stay out of application logs. The privacy draft describes the form security cookie.

## Form acceptance checklist

- Submit a general enquiry and a survey request through the Contact us page after waiting at least 2.5 seconds. Check the confirmation, subject, all fields and local submission time.
- Disable JavaScript and repeat. Check the HTML result and email fallback link. Cookies must be enabled.
- Omit a required field, submit an invalid email or enter a six-digit IMO. Confirm rejection.
- Fill the hidden website field, submit immediately, or exceed eight POST attempts per IP in 15 minutes. Confirm rejection.
- Use an invalid test key to exercise delivery failure. Restore the test key and check acknowledgements both off and on. The local automated suite uses an injected mail sender.

## Content and approval

The 23 public pages include six service pages, three principal profiles and four policy pages. Edit `src/data/` for copy and `src/theme/` for styling. Regenerate the Word draft and register with `python3 scripts/policies.py` in an environment with python-docx. Review `PLACEHOLDERS.md` and obtain client and legal approval before publishing. Review dates and rebuild when the footer year changes.

## Design note

Large serif headings and open spacing give the principals, affiliations and original field photographs room to lead. Blue comes from the CARE lettering (#016AAD). The sticky duty line keeps telephone and WhatsApp contact visible. The favicon isolates the wordmark’s M on a white tile, preserving its silhouette at 16 pixels and its contrast on light and dark tabs.

Photography comes from Marinecare’s original assignment gallery and principal profiles. WebP delivery removes embedded camera metadata. Captions describe visible subjects. Anonymised assignment findings await client approval. The SVG and transparent PNG logos use the same vector artwork, with CARE matched to the weight of MARINE.

## Launch checklist

- After client and legal approval, remove the draft pages’ noindex directive and sitemap exclusion together, regenerate the Word copy and rebuild.
- Enable Cloudflare Turnstile or host-level rate limiting for the contact endpoint before launch.

## Homepage hero media

Place the supplied hero files in `resources/Videos/` and service JPEGs in `resources/Photos/`. The build copies the complete hero set and creates optimized service WebPs in `public/media/`. With missing sources, it uses available published files and falls back to the archive photograph for the hero. Video starts muted for visitors who allow motion and regular data usage. Replace immutable assets under new URLs when changing them on a live deployment.
