# Nawinna patient website • trilingual copy & review specification (`en` / `si` / `ta`)

Drafted in Phase 2 (`2.2 • language`) from `AGENTS.md`, `docs/PROJECT_BRIEF.md`, `docs/FACTS.md`, and `docs/DESIGN.md`.

> **Important status (`FACT-13`):** All Sinhala (`si`) and Tamil (`ta`) strings below are **DRAFT (`UNAPPROVED`)** `[PLACEHOLDER]` translations prepared for private demo layout, reflow (`320px`/`360px`), and accessibility testing. **Zero strings have received native clinical reviewer sign-off.** Before public release, an authorized hospital clinical reviewer and native Sinhala and Tamil editors must verify emergency urgency, department names, operating-hour disclaimers, fee labels, and unconfirmed-appointment outcomes in rendered context.

## 1. Script, numeral, and fallback rules

1. **Identical key parity at build time:** `site/src/data/i18n/en.json`, `si.json`, and `ta.json` must expose the **exact same key set**. `npm run build` fails immediately if any locale omits or adds a key, preventing silent mixed-language fallback in production.
2. **HTML `lang` & language-of-parts attributes:**
   - Every route sets `<html lang="en">`, `<html lang="si">`, or `<html lang="ta">`.
   - Language switcher links always declare their own target language (`lang="en"`, `lang="si"`, `lang="ta"`) per WCAG 3.1.2.
   - Switching language preserves the current route slug (e.g., `/en/packages` ↔ `/si/packages` ↔ `/ta/packages`) and drops transient form memory or query inputs.
3. **Preserved official nouns & Arabic numerals:**
   - Keep Western Arabic digits (`+94 11 436 7636`, `No. 416`, `24`, `LKR`, ISO/local dates `YYYY-MM-DD`) identical across all three locales for rapid recognition under stress.
   - Preserve the official English proper name **Nawinna Medicare Hospitals** alongside Sinhala (*නාවින්න මෙඩිකෙයා රෝහල*) and Tamil (*நாவின்ன மெடிகேர் மருத்துவமனை*) until Communications supplies official localized wordmarks (`FACT-10`).
4. **Line-height & wrapping protection:** Sinhala and Tamil scripts require `line-height: 1.7` on body copy, generous button vertical padding (`min-block-size: 48px`, auto height), and `overflow-wrap: break-word` (never `text-overflow: ellipsis` on headings or labels) so long Tamil compound words wrap cleanly at `320px` and `360px`.

## 2. Proposed key table (`en` / `si` / `ta`)

Status for every `si` and `ta` row: **`DRAFT — Native clinical review required`**.

