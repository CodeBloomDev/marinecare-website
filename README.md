# Marinecare website

## Run and build

Use Node 26 and pnpm 10. Run `pnpm install --frozen-lockfile` and `pnpm dev`. `pnpm dev` compiles pages as you open them and updates the browser when you save. The local site and the email endpoint share http://127.0.0.1:3030. Use `PORT` to select another port. Run `pnpm lint`, `pnpm test` and `pnpm build`. The production build type-checks the app and writes static pages to `out/`. Run `pnpm start` to serve the finished static export and email endpoint after building, exactly as they will be published.

## Deploy

Vercel is the default target. Import the repository, use Node 26 and the settings in `vercel.json`. The static build is served from `out/`. Vercel discovers the Node function at `api/contact.mjs`. The same URL serves general enquiries and survey requests and issues a short-lived security cookie, including when JavaScript is disabled.

**File uploads.** The contact form has no upload field at present. The endpoint still accepts and validates attachments on survey requests, so the notes below apply only if the field returns.

**Full 5 MB uploads on Vercel.** The default function request limit is 4.5 MB including multipart overhead. Enable Fluid Compute, Performance (4 GB) memory on an eligible Pro or Enterprise project, and set `VERCEL_SUPPORT_LARGE_REQUEST_BODY=1`, then redeploy. The application enforces a 5,000,000-byte file total on every host. [Vercel function limits](https://vercel.com/docs/functions/limitations#request-body-size)

**Cloudflare Pages.** Build with `pnpm build`, publish `out/` and enable the `nodejs_compat` compatibility flag with a recent compatibility date. The included `functions/api/contact.js` invokes the same handler. Configure encrypted secrets and test the 5 MB boundary on the deployment.

**Netlify.** Publish `out/`. In a modern Node function, pass the Request, runtime environment and Netlify context IP to `handle` from `server/handler.mjs`. Map the function to `/api/contact` for GET and POST. Verify the host's effective binary upload limit before launch. Other static hosts need a same-origin proxy to the function. Apply the 301 rules in `public/_redirects` on the chosen host.

## Contact form setup

1. Create a Resend account. Add `marinecare-bd.com` as a sending domain and publish the SPF and DKIM DNS records shown by Resend. Wait for verification.
2. Create a sending API key scoped to that domain. Copy `.env.example` to `.env.local` for local development. Set the same variables in each hosting environment.
3. Set `CONTACT_FROM` to the verified-domain sender and `CONTACT_TO` to the office mailbox. Optional `CONTACT_CC` accepts comma-separated recipients. With `SEND_ACKNOWLEDGEMENT=true`, the visitor also gets a branded confirmation email that repeats what they sent. Any other value turns it off. Resend's test sender, `onboarding@resend.dev`, delivers only to the address that owns the Resend account, so confirmations reach real visitors only after step 1. If one is refused, the enquiry still arrives and the log shows `acknowledgement failure` with Resend's reason code.
4. Restart the local server or redeploy. During testing, direct recipients to authorised test mailboxes. Check inbox delivery and the visitor reply-to address. [Resend sending API](https://resend.com/docs/api-reference/emails/send-email)

The endpoint retains basic IP counters in memory per running instance for 15 minutes. Cold starts clear counters. Use host-level throttling if a shared limit is required. Submission text, addresses, attachments and keys stay out of application logs. The privacy draft describes the form security cookie.

## Analytics and advertising (Google Tag Manager)

The site shows a cookie banner and sends nothing to Google or Meta until a visitor accepts. It then loads Tag Manager and pushes one event per action. The tags themselves are set up in Tag Manager, as below.

**1. IDs.** Set these on the host, for the Production environment only, then redeploy. They are public IDs, not secrets. Without its ID, a purpose stays off, and without `NEXT_PUBLIC_GTM_ID` everything stays off.

| Variable | Example |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | `GTM-XXXXXXX` |
| `NEXT_PUBLIC_GA4_ID` | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_META_PIXEL_ID` | `1234567890` |

Do not paste Google's or Meta's own install code into the site, including the `<noscript>` parts. They ignore the visitor's choice.

**2. Variables.** In Tag Manager, create a Data Layer Variable (version 2) for each of these, with the same name: `ga4_id`, `meta_pixel_id`, `page_location`, `page_referrer`, `page_title`, `method`. `method` is `phone`, `whatsapp` or `email`.

**3. Triggers.** Create four triggers of type Custom Event: `analytics_page_view`, `analytics_contact_click`, `advertising_page_view`, `advertising_contact_click`. Use only these. All Pages, Initialization, Click, Form and History triggers do not follow the visitor's choice for each purpose.

**4. Tags.** Under Advanced settings, Consent settings, choose "Require additional consent" and add the type shown.

| Tag | Type and settings | Trigger | Consent |
| --- | --- | --- | --- |
| Google tag | Google tag. Tag ID `{{ga4_id}}`. Parameters: `send_page_view` = `false`, `allow_google_signals` = `false`, `allow_ad_personalization_signals` = `false`, `page_location` = `{{page_location}}`, `page_referrer` = `{{page_referrer}}`. Fire once per page | None. It is the setup tag of the next two (Advanced settings, Tag sequencing) | `analytics_storage` |
| GA4 page view | GA4 event `page_view`, measurement ID `{{ga4_id}}`. Parameters: `page_location`, `page_referrer`, `page_title` | `analytics_page_view` | `analytics_storage` |
| GA4 contact click | GA4 event `contact_click`, measurement ID `{{ga4_id}}`. Parameters: `method`, `page_location`, `page_referrer`, `page_title` | `analytics_contact_click` | `analytics_storage` |
| Meta page view | Custom HTML, code below | `advertising_page_view` | `ad_storage` |
| Meta contact click | Custom HTML: `<script>fbq("track", "Contact", { method: {{method}} });</script>` | `advertising_contact_click` | `ad_storage` |

```html
<script>
  if (!window.fbq) {
    !(function (f, b, e, v, n, t, s) {
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq.disablePushState = true;
    fbq.allowDuplicatePageViews = true;
    fbq("set", "autoConfig", false, {{meta_pixel_id}});
    fbq("init", {{meta_pixel_id}});
  }
  fbq("track", "PageView");
</script>
```

Keep the two `fbq.` settings in the code. The first stops Meta counting pages by itself. The second lets it count the next page when a visitor follows a link, because the site changes pages without a full reload.

**5. Settings to turn off.** The site cannot control these.

- GA4, Data streams: Enhanced measurement, all of it. Otherwise GA4 records form use and counts pages twice.
- GA4, Data collection: Google signals and ads personalisation.
- Meta Events Manager, Settings: Automatic advanced matching, and "Track events automatically without code".

**6. Check.** Use Tag Manager's Preview on the live site. Accept analytics only, then advertising only, and confirm that only the matching tags fire. Then turn both off in Cookie Settings and confirm that nothing more fires.

**Search Console** needs no tag. Verify the domain with a DNS record.

**What is sent.** The event name, page address and title, the previous site's domain and the contact method. Query strings and fragments are removed, so campaign parameters (`utm_…`, `gclid`, `fbclid`) are not recorded either. The allowed events are in `src/lib/trackingEvents.ts`.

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
