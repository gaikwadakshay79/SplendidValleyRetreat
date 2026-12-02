# Splendid Valley Retreat — Latest Verification

## Review 3 — 2 December 2026

This section is the current assessment and supersedes the affected Review 2 findings below. It checks the latest working-tree changes against the previous audit, with source inspection, a fresh production build and targeted browser retesting. The detailed Review 2 UX assessment remains below as history; it must not be read as asserting that the now-fixed defects still exist.

**Updated engineering score: 77/100, previously 73/100.** The gains are in form correctness, field visibility, narrow navigation, metadata consistency and policy discoverability. This is a judgment informed by the prior audit plus this targeted check, not a new Lighthouse/CWV measurement or comprehensive reexecution of every previously tested path.

| Category | Review 2 | Review 3 |
| --- | ---: | ---: |
| UI/UX | 80 | 82 |
| Performance | 73 | 73 |
| Architecture | 78 | 79 |
| Accessibility | 64 | 76 |
| Security | 72 | 72 |
| SEO | 78 | 84 |
| Functionality | 75 | 83 |
| Production readiness | 64 | 67 |
| **Overall** | **73** | **77** |

### Lint check

`npm run lint`: **PASS**, exit 0.

### Type-check check

`npm run typecheck`: **PASS**, exit 0.

### Production-build check

`npm run build`: **PASS**, exit 0. Media manifest now has 15 entries, 0 images rebuilt. Postbuild generated **8 known pages**, 404, robots and a **7-page sitemap**, including Terms and Privacy. Current entry JS is 434.08 kB raw / 140.28 kB gzip; Contact is 10.62 / 3.83 kB; CSS is 81.13 / 15.92 kB. These are chunk sizes, not complete route-transfer or load-time measurements.

### Dependency-security check

Full audit still reports **1 critical and 9 moderate affected development-tool entries**. Production-only audit still reports **0**. No dependency updates or exploit tests performed.

### Browser and UX recheck

Fresh production build at localhost inspected at desktop, 390px and 320px. No real enquiry or external message sent; invalid form submissions retained blank required fields throughout.

| Previous finding | Current evidence and status |
| --- | --- |
| R03 punctuation-only phone | **Fixed in tested case.** `-------` now produces `aria-invalid=true`; supported-looking `+91 98765 43210` clears it. Source enforces 10–15 digits. This is plausibility validation, not verification of number ownership. |
| R10 stale corrected error | **Fixed in tested case.** Phone error clears after correction/blur without another submit. Whole form is revalidated after the first attempt; touched-field behavior exists before that. |
| R05 default field contrast | **Fixed for the audited token combination.** Border now uses `--color-field`: calculated ratio approximately **4.39:1 against page**, **4.02:1 against field fill**, versus previous 1.97/1.80. This does not certify all controls/colors/states. |
| R04 320px wordmark | **Overlap fixed.** Brand text hides below 23.4rem, leaving emblem and menu separate. Bottom contact details still truncate; five-action bar density remains. |
| R08 missing privacy page | **Page and links added.** `/privacy` renders and is linked beside submit/footer. Its accuracy/approval still need attention: see R27. |
| R17 distant terms | **Substantially improved.** `/terms` opens from the form/footer; shared data keeps FAQ and Terms synchronized. Explicit subject-to-availability/response guidance is still limited. |
| R23 stale JSON-LD | **Core defect fixed in tested navigation.** Terms and Contact JSON-LD identify their current URLs. Social image dimensions/alt, robots parity, summary fallback and lastmod remain previous subissues. Dynamic-schema import has no rejection handler; failure handling remains a minor resilience gap. |
| R11 occupancy wording | **Partially fixed.** Detail now says “2 guests + 1 on a mattress” / “6 guests + 6 on mattresses”. Form capacity still multiplies all units without collecting quantity. |
| R15 barbecue qualifier | **Fixed.** FoodStrip now renders any supplied tag, including Limited. “Five meals/every meal” wording remains unchanged. |
| R24 retired stock/Credits | **Fixed in checked files.** No `*standin*` files found under originals, public/media or built dist/media; manifest entry removed; empty Credits lead corrected. |
| R02 readiness | **Still open, reproduced.** Rooms says all stays are being built; Duplex details still have ordinary Ask for rates and form preselection despite opening-soon state. |
| R01 approved terms | **Approval remains unverified.** Source now says terms were written at developer request based on usual local terms. This is not evidence of owner adoption. See current note below. |

New policy pages use readable short sections, restrained heading sizes, a reasonable text measure, and email/telephone contact links. Terms rendered well at both 390px and 320px. Sharing one terms object with FAQ is a maintainability improvement. No extra consent checkbox was added, which is appropriate absent an established need.

### R27 — New privacy wording conflicts with the actual data flow

- **Issue:** Verified content inconsistency: the form says details are “never shared”, and Privacy says they are not shared with anyone else, while its next section correctly describes sending enquiries through Web3Forms. Privacy's source still calls the text a draft for approval. No finding about legal compliance is made here.
- **Location:** `src/components/sections/BookingForm.tsx:256`; `src/pages/Privacy.tsx:9,25` and its Where it goes section; `src/lib/api/booking.ts`.
- **Impact:** Guests get two incompatible explanations of who handles their personal information.
- **Recommendation:** State the actual distinction: no sale/marketing use if true, while named service providers process enquiries to deliver them. Describe optional WhatsApp use separately. Have the retreat confirm retention, deletion handling and the notice before publication; keep copy aligned if a custom endpoint is enabled.
- **Priority:** High. **Effort:** Small copy correction plus owner/process confirmation.
- **Expected outcome:** A privacy explanation that accurately describes the implemented enquiry flow.

### Current policy approval note — R01

The Terms page and FAQ now share a more detailed cancellation/date-change policy, including partial refunds and closure handling. Technical consistency is improved. However, `src/data/policies.ts:6–10` bases terms on customary resort practices and developer request, rather than recording retreat approval. The source instruction that the retreat must honour the terms is not itself evidence that the business adopted them. If approval exists outside the repository, record that decision/effective date and this approval concern can close. Do not change approved business terms merely to match this audit. Privacy has the same approval-record gap explicitly marked as draft.

### Remaining priorities after this check

1. Correct privacy processor wording (R27) and establish approved policy facts (R01).
2. Align room readiness, enquiry wording and structured inventory (R02).
3. Verify real enquiry delivery and provider controls with the owner (R09); this was not tested by sending a live message.
4. Add hero motion control and complete fallback-fullscreen/keyboard checks (R06/R07/R18).
5. Resolve development advisories and introduce targeted regression tests (R25/R21).
6. Continue the prior mobile density, group-capacity, failure-state and performance work where still applicable.

