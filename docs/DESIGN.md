# Nawinna patient website • finalized design specification

Original calm clinical design tailored for worried visitors on mobile phones in Maharagama. No remote fonts, no auto-rotating carousels, no decorative motion, and no copied assets or layouts from reference sites.

## 1. Colour tokens and measured WCAG 2.2 contrast

Primary brand teal (`#00665D`) is marked `[PLACEHOLDER]` until Nawinna Medicare Communications confirms the official brand hex (`FACT-10`). Red (`#A51C30`) is reserved **exclusively** for the emergency strip. Validation errors and draft/unconfirmed warnings use dark amber (`#7A3E00` on `#FFF6E8`) paired with explicit text prefixes so emergency red is never diluted and state is never conveyed by colour alone.

| Token | Hex | Role | Paired background / surface | Measured contrast | WCAG 2.2 result |
|---|---|---|---|---|---|
| `--color-canvas` | `#FFFFFF` | Primary page background | — | — | — |
| `--color-surface` | `#F4F7F6` | Neutral card / footer surface | — | — | — |
| `--color-surface-teal` | `#E7F5F2` | Secondary action & highlight surface | — | — | — |
| `--color-ink` | `#103447` | Primary body & heading text | `#FFFFFF` / `#F4F7F6` / `#E7F5F2` | `13.09:1` / `12.14:1` / `11.68:1` | AAA (≥ 7:1) |
| `--color-ink-muted` | `#355261` | Secondary metadata & hints | `#FFFFFF` / `#E7F5F2` | `8.30:1` / `7.40:1` | AAA (≥ 7:1) |
| `--color-primary` | `#00665D` | Primary buttons & links `[PLACEHOLDER]` | `#FFFFFF` (white text on teal, or teal link on white) | `6.87:1` | AA (≥ 4.5:1) |
| `--color-primary-strong` | `#004D46` | Quick-action text on `#E7F5F2` & button hover | `#E7F5F2` / `#FFFFFF` | `8.72:1` / `9.77:1` | AAA (≥ 7:1) |
| `--color-emergency` | `#A51C30` | Sticky emergency bar only | White `#FFFFFF` text on `#A51C30` | `7.48:1` | AAA (≥ 7:1) |
| `--color-amber-ink` | `#7A3E00` | Field errors, draft & unavailable notices | `#FFF6E8` (`--color-amber-bg`) / `#FFFFFF` | `7.79:1` / `8.34:1` | AAA (≥ 7:1) |
| `--color-border-control` | `#5E7A76` | Input, card & secondary button borders | `#FFFFFF` | `4.64:1` | AA Non-text (≥ 3:1) |
| `--color-focus-ring` | `#B35900` | Double focus indicator (with `#FFFFFF` inner gap & `#103447` / `#B35900` ring) | `#FFFFFF` / dark surfaces | `4.83:1` (ring) & `13.09:1` (inner/outer contrast) | AA Focus (≥ 3:1) |

## 2. Typography, scripts, spacing, and focus

- **Font stack (zero remote downloads):**
  `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Sinhala", "Iskoola Pota", "MN Sinhala", "Noto Sans Tamil", "InaiMathi", "Latha", sans-serif`
- **Type scale:**
  - Body base: `1.125rem` (`18px`), line-height `1.6` (`1.7` when `html[lang="si"]` or `html[lang="ta"]` so Sinhala/Tamil ascenders and vowel signs never clip).
  - Small / badge / metadata: `0.9375rem` (`15px`), line-height `1.5`. Never smaller than `14px`.
  - Section heading (`h2`): `1.75rem` (`28px`) / `1.25` on mobile; `2.125rem` (`34px`) / `1.2` at `≥ 800px`.
  - Page heading (`h1`): `2.125rem` (`34px`) / `1.2` on mobile; `2.75rem` (`44px`) / `1.15` at `≥ 800px`.
  - Card heading (`h3`): `1.25rem` (`20px`) / `1.35`.
  - Apply `text-wrap: balance` to `h1, h2, h3` and `text-wrap: pretty` to `p, li`. Use `overflow-wrap: break-word` on `body` and `overflow-wrap: anywhere` only on `a, code` so long strings never push horizontal overflow while Tamil/Sinhala words are not broken mid-syllable unnecessarily.
