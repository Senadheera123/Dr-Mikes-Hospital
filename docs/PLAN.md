# Nawinna patient website • proposed phase 1

Prioritize a family member on a slow phone connection in Maharagama. Put the call action, doctor search, packages and directions ahead of hospital history. Keep one location and one verified contact source. Use English, Sinhala and Tamil route prefixes /en, /si and /ta. Preserve the current page when switching language. Do not carry form values across routes.

## Local comparison and decisions • 23 December 2026

| Reference | Observed pattern | Nawinna decision |
|---|---|---|
| [Nawinna Medicare](https://nawinna.com/) | Multiple contact numbers, consultations, packages and rooms | Group secondary lines by purpose on Contact. Resolve emergency routing first |
| [Lanka Hospitals](https://www.lankahospitals.com/) | Direct channelling, hotlines and online payment | Keep channel and call visible. Place payment separately under visitor information |
| [Asiri Health](https://asirihealth.com/) | Services grouped by specialty across locations | Use six plain-language clinic groups. Skip the network selector for this brief |
| [Durdans](https://www.durdans.com/international-patient-care/insurance-covers/) | Explains insurance steps for international patients | Explain whom to contact and what to confirm locally. Verify Nawinna’s own policy |

These are design references, not rankings. Use original copy and layouts. The hospital brief controls scope.

## Delivery sequence
1. Lead reconciles the register, route inventory, design and test expectations. Record unresolved facts separately from implementation blockers.
2. Designer and language reviewer agree on a 360 px layout. Builder scaffolds static Astro with strict TypeScript and Tailwind, locks dependencies, creates the shared shell and Home. Demonstrate keyboard use, mobile fit and a production build.
3. Build the directory and appointment flow first, then packages and comparison, then visitor information, contact and privacy. Use one builder at a time. Generate localized static routes with Astro getStaticPaths. Keep search and comparison as small progressive enhancements.
4. Freeze a revision, run independent checks and repeat affected checks after fixes. Record real evidence. No provisional PASS.
5. Document editing, test commands, remaining approvals and rollback to the last approved static build. Deliver a private demo. Public release is a separate hospital decision.

## Data contracts
Use src/data/*.json validated at build time. Stable IDs link records. Store display copy in src/data/i18n/{en,si,ta}.json with identical keys. Escape text. Never render content as raw HTML.
- hospital: address, mainPhone, emergencyPhone, pin, email, gateway, each with status, evidenceRef, verifiedAt, reviewBy. Default to disabled for missing, disputed or expired actions.
- services and clinics: id, titleKey, summaryKey, hoursKey, relatedIds, status. Distinguish department hours from a clinician’s sessions.
- doctors: id, approvedDisplayName, specialtyId, aliases, sessions with weekday, local start and end, effective range and exceptions. Sort by next valid session in Asia/Colombo. A session is never a guaranteed slot.
- packages: id, titleKey, inclusions, exclusions, amountLKR, validUntil, status. Unknown prices are never zero.
- facilities, FAQs and insurance: id, category, titleKey, bodyKey, evidenceRef, reviewBy.
- Form state exists only in memory. One src/lib/mockRequest.ts accepts name, phone, one approved doctor OR package ID and preferred local date. Trim whitespace, accept local 0 plus nine digits or +94 plus nine digits after stripping spaces and hyphens. Check a real date against Colombo today. Return field errors or simulated receipt. No network, persistent storage, analytics or logging. Disable submit until JS attaches. No GET fallback.

## Acceptance
Follow docs/TEST_REPORT.md. Count navigation taps separately from typing and record total interactions including filter, date and submit. The three-tap target includes submit and excludes typing only. Use inline forms and a typeable date. Report any overrun including native picker taps. No claim of actual booking. Keep the demo banner, noindex and private hosting boundary throughout.