Other Review 2 findings retain their documented status unless explicitly superseded above. This was a targeted verification of the latest patch, not a fresh full tour/device/performance certification. Only this audit document was edited; application changes were preserved.

---

# Review 2 — Detailed Baseline (Historical)

**Review 2 · 2 December 2026 · Asia/Kolkata**

Reviewed the current staged working tree on top of `b3b031b`, including the user's uncommitted changes. The comparison contains 131 changed/added files, including generated assets and the earlier audit. Previous report: `WEBSITE_AUDIT_PREVIOUS.md`. This report supersedes its conclusions where implementation changed.

**Late-change check:** Additional unstaged tablet CSS and `room-cards` class changes arrived during the review. They were inspected, lint/build rerun successfully, and the rebuilt 768px Home cards, Rooms details and Contact layout inspected again. The last room card now spans the tablet row horizontally, Rooms puts the square illustration beside details, and primary/other contacts sit side by side. These improve tablet use of space; mobile/desktop placeholder repetition and readiness findings remain. Other browser checks below refer to the earlier same-session build, whose form/data/tour logic was unchanged by this late patch.

## 1. Executive summary

**Current score: 73/100, previously 71/100.** The site communicates the product better and has a substantially lighter enquiry page. The location-led headline, meal timeline, grouped facilities, primary reservations card, native fields, practical arrival information and FAQ are useful improvements. The visual identity remains coherent and the tested primary journeys work.

The most important remaining problem is trust. Rooms says **all accommodation is being built**, while Home invites bookings and shows stay testimonials without explaining the operational context. Duplex is labelled opening soon in some places, but its details still offer the ordinary enquiry path. The source describes advance-payment and cancellation terms as **proposals awaiting approval**, while the public FAQ states them as settled policy. These are more consequential than icon refinements.

The new form removes considerable JavaScript, but still accepts punctuation-only phones, leaves corrected errors visible until another submit, and has low-contrast default field boundaries. The 320px header overlap persists. Hero motion still has no pause control. Additional content makes the mobile Home journey long, with practical arrival/policy guidance after the facility catalogue and three testimonials.

**Recommendation:** retain the current stack and visual identity. First align readiness and policy claims with approved facts; then fix validation/accessibility; then reduce mobile decision effort. No evidence justifies adding a booking engine or migrating frameworks.

### Scores

These are engineering/design judgments, not Lighthouse results, usability-study results or accessibility certification. Overall is the equal-weight mean of eight categories.

| Category | Previous | Current | Assessment |
| --- | ---: | ---: | --- |
| UI/UX | 76 | 80 | Clearer proposition, grouping and contact hierarchy; narrow-layout and content-density issues remain. |
| Performance | 64 | 73 | Much smaller Contact chunk and header mark; still image/mobile texture added; substantial entry JS and hero work remain. |
| Architecture | 76 | 78 | Focused content components and simpler form; inconsistent status logic, dormant code and CSS overrides remain. |
| Accessibility | 66 | 64 | Native labels/errors help, but field-boundary contrast regressed; motion and fallback-fullscreen gaps persist. |
| Security | 72 | 72 | Production dependency scan clean; development advisories, provider/privacy verification still open. |
| SEO | 80 | 78 | Useful business facts added; readiness claims and stale SPA metadata undermine consistency. |
| Functionality | 72 | 75 | Native form/date/capacity handling, FAQ and tested journeys work; validation/status semantics need correction. |
| Production readiness | 62 | 64 | Builds pass; no behavioral test suite, delivery evidence, approved-policy record or verified hosted checks. |
| **Overall** | **71** | **73** | **584 / 8** |

### Improvements to preserve

- The headline now states accommodation, location and proximity immediately.
- Included food and the separately charged menu are differentiated. The old incomplete price promise is gone.
- Rates on request are consistent with the chosen sales model. This is a commercial choice, not inherently a defect; explain the quoting/confirmation process rather than invent prices.
- The primary contact now has labelled Call/WhatsApp actions and a clear hierarchy over other reservations contacts.
- FAQ answers supply timings, travel, signal, pets/children and booking information. Some policy approval remains unresolved in the evidence.
- Unrelated stock-room imagery is no longer presented as the retreat. Labelled illustrations are honest while construction continues.
- Header emblem changed from approximately 66.9 kB SVG to 9.5 kB WebP.
- Native fields retain explicit labels, autocomplete, aria-invalid, associated errors and pending-state disabling while removing the Contact form-library cost.
- Hero now has an immediate image and a smaller mobile texture.
- Working five-scene tour, responsive media, route splitting, semantic landmarks and clear focus styling remain valuable.

## 2. Verification results

### Lint check

`npm run lint` — **PASS**, exit 0. Existing rule-bearing configuration still does not cover `src/lib/tourAnnotations.js` equivalently to app TypeScript. Green lint is not complete executable-language coverage.

### Type-check check

`npm run typecheck` — **PASS**, exit 0. No dependencies installed.

### Production-build check

`npm run build` — **PASS**, exit 0. Existing prebuild produced a 16-entry manifest with **0 images rebuilt**. Vite transformed 4,182 modules; postbuild generated six known-route HTML files, 404, robots and a five-page sitemap. Bundling took approximately 2.40 seconds, which is build time, not website load time.

| Output | Previous raw / gzip | Current raw / gzip | Interpretation |
| --- | ---: | ---: | --- |
| Entry JS | 430.24 / 139.02 kB | 433.42 / 140.11 kB | Almost unchanged. |
| Contact chunk | 359.87 / 113.22 kB | 11.28 / 4.20 kB | Large verified reduction. Individual chunks are not complete route transfers. |
| Ant Design / mobile menu | Provider 253.28 / 82.66 kB plus menu | MobileMenu 265.71 / 86.12 kB | Heavy UI remains on mobile navigation/idle-prefetch path. |
| Main CSS | 57.53 / 12.61 kB | 80.59 / 15.81 kB | Final tablet patch included; more content styling plus retained/overridden rules. |
| Marzipano-related chunk | 194.65 / 52.14 kB | 194.65 / 52.14 kB | Deferred, unchanged. |

### Dependency-security check

