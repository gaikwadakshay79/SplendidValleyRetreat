# Splendid Valley Retreat — Website Audit

Audit date: 2 December 2026 (Asia/Kolkata). Baseline: commit `b3b031b`, existing working checkout. Auditor examined the local production build, not the deployed production service.

## 1. Executive summary

**Overall assessment: 71/100.** This is a credible, well-organized enquiry website with a consistent visual identity and working primary navigation. It is suitable for continued development and controlled preview, but several product, accessibility, validation, and release-verification gaps should be resolved before treating it as fully production-ready.

The greatest conversion risk is uncertainty about what guests can actually book. Five room types and ten units are promoted, but two types use design images, one uses a stock stand-in, and the duplex is explicitly labelled as being built while still carrying a booking CTA and a price. The captions are honest; they do not establish operational availability. Confirm the inventory and publish clear availability and booking policies before investing in more visual effects.

The implementation does not need a framework migration. React, TypeScript, Vite, and static hosting fit this small brochure/enquiry product. Route splitting, centralized content, responsive image generation, service adapters, and static metadata generation are useful foundations. The most valuable engineering work is focused: improve input validation, add targeted regression checks, repair narrow-screen branding, provide control of hero motion, and make booking delivery observable.

All available lint, type-check, and build commands pass. The dependency audit reports ten affected package entries: one critical and nine moderate, all in development tooling. A separate production-only audit reports zero known vulnerabilities. The critical advisory concerns Windows command spawning; this is not evidence of a remotely exploitable vulnerability in the static website.

No source code, dependencies, or deployment configuration were changed. This report is the requested deliverable. Running the existing build refreshed ignored build output and invoked the existing media manifest generator; Git showed no tracked source changes from those checks. The pre-existing modification to `.claude/launch.json` was preserved.

### Scores and interpretation

These are evidence-based engineering judgments, not Lighthouse measurements or a WCAG certification. The overall score is the equal-weight mean of the eight categories below. Unknown production behavior limits confidence rather than being treated as a verified failure.

| Category | Score | Basis |
| --- | ---: | --- |
| UI/UX | 76 | Cohesive forest/gold palette, clear hierarchy and usable responsive layouts; 320px header overlap, dense persistent contacts, weak finished-room evidence. |
| Performance | 64 | Route and library splitting, responsive images and restrained query use; substantial entry/contact JS, custom hero computation, no measured CWV baseline. |
| Architecture | 76 | Clear data/config/service/component separation and strict TypeScript; large tour component, dormant generic features, unchecked remote content. |
| Accessibility | 66 | Landmarks, skip link, labels, focus styles, reduced-motion handling and tour keyboard support; hero has no pause control and fallback fullscreen lacks modal focus management. |
| Security | 72 | Static public frontend with no privileged authentication surface found; clean production dependency scan, vulnerable development tooling, delivery/abuse controls unverified. |
| SEO | 80 | Per-route static titles, canonical, social metadata, sitemap and JSON-LD; stale client-navigation schema/social details and incomplete non-JS content. |
| Functionality | 72 | Main journeys and tour controls work; punctuation-only phone accepted, incomplete policies, empty/failure states and external delivery require more validation. |
| Production readiness | 62 | Repeatable successful build and CI deployment; no automated test suite, monitoring evidence, post-deploy smoke checks, or documented rollback drill. |
| **Overall** | **71** | **568 / 8** |

### Strengths worth preserving

- The product purpose is clear: help couples, families, and groups near Pune choose a Panshet stay, understand included food, and contact reservations. It is an enquiry funnel, not a live reservation/payment system.
- Centralized room, menu, contact, SEO, and business data reduce copy drift. Prices explicitly state the per-person basis on room detail rows.
- The visual system is unusually consistent for a small site: shared gutters, spacing tokens, typography, button states, and a distinct cream food-package panel. No evidence warrants a wholesale redesign or an accusation that the design is AI-generated.
- Real aerial photographs, honest design/stand-in captions, and a five-scene tour provide useful property context.
- Responsive AVIF/WebP sources, image dimensions, lazy media loading, split routes, deferred Ant Design integration, and deferred Marzipano loading are already implemented.
- Error recovery exists at route and content-section level. The enquiry adapter distinguishes service acceptance from a WhatsApp draft, retains entries on failure, and offers a fallback contact route.
- Semantic main/header/footer structure, one H1 per inspected page, useful alternative text, accessible control names, and visible focus treatment are established.

### Principal weaknesses

Inventory readiness and policy information are incomplete; production delivery has not been demonstrated; the mobile header fails at 320px; the hero runs continuous motion without its own pause control; no regression test suite exists; and developer tooling has current advisories. These matter more than adding sections, decorative animation, or new packages.

## 2. Method, checks, and evidence limits

### Codebase review

Reviewed application routes, all page modules, shared layouts, common and section components, motion and WebGL code, hooks, types, data, CSS, API adapters, build/media/SEO scripts, TypeScript/ESLint/Vite configuration, README, environment example, and deployment workflow. The 72 files under `src` were inventoried; binary/vector assets were reviewed by usage and size rather than manually inspecting every SVG path. Scope exceptions and supporting-tool coverage are recorded in section 10.

Stack: React 19.3.1, TypeScript 6.0.3, Vite 8.3.7, React Router 7.18.5, TanStack Query 5.107.1, Ant Design 5.29.3, Tailwind 4.3.5, Motion 14.12.0, Marzipano 0.10.2, Axios 1.21.1, Day.js, Lucide, and self-hosted Fontsource fonts. These are the locally installed versions, not recommendations to upgrade indiscriminately.

Architecture: `main` → app providers/router → shared root layout → lazy page modules → reusable sections. Loaders seed Query caches from local typed modules by default. An optional content API uses Axios. Booking posts to a configured endpoint or Web3Forms; otherwise it offers a WhatsApp draft. There is no backend, login, authorization system, payment processor, or live inventory service in this repository.

### Lint check

`npm run lint` — **PASS**, exit 0. This is not a complete audit of every source language: see F25 for the JavaScript annotation module and Python tools.

### Type-check check

`npm run typecheck` — **PASS**, exit 0. Strict mode, unused checks, and unchecked-index protection are enabled for the TypeScript app. Handwritten declaration files do not validate JavaScript implementations or network payloads.

### Production-build check

`npm run build` — **PASS**, exit 0, under Node `v24.14.1` / npm `11.12.1`. Existing `prebuild` ran the media generator: 15 manifest images, 0 rebuilt. Vite transformed 4,170 modules and completed bundling in approximately 1.81 seconds; that is build time, not page-load time. Postbuild generated six known route HTML files, a 404, robots.txt, and a five-page sitemap using `https://www.svrpanshet.com`.

Checked generated route heads: the five public content routes are indexable in this local default build; credits and 404 are noindex. All five known public routes have generated structured data. CI explicitly noindexes the preview-domain build.

### Dependency-security check

- `npm audit --json` — exit 1; **1 critical + 9 moderate affected package entries**, 10 total. Several moderate entries are propagation of the same transitive advisories, not nine independent exploit mechanisms.
- `npm audit --omit=dev --json` — **PASS**, exit 0, zero reported vulnerabilities.
- `npm explain cross-spawn` — `cross-spawn@7.0.6` is a dev dependency through ESLint.
- `npm ls --depth=0` — inspected; all declared packages present. It also lists extraneous `@emnapi/runtime` and `@img/sharp-wasm32`; no pruning/install was performed.