- **Spacing scale:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`.
- **Interactive target floor:** Every button, link control, input, select, summary trigger, and language link uses `min-block-size: 48px` (and `min-inline-size: 48px` for compact controls) via padding rather than fixed `height`, allowing multi-line wrapping at `320px` and `200%` browser zoom.
- **Double focus ring:** `:focus-visible` applies `outline: 3px solid #B35900; outline-offset: 2px; box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 5px #103447;` ensuring ≥ 3:1 visibility against white, teal, and emergency red surfaces, while degrading cleanly in `forced-colors: active`.
- **Motion & scroll:** Respect `prefers-reduced-motion: reduce` (disable smooth scroll and transitions). Set `scroll-padding-top: calc(5.5rem + env(safe-area-inset-top, 0px))` on `html` so sticky emergency content never obscures keyboard-focused elements (WCAG 2.4.11).

## 3. Breakpoints and shared shell

- **`320px`–`359px` (Reflow & 200% zoom floor):** Single-column flow, `12px` outer gutter, quick-action grid collapses to 1 column below `340px` if label length requires, zero horizontal scroll (`document.documentElement.scrollWidth <= window.innerWidth` without `overflow-x: hidden` hacks).
- **`360px`–`799px` (Primary mobile target):** `16px` outer gutters, stacked cards, 2×2 quick-action grid on Home, compact wrapping navigation & language bar.
- **`≥ 800px` (Desktop / tablet extension):** Centered `1120px` max-width container with `32px` gutters, expanded inline primary navigation, 3-column service cards, and 2-column detail/form split layouts. DOM reading and `Tab` order remain identical across all widths.
- **Shared shell order (top to bottom):**
  1. Skip link (`Skip to main content` → `<h1 id="page-title" tabindex="-1">`, hidden until `:focus-visible`).
  2. Demo notice bar (`"Demo, not the official website"` + draft translation notice on `/si` and `/ta`).
  3. Sticky top emergency strip (`position: sticky; top: 0; z-index: 40;`): displays verified `tel:` call button **only** when `hospital.emergencyPhone.status === 'verified'`; otherwise displays high-contrast `#A51C30` strip with explicit unavailable control (`Emergency call · Demo disabled`) and readable draft phone `+94 11 436 7636 (unconfirmed)`.
  4. `<header>`: Hospital text wordmark (`Nawinna Medicare Hospitals · Maharagama`), locale switcher (`English` `lang="en"`, `සිංහල` `lang="si"`, `தமிழ்` `lang="ta"`, preserving current route slug and marking `aria-current="true"` with border + bold weight), and `<nav aria-label="Primary">` links (`aria-current="page"` marked with underline bar + bold + tinted background).
  5. `<main id="main-content">` starting with `<h1 id="page-title" tabindex="-1">`.
  6. `<footer>`: Draft address & main switchboard summary, demo & privacy reminder, and repeated primary navigation links.

## 4. Component specifications and states

1. **Emergency strip & `ActionControl`:**
   - *Verified state:* Native `<a href="...">` styled as high-contrast button (`min-block-size: 48px`).
   - *Missing / Disputed / Demo-disabled state:* Static status badge + non-navigating disabled `<button type="button" aria-disabled="true">` (or explicit unavailable pill accompanied by readable plain-text phone/address fallback). Never renders `href="#"`, never opens `tel:` in demo, never shows a loading spinner.
2. **Quick actions (Home):**
   - Four large cards/buttons (`min-block-size: 64px`) on `#E7F5F2` with `#004D46` / `#103447` text and `#5E7A76` border:
     1. *Channel a doctor* → `/{lang}/doctors`
     2. *Health packages* → `/{lang}/packages`
     3. *Call hospital* → `/{lang}/contact#phone` (shows readable `+94 11 436 7636` & demo-disabled explanation in 1 tap without initiating a live call)
     4. *Directions* → `/{lang}/contact#directions` (shows draft street address & entrance confirmation notice in 1 tap without opening external maps)
3. **Doctor directory & clinician card (`/doctors`):**
   - *Controls:* `<search>` landmark containing visible `<label>` inputs for Name (`type="search"`), Specialty (`<select>`), Weekday (`<select>`), and Reset `<button type="button">`.
   - *Default / Static state:* Renders all active published clinicians (or `[PLACEHOLDER]` awaiting-roster panel when `src/data/doctors.json` is empty) cleanly without JS.
   - *Filtered & polite announcement:* Updates `<p role="status" aria-live="polite">` with result count after short debounce.
   - *Typo / Empty filter state:* Normalizes case/whitespace; offers clickable `"Did you mean …?"` buttons without silently picking a clinician; zero-match state shows Reset button + readable hospital switchboard fallback.
   - *Cancelled / Expired session state:* Sessions outside `effectiveFrom`–`effectiveTo` in `Asia/Colombo` are suppressed; dated exceptions display an amber `Session cancelled` badge and disable booking for that date.