- `npm audit --json`: **1 critical + 9 moderate affected package entries**, exit 1. Same totals as the previous audit. Several entries propagate shared transitive advisories.
- `npm audit --omit=dev --json`: **0 reported vulnerabilities**, exit 0.
- Critical finding remains development-tool `cross-spawn` through ESLint. This is not evidence of a remotely exploitable frontend vulnerability. The [upstream advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) describes Windows batch-command injection with untrusted arguments; patched 7.x starts at 7.1.0.

### Automated-test availability check

No application test script/suite has been added. No test runner was installed. Browser smoke tests and read-only asset-contract checks supplement this gap; they do not cover every integration branch.

### Asset-integrity check

- **16 manifest entries: zero missing responsive variants/JPEG fallbacks.** The retired stock image remains one entry despite removal from presentation data.
- **2,550 expected cube tiles: zero missing**, across five scenes.
- `public/media`: 166 files, **20.86 MiB**; `public/tours`: 2,559 files, **128.29 MiB**; `public/hero`: 3 files, **0.73 MiB**.
- These are deployment/disk totals, not initial transfers. Tour tiles load progressively.
- Generated heads: five public content routes indexable in the local default build; Credits noindex. Preview CI separately sets noindex.

### Rendered-browser and interaction check

Fresh production build served with Vite preview at `http://127.0.0.1:4173`, inspected in the available in-app browser. Sampled desktop approximately 1265×711, tablet 768×1024, phone 390×844 and narrow phone 320×740. Temporary viewport settings were reset.

| Path/control | Observation |
| --- | --- |
| Home, Rooms, Dining, Amenities, Contact, Credits, unknown URL | All rendered. |
| Home scrolling | Reviewed hero, food timeline, room cards, valley interlude, facility groups, reviews, arrival cards, closing CTA and footer. |
| Room enquiry | Cottage preselected correctly; Duplex also preselected despite opening-soon status. |
| `/rooms#cottage` | Target visible below header in sampled desktop case; heading approximately 143px from top. |
| Blank form | Required errors and first-error focus worked; no enquiry sent. |
| Punctuation phone | `-------` changed phone to `aria-invalid=false` after submit while other fields stayed invalid. |
| Corrected phone | Entering a valid-looking phone after a required error and blurring retained old error/aria-invalid until resubmit. |
| Dates | Checkout earlier than check-in rejected. |
| Capacity | Small Cottage with five guests rejected; message says both units together take four. |
| FAQ | Confirmation and cancellation opened and displayed the proposed terms. Other answer data reviewed in source. |
| Drawer | Opened, exposed navigation/actions and navigated Home successfully. |
| Dining filter | Non-vegetarian selection replaced menu contents. |
| Property carousel | Advanced from 1 of 6 to 2 of 6. |
| Tour | All five scenes selected; zoom in/out, pause, native fullscreen and close worked. |
| SPA metadata | Contact title/canonical updated; JSON-LD WebPage URL remained Home. |
| Narrow header | Text spans x≈127–283 and menu x≈237–285 at 320px: overlap verified. Contact number/name truncate. |
| Sampled logs | No warnings/errors captured; not proof every path is error-free. |

### Contrast check

Calculated from current OKLCH CSS tokens using linear-sRGB luminance: default `.input` border `--color-rule-2` against page `--color-paper` ≈ **1.97:1**, against field fill `--color-paper-2` ≈ **1.80:1**; field fill against page ≈ **1.09:1**. Focus/error colors differ; the problem is empty fields in the default state. This is a token calculation, not a complete screenshot contrast scan. [W3C non-text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) explains the 3:1 requirement for visual information needed to identify UI controls.

### Limits and untouched areas

No real enquiry, call, email or WhatsApp message sent. No deployment/provider settings changed. Google rating/review authenticity, driving estimate and real-world service claims were not independently established. The provided Maps short link was inaccessible to web retrieval; that is a tool limitation, not proof the link fails for guests.

No Lighthouse/axe installation, field CWV, throttled network/CPU traces, full screen-reader session, actual mobile-keyboard/safe-area test, Safari/iOS/Android hardware test, forced-colors review, fallback-fullscreen execution, WebGL context-loss injection or production DNS/TLS/header/cache inspection. LCP/CLS/INP remain unmeasured. Native input display and picker behavior vary by browser/locale.

## 3. Full UX commentary

The following reviews every page and major interaction, including what should remain. Actionable items with impact, location, priority, effort and outcome appear in section 4. UX judgments are distinguished from broken functionality.

### Global visual language

**Keep:** forest green, cream and gold; restrained typography; consistent button shapes and icons; the distinct serif food-package panel. The site looks deliberately composed, not randomly assembled. There is no reason to add a new theme or more decorative animation.

**Improve:** large illustration panels now carry very little information; repeated boxed sections make the long mobile page feel heavier than the earlier version. Use visual emphasis where it helps decisions, and quieter lists for secondary information. Default field borders are substantially less visible than their focused state. R05/R12/R13.

### Header, navigation, drawer and persistent contact bar

The five page labels are clear, active states are visible and the drawer is uncomplicated. Preserve this information architecture; it does not need nested menus. Main page and room links worked in sampled journeys.

At 320px branding overlaps the menu. The fixed bottom bar gives map/Instagram/email the same weight as reservations and truncates contact details. Prefer labelled primary contact actions, keeping secondary channels in Contact/footer. Test focus and keyboard-open viewports. Explicit page focus/announcement behavior is still missing even though scroll restoration works. R04/R18.

### Home: first impression and mobile hero

The new headline immediately explains place and purpose. “See the rooms” is a useful secondary action. Rating/distance are relevant supporting facts if maintained and attributable. Construction imagery and the stay promise must agree about what is available. R02/R16.

Desktop image/copy composition works well. On 390px mobile the image leads for roughly 350px before the headline; at 320px the primary CTA is near the fixed bar and the second action falls below that area. This is not broken, but scenery delays the proposition. Shorten the mobile image or put compact copy/action earlier, while preserving desktop composition. R14.

### Home: food timeline

The sequence is clearer than a full repeated menu. Vertical mobile stops are easy to follow, and dinner's Unlimited label helps. Keep the timeline and Dining link.

“Five meals” is less precise than “five servings”: the sequence includes a drink and tea/snacks. Home also omits the barbecue Limited label while keeping Unlimited dinner. Match inclusion language/qualifiers everywhere. R15.

### Home: room cards

The three-room shortlist is useful. A partial next card makes horizontal scrolling discoverable; “Compare every room” offers an alternate path. Card links work as an entry into details.