The audit result is time-specific. It does not prove the absence of vulnerabilities, validate provider settings, or establish exploitability.

### Automated-test availability check

No test script, test runner configuration, or tracked unit/integration/E2E tests were found. There was no existing test command to run. Dependencies were not installed to add one. Read-only asset-contract checks and browser smoke checks below supplement, but do not replace, a repeatable suite.

### Asset-integrity check

- All **2,550 expected non-preview cube tiles** referenced by the five scenes' level geometry exist.
- All responsive variants and JPEG fallbacks referenced by the **15-entry media manifest** exist.
- `public/tours`: 2,559 files, **128.29 MiB**; `public/media`: 145 files, **17.35 MiB**; `public/hero`: 2 files, **0.58 MiB**; generated `dist/assets`: 42 files, **1.86 MiB**.
- These are disk totals, not bytes downloaded on first visit. The browser loads tour tiles progressively; it does not download the whole tour automatically as one file.

### Rendered-browser check

Inspected the local production site through Vite preview at `http://127.0.0.1:4173`. Chrome connector was unavailable; the available in-app browser successfully loaded the same build. Used screenshots, DOM/accessibility snapshots, semantic interactions, and read-only DOM inspection.

Viewport samples: default desktop approximately 1017×880, explicit 1440×900 desktop, 768×1024 tablet, 390×844 mobile, and 320×740 narrow mobile. This is representative breakpoint sampling, not exhaustive device certification. Temporary viewport overrides were reset.

| Journey/control | Observed result |
| --- | --- |
| Home, Rooms, Food, The retreat, Contact, Credits | All rendered successfully through navigation. |
| Room carousel | Cottage advanced from 1 of 2 to 2 of 2; next became disabled. Other carousel boundaries inspected in code. |
| Room-specific booking CTA | Small Cottage opened Contact and appeared selected in the form. |
| Blank enquiry submission | Required name/phone/date errors appeared; focus moved to the first invalid field. No enquiry was sent. |
| Invalid phone | `-------` was accepted by phone validation while other fields remained invalid; phone error cleared. No enquiry was sent. |
| Arrival date control | Calendar opened and exposed month/year navigation; date-order restrictions inspected in code. Full calendar boundary matrix not executed. |
| Mobile drawer | Opened, rendered all links and booking/call actions, and closed after selecting Food. |
| Menu filter | Non-vegetarian selection replaced vegetarian dishes and prices. |
| Tour scenes | All five scene buttons changed the displayed scene. |
| Tour controls | Zoom-in, pause, face-north, reset, enter fullscreen and close fullscreen executed. No errors/warnings captured in sampled logs. |
| Package anchor | Scrolled to package. |
| Unknown URL | Rendered the not-found page and home recovery action. Local preview HTTP status is not evidence of GitHub Pages' status behavior. |
| Narrow mobile header | Brand text overlaps the menu button at 320px; no document-wide horizontal overflow observed in the sampled Home DOM. |

Not tested: real enquiry delivery, calls/messages/email sending, external map pin accuracy, Instagram ownership, live DNS/TLS/headers/caching, provider spam settings, production workflow execution, real iOS/Android gestures, Safari/Firefox, assistive-technology reading, forced-colors mode, exhaustive keyboard traversal, reduced-motion emulation, WebGL context loss, all error/retry branches, or real-user performance. No Lighthouse/axe tooling was installed and no LCP, CLS, INP, or network-throttling measurements were collected. Claims below distinguish observed failures from code risks and validation work.

## 3. Prioritized issue register

Legend: **Verified** = reproduced in browser or directly established by repository/build evidence. **Risk** = implementation evidence supports a failure possibility, not a reproduced production incident. **Validation gap** = an important behavior lacks evidence. Effort: **Small** usually up to one engineer-day; **Medium** roughly 2–4 days; **Large** roughly a week or more or dependent on business/media work. These are planning estimates, not commitments.

### Product, content, and visual experience

#### F01 — Operational availability is not modeled

- **Issue:** Verified content inconsistency: every room gets a booking CTA, including the duplex labelled “Being built”; Home and schema count ten units without distinguishing readiness. Actual opening status is unverified.
- **Location:** `src/data/rooms.ts`; `src/types/index.ts` (`Room`); `src/components/sections/RoomCards.tsx`; `RoomLedger.tsx`; `src/pages/Home.tsx`; `src/data/schema.ts`.
- **Impact:** Guests can mistake planned accommodation or an unfinished pool for an available stay; reservations must correct expectations manually.
- **Recommendation:** Have the owner confirm each type's status and effective date. Add a small availability/status field independent of picture type, display it beside the price, use “Ask about opening” for unavailable types, and count only confirmed operational inventory in availability claims. Retain future inventory as clearly labelled information when useful.
- **Priority:** High. **Effort:** Medium, plus owner confirmation.
- **Expected outcome:** The same confirmed availability drives cards, details, forms, and structured claims.

#### F02 — Finished-room evidence is insufficient

- **Issue:** Verified: cottage/dormitory images are design views; deluxe uses a licensed unrelated hotel photo; the hero and duplex show construction context. Captions disclose this, but the booking proposition still relies on incomplete evidence.
- **Location:** `src/data/media.ts`; `src/data/rooms.ts`; `media/originals/`; Home and Rooms imagery.
- **Impact:** Guests cannot judge finished bedrooms, bathrooms, pool, privacy, or view reliably. This is a more important trust issue than changing the palette.
- **Recommendation:** Commission current, consistently framed exterior, bedroom, bathroom, deck, and pool photos for each operational type. Keep design images only as supplementary illustrations. Replace the stand-in before presenting the deluxe room as fully documented; until then put an explicit disclosure next to its CTA.
- **Priority:** High. **Effort:** Large, primarily photography/content work.
- **Expected outcome:** Room expectations match the property; fewer pre-booking clarification calls.

#### F03 — Booking policies and price qualifiers are missing

- **Issue:** Verified absence of check-in/out times, cancellation/deposit terms, child/extra-bed charges, tax treatment, minimum occupancy, and a clear confirmation process. Rates state per person/night with food, but not the complete payable conditions.
- **Location:** Rooms, Contact, `src/data/rooms.ts`, `src/components/sections/BookingForm.tsx`, footer/navigation.
- **Impact:** Guests cannot estimate a group's stay or understand whether sending dates reserves anything.
- **Recommendation:** Publish owner-approved terms and short adjacent explanations: enquiry is subject to availability and staff confirmation; what the rate includes; taxes and supplements; check-in/out; deposit and cancellation process. Use one policy section/page linked from room rates and form. Do not invent pricing rules or add an inaccurate calculator.
- **Priority:** High. **Effort:** Medium, content approval required.
- **Expected outcome:** Better-qualified enquiries and fewer pricing/confirmation disputes.

#### F04 — Header overlaps at 320px

- **Issue:** Verified screenshot: the two-line wordmark extends into the menu button at a 320×740 viewport. `.wordmark` is nowrap, the emblem cannot shrink, and header gaps consume the remaining width.
- **Location:** `src/components/layout/Header.tsx`; `src/styles/globals.css:248` onward (`.wordmark`, `.wordmark__place`, mobile sizing).
- **Impact:** Branding is obscured and the navigation target competes with text on small phones and high zoom.
- **Recommendation:** At the narrow breakpoint reduce emblem/gaps and allow the text block to shrink or use an approved compact wordmark. Preserve the menu's target area. Validate at 320, 360, 390px and desktop zoom/reflow rather than hiding overflow globally.
- **Priority:** High. **Effort:** Small.
- **Expected outcome:** Brand and menu remain distinct and operable at minimum supported widths.

