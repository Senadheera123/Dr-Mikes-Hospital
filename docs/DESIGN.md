# Proposed mobile design

White canvas, #103447 ink, #00665D primary [PLACEHOLDER], #E7F5F2 secondary surface, #A51C30 emergency only. White on dark buttons. Dark amber text and explicit labels for errors. System sans with script-appropriate Sinhala and Tamil fallbacks. Base 18px/1.55, headings 28/34px on mobile and 40/48px on desktop. Spacing 4, 8, 12, 16, 24, 32, 48px. Minimum interactive area 48px. Visible double focus ring. Allow wrapping, zoom and reduced motion.

Shared shell: skip link, demo notice, sticky emergency strip with verified action or explicit unavailable state, text identity, language links and navigation. Use scroll padding for sticky content. At 360px use 16px gutters and stacked cards, with two columns for short actions. At 800px expand navigation and use a 1120px container, three service columns and a two-column detail layout. Keep reading order identical. No autoplay or remote fonts.

| Route after language prefix | Mobile sequence | Desktop extension |
|---|---|---|
| / | Four quick actions, OPD and lab hours, services, clinics, about and contact | Actions beside short introduction |
| /doctors | Labelled name search, specialty and weekday, count, clinician cards, request | Filters beside list |
| /appointment | Selected service, name, phone, preferred date, request, explicit status | Summary beside form |
| /services | OPD, ETU, lab, pharmacy, dental, endoscopy including colonoscopy and gastroscopy | Linked index and details |
| /clinics | Obstetrics and gynaecology, paediatrics, cardiology, medicine, surgery, dental | Group cards with filtered doctor links |
| /packages | LKR, validity, inclusions, exclusions, request, compare two as stacked rows | Two aligned columns |
| /visit | Rooms, facilities, food and beverages, insurance and payment status | Section navigation and details |
| /about | Verified history, location and facilities | Approved image if supplied |
| /faq | Native details and summary, grouped by task | Topic index |
| /contact | Address, entrance, phone, text directions and approved map link | Approved local map beside address |
| /privacy | Purpose, recipient, retention, contact and demo limits | Narrow reading column |

## Interaction contract
- Emergency and quick actions render statically. No spinner. Missing or disputed destination means a labelled unavailable control and readable contact information. Never use a dead link.
- Doctor and package cards start with static lists. Announce filtering using a polite status. Normalize case and whitespace, suggest alternate spellings without silently selecting a clinician. Empty results offer reset and a verified phone option. If enhancement fails retain the full directory and links.
- Forms use visible labels, autocomplete where appropriate and inline errors linked with aria-describedby. Focus the first invalid field. Disable duplicates while pending. On failure retain input in memory and allow retry. Success reads “Demo only. Nothing was sent. Your appointment is not confirmed.” Without JS show contact instructions. Never imply a request was received.
- Repeat key navigation in footer. Test 200% zoom and 320px reflow. Review translations before enabling a locale publicly.