A simple icon occupies a large photo-style frame, while only six amenities are shown. Common wardrobe/mirror/bathroom facts compete with the actual distinctions. Two-column labels wrap heavily in narrow cards. Reduce illustration height, emphasize a few differences and readiness, and use the detail page for full shared facilities. Do not manufacture finished-room photography. R02/R11/R12.

### Home: valley, facilities, reviews, arrival and closing CTA

The valley photo is an attractive pause with a useful tour link. It need not be removed merely because it is large. Current versus future facility grouping is much clearer.

However, a summary Home page now contains 20 current facilities plus six planned items, then three stacked testimonials, arrival cards and a detailed closing CTA. Practical decisions come late. Summarize the most decisive current benefits on Home; retain full detail on Amenities; move essential arrival/policy links earlier. R13/R17.

Reviews have names, brief quotes, aggregate date and a source link. Keep attribution and short excerpts. Verify source/date context, particularly if they describe existing stays while the advertised room types are under construction. The hero rating could link to the same source. No evidence establishes fabrication. R16.

Arrival cards are practical, especially signal/download guidance. The closing CTA groups its actions well, and the smaller footer brand is an improvement. Repeating check-in/food/distance can reassure at the action point, but can be shortened on phones after a nearby arrival section. R13.

### Rooms

The name → description → occupancy → amenities → enquiry sequence is understandable. Direct cottage anchor positioning worked. Removing unrelated stock photography was correct.

The page says all stays are being built but provides ordinary rate enquiries for all. Duplex's opening-soon label disappears on its actual detail row. “Photos soon” communicates missing imagery, not readiness. Explain whether visitors are enquiring about existing accommodation, future openings, or dates after a confirmed opening. R02.

Five repeated illustration-heavy rows and similar amenity grids make comparison slow. A compact summary should surface standard capacity, extra mattresses, units, status and distinctive features. “6 + 6” needs plain explanation. Rates on request are acceptable; no inaccurate calculator should be added. R11/R12.

### Dining

Included versus extra is now explicit, and the price-on-request wording matches the implementation. The cream package panel is visually distinct and the veg/non-veg filter works. Preserve these improvements.

The mobile catalogue is long, its filters scroll away, and food imagery is absent. Do not add ordering/cart features. Consider simple category jumps if guests need the full catalogue, and clarify portion limits, timing and dietary enquiries. “Photographs coming soon” is honest but can sit beside a photo slot rather than dominate the introductory explanation. R13/R15.

### Amenities / The retreat

The tour is genuinely useful property context: scene names, thumbnails, zoom, pause and native fullscreen worked. The six-image gallery also worked. Retain a conventional photo route for people who cannot use WebGL.

Facilities are much better organized. Maintain factual conditions behind lifeguard, 24-hour desk, pool, room service and Wi-Fi claims; provide hours/access/step/slope information where relevant. Nearby ATV rides should read as nearby, not onsite. Avoid implying scheduled music/bonfires happen every night unless that is true. R09/R16.

Tour failure still offers no retry and can misdiagnose network failure as disabled graphics. Fallback fullscreen lacks full modal focus management. Automatic near-viewport tour loading may consume data for someone only reading facilities. R07/R19/R20.

### Contact and enquiry form

The primary contact card creates a clear hierarchy. Native controls reduce download cost and follow platform conventions. Explicit labels, optional email, autocomplete, errors and disabled pending state are good foundations.

The form needs a short next-step explanation: this is an enquiry, availability/staff confirmation follows, and response expectations should be stated if agreed. Link approved policy/privacy beside submit. The full FAQ is too far below the form to carry that responsibility alone. Do not add more required fields without need. R08/R17.

Phone validation remains wrong. Corrected errors stay visible until another submit. Capacity aggregates every unit of the chosen room type, while card figures describe one unit. Guests cannot tell whether they selected one cottage or both. Explain quantity/group intent or accept a general enquiry without suggesting checked availability. R03/R10/R11.

Default field boundaries are hard to distinguish. Reserved error lines reduce layout shifts but contribute to form height; preserve stable feedback without excessive blank space. The inline “Prefer email?” address is still plain text. R05/R18.

### FAQ interaction

Native details/summary is an appropriate simple pattern: direct questions, generous rows and multiple open answers for comparison. Confirmation and cancellation opened successfully. Keep the interaction.

Its comment claims it works before scripts run, but React creates these elements and postbuild does not render FAQ bodies into noscript. Native behavior avoids extra accordion scripting after render; it does not supply server-rendered content. More importantly, confirm policies before improving animation. R01/R23.

### Credits and not-found

Credits has no entries but retains the old lead saying stand-ins are shown. Footer correctly hides the link when the list is empty. Retired stock files still enter public build output, so clean copy/assets/provenance together. R24.

Unknown URLs render recovery content with a clear home action. Keep it and verify real-host HTTP status, nested direct routes and base-prefix deployment separately. Vite fallback success does not certify GitHub Pages. R22.

### Accessibility, feedback and motion

Preserve landmarks, semantic headings, labels, focus rings, consistent control naming and reduced-motion provisions. The local typed icon registry supplies authored SVG markup only; the Icon component's `dangerouslySetInnerHTML` is not evidence of external-input XSS.

Fix field contrast, motion pause, 320px reflow, stale form errors, fallback-fullscreen focus and intentional-navigation focus. Complete keyboard/screen-reader/zoom checks remain necessary. Sampled pointer interaction and clean console output are not WCAG certification. R04–R08/R10/R18.

## 4. Actionable findings

Verified = observed in browser or established directly by current code/build. Risk/gap = supported concern needing validation, not a claimed production incident. Effort: Small typically up to one engineer-day; Medium 2–4 days; Large a week+ or external content work.

### R01 — Proposed financial policies appear settled

- **Issue:** Verified source/output mismatch: comments say advance/cancellation terms were proposed for approval; FAQ states 50% advance, seven-day refund boundary and three-month transfer unconditionally. Approval elsewhere is unknown.
- **Location:** `src/data/policies.ts:6–8,29–34`; Contact FAQ.
- **Impact:** Guests may rely on unconfirmed payment/refund promises.
- **Recommendation:** Record owner approval/effective date; until established, replace unapproved specifics with truthful instructions to confirm terms. Do not invent alternatives.
- **Priority:** High. **Effort:** Small plus owner decision.
- **Expected outcome:** Public policies match the approved operating process.

### R02 — Room readiness conflicts across the journey