#### F05 — Persistent contact bar is too dense on mobile

- **Issue:** Verified design observation: five equal-weight icon actions plus name/number occupy a fixed strip throughout the journey; at 320px the name is visibly truncated. Several actions duplicate nearby content.
- **Location:** `src/components/layout/ContactBar.tsx`; `src/styles/globals.css` (`.contact-bar*`, 40rem/22rem rules).
- **Impact:** Low-priority Instagram/map/email compete with reservations and consume scarce screen height, especially with an on-screen keyboard.
- **Recommendation:** Keep the persistent mobile bar focused on labelled Call and WhatsApp (or one booking action). Move secondary channels to Contact/footer. Test keyboard-open and safe-area behavior before deciding whether to collapse/hide the bar during form editing.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** Faster contact decisions and more visible form/content area. This is a usability recommendation, not a claim that the existing 32–36px buttons automatically fail WCAG; spacing/exceptions must be evaluated.

#### F06 — Room comparison takes too much scrolling

- **Issue:** Verified: the five detailed room rows are the only full comparison; Home cards omit some comparable facts. Dorm occupancy is expressed as “6 + 5 to 6”, and room dimensions use mixed formats.
- **Location:** `src/components/sections/RoomLedger.tsx`; `RoomCards.tsx`; `src/lib/rooms.ts`; `src/data/rooms.ts`.
- **Impact:** Group planners must remember values across a long page and interpret extra-bed capacity themselves.
- **Recommendation:** Add a compact summary of confirmed occupancy, room rate basis, key distinction, readiness, and room links above the full rows. Explain standard versus extra-bed occupancy and supplements. Keep detailed photography below; use a stacked comparison on phones rather than a wide scrolling table.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Users can shortlist a suitable stay quickly without removing detail.

#### F07 — Menu promises more price certainty than it supplies

- **Issue:** Verified: Dining opens with “full menu with prices”, while most dishes show “Ask”. The data comment says published prices came from the previous site. Package inclusions and separately charged dishes are separated structurally but not fully explained commercially.
- **Location:** `src/pages/Dining.tsx`; `src/data/menu.ts`; `src/components/sections/MenuBoard.tsx`; `PackageCard.tsx`.
- **Impact:** Price expectations and availability remain uncertain, and a long unpriced catalogue adds mobile reading cost.
- **Recommendation:** Reconfirm the listed menu/prices, mark an effective date, explain which dishes are extra and any advance-order requirements, and adjust the heading until prices are complete. Retain only items the kitchen confirms it serves. Add dietary/allergen enquiry guidance without inventing safety guarantees.
- **Priority:** Medium. **Effort:** Medium, kitchen input required.
- **Expected outcome:** Credible dining information with fewer “what is included?” enquiries.

#### F08 — Arrival and amenity details are too vague

- **Issue:** Verified: pool timings are deferred to a call; Wi-Fi is described generically; address is brief; no practical arrival/accessibility/parking guidance is supplied. The postal code and map coordinates are present but their real-world accuracy was not independently verified.
- **Location:** `src/pages/Amenities.tsx`; `Contact.tsx`; `src/data/business.ts`; `src/data/schema.ts`.
- **Impact:** Guests cannot assess last-mile travel, steps/slopes, pool access, or connectivity needs before enquiring.
- **Recommendation:** Confirm address/postcode/map pin; add route landmarks, parking/road guidance, reception timing, pool rules/status, and factual mobility-access information. Provide realistic Wi-Fi/mobile-network information if known. Use concise FAQ content rather than fabricated nearby-attraction claims.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Fewer arrival problems and better suitability decisions.

### Form behavior, reliability, and feedback

#### F09 — Phone validation accepts no digits

- **Issue:** Verified in browser and regex: `-------` passes the pattern. Seven spaces or punctuation can satisfy the character/length rule; trimming occurs only when constructing the payload.
- **Location:** `src/components/sections/BookingForm.tsx:118`; `src/lib/api/booking.ts`.
- **Impact:** An accepted enquiry can contain no usable callback number.
- **Recommendation:** Trim and normalize before validation; count digits and enforce a documented supported phone format while allowing appropriate international prefixes. Align the error message with permitted punctuation. Apply equivalent validation at the actual receiving service where configurable. Add cases for blank spaces, punctuation, common Indian numbers, and international numbers.
- **Priority:** High. **Effort:** Small.
- **Expected outcome:** Every accepted phone value contains a plausible contact number; valid guest formats remain supported.

#### F10 — Enquiry delivery and abuse resistance are unverified

- **Issue:** Validation gap with code evidence: the client-only honeypot silently drops submissions; it is not included in the Web3Forms request. Anyone can bypass client validation and call a public form endpoint. Provider domain restrictions, rate limits, inbox routing, and notification delivery were not inspected.
- **Location:** `src/components/sections/BookingForm.tsx:43–58,167`; `src/lib/api/booking.ts`; `src/config/site.ts`.
- **Impact:** Spam or lost enquiries may go unnoticed. An API success indicates acceptance, not inbox delivery or staff follow-up.
- **Recommendation:** Verify provider-supported domain/abuse controls and validation; use the provider's supported anti-spam mechanism where needed. Run a coordinated owner-approved delivery check to the intended inbox and verify reply workflow. Use mocked success/timeout/429/invalid-response tests for routine development. Keep fallback phone/WhatsApp available.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Demonstrated delivery and controlled abuse without treating the public Web3Forms key as a secret or building an unnecessary custom backend.

#### F11 — No privacy explanation beside personal-data collection

- **Issue:** Verified: form collects name, phone, dates, optional email/message and sends through a third-party service; no privacy notice or retention/contact explanation is linked.
- **Location:** `src/components/sections/BookingForm.tsx`; `src/lib/api/booking.ts`; `src/components/layout/Footer.tsx`; router.
- **Impact:** Guests cannot understand who receives their information or how to make a privacy request.
- **Recommendation:** Publish a plain-language, owner-reviewed notice covering purpose, recipients/processors, retention and contact; link it beside submit and in the footer. Explain the optional WhatsApp handoff. Determine any jurisdiction-specific requirements separately with appropriate advice; this is not a legal compliance determination.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Transparent data handling and a clear owner for privacy enquiries.

#### F12 — Empty datasets produce missing or misleading content

- **Issue:** Verified code path: successful `[]` data yields empty lists/menu/viewer. Home statistics become zero or blank on error; BookingForm silently falls back to “Not sure yet” if rooms fail. Hardcoded “five” and “two of each” copy does not derive from data.
- **Location:** `src/pages/Home.tsx`; `Rooms.tsx`; `Amenities.tsx`; `RoomCards.tsx`; `RoomLedger.tsx`; `MenuBoard.tsx`; `PackageCard.tsx`; `BookingForm.tsx`.
- **Impact:** A future content API or accidental data edit can look like an unfinished page instead of a recoverable content problem.
- **Recommendation:** Define empty-state copy for each section and a rooms-load warning on Contact with direct contact options. Derive counts from validated data or remove them when unavailable; distinguish empty from failed. Preserve the ability to send a general enquiry when room content is unavailable.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Useful pages and clear feedback for empty, failed, and normal content states.

#### F13 — Initial and route loading are mostly invisible

