<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Master Instructions
See [MASTER_INSTRUCTIONS.md](file:///Users/arnabshamsuzzoha/Documents/cs%20projects/Marinecare-Website/MASTER_INSTRUCTIONS.md) for mandatory project architecture rules:
- Max 100 lines per file (after formatting).
- Modular component directories with collocated `.styles.ts`, `.utils.ts`, `.types.ts`, and `.constants.ts`.
- Zero hardcoded strings and zero hardcoded magic numbers (sizes, breakpoints, card styles).
- Centralized customizable theme system in `src/theme/`.
- High component reusability and DRY structure.


## Security

The repository is public. It is guarded against the npm "init" worm, which runs during `pnpm dev`, `pnpm build` or install, un-ignores `.env` in `.gitignore`, and drops `.bat` files.

- **Scan:** `scripts/security/malware-scan.sh` checks tracked files for script and executable types, committed env files, `.gitignore` tampering, known worm files, payload signatures, code hidden after long whitespace, and suspicious package scripts. Run it with `pnpm security:scan`.
- **Local hook:** `pnpm install` runs the `prepare` script, which sets `core.hooksPath` to `.githooks`. The `pre-push` hook then runs the scan and stops an infected push. Each clone needs one `pnpm install` to turn it on. Never skip it with `--no-verify`.
- **CI:** `.github/workflows/malware-guard.yml` runs the same scan on every push and pull request. If the scan flags a push to a branch other than `main`, the workflow deletes that branch on GitHub and opens an issue.
- **GitHub rules:** force pushes are blocked on every branch and tag. `main` needs a pull request and a passing `malware-guard` check. Secret push protection is on.
- **Git workflow:** update a branch with `git merge origin/main`. Never rebase or amend pushed commits, and never force push. Arnab does the pushing.
- **Secrets:** keep real values in `.env.local` or the host's settings. Only `.env.example`, without secret values, belongs in git.
- **If the scan fails:** stop. Do not run dev or build. Report the flagged files to Arnab before changing them.
- **Exit codes:** the scan exits 1 when it flags something and 2 when a check could not run. Both stop a push and fail CI. Only exit 1 deletes the branch.

## Locked: do not touch without Arnab's confirmation

- `scripts/security/**`
- `.githooks/**`
- `.github/workflows/malware-guard.yml`
- The `prepare` script in `package.json`
- Client-supplied wording, kept exactly as written: Terms (`src/data/policies/terms.json`), Privacy (`src/data/policies/privacy.json`), surveyor bios (`src/data/principals.json`) and service lines (`scope`, `attend`, `report`, `receive` in `src/data/services.json`). Do not edit, correct or reword them. Change only the presentation.
- The TMN Survey Group highlight: "TMN member" hero card, home band, `/about/#tmn` section and footer badge.
- Brand colour `#0B3C5D` (`--blue` in `src/theme/tokens.css`), the brand-blue header bar, and the logo rule: white logo on a `#0B3C5D` tile everywhere (`public/logo.svg`, favicons, app icons).

## Arnab's explicit instructions
- 2026-12-16: Update the project to the latest Node and Next.js versions.
- 2026-12-16: The home page hero video must always loop smoothly.
- 2026-12-16: The home page services heading reads "Our Services". Service cards have no arrow.
- 2026-12-16: Surveyor cards end with "See Details" and a right arrow. They have no corner arrow.
- 2026-12-16: Show the logos of the six international instructing firms. Arnab confirmed the client may use them. (Replaced on 2026-12-20.)
- 2026-12-16: Instructing firms are not clients. Keep `/clients/`, but do not link to it beside the instructing firms heading until real clients are added. (Replaced on 2026-12-20.)
- 2026-12-16: Survey the whole application for structure and optimisation, and apply the approved plan.
- 2026-12-16: Make the Ports Covered section creative. Arnab chose the coastline strip.
- 2026-12-16: Fix the spacing of the home page CTA band.
- 2026-12-16: Instructing firms show the logo and country only, with no text name. Logos must be easy to read, without altering them.
- 2026-12-16: Merge the malware guard from `main`, document it, and lock its files. Only Arnab pushes. Never force push.
- 2026-12-16: Agents must never run any `git` or `gh` command, including read-only ones, unless Arnab explicitly authorizes it.
- 2026-12-20: Remove the six instructing firms. The only association shown is TMN Survey Group, an international strategic association that must be highlighted on the home and About pages. The client has given permission to use the TMN logo.
- 2026-12-20: Remove the clients page and the Credentials page. Credentials merge into About (company items) and the surveyor profiles (personal items).
- 2026-12-20: Use the client's wording exactly as written in their documents. Do not change any wording; only present it well.
- 2026-12-20: The struck-through text in the client's Word documents means delete.
- 2026-12-20: Remove the On/Off Hire, Maritime Registrar and IRS classification services. Ignore the client's "Clause 11" note on the privacy policy. Date both policies 20 December 2026.
- 2026-12-20: The logo is white on a `#0B3C5D` blue background everywhere. The brand accent `#0B3C5D` replaces the old accent everywhere.
- 2026-12-20: Crop the headshots to one 4:5 frame. Infer the TMN wording.
- 2026-12-20: The whole header bar (top strip and main bar) uses the brand colour `#0B3C5D`.
- 2026-12-20: The gap between the logo's wave and the letters it cuts through must be equal. Keep before and after screenshots of the work in `deliverables/`.
- 2026-12-21: Do not show Ansarul Hoque's "Marine survey and consultancy: One year" line.
- 2026-12-21: The four strength points replace the home page hero subtitle. Do not show them as a separate strip.
- 2026-12-21: On the home page, Ports Covered sits directly below Our Services.
- 2026-12-21: No eyebrow line in the home page hero. The header top strip reads "Chattogram · Matarbari · Mongla · Payra Ports" in place of "Chattogram, Bangladesh".
- 2026-12-21: The four hero points are four separate cards. No "Bangladesh member of TMN Survey Group" link in the hero.
- 2026-12-21: Make the home page TMN band more prominent, with the TMN logo shown without a background card.
- 2026-12-21: Keep the home page hero text compact in height.
- 2026-12-21: Render the TMN logo as a high-resolution vector without losing its brand look.
- 2026-12-21: Show the TMN logo stacked, with the compass on top and the text below.
- 2026-12-21: Merge the survey equipment page into the our services page. Present it well, with open source photos where useful.
- 2026-12-21: Port markers on the map are anchor icons with a round outline. Port names sit on cards. Hovering a card or icon animates it to show there is more; clicking expands the card vertically with a description of the port, within 200 characters.
- 2026-12-21: Use the photos Arnab linked for the Hatchsure, hydrometers, thermometer and weighing scale.
- 2026-12-21: The hydrometer photo must be higher quality: use a similar, sharper photo.
- 2026-12-21: Port cards read "<name> Port" and each has the Google Maps link Arnab supplied.
- 2026-12-21: The home page hero heading breaks the line between "&" and "Consultants".
- 2026-12-21: Merge the assignments page into the coverage page, below the map. Remove the note, terminal photos and "Before attendance" block that were there.
- 2026-12-21: Every page except the legal pages ends with a call to action.
- 2026-12-21: Individual service pages are a 2x2 grid: photo top left, title and subtitle top right, description bottom left, call to action bottom right.
- 2026-12-21: Each surveyor's call to action calls that surveyor's own number, or "Send mail" opens the contact page.
- 2026-12-21: Calls to action have no call button, except on the individual surveyor pages.
- 2026-12-21: The services page heading reads "Our services".
- 2026-12-21: The footer shows the TMN membership with the TMN logo and "Member, Bangladesh". Arnab rejected both card versions (light blue, then white) as cheap, so it now has no card.
- 2026-12-21: The ports map coastline is fully drawn from the start. No drawing effect on scroll.
- 2026-12-21: The TMN name in the footer keeps TMN's original red (`--tmn-red`), with a tight gap to the line below.
- 2026-12-21: A site-wide scrolling animation.
- 2026-12-21: The four hero cards must stand out more. The hero's "Explore services" link has a right arrow, not a downward one.
- 2026-12-21: The hero cards are translucent, and turn white with a blue heading and black text on hover.
- 2026-12-21: Home page sections alternate, starting with white for the TMN band, then grey, white and so on. Keep the alternation when sections are moved.
- 2026-12-21: All headings and titles use the brand blue, except in the hero.
- 2026-12-21: A branded 404 page. Keep the before and after screenshots in `deliverables/screenshots/` up to date with it.
- 2026-12-21: No dark mode and no dynamic colours. All colours are fixed, whatever light or dark setting the visitor's device uses.

## Technical decisions
- **Scroll animation:** `Reveal` (in the layout) makes sections and cards rise and fade in once. The list of animated items and the timing are in `Reveal.constants.ts`. It uses paused Web Animations, so no CSS hides content and the page is complete without JavaScript, in print and with reduced motion. The ports map is excluded because Arnab wants it fully drawn. `scroll-motion.css` holds the hero depth effect and smooth in-page links.
- **404 page:** `src/app/not-found.tsx` shows `NotFound`, exported as `out/404.html`. It reuses the ports coastline (`Coast`, shared with `Ports`) with "404" in the bay and a lifebuoy as the zero. It replaces the Next.js default, which followed the device's dark mode.
- **Calls to action:** `CtaBand` closes every page except the policies and the individual service pages, which show the same content (`CtaContent`) as a card in their grid (`src/theme/service-page.css`). Its text per page is in `src/data/cta.ts`. Survey buttons open the contact form on "Request a Survey". Surveyor pages call the number in `principals.json`. Only surveyor pages have a call button. The contact page offers WhatsApp, since the form is already there.
- **Port cards:** native `<details name="ports">`, so one card is open at a time without JavaScript. Descriptions and Google Maps links are in `src/data/ports.ts`; the map link sits in the opened card because clicking the name opens the card; a test enforces the 200-character limit.
- **Equipment photos:** `src/data/equipment.json`, shown by `Equipment` on `/services/#equipment`. Hatchsure: two photos from Cygnus's product page, side by side. Hydrometers: Wikimedia Commons `Araeometer2-og.jpg` by Oguenther, public domain (515×351), upscaled 2× on macOS. Marinecare's own photo from the old site was only 200×186 and looked too soft. Thermometer: toolboxbd.com product photo. Scale: Daraz product photo. Arnab supplied these links; permission from Cygnus, toolboxbd and the Daraz seller is not recorded. Tanker deck: Pexels 30475021. Camera: StockSnap 51TXVPXNGK, CC0.
- **TMN logo:** `src/assets/tmn-survey-group.svg` is our vector redraw, because TMN publishes only a 387 px PNG (kept unaltered in `resources/TMN/tmn-logo.png`). Shapes, positions and colours were fitted to that PNG; the lettering is Bookman Old Style (Bold and Regular) and Helvetica, converted to outlines. It uses TMN's stacked layout, compass above the text, as in the sample Arnab supplied. Do not restyle it. Replace it if TMN supplies an official vector file. It has a transparent background and dark text, so it sits directly on a light background. The TMN wording in `src/data/tmn.ts` uses only facts from TMN's own About page.
- **Client documents:** sources live in `resources/Client-provided-document/` (Bio Draft 1 holds Zillur and Ansarul, Draft 2 holds Fasihur). Plain-text extraction drops strikethrough, so check `w:strike` in the document XML before using a file.
- **Headshots:** sources in `resources/Headshots/`. The published WebP files in `src/assets/media/` are 4:5 crops with the eyes at the same height, at 72, 240 and 480 px wide.
- **Logo wave gap:** in `public/logo.svg` the cut edges of the A and R next to the wave are exact offsets of the wave outline, 4.5 units away (viewBox units). If the wave changes, regenerate those edges at the same offset.
- **Assignments:** photos and their headline, service slug and port live in `src/data/assignments.json`, shown by `Gallery` on the home page and `/coverage/#assignments`. Clicking a photo opens the full image.
- **Ports chart:** the coastline in `Ports.constants.ts` comes from Natural Earth 1:10m data (public domain). If `bounds` change, regenerate the path with the same bounds, or the pins will no longer match the shore.
- **Hero clips:** the last second of each clip crossfades into its first, so the loop has no visible cut. Files under `/media/` are cached for a year, so give a replacement a new name.
- **Local server:** `scripts/static.mjs` supports byte ranges. Without them, Safari's engine does not play the MP4 hero clip.
- **Links:** cards and section links use Next `Link`. Header menus use plain links because a page load closes them. `Action` uses plain links because the contact form reads `?type=survey` when the page loads.
- **Styling:** plain CSS in `src/theme/`, built on the tokens in `tokens.css`. Tailwind was installed but unused, and was removed.
- **Search data:** schema.org output lives in `src/lib/structuredData.ts`. The office address is stored once, in `src/data/office.ts`.

## Change log
- 2026-12-16: Next.js 16.4.6 to 16.5.2, `eslint-config-next` 16.4.3 to 16.5.2, `@types/node` 20 to 26. `engines.node` pins Node to 26.x, the latest LTS line, which also selects the version on Vercel.
- 2026-12-16: Home page changes listed above. Split `Directory` into `Team`, `Firms`, `Gallery` and `Ports`, and `ProfileDetail` into `ServiceDetail` and `SurveyorDetail`. Smaller photos on `/coverage/` and on phones. Fixed the old surveyor redirects, which led to a 404. Added security headers in `vercel.json`. Removed Tailwind and unused text and styles.
- 2026-12-16: Replaced the port name row with a coastline chart on the home and coverage pages. Added a 2rem gap above the CTA band button and balanced its heading.
- 2026-12-16: Removed firm names beside the logos, enlarged the logos, and used one column on phones.
- 2026-12-16: Merged the malware guard from `main` into `new-design`. Made the `pre-push` hook executable. Added the Security and Locked sections.
- 2026-12-16: With Arnab's approval, fixed the payload signature check on macOS, made scan errors fail, and limited branch deletion to real findings.
- 2026-12-20: Applied the client's documents. New Standard Terms & Conditions of Business and Privacy Policy, both dated 20 December 2026. Removed the Payment & Refund and SOP pages and the old `scripts/policies.py` approval generator. Services follow Draft 3, with attendance, report and deliverable details. Surveyor profiles use the bio documents and new headshots.
- 2026-12-20: Removed the instructing firms, `/clients/` and `/credentials/`, with redirects to `/about/`. Added the TMN Survey Group highlight (hero line, home band, About section, footer badge, `memberOf` in the structured data). Home strength figures replace the proof strip. Assignments became a data-driven gallery. Added the office landlines and the intrinsically safe camera. The header nav now shows Coverage where Credentials was.
- 2026-12-20: Brand accent changed to `#0B3C5D`. One logo (`public/logo.svg`, white on brand blue) replaces `logo-blue.svg` and `logo-white.svg`. Favicons and app icons regenerated.
- 2026-12-20: Main header bar now brand blue (`src/theme/header-brand.css`): white nav text, white Contact button. Exported the logo as PNG and JPEG (3000×675) to `deliverables/logo/`.
- 2026-12-20: Equalised the gap around the logo's wave (it ranged from 2.7 to 11 units; it is now 4.5 throughout) and re-exported the logo files. Added labelled before/after full-page screenshots to `deliverables/screenshots/`.
- 2026-12-21: Removed the "One year" survey experience line from Ansarul Hoque's card and profile. An empty `surveying` value in `src/data/principals.json` hides the line.
- 2026-12-21: Moved the four strength points into the home page hero, in place of the subtitle. Removed the strip below the services, the old subtitle text and the `.proof` styles.
- 2026-12-21: Moved Ports Covered on the home page from above the CTA band to directly below Our Services.
- 2026-12-21: Removed the hero eyebrow and moved its port names into the header top strip.
- 2026-12-21: Turned the four hero points into cards and removed the TMN link below them.
- 2026-12-21: Home TMN band: larger logo, heading and text, a stronger background and a button for the TMN listing. The TMN logo has no card on the home and About pages.
- 2026-12-21: Hero text is shorter: smaller heading, wider text column and tighter spacing, so the heading takes three lines on desktop and four on phones.
- 2026-12-21: Replaced the TMN logo PNG with a vector redraw. Copies (SVG and 3000 px PNG) are in `deliverables/logo/`.
- 2026-12-21: Switched the TMN logo to the stacked layout on the home and About pages. The horizontal version stays in `deliverables/logo/`.
- 2026-12-21: Removed `/equipment/`. Its six items are now photo cards below the services on `/services/`, with redirects from the old address. Removed the footer link.
- 2026-12-21: Ports chart: anchor icons, name cards that expand with a description, and hover animations (`src/theme/port-motion.css`).
- 2026-12-21: Replaced four equipment photos with the ones Arnab linked, and removed the Wikimedia credit line, which no longer applies.
- 2026-12-21: Replaced the soft hydrometer photo with a public domain photo of a cased hydrometer set.
- 2026-12-21: Added "Port" to the four port card names and a "View on Google Maps" link to each card.
- 2026-12-21: Added a line break before "Consultants" in the hero heading. Moved the small-screen port card rules to `src/theme/port-small.css`.
- 2026-12-21: Removed `/assignments/`. Its photos are now on `/coverage/` below the map, with redirects from the old address. Removed the footer link and the two terminal photos.
- 2026-12-21: Added the closing `CtaBand` to every non-legal page. It replaces the home page band and the inline buttons on service and surveyor pages.
- 2026-12-21: Rebuilt the individual service pages as a 2x2 grid. The call to action moved from the closing band into the grid. Phones stack title, photo, description, call to action.
- 2026-12-21: Surveyor pages now end with a direct call to that surveyor and a "Send mail" link to the contact page.
- 2026-12-21: Removed the call links from every call to action except those on surveyor pages.
- 2026-12-21: Services page heading changed from "Survey services" to "Our services".
- 2026-12-21: Footer TMN badge changed from plain text to a light blue card with the TMN logo.
- 2026-12-21: Footer TMN membership: no card. TMN's compass (`src/assets/tmn-compass.svg`, cut from the full logo, colours unchanged) sits on the footer blue beside the name in the site's serif type. The footer logo now lines up with the address.
- 2026-12-21: Removed the scroll-driven coastline drawing animation from the ports map.
- 2026-12-21: Footer TMN name set in TMN's red, with a smaller line gap and one thin underline on hover.
- 2026-12-21: Added the scroll animation: `src/components/Reveal/` and `src/theme/scroll-motion.css`.
- 2026-12-21: Hero cards are a lighter translucent white with a stronger border and a shadow, and turn solid white with a brand-blue heading on hover. "Explore services" uses a right arrow.
- 2026-12-21: Set `color-scheme: only light` in `src/theme/base.css`, so browsers cannot apply the device's dark mode to the site.
- 2026-12-21: Restored the alternating home page backgrounds: TMN band white, services grey, ports white, surveyors grey, assignments white, call to action grey.
- 2026-12-21: Headings are brand blue, set once in `src/theme/base.css`. The hero heading and the contact card's header stay white because they sit on dark backgrounds.
- 2026-12-21: Added the branded 404 page (`src/components/NotFound/`, `src/theme/not-found.css`) and moved the coastline drawing into `src/components/Ports/Coast.tsx`. Recaptured all "after" screenshots and added the 404 page.