- **Issue:** Verified: Rooms says every stay is being built; Home markets stays; schema counts eight non-Duplex units; Duplex detail lacks status and the form accepts it normally.
- **Location:** `Rooms.tsx:13`; `Home.tsx`; `src/data/rooms.ts`; `RoomLedger.tsx`; `BookingForm.tsx:48,175–182`; `schema.ts`.
- **Impact:** Guests cannot distinguish existing stays from future enquiries.
- **Recommendation:** Confirm operational state/opening dates, then use one status model in cards, details, form, CTA wording and schema. Label future enquiries explicitly; do not infer readiness from photography.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Consistent, truthful availability expectations.

### R03 — Phone regex still accepts no digits

- **Issue:** Verified: `-------` passes; trimming fixes whitespace-only values but digit presence is not required.
- **Location:** `src/components/sections/BookingForm.tsx:51–57`.
- **Impact:** Accepted enquiries may have no callable number.
- **Recommendation:** Normalize and validate digit count/supported formats, including international prefixes if supported; align message and receiver validation.
- **Priority:** High. **Effort:** Small.
- **Expected outcome:** Plausible phone values accepted; punctuation-only entries rejected.

### R04 — Narrow header overlap and contact truncation persist

- **Issue:** Verified at 320px: brand text overlaps menu target by roughly 46px; fixed contact details truncate.
- **Location:** `Header.tsx`; `ContactBar.tsx`; `globals.css:262–266` and contact-bar rules.
- **Impact:** Obscured branding/navigation and less useful contact actions.
- **Recommendation:** Compact wordmark/gaps and constrain text while preserving target size. Simplify mobile bar to labelled primary actions; secondary channels belong in Contact/footer.
- **Priority:** High for overlap; Medium for bar. **Effort:** Small.
- **Expected outcome:** Clear branding/navigation/contact at 320–390px and reflow.

### R05 — Default native-field boundaries have low contrast

- **Issue:** Verified CSS calculation: border/page ≈1.97:1, border/fill ≈1.80:1, fill/page ≈1.09:1.
- **Location:** `globals.css:833–848`; paper/rule tokens.
- **Impact:** Empty custom-styled fields are difficult for low-vision users to identify.
- **Recommendation:** Use a verified higher-contrast boundary/fill; test all field types/states against adjacent colors using W3C UI identification guidance. Preserve current focus/error distinction.
- **Priority:** High. **Effort:** Small.
- **Expected outcome:** Empty controls remain clearly identifiable before focus.

### R06 — Hero still lacks a motion control

- **Issue:** Verified: indefinite visible parallax/sweep has no pause; reduced-motion is sampled once.
- **Location:** `ViewCloud.tsx` animation loop; Home.
- **Impact:** Nonessential movement can distract/discomfort readers.
- **Recommendation:** Add pause/resume or stop after a brief introduction; respect preference changes. Use still mode for reduced-motion/data-saving cases and avoid unnecessary geometry there.
- **Priority:** High. **Effort:** Small control, Medium rendering work.
- **Expected outcome:** Visitors can stop motion and continue using the site.

### R07 — Fallback fullscreen lacks modal focus management

- **Issue:** Verified code gap, fallback unexecuted: expanded popover/fixed stage hides scrolling without complete focus trap/restoration/background inertness.
- **Location:** `PanoViewer.tsx:533–560`, fullscreen toggle.
- **Impact:** Keyboard users can reach obscured background content on fallback platforms.
- **Recommendation:** Add appropriate modal semantics/focus lifecycle, Escape/close and opener restoration; test actual iOS/Safari while retaining native fullscreen.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Predictable keyboard operation in both immersive modes.

### R08 — Privacy explanation remains absent

- **Issue:** Verified: collection/transmission of name, phone, dates and optional email/message has no privacy notice linked at submit/footer.
- **Location:** `BookingForm.tsx`; booking adapter; Footer/router.
- **Impact:** Guests cannot understand recipients, retention, purpose or privacy contact.
- **Recommendation:** Add an owner-reviewed plain-language notice and optional WhatsApp explanation. Determine applicable legal requirements separately; do not invent a checkbox requirement.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** Transparent enquiry-data handling.

### R09 — Delivery and operational promises need evidence

- **Issue:** Gap: no real inbox/provider verification; client honeypot alone does not establish abuse resistance. Lifeguard, desk, Wi-Fi and pool/service details need operational ownership.
- **Location:** booking adapter/form; `src/data/facilities.ts`; `business.ts`.
- **Impact:** Lost enquiries or incorrect expectations undermine the funnel.
- **Recommendation:** Coordinate an approved delivery check and provider restriction review; establish response owner and service conditions/hours/accessibility facts. Public Web3Forms key is not a server-secret leak.
- **Priority:** High delivery; Medium details. **Effort:** Medium.
- **Expected outcome:** Demonstrated delivery and dependable service claims.

### R10 — Corrected errors stay stale

- **Issue:** Verified: valid-looking phone entered after required error retains old message and aria-invalid after blur until resubmit.
- **Location:** `BookingForm.tsx:51–82,130–148`.
- **Impact:** Guests cannot tell whether their correction worked; assistive semantics are stale too.
- **Recommendation:** Revalidate touched invalid fields on blur/change and dependent date/capacity changes; retain first-error focus without premature errors.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** Feedback matches current values.

### R11 — Capacity silently aggregates all units

- **Issue:** Verified: capacity multiplies standard+extra by unit count, while UI asks for one room type and advertises per-unit guest figures.
- **Location:** `src/lib/rooms.ts:6–9`; `BookingForm.tsx:61–66`; cards/ledger.
- **Impact:** Guests do not know whether requesting one or multiple cottages; capacity is not availability.
- **Recommendation:** Explain type/quantity/group allocation or use a general guest-count enquiry. Spell out standard versus extra-mattress occupancy rather than only “6 + 6”.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Clear, accurate room/group intent in enquiries.

### R12 — Large repetitive placeholders slow room comparison

- **Issue:** Verified visual observation: simple icons fill photo-sized panels; common amenities repeat; narrow card columns wrap heavily.
- **Location:** `RoomArt.tsx`, `RoomCards.tsx`, `RoomLedger.tsx`; `globals.css:934–975`.
- **Impact:** Low information per screen and weak room differentiation.
- **Recommendation:** Reduce art height, prioritize unique features, consolidate shared amenities and add compact readiness/capacity comparison. Use honest factual drawings, not invented room photographs.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Faster shortlisting with less repetition.

