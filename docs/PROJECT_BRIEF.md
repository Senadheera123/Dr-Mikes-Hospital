# Project brief

A basic, fast, human-friendly website for **Nawinna Medicare Hospitals**, a private hospital at No. 416, Nawinna, Maharagama, Sri Lanka.

## Goal
A visitor on a phone, maybe worried or in a hurry, can quickly call for an emergency, channel a doctor, choose a health package or find the hospital.

## References
- https://nawinna.com: the current website. Use it to understand the services.
- https://www.durdans.com: structure ideas only (shortcut buttons, grouped specialties, facilities and insurance pages).

## Visitors
| Visitor | Needs | The site does |
|---|---|---|
| Family member in an emergency | Phone and location, now | Fixed "Emergency: Call" button, tap to call, directions |
| Patient needing a specialist | Which doctor, which day | Search by name, specialty or day, then request an appointment |
| Adult wanting a check-up | Price and contents | Package cards, side-by-side comparison, booking |
| Parent with a sick child at night | Is anyone there now? | 24-hour OPD and laboratory shown near the top |
| Older visitor | Easy reading | 18 px base text, large buttons, plain words |
| Sinhala or Tamil reader | Own language | Language switch, text in translation files |
| Patient with a bill | Pay safely | Link to the official payment page |

Expect mistakes and problems: wrong phone format, past date, misspelled doctor name, no results, slow mobile data, JavaScript not loading.

## Pages
1. Home: emergency bar, quick actions (Channel a Doctor, Health Packages, Call, Directions), services, specialties, about, contact
2. Find a Doctor
3. Appointment request
4. Services: 24-hour OPD, Emergency Treatment Unit, 24-hour laboratory, pharmacy, dental, endoscopy / colonoscopy / gastroscopy
5. Specialist clinics: obstetrics and gynaecology, paediatrics, cardiology, medicine, surgery, dental
6. Health Packages
7. Rooms, facilities, food and beverages, insurance
8. About, FAQ, Contact (with map), Privacy Notice

## Design
Calm, clean, medical. Mobile first. White background, one main colour from the hospital logo, red only for emergencies. No auto-sliding banner.

## Forms
Validate input and send to a mock handler kept in one file. The success message says the request is not yet a confirmed appointment.

## Done means
- Build has no errors and the browser console is clean
- No sideways scrolling at 360 px
- Emergency button visible without scrolling on every page
- Call, find a doctor, book a package and get directions each take 3 taps or fewer (typing not counted)
- Lighthouse mobile: Performance 90+, Accessibility 95+. WCAG 2.2 AA

## Hospital details
- Main and emergency phone: +94 11 436 7636 (confirm with the hospital before launch)
- Email: [PLACEHOLDER]
- Logo and photos: [PLACEHOLDER]
- Doctor list (name, specialty, days, times): [PLACEHOLDER]
- Health package price list: [PLACEHOLDER]
- Payment page link: [PLACEHOLDER]
- Where appointment requests should go: [PLACEHOLDER]