4. **Package card & 2-package comparison (`/packages`):**
   - *Card:* Displays package title, LKR price (formatted with `LKR`, never `0` when unknown), `Valid until YYYY-MM-DD`, bulleted inclusions & exclusions, `Request package` link (`/{lang}/appointment?package=<id>`), and `Compare` toggle (`aria-pressed`).
   - *Missing price / Expired state:* Packages with `amountLKR === null` show `[PLACEHOLDER: price awaiting confirmation]` and suppress price claims; packages with `validUntil < Colombo today` are suppressed or flagged expired and non-requestable.
   - *Comparison view:* Selecting up to 2 packages reveals a semantic comparison region (`<table>` with `<caption class="visually-hidden">`, `<th scope="col">`, `<th scope="row">`, stacked/scrollable cleanly at `360px` and aligned 2-column matrix at `≥ 800px`).
5. **Appointment request form (`/appointment`):**
   - *Fields (4 only):* Selected Doctor or Package (`<select>` pre-filled from `?doctor=` or `?package=`), Visitor/Patient Name (`autocomplete="name"`), Mobile/Phone (`type="tel"`, `inputmode="tel"`, `autocomplete="tel"`), Preferred Date (`type="date"`, `min` set to Colombo today, typeable `YYYY-MM-DD`).
   - *No-JS / Initial state:* Submit button renders `disabled` until client script attaches (`data-ready="true"`). `<noscript>` block displays clear draft phone/in-person contact instructions. Form omits `action` so it can never fall back to a GET query containing personal fields.
   - *Error state:* Inline dark-amber message (`#7A3E00` on `#FFF6E8`, `2px solid #B35900` border) directly associated via `aria-describedby` and `aria-invalid="true"`. Focus moves to the first invalid input on submit. Input values stay intact in memory for immediate retry.
   - *Pending state:* Disables duplicate clicks while `mockRequest.ts` evaluates.
   - *Success (unconfirmed demo) state:* Replaces/reveals `<div role="status" tabindex="-1">` summary card reading `"Demo only. Nothing was sent. Your appointment is not confirmed."` along with the simulated in-memory summary and clear reset option.

## 5. Page-by-page layout map

| Route (`/{lang}...`) | `360px` mobile stack | `≥ 800px` desktop layout |
|---|---|---|
| `/` | Hero action card + 2×2 quick actions → Draft OPD & Lab hours callout → 6 Services list → 6 Clinic groups → About & Contact summary | 2-column hero (intro left, 2×2 quick actions + hours right) → 3-column Services grid → 3-column Clinics grid → 2-column About/Contact |
| `/doctors` | `<search>` filter panel → Polite count → Stacked clinician cards (or `[PLACEHOLDER]` roster notice) | Sticky 300px filter rail on left + clinician card column on right |
| `/appointment` | Selected doctor/package summary banner → 4-field inline form → Demo privacy note & status | 2-column layout: form (`60%`) beside booking expectations & demo boundary card (`40%`) |
| `/services` | Department hours disclaimer → Jump pills → 6 stacked department cards (OPD, ETU, Lab, Pharmacy, Dental, Endoscopy) | In-page index rail + 2-column department detail cards |
| `/clinics` | Intro note distinguishing clinics from emergency care → 6 stacked specialty clinic cards with filtered doctor links | 3×2 aligned clinic grid |
| `/packages` | Price/validity disclaimer → Compare bar → Stacked package cards (or `[PLACEHOLDER]` notice) → Stacked comparison rows | 2-column package cards + full-width aligned 2-package comparison table |
| `/visit` | Jump links → Rooms → Facilities → Food & Beverages → Insurance checklist → Official Bill Payment status box | Left section nav (`260px`) + right reading/detail column |
| `/about` | Verified Maharagama location & purpose → `[PLACEHOLDER]` history & approved photo slot | 2-column text (`65%`) + verified location / asset placeholder card (`35%`) |
| `/faq` | Task group headings (`h2`) + native `<details>`/`<summary>` disclosures (`min-block-size: 48px`) | Topic jump rail + single 72ch reading column |
| `/contact` | `#address` / `#directions` draft address & entrance notice first → `#phone` main & secondary purpose lines → Disabled `[PLACEHOLDER]` map card | 2-column: Address & phone cards left + `[PLACEHOLDER]` map verification panel right |
| `/privacy` | Demo memory-only banner → Minimal 4-field table → `[PLACEHOLDER]` recipient, retention & rights sections | Narrow `70ch` high-legibility reading column |