### R13 — Mobile summary content requires too much scanning

- **Issue:** UX judgment from rendered scrolling: full current/planned facility catalogue plus three reviews delays practical arrival info; Dining lacks category jumps.
- **Location:** Home/Facilities/Reviews/VisitInfo; Dining/MenuBoard.
- **Impact:** Important decisions and alternatives can be missed.
- **Recommendation:** Summarize decisive Home benefits, reduce testimonial sample, surface practical links earlier; retain full detail on destination pages. Add simple menu-category navigation if needed.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Less scrolling to a confident enquiry.

### R14 — Mobile hero delays offer and choices

- **Issue:** Verified: scenery precedes copy; secondary CTA falls below sampled first-screen/fixed-bar area at 320px.
- **Location:** `Home.tsx`; `globals.css:731–741`.
- **Impact:** Slower understanding/action on small/short screens.
- **Recommendation:** Shorten mobile image or bring compact headline/primary action earlier; preserve desktop composition.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** Purpose and next action visible sooner.

### R15 — Food wording and qualifiers are inconsistent

- **Issue:** Verified: five meals/every meal describes a drink, snacks, barbecue, dinner and breakfast; short strip omits Limited barbecue qualifier.
- **Location:** Home/FoodStrip/CtaClose/Dining; package and SEO data.
- **Impact:** Guests may expect five full meals or unlimited barbecue.
- **Recommendation:** Use precise approved package wording; retain portion qualifiers and extra-menu distinction; clarify dietary/service conditions.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** Consistent, accurate food expectations.

### R16 — New review/benefit claims need provenance and maintenance

- **Issue:** Gap: hardcoded rating/count/excerpts/travel estimate not independently verified; individual review dates/references absent; construction context may confuse what testimonials cover.
- **Location:** business/reviews/facilities/SEO data; Reviews/Home.
- **Impact:** Claims can become stale or imply a different room/property state.
- **Recommendation:** Keep source/date/approval records, add dates where known, explain opening context and link hero rating to source. Maintain approximate travel wording and factual Wi-Fi claims.
- **Priority:** Medium. **Effort:** Small plus verification.
- **Expected outcome:** Credible, maintainable social proof. No fabrication finding is made.

### R17 — Policies are distant from submit

- **Issue:** Verified: FAQ below form/contact columns; no adjacent approved-policy link, availability disclaimer or response expectation.
- **Location:** Contact/BookingForm/VisitInfo/Footer.
- **Impact:** Guests submit without understanding next steps or where terms are.
- **Recommendation:** Link approved terms/privacy and state enquiry/confirmation process beside submit; set realistic response expectations if agreed. Keep FAQ as detailed reference.
- **Priority:** Medium. **Effort:** Small after R01.
- **Expected outcome:** Discoverable terms and clear next steps.

### R18 — Focus/accessibility validation remains incomplete

- **Issue:** Code gap: no explicit route focus/announcement policy; comprehensive keyboard/screen-reader/zoom/safe-area behavior unverified; inline email prompt is not a link.
- **Location:** RootLayout/MobileMenu/BookingForm/shared CSS.
- **Impact:** Lost context or harder contact tasks for some users.
- **Recommendation:** Define intentional-navigation focus preserving history/hash behavior; test 200–400% zoom, screen reader, keyboard and fixed-bar obscuration; make inline email actionable. Preserve existing focus rings.
- **Priority:** Medium; High release check. **Effort:** Medium.
- **Expected outcome:** Verified operability beyond pointer smoke tests.

### R19 — Empty/loading/error states remain incomplete

- **Issue:** Verified code: blank initial fallback; missing/error FoodStrip silently returns null; empty arrays yield empty sections; panorama lacks retry and uses a narrow graphics explanation.
- **Location:** router/loaders/FoodStrip/content sections/PanoViewer.
- **Impact:** Slow/missing content can resemble unfinished UI.
- **Recommendation:** Minimal initial/route progress, intentional empty/contact fallback, Contact room-load warning, panorama retry/photos and safe async cancellation/stale-request handling.
- **Priority:** Medium. **Effort:** Medium.
- **Expected outcome:** Understandable waiting states and recoverable failures.

### R20 — Performance improvements need full-route measurement

- **Issue:** Gap/code evidence: entry JS unchanged, heavy mobile drawer prefetch remains, hero builds ~50k vertices/~100k triangles/up to 70k points, compass state can reconcile full viewer each frame.
- **Location:** Header/ViewCloud/viewScene/PanoViewer; Vite configuration.
- **Impact:** Mobile bandwidth/main-thread cost may persist despite Contact savings; actual latency not measured.
- **Recommendation:** Profile cold routes/interactions, total JS and hero decode/construction. Prefer constrained-device still mode; isolate compass updates. Measure idle drawer/font preload tradeoffs before replacing libraries. Add budgets from baseline.
- **Priority:** Medium; High launch measurement. **Effort:** Medium.
- **Expected outcome:** Demonstrated improvements rather than inferred CWV scores.

### R21 — No behavioral regression gate

- **Issue:** Verified: tests absent; CI lint/build cannot catch status inconsistency or phone bug.
- **Location:** package/workflow; form/helpers/routes.
- **Impact:** Type-correct changes can break guest journeys and deploy.
- **Recommendation:** Focused validation/status/policy/preselection/correction tests; mocked accepted/rejected/429/timeout delivery; menu/drawer/tour lifecycle; direct/client metadata; root/prefix paths and asset contracts. No real messages in tests.
- **Priority:** High. **Effort:** Medium.
- **Expected outcome:** CI verifies primary behavior as well as compilation.

### R22 — Hosted release validation/rollback is unproven

- **Issue:** Gap: no live smoke checks, delivery monitoring, tested rollback, verified host cache/security headers. One-commit deploy branch is not release history.
- **Location:** deploy workflow/README/host/provider settings.
- **Impact:** Green builds may publish broken routes or silently lose enquiries.
- **Recommendation:** Test rollback from source commit; verify known/unknown live routes, prefix, sitemap, canonical/noindex, HTTPS/headers/cache/provider configuration. Name a responder; omit personal enquiry contents from telemetry.
- **Priority:** High before launch. **Effort:** Medium.
- **Expected outcome:** Detectable, recoverable production failures.

### R23 — SPA metadata/fallback remains inconsistent