- **Issue:** Verified implementation: initial router fallback is a blank `min-h-svh` block; route loaders wait for content and only mark main aria-busy. Remote requests can retry twice with a 12-second timeout per attempt.
- **Location:** `src/app/router.tsx`; `src/app/loaders.ts`; `src/components/layout/RootLayout.tsx`; `src/lib/query-client.ts`; `src/lib/api/client.ts`.
- **Impact:** A slow import/API can leave guests staring at blank or apparently unresponsive content. In remote mode, Home waits for rooms, menu, and package before showing the page.
- **Recommendation:** Provide a minimal branded initial loading state and visible route-progress feedback; announce a short status. If remote content is enabled, render independent sections progressively or bound loader waits so below-fold menu failures do not block the hero. Keep the current local path simple.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Perceived responsiveness and understandable waiting states without fabricated skeleton complexity.

#### F14 — Panorama failure has no recovery action

- **Issue:** Verified implementation: errors show a poster and a generic graphics-disabled explanation, but no retry. Failures can also come from missing/slow data, tile/network errors, not just disabled 3D graphics.
- **Location:** `src/components/three-d/PanoViewer.tsx` (`showPanorama`, `showSpec`, error rendering around line 765).
- **Impact:** A transient failure ends the interactive experience and can misdiagnose the cause.
- **Recommendation:** Offer retry and “View photos instead”; use neutral error copy; distinguish network/data errors internally. Add cancellation/stale-request guards so a slow import/fetch cannot create or update a viewer after unmount or supersede a newer scene selection. Add a bounded loading timeout.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Guests recover from transient failures and rapid navigation does not leave orphaned viewer work. Async race behavior is a code risk, not a reproduced incident.

#### F15 — Custom endpoint success is inferred from HTTP success alone

- **Issue:** Conditional risk: optional `VITE_CONTACT_ENDPOINT` branch accepts any successful Axios response, whereas Web3Forms explicitly checks `success === true`.
- **Location:** `src/lib/api/booking.ts` (`submitBooking`); `src/types/index.ts` (`BookingResult`).
- **Impact:** A custom backend returning HTTP 200 with a rejected payload could cause the form to reset and claim success.
- **Recommendation:** Before enabling the endpoint, document its response contract and validate acceptance explicitly. Define error codes, timeouts, duplicate-enquiry handling, and ISO date semantics if machine processing is expected; human-readable dates are adequate for the current email flow.
- **Priority:** Medium, before custom endpoint activation. **Effort:** Small.
- **Expected outcome:** Form success reflects actual backend acceptance, with no new requirement to add a backend now.

### Accessibility

#### F16 — Hero has continuous motion without an in-page pause