| Key | English (`en`) | Sinhala (`si` — draft) | Tamil (`ta` — draft) | Meaning & UI context | Review status |
|---|---|---|---|---|---|
| `meta.demoBanner` | `Demo, not the official website` | `ආදර්ශ වෙබ් අඩවියකි — නිල වෙබ් අඩවිය නොවේ` | `மாதிரி இணையதளம் — அதிகாரப்பூர்வ தளம் அல்ல` | Top persistent banner on every page | EN baseline / SI & TA draft |
| `meta.draftLocaleNotice` | `English draft copy — hospital verification pending.` | `[PLACEHOLDER] සිංහල පරිවර්තනය කෙටුම්පතකි — රෝහල් අනුමැතිය අවශ්‍යයි.` | `[PLACEHOLDER] தமிழ் மொழிபெயர்ப்பு வரைவு — மருத்துவமனை ஒப்புதல் நிலுவையில் உள்ளது.` | Shown in demo banner to prevent mistaking draft copy for approved medical text | Draft (`FACT-13`) |
| `a11y.skipToContent` | `Skip to main content` | `ප්‍රධාන අන්තර්ගතයට යන්න` | `முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்` | First focusable link on every page | Draft |
| `emergency.label` | `Emergency call · Demo disabled` | `හදිසි ඇමතුම් · ආදර්ශ අඩවියේ අක්‍රියයි` | `அவசர அழைப்பு · மாதிரி தளத்தில் முடக்கப்பட்டுள்ளது` | Sticky red emergency bar control (`#A51C30`) | **High-priority clinical review (`FACT-04`)** |
| `emergency.phoneNote` | `Main/emergency line +94 11 436 7636 (routing unconfirmed — dialling disabled in demo)` | `ප්‍රධාන/හදිසි අංකය +94 11 436 7636 (තහවුරු කර නැත — ඇමතුම් අක්‍රියයි)` | `முதன்மை/அவசர எண் +94 11 436 7636 (உறுதிப்படுத்தப்படவில்லை — அழைப்பு முடக்கப்பட்டுள்ளது)` | Readable plain-text fallback beside disabled emergency action | **High-priority clinical review (`FACT-03`, `FACT-04`)** |
| `nav.home` | `Home` | `මුල් පිටුව` | `முகப்பு` | Primary header & footer navigation | Draft |
| `nav.doctors` | `Find a Doctor` | `වෛද්‍යවරයෙකු සොයන්න` | `மருத்துவரைத் தேடுங்கள்` | Primary navigation & quick action | Draft |
| `nav.appointment` | `Appointment Request` | `වේලාවක් වෙන්කර ගැනීම` | `முன்பதிவு கோரிக்கை` | Primary navigation & page heading | Draft |
| `nav.services` | `Services` | `සේවාවන්` | `சேவைகள்` | Primary navigation | Draft |
| `nav.clinics` | `Specialist Clinics` | `විශේෂඥ සායන` | `சிறப்பு மருத்துவப் பிரிவுகள்` | Primary navigation | Draft |
| `nav.packages` | `Health Packages` | `සෞඛ්‍ය පැකේජ` | `சுகாதாரப் பொதிகள்` | Primary navigation & quick action | Draft |
| `nav.visit` | `Visitor Info & Billing` | `රෝහල් තොරතුරු සහ ගෙවීම්` | `பார்வையாளர் தகவல் & கட்டணம்` | Primary navigation (`/visit`) | Draft |
| `nav.about` | `About` | `අප ගැන` | `எங்களைப் பற்றி` | Secondary/footer navigation | Draft |
| `nav.faq` | `FAQ` | `නිතර අසන ප්‍රශ්න` | `அடிக்கடி கேட்கப்படும் கேள்விகள்` | Secondary/footer navigation | Draft |
| `nav.contact` | `Contact & Directions` | `අමතන්න සහ මාර්ගය` | `தொடர்பு & வழித்தடம்` | Primary navigation & quick action target | Draft |
| `nav.privacy` | `Privacy Notice` | `පෞද්ගලිකත්ව නිවේදනය` | `தனியுரிமை அறிவிப்பு` | Footer navigation & form notice | Draft |
| `home.heroTitle` | `Care and practical information for your hospital visit` | `ඔබගේ රෝහල් ගමන සඳහා අවශ්‍ය සේවා සහ තොරතුරු` | `உங்கள் மருத்துவமனை வருகைக்கான சேவை மற்றும் தகவல்கள்` | Home `<h1>` | Draft |
| `home.quickChannel` | `Channel a doctor` | `වෛද්‍යවරයෙකු හමුවන්න` | `மருத்துவரைச் சந்திக்க` | Home 2×2 quick action 1 | Draft |
| `home.quickPackages` | `Health packages` | `සෞඛ්‍ය පැකේජ` | `சுகாதாரப் பொதிகள்` | Home 2×2 quick action 2 | Draft |
| `home.quickCall` | `Call hospital` | `රෝහල අමතන්න` | `மருத்துவமனையை அழைக்க` | Home 2×2 quick action 3 | Draft |
| `home.quickDirections` | `Directions` | `මාර්ග උපදෙස්` | `வழித்தடம்` | Home 2×2 quick action 4 | Draft |
| `hours.draftBanner` | `[PLACEHOLDER] Department hours await confirmation. Brief notes 24-hour OPD and laboratory — confirm before travelling at night.` | `[PLACEHOLDER] අංශවල වේලාවන් තහවුරු කර නොමැත. පැය 24 බාහිර රෝගී අංශය (OPD) සහ රසායනාගාරය රාත්‍රී පැමිණීමට පෙර තහවුරු කරගන්න.` | `[PLACEHOLDER] பிரிவு நேரங்கள் உறுதிப்படுத்தப்படவில்லை. 24 மணிநேர வெளிநோயாளர் (OPD) மற்றும் ஆய்வக சேவையை இரவில் வரும் முன் உறுதிப்படுத்தவும்.` | Hours safety notice on Home & `/services` | **Clinical/ops review (`FACT-05`)** |
| `hours.unconfirmedTag` | `Hours awaiting confirmation [PLACEHOLDER]` | `වේලාවන් තහවුරු කිරීමට නියමිතයි [PLACEHOLDER]` | `நேரம் உறுதிப்படுத்தப்படவில்லை [PLACEHOLDER]` | Per-department hours badge | Draft (`FACT-05`) |
| `doctors.searchLabel` | `Doctor name` | `වෛද්‍යවරයාගේ නම` | `மருத்துவர் பெயர்` | `/doctors` search input label | Draft |
| `doctors.specialtyLabel` | `Specialty clinic` | `විශේෂඥ අංශය` | `சிறப்புப் பிரிவு` | `/doctors` select label | Draft |
| `doctors.weekdayLabel` | `Preferred day` | `දිනය` | `கிழமை` | `/doctors` weekday filter label | Draft |
| `doctors.placeholderEmpty` | `[PLACEHOLDER] Approved clinician roster and session times have not been supplied yet. Please verify directly with the channelling desk.` | `[PLACEHOLDER] අනුමත වෛද්‍ය නාමලේඛනය සහ සායන වේලාවන් තවම ලබා දී නොමැත. කරුණාකර රෝහලෙන් විමසන්න.` | `[PLACEHOLDER] அங்கீகரிக்கப்பட்ட மருத்துவர் பட்டியல் மற்றும் நேரங்கள் இன்னும் வழங்கப்படவில்லை. தயவுசெய்து மருத்துவமனையைத் தொடர்பு கொள்ளவும்.` | Empty published state on `/doctors` | Draft (`FACT-07`) |
| `doctors.sessionDisclaimer` | `Listed session times are indicative and do not guarantee an appointment slot.` | `සඳහන් සායන වේලාවන් දළ වේලාවන් පමණි; එයින් වේලාවක් ස්ථිර නොවේ.` | `காட்டப்படும் அமர்வு நேரங்கள் உத்தேசமானவை; முன்பதிவை உறுதிப்படுத்தாது.` | Shown on clinician cards | **Clinical review** |
| `doctors.sessionCancelled` | `Session cancelled on listed exception date` | `මෙම දිනයේ සායනය අවලංගු කර ඇත` | `குறிப்பிட்ட தேதியில் அமர்வு ரத்து செய்யப்பட்டுள்ளது` | Exception badge on doctor card | Draft |
| `packages.priceMissing` | `Price awaiting confirmation [PLACEHOLDER]` | `මිල තහවුරු කිරීමට නියමිතයි [PLACEHOLDER]` | `விலை உறுதிப்படுத்தப்படவில்லை [PLACEHOLDER]` | Shown when `amountLKR` is `null` | **Finance review (`FACT-08`)** |
| `packages.validUntil` | `Valid until` | `වලංගු වන්නේ` | `செல்லுபடியாகும் தேதி` | Prefix before ISO date `YYYY-MM-DD` | Draft |
| `packages.compareAction` | `Compare up to 2 packages` | `පැකේජ 2ක් සසඳන්න` | `2 பொதிகளை ஒப்பிடுக` | Package comparison heading/control | Draft |
| `form.targetLabel` | `Doctor or health package` | `වෛද්‍යවරයා හෝ සෞඛ්‍ය පැකේජය` | `மருத்துவர் அல்லது சுகாதாரப் பொதி` | Field 1 of 4 on `/appointment` | Draft |
| `form.nameLabel` | `Your name` | `ඔබගේ නම` | `உங்கள் பெயர்` | Field 2 of 4 on `/appointment` | Draft |
| `form.phoneLabel` | `Mobile or phone number` | `දුරකථන අංකය` | `தொலைபேசி எண்` | Field 3 of 4 on `/appointment` (`07XXXXXXXX` or `+947XXXXXXXX`) | Draft |
| `form.dateLabel` | `Preferred date (YYYY-MM-DD)` | `කැමති දිනය (YYYY-MM-DD)` | `விருப்பமான தேதி (YYYY-MM-DD)` | Field 4 of 4 on `/appointment` | Draft |
| `form.submitButton` | `Preview demo request` | `ආදර්ශ ඉල්ලීම පරීක්ෂා කරන්න` | `மாதிரி கோரிக்கையைச் சரிபார்க்கவும்` | Submit button (disabled until JS attaches) | Draft |
| `form.errorName` | `Enter the patient or caller name (at least 2 characters).` | `කරුණාකර නම ඇතුළත් කරන්න (අවම අකුරු 2ක්).` | `தயவுசெய்து பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள்).` | Validation error for `name` | Draft |
| `form.errorPhone` | `Enter a valid Sri Lanka number: 0 followed by 9 digits, or +94 followed by 9 digits.` | `වලංගු දුරකථන අංකයක් යොදන්න: 0 සමඟ ඉලක්කම් 9ක් හෝ +94 සමඟ ඉලක්කම් 9ක්.` | `சரியான இலங்கை தொலைபேசி எண்ணை உள்ளிடவும்: 0 உடன் 9 இலக்கங்கள் அல்லது +94 உடன் 9 இலக்கங்கள்.` | Validation error for `phone` | Draft |
| `form.errorTarget` | `Select an active approved doctor or health package.` | `කරුණාකර වෛද්‍යවරයෙකු හෝ සෞඛ්‍ය පැකේජයක් තෝරන්න.` | `தயவுசெய்து ஒரு மருத்துவர் அல்லது சுகாதாரப் பொதியைத் தேர்ந்தெடுக்கவும்.` | Validation error for `targetId` | Draft |
| `form.errorDate` | `Choose today or a future calendar date in Sri Lanka time (YYYY-MM-DD).` | `අද හෝ ඉදිරි දිනයක් නිවැරදිව තෝරන්න (YYYY-MM-DD).` | `இன்றைய அல்லது எதிர்காலத் தேதியைச் சரியாகத் தேர்ந்தெடுக்கவும் (YYYY-MM-DD).` | Validation error for `preferredDate` | Draft |
| `form.demoSuccess` | `Demo only. Nothing was sent. Your appointment is not confirmed.` | `ආදර්ශයක් පමණි. කිසිදු තොරතුරක් යවා නැත. ඔබගේ වේලාව වෙන් වී නොමැත.` | `மாதிரி மட்டுமே. எந்தத் தகவலும் அனுப்பப்படவில்லை. உங்கள் முன்பதிவு உறுதிப்படுத்தப்படவில்லை.` | Mandatory unconfirmed outcome string (`docs/DESIGN.md`) | **Mandatory safety string (`FACT-12`)** |
| `form.noJsNotice` | `Interactive preview requires JavaScript. Nothing is submitted online in this demo — confirm main line +94 11 436 7636 before calling.` | `මෙම ආදර්ශ පෝරමය සඳහා JavaScript අවශ්‍ය වේ. අන්තර්ජාලය හරහා දත්ත යැවෙන්නේ නැත — +94 11 436 7636 අංකය තහවුරු කරගන්න.` | `இந்த மாதிரி படிவத்திற்கு JavaScript தேவை. இணையம் வழியாக எதுவும் அனுப்பப்படாது — +94 11 436 7636 எண்ணை உறுதிப்படுத்தவும்.` | `<noscript>` fallback on `/appointment` | Draft |
| `status.unavailableAction` | `Unavailable in demo — awaiting hospital confirmation` | `ආදර්ශ අඩවියේ අක්‍රියයි — රෝහල් තහවුරු කිරීම අවශ්‍යයි` | `மாதிரி தளத்தில் முடக்கப்பட்டுள்ளது — மருத்துவமனை ஒப்புதல் தேவை` | Used by `ActionControl` for `missing`/`disputed` links (map, payment, email, phone) | Draft |

## 3. Native review gaps to verify in Phase 4 (`4.3 • language`)

1. **Tamil button & navigation width at `320px` and `360px`:** Tamil words such as `பார்வையாளர் தகவல் & கட்டணம்` and `அடிக்கடி கேட்கப்படும் கேள்விகள்` are significantly longer than English; verify zero horizontal overflow, zero clipped glyphs, and full wrapping inside `min-block-size: 48px` controls.
2. **Sinhala conjuncts & diacritics:** Confirm `line-height: 1.7` prevents vertical clipping of *ispilla* / *papilla* vowel strokes on macOS/iOS/Android system fonts.
3. **Urgency & medical neutrality:** Verify that neither `/si` nor `/ta` implies 24/7 specialist availability, medical advice, insurance coverage guarantee, or confirmed appointment booking.