- **Issue:** Verified: Contact document retains Home JSON-LD; social image details/robots not fully synchronized. HTML fallback is summary-only, lastmod is build date, FAQ pre-script comment is inaccurate.
- **Location:** useSeo/schema/postbuild/Faq.
- **Impact:** Metadata can conflict with displayed content; failed enabled-JS gets no noscript recovery.
- **Recommendation:** Synchronize route schema/social fields and intended directives; use truthful dates or omit lastmod; add initialization recovery/useful fallback. Consider prerender only if business discovery needs justify it.
- **Priority:** Medium. **Effort:** Small metadata; Medium/Large fuller fallback/prerender.
- **Expected outcome:** Consistent metadata and essential information access.

### R24 — Retired stock asset/credits cleanup is incomplete

- **Issue:** Verified: stock image removed from mediaLibrary but remains in originals/generated public variants/manifest; empty Credits retains stand-in lead.
- **Location:** media data/originals/public/manifest; Credits.
- **Impact:** Unnecessary public bytes and unclear attribution handling for retained licensed media.
- **Recommendation:** Deliberately remove retired source/variants and validate manifest, or retain required provenance/attribution if distributed. Make Credits copy conditional. This is maintenance/licence verification, not legal certification.
- **Priority:** Medium. **Effort:** Small.
- **Expected outcome:** Supported content and distributed assets agree.

### R25 — Development dependency advisories remain

- **Issue:** Verified current audit: one critical/nine moderate affected tooling entries; zero production-only findings.
- **Location:** lockfile and lint-tool dependency tree.
- **Impact:** Known developer-tool exposure, particularly vulnerable Windows spawning with untrusted arguments; no exploit attempted.
- **Recommendation:** Approved compatible parent/lockfile update, inspect resolutions, rerun both audits and lint/type/build. Avoid blind forced fixes. Advisory severity Critical; project priority accounts for dev scope.
- **Priority:** High. **Effort:** Small if compatible updates resolve it.
- **Expected outcome:** Findings removed or explicitly risk-assessed.

### R26 — Maintenance contracts and dormant code need attention

- **Issue:** Verified/conditional: direct Day.js imports disappeared; obsolete Ant Design field styles/share/hero surfaces remain; CSS uses accumulated overrides; annotation JS lacks equivalent checks; remote API casts payloads/custom endpoint accepts any 2xx. Hero generator does not produce new small texture.
- **Location:** package/CSS/PageHero/shareLink/tourAnnotations/API adapters/hero-view script/README.
- **Impact:** Drift, unvalidated optional integrations and unreproducible assets increase maintenance burden.
- **Recommendation:** Remove proven-unused direct dependencies/styles after checks; retain Ant Design while Drawer uses it unless measurements justify change. Generate/document both hero textures; cover annotation JS preserving shared format; validate remote acceptance/data contracts before activation.
- **Priority:** Low cleanup; Medium before remote activation. **Effort:** Medium.
- **Expected outcome:** Smaller supported surface and reproducible assets without a broad rewrite.

## 5. Status of every previous finding

Old IDs refer to the archived first audit. “Improved” is not a claim of full resolution.

| Old finding | Current status |
| --- | --- |
| F01 availability | Partial: flag added but inconsistently applied. R02. |
| F02 imagery | Partial: stock presentation removed, truthful placeholders; comparison/presentation and retired files remain. R12/R24. |
| F03 policies | Partial: FAQ/timings added; proposed financial terms now require approval evidence. R01/R17. |
| F04 narrow header | Open, reproduced. R04. |
| F05 mobile contact density | Open. R04/R13. |
| F06 room comparison | Partial: cards improve scanning; capacity/quantity semantics remain. R11/R12. |
| F07 incomplete price promise | Resolved in public wording/rendering: explicitly request-only prices, extra menu clarified. Package wording still R15. |
| F08 arrival/amenities | Substantially improved; practical facts added. Service conditions/accessibility/provenance remain R09/R16. |
| F09 phone validation | Open, reproduced; whitespace fixed, punctuation not fixed. R03. |
| F10 delivery/abuse | Still unverified. R09. |
| F11 privacy | Open. R08. |
| F12 empty data | Open; FoodStrip also silently disappears. R19. |
| F13 loading feedback | Open. R19. |
| F14 tour recovery | Open. R19. |
| F15 custom endpoint | Conditional/unverified. R26. |
| F16 motion pause | Open. R06. |
| F17 fallback fullscreen | Open in code, fallback unexecuted. R07. |
| F18 route focus | Open. R18. |
| F19 accessibility assurance | Open; native boundary contrast regression now evidenced. R05/R18. |
| F20 performance baseline | Partial: Contact/brand savings measured; actual CWV not measured. R20. |
| F21 hero startup | Partial: still/mobile texture added, heavy geometry/motion unchanged. R06/R20. |
| F22 compass renders | Open in code. R20. |
| F23 cache/versioning | Host behavior unverified. R22. |
| F24 remote validation | Conditional/unverified. R26. |
| F25 unchecked JS/tooling | Open. R26. |
| F26 dormant features | Partial/new leftovers: native form simpler, obsolete styles/dependency and texture-generation contract remain. R26. |
| F27 SPA metadata | Open, reproduced. R23. |
| F28 HTML fallback | Open; source noscript edits are replaced by postbuild summary. R23. |
| F29 lastmod | Open. R23. |
| F30 advisories | Open, current scans match. R25. |
| F31 behavioral tests | Open. R21. |
| F32 monitoring/rollback | Still unverified. R22. |
| F33 hosting/env contracts | Still unverified. R22/R26. |

## 6. File-level implementation plan

| Files | Specific next work |
| --- | --- |
| policies/Faq/Contact | Approved effective terms and links at decision point. R01/R17. |
| room types/data/cards/ledger/art/schema | Shared readiness model, future-enquiry wording, compact comparison. R02/R11/R12. |
| BookingForm/rooms helper/booking adapter | Phone digits, correction feedback, explicit group intent, privacy/next steps, mocked response tests. R03/R08–R11/R17. |
| Header/ContactBar/CSS | Compact wordmark, labelled mobile actions and reflow/focus tests. R04/R18. |
| Native-field CSS | Verified default boundary contrast, all field states. R05. |
| Home/FoodStrip/Facilities/Reviews/VisitInfo/CtaClose | Shorter mobile summary, accurate food qualifiers, earlier practical guidance. R13–R17. |
| ViewCloud/viewScene/hero-view.py | Pause/still mode, profiling and generated small texture. R06/R20/R26. |
| PanoViewer | Focus-managed fallback, recovery/async lifecycle and isolated compass. R07/R19/R20. |
| business/reviews/facilities/SEO | Source/effective records, truthful current/future benefits. R09/R16/R23. |
| useSeo/schema/postbuild | Current route metadata, approved inventory, truthful lastmod, useful fallback. R02/R23. |
| Originals/public media/manifest/Credits | Retired media/provenance cleanup and conditional copy. R24. |
| package/lock/lint/workflow/README | Compatible tooling fixes, meaningful tests, JS coverage, supported-code cleanup, remote/release contracts. R21/R22/R25/R26. |