- **Issue:** Verified code/rendered behavior: hero parallax and sweeping points continue indefinitely when visible; there is no pause/stop button. Reduced-motion preference is sampled at mount, but is not an ordinary per-page control.
- **Location:** `src/components/three-d/ViewCloud.tsx:112,186–190,236`; Home hero.
- **Impact:** Persistent movement beside reading content can distract or discomfort visitors. This is a strong WCAG 2.2 SC 2.2.2 concern for nonessential automatic motion lasting beyond five seconds. See [W3C Pause, Stop, Hide guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
- **Recommendation:** Add an accessible pause/resume control or stop automatically within five seconds. Respect preference changes while mounted and retain a still photograph. Keep the panorama's existing pause control.
- **Priority:** High. **Effort:** Small.
- **Expected outcome:** Visitors can stop decorative motion while continuing to use the page.

#### F17 — Fallback fullscreen is visually modal but does not manage focus

- **Issue:** Verified code gap: expanded panorama uses a manual popover/fixed stage and hides document scrolling, without focusing the viewer, trapping focus, making background inert, or restoring the opener. Native fullscreen worked in the tested browser; the iPhone-style fallback was not executed.
- **Location:** `src/components/three-d/PanoViewer.tsx:533–560` and `toggleFullscreen`.
- **Impact:** Keyboard/assistive-technology users can reach obscured page controls in fallback fullscreen or lose their place after closing.
- **Recommendation:** Give expanded mode dialog semantics and a controlled focus lifecycle, preferably using a native modal dialog where compatible with the viewer. Keep Escape/close behavior, restore opener focus, and test actual iOS fallback. Avoid indiscriminately setting aria-modal on a nonmodal state.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Equivalent, predictable keyboard operation in native and fallback fullscreen.

#### F18 — Route changes do not explicitly move or announce focus

- **Issue:** Verified implementation: main is focusable and remounted, but no route effect focuses the heading/main or announces the new page. ScrollRestoration manages position, not the complete focus experience.
- **Location:** `src/components/layout/RootLayout.tsx`; `src/app/router.tsx`.
- **Impact:** Keyboard and screen-reader users may remain on a persistent navigation item without clear notice that content changed.
- **Recommendation:** Establish a route focus policy for intentional page navigation, while preserving back/forward, hash-link, drawer-close, and form-error behavior. Test with keyboard and a screen reader; do not override focus on every query-string update.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** New-page context is clear without disrupting history restoration.

#### F19 — Accessibility assurance is incomplete

- **Issue:** Validation gap: no automated accessibility checks, complete keyboard matrix, contrast measurements over the changing hero, screen-reader date-picker test, or 200–400% zoom review exists. Thin muted text and photographic backgrounds need measured evaluation rather than screenshot guesses.
- **Location:** Shared CSS, `BookingForm`, `MobileMenu`, `Carousel`, `PanoViewer`, `Reveal`.
- **Impact:** Existing good semantics may conceal contrast, focus-obscuration, reflow, or announcement failures.
- **Recommendation:** Add automated checks on each route and manual keyboard/screen-reader checks for drawer, date picker, filters, carousel and fullscreen. Measure text/UI contrast and fixed-header/bar focus obstruction. Keep at least WCAG 2.2 AA target sizing/spacing; 44px is a useful design goal, not the AA minimum. See [W3C target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- **Priority:** High as a release check. **Effort:** Medium.
- **Expected outcome:** Documented conformance evidence and concrete fixes rather than an unsupported “WCAG compliant” claim.

### Performance and architecture

#### F20 — No measured performance baseline or budget

- **Issue:** Validation gap plus measured bundle evidence: entry JS is **430.24 kB raw / 139.02 kB gzip**; Contact chunk **359.87 / 113.22 kB**, shared AntdProvider **253.28 / 82.66 kB**, and Marzipano-related `src` chunk **194.65 / 52.14 kB**. These chunk sizes are not complete route-transfer totals.
- **Location:** `package.json`; `src/app/providers.tsx`; `AntdProvider.tsx`; `BookingForm.tsx`; Vite production output.
- **Impact:** Low-end mobile parse/execute time may delay interaction despite fast desktop rendering. There is no evidence to assign actual LCP/CLS/INP values.
- **Recommendation:** Capture repeatable cold-load mobile/desktop traces on production-like hosting; measure total route transfer, long tasks, LCP element and interaction latency. Use goals of LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms at the 75th percentile when real-user data becomes available, following [Google's Core Web Vitals guidance](https://web.dev/articles/vitals). Set budgets from the baseline, then optimize the actual largest contributors. Keep Ant Design unless measurements justify replacing specific controls.
- **Priority:** High for measurement; optimization depends on results. **Effort:** Medium.
- **Expected outcome:** Performance decisions based on bottlenecks and comparable before/after evidence.

#### F21 — Hero delays visible imagery behind decode and mesh construction

- **Issue:** Verified code: no always-visible poster is rendered while WebGL initializes. `loadViewScene` decodes image/depth, constructs **50,397 vertices, 99,840 triangles, and up to 70,000 points** synchronously, then marks the canvas ready. Reduced motion still pays mesh/depth cost; save-data is not considered here.
- **Location:** `src/components/three-d/viewScene.ts:20,38–100`; `ViewCloud.tsx:269`; `src/styles/globals.css` (`.cloud__canvas`).
- **Impact:** Blank hero imagery and main-thread work may affect initial experience on weaker devices. Actual long-task duration and LCP impact were not measured.
- **Recommendation:** Show an optimized image immediately, then progressively enhance. Use the still image for reduced-motion/save-data or constrained devices, reduce mesh/point density when needed, and schedule/worker-offload only if profiling demonstrates a benefit. Handle WebGL context loss and release compiled shader resources on failure/cleanup.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Reliable first imagery and lower mobile processing cost without removing the distinctive desktop scene.

#### F22 — Compass updates rerender the entire tour component

- **Issue:** Verified code: every active view change schedules `setYaw` at up to one update per frame; yaw state lives in the roughly 890-line PanoViewer alongside toolbar/thumbnails, scene and fullscreen logic.
- **Location:** `src/components/three-d/PanoViewer.tsx:342,390–397`; `Compass`.
- **Impact:** Autorotation can repeatedly reconcile the whole viewer subtree. Severity depends on profiling; no measured dropped-frame claim is made.
- **Recommendation:** Isolate compass updates in a small component or update its dial transform through a ref. Extract scene loading and fullscreen/focus responsibilities into a few focused helpers/hooks when making those fixes. Do not blanket-memoize the entire component or introduce a global store.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Continuous visual updates do not require whole-viewer React renders; failure paths become easier to test.

#### F23 — Large static assets lack an explicit cache/version strategy

- **Issue:** Verified: public tour/media/hero paths are stable and copied into each build; tour content totals 128.29 MiB. Repository hosting configuration does not define cache headers. The actual deployed CDN cache policy is untested.
- **Location:** `public/tours/`, `public/media/`, `public/hero/`; `.github/workflows/deploy.yml`; `scripts/build-media.mjs`.
- **Impact:** Large deployments and repeated downloads can be costly; replacing a file at the same URL can leave stale visual content depending on host caches.
- **Recommendation:** Verify real Cache-Control/compression first. Use versioned asset paths when replacing tours, document invalidation, and consider a static asset CDN only if deployment size/traffic warrants it. Retain progressive tile loading. For mobile/save-data, consider explicit tour activation instead of automatic near-viewport loading.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Predictable freshness and lower repeat-visit bandwidth without assuming all tour bytes are initial payload.

#### F24 — Remote content is only compile-time typed

- **Issue:** Conditional risk: `remote<T>` casts Axios data to interfaces; renderer assumes arrays, valid icons, image keys, and numeric values. `loadTour` also trusts scene structure after minimal checks.
- **Location:** `src/lib/api/content.ts`; `src/components/three-d/PanoViewer.tsx` (`loadTour`); `src/components/sections/PackageCard.tsx`; `src/types/index.ts`.
- **Impact:** Malformed future API content can crash a route or generate broken image/scene paths. Local typed content is the current default and does not require a new schema library immediately.
- **Recommendation:** Before activating a CMS/API, validate response shape and semantic limits at the adapter boundary, surface actionable errors, and validate media IDs. A few focused validators may suffice. Keep API URLs HTTPS and restrict embedded tour providers if external embeds are introduced.
- **Priority:** Medium before remote mode. **Effort:** Medium.
- **Expected outcome:** Bad content is rejected at the boundary instead of failing during rendering.

#### F25 — Some executable code is outside configured checks

- **Issue:** Verified: ESLint rule-bearing file patterns cover TypeScript and script `.mjs`, not `src/lib/tourAnnotations.js`. TypeScript does not enable JS implementation checking. Python generation tools have no checked-in dependency lock or test configuration.
- **Location:** `eslint.config.js`; `tsconfig.app.json`; `src/lib/tourAnnotations.js` and `.d.ts`; `scripts/stitch/*.py`; `scripts/hero-view.py`.
- **Impact:** A green lint/typecheck can miss regressions in the shared annotation engine or asset tooling. Handwritten declarations can drift from JS behavior.
- **Recommendation:** Include the JS module in appropriate lint rules and add focused tests for URL safety, annotation parsing/label placement, and error-gallery behavior. Preserve its documented shared/exportable format unless coordination with its other consumers permits change. Document a reproducible Python environment for asset maintainers.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Green checks cover the code that actually executes, with explicit boundaries for media tools.

#### F26 — Dormant features and duplicated theme values add maintenance cost

- **Issue:** Verified usage review: current pages never use PageHero's media/video branch; no page supplies PanoViewer share/deep-link props; picture-token parsing/upgrading helpers have no current caller; tour annotations are empty; CSS contains unused generic steps/notice/skeleton patterns. Theme colors are maintained in both CSS and TS.
- **Location:** `PageHero.tsx`; `PanoViewer.tsx`; `src/lib/shareLink.ts`; `src/components/common/ShareLink.tsx`; `src/lib/tourAnnotations.js`; `src/config/theme.ts`; `src/styles/globals.css`.
- **Impact:** The code surface suggests unsupported features and increases the amount maintainers must understand. All declared dependency families have actual references; there is no evidence to remove packages wholesale.
- **Recommendation:** Remove clearly unused styles/helpers only after usage/compatibility checks; simplify optional hero/share surfaces if no roadmap requires them. Keep functioning tour capability. For theme duplication, add a documented parity check or modest generation step when colors change, not a new design-system package. Clean unrelated project comments and machine-specific lens paths in tooling docs.
- **Priority:** Low. **Effort:** Medium.
- **Expected outcome:** Less dormant code and clearer ownership without a broad rewrite.

### SEO and discoverability

#### F27 — Client navigation leaves stale structured/social metadata

- **Issue:** Verified DOM: after navigating from Home to Contact, title and canonical identify Contact but `#structured-data` still describes the Home WebPage. The hook also never updates `og:image:width`, height or alt, and removes the build's `max-image-preview:large` robots value on ordinary routes.
- **Location:** `src/hooks/useSeo.ts:51–78`; `scripts/postbuild.mjs`; `src/data/schema.ts`.
- **Impact:** Inconsistent document metadata during SPA navigation. Direct-entry route HTML is correct, so this is not a claim that every crawler or social preview is broken.
- **Recommendation:** Share one route metadata model and update/remove JSON-LD plus all related social image fields when navigating. Preserve intended robots directives, including preview noindex and credits/404 handling. Add a direct-entry and client-navigation metadata regression matrix.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** Head metadata describes the currently displayed route regardless of how it was reached.

#### F28 — Static HTML contains metadata and a summary, not full page content

- **Issue:** Verified: postbuild writes an empty React root plus a noscript title, meta-description text, navigation and phone. Full room facts/menu/amenities require JavaScript. If JS is enabled but the application fails to load, noscript does not provide recovery content.
- **Location:** `index.html`; `scripts/postbuild.mjs:91–112`; `src/main.tsx`.
- **Impact:** Non-rendering crawlers and visitors with failed scripts receive limited information. This is not proof that Google cannot index the site.
- **Recommendation:** First expand useful static fallback information and an initialization-failure recovery path. If organic discovery is a major channel, consider build-time prerendering the five content routes within the existing stack; do not migrate frameworks solely for SEO. Validate view-source and rendered content parity.
- **Priority:** Medium. **Effort:** Medium for fallback; Large for full prerendering.
- **Expected outcome:** Important booking facts remain discoverable with less dependence on client execution.

#### F29 — Sitemap modification dates are deployment dates

- **Issue:** Verified: all URLs receive today's UTC date on every build, even when page content did not change.
- **Location:** `scripts/postbuild.mjs:133–138`.
- **Impact:** `lastmod` does not reliably communicate meaningful content changes.
- **Recommendation:** Use actual content-change dates or omit lastmod until a trustworthy source exists. Keep the current five-route sitemap and deliberate credits noindex.
- **Priority:** Low. **Effort:** Small.
- **Expected outcome:** Accurate sitemap hints without creating artificial freshness signals.

### Security and production operations

#### F30 — Development dependency advisories require remediation

- **Issue:** Verified npm registry audit: `cross-spawn@7.0.6` via ESLint has a critical Windows batch-file command-injection advisory; minimatch advisories propagate through lint tooling, accounting for the nine moderate package entries.
- **Location:** `package-lock.json`; `package.json` ESLint/TypeScript-ESLint tooling; local Windows development environment.
- **Impact:** Tooling that spawns vulnerable batch commands with attacker-controlled arguments can be at risk. No exploit was attempted, no vulnerable runtime frontend package was reported, and the Linux deployment runner is a different exposure context.
- **Recommendation:** In an approved dependency-maintenance change, update compatible parent tooling/lockfile to patched dependency resolutions, rerun both audits and lint/type/build, and inspect the lock diff. Do not run blind `npm audit fix --force`. The current [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) identifies 7.1.0 as patched; minimatch needs a resolution addressing both [glob amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [escape behavior](https://github.com/advisories/GHSA-c859-jr93-m5j4), the latter patched in 11.0.8.
- **Priority:** High remediation; advisory severity Critical. **Effort:** Small if compatible parent updates resolve it.
- **Expected outcome:** Known development-tool exposure removed with regression evidence. No package was changed during this audit.

#### F31 — Release pipeline has no behavioral regression gate

- **Issue:** Verified: CI runs lint and build, then publishes. There are no tests for the conversion funnel, metadata, path-prefix deployment, or asset contracts.
- **Location:** `package.json`; `.github/workflows/deploy.yml`; app/form/SEO/media helpers.
- **Impact:** A type-correct change can break booking, a nested route, a preview base path, or metadata and still deploy.
- **Recommendation:** Add a small test layer around high-value behavior: form validation and adapter responses; room preselection; drawer navigation; menu filter; tour lifecycle; SEO direct/client routes; root/subpath assets and unknown-route recovery. Mock outbound submissions. Promote today's asset-contract check into CI. Add only the tooling needed for those checks after approval.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Primary guest journeys and deployment variants are verified before publishing.

#### F32 — Operational monitoring and rollback are not demonstrated

- **Issue:** Validation gap: deployment force-replaces a one-commit `deploy` branch, but no release smoke test, enquiry health signal, alert owner, or rollback procedure is documented.
- **Location:** `.github/workflows/deploy.yml`; `README.md`; `src/lib/api/booking.ts`; `RouteError.tsx`.
- **Impact:** A green build may publish broken domain/path configuration or silently stop producing enquiries; the deploy branch itself is not a release history.
- **Recommendation:** Document rollback by rebuilding a known source commit and verify it once. Check live known routes, a nonexistent route, sitemap, canonical/noindex, images and booking provider configuration after publishing. Add basic uptime/error and delivery monitoring with privacy-conscious event data; never include enquiry contents or WhatsApp message URLs in analytics.
- **Priority:** High before public launch. **Effort:** Medium.
- **Expected outcome:** Detectable failures, named responders, and a practiced way back to a known release.

#### F33 — Hosting security and environment contracts need verification

- **Issue:** Validation gap: production TLS/headers/CSP and provider settings were not available in local code. CI uses version-tagged actions and a job with repository write access. README specifies Node minimum, but package metadata does not enforce an engine range. Local npm tree contains two extraneous packages.
- **Location:** `.github/workflows/deploy.yml`; `vite.config.ts`; `package.json`; `.env.example`; hosting settings.
- **Impact:** Production hardening and reproducibility cannot be inferred from a successful local build.
- **Recommendation:** Verify HTTPS, MIME behavior, cache policy and feasible security headers on the chosen host. Design CSP against the actual Ant Design inline styles, WebGL, fonts, and form endpoints, testing in report-only mode where supported. Consider pinning Actions to reviewed commit SHAs and narrowing write access to the publication step/job. Document/enforce supported Node versions and validate a clean `npm ci` in CI; investigate extraneous packages during maintenance rather than deleting them now. Treat every VITE variable as public build-time data.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Reproducible builds and verified host protections without inventing backend authentication requirements.

## 4. Page-by-page improvement plan

Each recommendation references the issue register for priority, effort, impact, and expected outcome; these are not additional unscored findings.

| Page/surface | Evidence and recommended changes | Issues |
| --- | --- | --- |
| `/` Home | Keep location-led lead, strong primary CTA, real aerial identity, package and room entry points. Fix narrow branding; show confirmed inventory only; surface an honest starting-rate basis if approved; show still hero before WebGL; add motion control. Reduce below-fold menu content only if it duplicates Dining without helping conversion. | F01–F05, F12–F13, F16, F20–F21 |
| `/rooms` | Keep detailed facts and per-person/food wording. Add quick comparison, operational status, finished-room photography, supplements/taxes and policy link; explain extra occupancy. Preserve room anchors and room-specific enquiry links. | F01–F03, F06, F12, F19 |
| `/dining` | Keep package-first order and working veg/non-veg switch. Reconfirm the catalogue, replace blanket “with prices” claim until complete, clarify extras and meal timing/limits, add dietary enquiry guidance. Avoid an ordering/cart feature unless operations require one. | F07, F12, F19 |
| `/amenities` | Keep working tour and photo carousel. Add factual amenity/arrival/access details, error recovery, accessible fullscreen fallback and optional data-saving activation. Do not advertise a pool as operational until confirmed. | F01, F08, F14, F17, F21–F24 |
| `/contact` | Keep labelled form, direct contacts and retained entries on failure. Repair phone validation; disclose enquiry/confirmation/privacy; indicate room-content failure; verify delivery and fallbacks; prioritize one reservations owner while preserving other contacts. Make the inline “Prefer email?” address a mailto link when editing this area. | F03, F09–F13, F15, F19, F32 |
| `/credits` | Keep explicit stand-in disclosure and source attribution while a stand-in remains. Keep deliberate noindex. Once real media replaces it, remove obsolete entry and adjust the page's explanatory copy; retain any required licence attribution elsewhere. No need to delete the page prematurely. | F02, F27 |
| Unknown routes / generated `404.html` | Keep recovery CTA and noindex. Verify the actual host returns 404 for unknown paths while known nested routes load directly under both root and project-prefix deployments. | F27–F28, F31–F32 |
| Shared header/drawer/footer/contact bar | Keep consistent labels, active nav, focus styling and direct-contact links. Fix 320px header, simplify mobile contact strip, add policy/privacy links, test route focus and zoom. | F03–F05, F11, F18–F19 |

## 5. File-level technical plan

| Files | Concrete work and acceptance evidence |
| --- | --- |
| `src/types/index.ts`, `src/data/rooms.ts`, `src/lib/rooms.ts` | Separate availability from image representation; clarify capacity/extra-bed data; derive displayed inventory from confirmed facts. F01/F03/F06. |
| `src/data/media.ts`, `media/originals/`, `Picture.tsx`, room sections | Replace stand-in/design-only primary imagery as photos arrive; regenerate variants; check crops/alt/captions and continued credit obligations. Keep existing dimensions/srcset strategy. F02. |
| `Header.tsx`, `ContactBar.tsx`, `globals.css` | Narrow-wordmark layout and simpler mobile actions; test 320–1440px plus zoom and keyboard-open. F04/F05/F19. |
| `BookingForm.tsx`, `src/lib/api/booking.ts` | Normalize/validate phone; privacy/process copy; room-data warnings; response contracts; mocked adapter matrix; verify recipient separately. F09–F15. |
| `Home.tsx`, `Rooms.tsx`, `Dining.tsx`, `Amenities.tsx`, section components | Derive or remove hardcoded counts; intentional empty/error/loading states; concise factual content updates. F01/F07/F08/F12/F13. |
| `RootLayout.tsx`, `router.tsx`, `loaders.ts` | Initial/route loading visibility, deliberate focus policy, progressive remote mode if enabled. Preserve working scroll restoration. F13/F18. |
| `ViewCloud.tsx`, `viewScene.ts` | Poster-first enhancement, motion control and low-cost still mode, context-loss cleanup, profile construction. F16/F21. |
| `PanoViewer.tsx` | Isolate compass rendering; safe async lifecycle; retry/fallback; focus-managed expanded mode. Keep tested scene/zoom/pause/fullscreen behavior. F14/F17/F22. |
| `src/lib/tourAnnotations.js`, `.d.ts`, `eslint.config.js` | Include JS in checks, test safety/geometry/gallery helpers; preserve external shared-file contract. F25. |
| `src/hooks/useSeo.ts`, `src/data/schema.ts`, `scripts/postbuild.mjs` | Consistent direct/client metadata, truthful lastmod and data, useful script-failure fallback, root/subpath regression tests. F27–F29/F31. |
| `src/config/theme.ts`, `globals.css`, `PageHero.tsx`, `src/lib/shareLink.ts` | Remove only proven-unused surfaces; document shared theme parity; do not expand unused generic abstractions. F26. |
| `scripts/build-media.mjs` | Preserve working responsive pipeline; add manifest/variant contract check. For optional equirectangular generation, check all output variants for freshness, not only poster existence. F23/F31. |
| `package.json`, `package-lock.json`, deployment workflow | Approved compatible tooling updates; test/build/audit gates; Node contract; post-publish checks and rollback documentation. F20/F30–F33. |
| `README.md`, `.env.example`, Python asset tools | Clarify environment/public values, operational checks, privacy owner, provider recipient, media maintenance dependencies and lens-file portability. F10/F25/F26/F32/F33. |

## 6. Features worth adding, and work to avoid

Add these only with the underlying facts and workflow available:

1. **Confirmed room readiness and compact comparison** — F01/F06; supports the central choose-a-stay decision.
2. **Policy/arrival FAQ and privacy notice** — F03/F08/F11; reduces real uncertainty before enquiry.
3. **Current room/photo gallery and verified property details** — F02/F08; especially interiors/bathrooms and completed pool.
4. **Reliable enquiry workflow** — F10/F32; recipient verification, owner responsibility, reasonable response expectation, failure detection.
5. **Optional trustworthy price example** — F03; only after occupancy, child, extra-bed and tax rules are confirmed. A small worked example may serve better than a calculator.
6. **Optional measured conversion events** — F20/F32; record aggregate room-interest/contact-action/service-acceptance events only if the owner has a use for them and privacy handling is defined. A clicked WhatsApp link is not a delivered enquiry.

Remove/simplify candidates: secondary actions in the mobile fixed bar (F05); unconfirmed menu inventory (F07); no-caller share-token compatibility code and unused PageHero media/video branches if no product commitment depends on them (F26); unused generic CSS after a usage check (F26). The empty tour annotation feature can remain if shared compatibility matters, but should not drive new UI work now.

Do not add login, accounts, payment, a CMS, a booking engine, a global state library, elaborate room filters, reviews without genuine source material, or a framework migration merely to raise an audit score. Five room types do not justify search/filter machinery. The current Query/Axios abstraction is optional future capability; it is not evidence that a backend must be built.

## 7. Quick wins

| Order | Work | Effort | Acceptance |
| --- | --- | --- | --- |
| 1 | Fix phone normalization/digit validation (F09) | Small | Punctuation/space-only rejected; valid supported numbers accepted. |
| 2 | Fix 320px header (F04) | Small | Brand/menu do not overlap at 320/360/390px or equivalent reflow. |
| 3 | Confirm and label room readiness (F01) | Small initial content pass; Medium complete model | Unfinished inventory does not appear unconditionally bookable. |
| 4 | Add enquiry/confirmation and rate-qualifier copy from approved facts (F03) | Small initial pass | Guest knows sending the form does not guarantee a stay. |
| 5 | Add hero pause/still control (F16) | Small | Motion stops without leaving the page and can be resumed. |
| 6 | Resolve tooling advisories in a focused dependency change (F30) | Small if compatible | Both audit scopes and lint/type/build results recorded. |
| 7 | Synchronize client JSON-LD/social metadata (F27) | Small | Direct and client navigation identify the same current route/image. |
| 8 | Replace Dining's incomplete price promise and make inline email actionable (F07; section 4 Contact) | Small | Copy matches available prices; email action opens the intended address. |

## 8. Implementation roadmap

### Phase 1 — Correctness and launch trust

Owner/product lead confirms inventory, prices, tax/supplement conditions, map/address, policies and actual enquiry inbox. Engineer addresses F04, F09, F16, F27 and F30; publishes approved readiness/confirmation/privacy information (F01/F03/F11). Parallel workstreams are possible after approval, but no parallel agents or implementation were used for this audit.

**Estimate:** 3–5 engineering days plus content/provider turnaround. **Exit:** no known misleading availability claims; plausible phone validation; narrow header fixed; motion can stop; metadata coherent; tooling audit disposition recorded; coordinated delivery proof available. Owner decisions are dependencies, not facts to invent.

### Phase 2 — Regression protection and resilience

Implement the minimal meaningful test suite and CI contract checks (F31), loading/empty/retry states (F12–F14), fullscreen focus and route focus (F17/F18), accessibility testing (F19), and custom/remote contracts only if those integrations will be enabled (F15/F24). Document release smoke checks and rollback (F32/F33).

**Estimate:** 4–7 engineering days. **Exit:** mocked booking response matrix passes; all routes/direct links work at root and prefix; keyboard drawer/date/form/tour paths pass; no unresolved critical accessibility blockers; known and unknown production routes return expected behavior.

### Phase 3 — Conversion and measured performance

Complete photography and room comparison (F02/F06); tighten menu and arrival detail (F07/F08). Gather cold-load/interaction traces and a route-transfer baseline (F20). Optimize hero startup and compass reconciliation if traces support the changes (F21/F22), then verify caching/versioned media (F23).

**Estimate:** 4–8 engineering/design days plus photography. **Exit:** approved current room imagery; clear comparison and booking costs; before/after performance traces from the same conditions; no regression in form or tour usability.

### Phase 4 — Maintenance cleanup

Prune confirmed dormant surfaces and generic styles (F26); broaden annotation/tool checks and document Python reproducibility (F25); correct lastmod (F29). Decide whether fuller prerendered content (F28) is justified by search/distribution goals.

**Estimate:** 2–4 engineering days; prerendering separately scoped. **Exit:** smaller supported code surface, explicit shared-file ownership, truthful metadata, reproducible asset maintenance. Do not delay substantive fixes to pursue speculative abstractions.

## 9. Verification plan after approval

- **Unit/adapter:** phone normalization; date order/past-date validation; number limits; room-price/capacity formatting; API success/rejection/timeout/429/malformed response; URL safety and annotation parsing; only retain share-codec tests if that feature remains supported.
- **Integration:** room preselection and unknown room fallback; form entries retained on send failure; pending state and duplicate-submit prevention; empty/error content; drawer dismissal and focus restoration; metadata on direct and client route changes.
- **E2E:** Home → room → room-specific enquiry; menu categories; hash links/history restoration; all five tour scenes and keyboard controls; native and fallback fullscreen; not-found recovery; root and project-prefix direct navigation. Mock outbound enquiry requests; a real delivery check is a separately coordinated operational test.
- **Visual/accessibility:** representative pages at 320, 390, 768, 1024, 1440px; contrast on final/static and animated backgrounds; 200/400% zoom; keyboard focus behind fixed bars; date-picker keyboard/screen-reader flow; reduced motion and no-WebGL/static fallback; real mobile touch and browser safe areas.
- **Performance:** repeated cold production-like runs, network/CPU profile, hero resource timing, long tasks, total route JS, tour data-saving behavior, and interaction latency. Collect field CWV when traffic permits; do not convert local build time into a performance score.
- **Release:** CI lint/type/build/tests, asset contracts, both dependency audit scopes, deployed smoke checks, canonical/noindex/sitemap validation, delivery evidence, and rollback procedure.

## 10. Coverage ledger and exclusions

No route was omitted. Files are grouped by responsibility so every authored area has an explicit disposition. “Reviewed” does not mean every branch was executed or every asset pixel inspected.

| Area/files | Disposition |
| --- | --- |
| `src/main.tsx`, `src/vite-env.d.ts`; `src/app/{App,AntdProvider,providers,router,loaders}` | Reviewed entry, types, providers, cache seeding, route splitting and fallbacks; rendered normal routes. |
| `src/pages/{Home,Rooms,Dining,Amenities,Contact,Credits,NotFound}.tsx` | All seven reviewed and rendered; section 2 records interactions and viewport samples. |
| `src/components/layout/{Header,MobileMenu,RootLayout,Footer,ContactBar,RouteError}.tsx` | All reviewed; drawer/navigation/footer/bar rendered; route-error component reviewed statically, not deliberately triggered. |
| `src/components/common/{Picture,Carousel,ShareLink}.tsx` | All reviewed; pictures/carousel rendered. ShareLink not reachable with current page props; clipboard/native-share error branches not executed. |
| `src/components/sections/{BookingForm,RoomCards,RoomLedger,PackageCard,MenuBoard,People,PageHero,CtaClose,LoadError}.tsx` | All reviewed; normal sections rendered; validation tested. Optional PageHero video/media branch unused, service/error branches not fully executed. |
| `src/components/motion/Reveal.tsx`; `src/components/brand/{Mark,BrandIcons}.tsx` | Reviewed; observed layout/animation/icons; no screen-reader certification or per-SVG path audit. |
| `src/components/three-d/{PanoViewer.tsx,ViewCloud.tsx,viewScene.ts}` | Reviewed lifecycle/rendering/control paths; tour scenes/fullscreen/selected controls and hero rendered. Context loss, fallback fullscreen, reduced-motion transitions and device gestures remain untested. |
| `src/hooks/{useContent,useSeo}.ts`; `src/lib/api/{booking,client,config,content}.ts` | Reviewed adapters/query/metadata and failures; local data path exercised. No real POST, external delivery, or optional remote API exercised. |
| `src/lib/{paths,query-client,query-keys,media,rooms,shareLink}.ts`; `tourAnnotations.js/.d.ts` | Reviewed utilities, URL construction, media contracts and annotation safety/lifecycle. No live annotations exist; dormant share/deep-link parsing not exposed by current routes. |
| `src/config/{navigation,site,theme}.ts`; `src/types/{index,marzipano.d}.ts` | Reviewed configuration, public key purpose, contacts, token mapping and declaration contracts. Public Web3Forms identifier is not classified as a leaked server credential. |
| `src/data/{business,contacts,rooms,menu,package,panoramas,media,seo,schema}.ts`, `media.manifest.json` | All reviewed; data-to-page consistency checked; generated asset paths checked. Real-world rates, address/pin, service availability and ownership require owner confirmation. |
| `src/styles/globals.css` | Reviewed token/base/layout/component/responsive/reduced-motion/Ant Design rules. Measured contrast and exhaustive unused-style coverage were not available. |
| `scripts/{postbuild,build-media,build-icons}.mjs` | Reviewed SEO generation, escaping, asset conversion/freshness and icons; postbuild/media executed through existing build; icons not regenerated because source modification was not requested. |
| `scripts/hero-view.py` | Reviewed source and dependencies; not executed to avoid regenerating approved hero assets. |
| `scripts/stitch/{stitch,tiles,align,render,fill_zenith}.py`, `lens-FC9113.json` | Supporting media-tool targeted review: orchestration, input/dependency handling, paths, output contracts, representative generation logic. Full numerical stitching quality/calibration audit and execution excluded: original source capture set and a reproducible Python environment are not supplied in the project. Local machine path in lens configuration noted under F26. These are not request-time website code. |
| `src/assets/brand/{logo,emblem,emblem-small,stag}.svg`; `public/brand/`, icons and manifest | Usage, dimensions, file sizes, generated branding and rendered header/footer examined; raw traced paths not individually reviewed. This cannot usefully establish code correctness or photo authenticity. |
| `media/originals/` (15 files), generated `public/media/` (145 files), `public/hero/` | Metadata/size/existence and representative rendered crops checked; no forensic authenticity/licence audit or full per-variant visual inspection. |
| `public/tours/svr/{data.js,annotations.json,LICENSE.txt,NOTICE.txt}`, tile tree, `public/panoramas/` | Scene structure/empty annotations/notices inspected; all expected tile files verified; five scenes rendered. Legal licence compliance not certified; notices referring to vendor licence paths should be reconciled during asset maintenance. Every tile was not manually opened because generated levels are repetitive and covered by contract checks plus scene sampling. |
| `marketing/` and `marketing/catalogue/` (8 images) | Inventoried and sized; excluded from website UI audit because not referenced by the app. No social-campaign/print-layout redesign requested. |
| `index.html`, `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md` | Reviewed; installed tree and lock advisories checked. Full third-party dependency source audit and Git-history secret forensics excluded; neither is equivalent to a website code review. |
| `.github/workflows/deploy.yml`, `.claude/launch.json` | Reviewed deployment/launch configuration. Existing launch modification preserved. CI/cloud settings and hosted domain were not mutated or executed. |
| `dist/` | Regenerated using authorized build; generated route metadata and bundle/asset output checked. Not independently treated as a second authored source tree. |
| `node_modules/`, `.git/` | Dependency inventory/audit and Git status/baseline checked; vendored internals and Git object contents not manually reviewed. They are third-party/generated/history data, not unreviewed application pages. |

### Final decision

Approve a focused improvement phase around confirmed accommodation information, validation, mobile navigation, motion accessibility, dependency maintenance, and regression coverage. Keep the existing stack and successful visual identity. Production sign-off should follow evidence of delivery, accessible key journeys, real-host route behavior, and measured performance—not simply another successful build.