## 7. Prioritized roadmap and quick wins

### Phase 1 — Trust and high-impact correctness

Confirm public policies and operational-room facts (R01/R02). Fix phone validation, 320px overlap, field boundaries and motion control (R03–R06); resolve tooling advisories (R25); add privacy guidance and delivery verification (R08/R09).

**Estimate:** 3–5 engineer-days plus owner/provider decisions. **Exit:** one factual readiness/terms story, plausible callback numbers, readable narrow UI, identifiable fields, stoppable motion, recorded audit/delivery disposition. Owner decisions must not be invented while waiting.

### Phase 2 — Complete the enquiry journey

Correct stale errors/capacity/policy discovery (R10/R11/R17). Fix fullscreen/route focus and do manual accessibility review (R07/R18). Add targeted tests, metadata consistency and recovery states (R19/R21/R23).

**Estimate:** 4–6 engineer-days. **Exit:** repeatable room/form/date/group/keyboard/metadata checks pass with mocked outbound requests.

### Phase 3 — Mobile decision effort and measured performance

Reduce placeholder/summary repetition, tune mobile hero and food language (R12–R15); verify review/service sources (R16). Profile complete cold routes/hero/interactions and optimize demonstrated bottlenecks (R20).

**Estimate:** 3–5 design/engineering days plus content work. **Exit:** practical information reached with less scanning; comparable performance traces; no conversion/tour regressions.

### Phase 4 — Release assurance and cleanup

Validate real-host routes/headers/cache/rollback (R22); clean retired media/Credits (R24); maintain narrower code/style/asset contracts (R26). Scope prerender separately if discovery requirements justify it.

**Estimate:** 2–4 engineer-days. **Exit:** reproducible assets, known recovery path and supported code surface.

### Quick wins

1. Phone digit validation and corrected-error feedback — R03/R10, Small.
2. Default input boundary token and 320px wordmark — R04/R05, Small.
3. Confirm or withdraw unapproved policy specifics — R01, Small plus owner decision.
4. Apply opening-soon status consistently in details/form/actions — R02, initial Small fix then coherent model.
5. Precise food-package language/qualifiers — R15, Small.
6. Client JSON-LD synchronization and actionable inline email — R23/R18, Small.
7. Compatible tooling security update — R25, Small if parent updates resolve it.

## 8. Features to add, simplify and avoid

**Add:** consistent readiness/opening information; approved policy/privacy links at submit; compact room comparison; clear quantity/group intent; retry/photo fallback; verified arrival/accessibility details; maintainable review-source records.

**Simplify:** five-action fixed mobile bar; repeated common amenities; oversized icon placeholders; full facility catalogue on Home; three reviews before arrival details; unused direct Day.js/old form styles after usage validation.

**Preserve:** native form, tour, timeline, FAQ, clear primary contact, brand and five main destinations. Do not add login, payment, cart, complex filters, chatbot, CMS or more decorative animation without an operational need. No framework migration is justified.

## 9. Coverage ledger

Re-audit inventories **85 source files**, uses the prior complete review as baseline, and closely reviews changes plus affected unchanged contracts. Every route was rendered. No claim is made that every branch or asset pixel was exercised.

| Area | Disposition |
| --- | --- |
| Seven page modules | Current source/diffs and rendered routes reviewed; full UX commentary above. |
| New Facilities/Faq/FoodStrip/Reviews/RoomArt/VisitInfo/packageIcons | Source/usage and normal rendered state reviewed; two financial-policy answers explicitly opened, all answer data inspected. |
| Changed sections/common/layout | Form, room cards/ledger, Picture/Carousel, CTA/package/menu/people, Icon/Mark, Footer/MobileMenu reviewed. Header/ContactBar/RootLayout rechecked for layout/focus effects. |
| New/changed data | Business/policies/reviews/facilities/icons/rooms/media/manifest/menu/package/SEO/schema reviewed. Comments do not independently prove real-world approval. |
| Hero/tour | Hero changes and existing geometry reviewed; tour lifecycle/focus/compass carried forward and rechecked; five scenes and selected controls retested. Empty annotation feature not interactively tested. |
| Routing/query/API/types | Baseline contracts rechecked through current integration; useSeo reproduced; native-form payload reviewed. No real provider POST or optional remote content API exercised. |
| CSS | Added block and affected tokens/header/rooms/motion rules reviewed; desktop/tablet/two phone widths sampled. Token-based field contrast calculation only, not full certification. |
| Build/deployment | Package/Vite/index/README changes reviewed; lint/type/build and both security scans rerun. Existing postbuild/workflow compared with baseline; no cloud deployment run. |
| Icon registry and exports | Typed local markup, component and export script reviewed, icons observed in context. Generated duplicates/preview not individually edited or treated as a separate product route. |
| Photos/generated media/tour tiles | All manifest variants/expected tile paths checked; representative crops/scenes rendered. No authenticity forensics or exhaustive per-tile visual review. |
| Python tools | New small-texture generation contract checked; unchanged stitching/calibration retains prior targeted limits. Source captures/reproducible environment absent; regeneration not requested. |
| Marketing | Unchanged, outside live app; previous inventory disposition retained. No campaign-art review. |
| Third-party source/Git history | Dependency audit and working-tree inventory checked; no vendored-code forensic or history-wide secret audit. No new privileged authentication/backend surface found. |
| Production/external data | Provider/inbox, Google claims, map accuracy, host policies and device accessibility remain explicit verification tasks. Retrieval failure is not a proven broken map link. |

Only audit documents were authored. Existing staged application changes were preserved; no staging/commit/revert performed. Existing build hooks refreshed output/manifest without a semantic source diff. No dependencies installed, recommendations implemented or external messages sent.

**Production decision:** the changes improve direction and usability, but launch sign-off should follow consistent readiness, approved terms, corrected core form/accessibility behavior and demonstrated delivery. The next iteration should improve trust and reduce decision effort before adding more content.
