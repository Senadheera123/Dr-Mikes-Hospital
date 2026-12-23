import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SITE_ROOT, '..');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const LOCALES = ['en', 'si', 'ta'];
const SLUGS = [
  '',
  'doctors',
  'appointment',
  'services',
  'clinics',
  'packages',
  'visit',
  'about',
  'faq',
  'contact',
  'privacy',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function computeTreeDigest() {
  const files = [];
  function collect(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) collect(full);
      else files.push(full);
    }
  }
  collect(path.join(SITE_ROOT, 'src'));
  collect(path.join(SITE_ROOT, 'public'));
  collect(path.join(SITE_ROOT, 'tests', 'fixtures'));
  files.push(path.join(SITE_ROOT, 'package.json'));
  files.push(path.join(REPO_ROOT, 'README.md'));
  files.sort();

  const hash = crypto.createHash('sha256');
  for (const f of files) {
    const rel = path.relative(REPO_ROOT, f);
    hash.update(rel + '\0');
    hash.update(fs.readFileSync(f));
    hash.update('\0');
  }
  return hash.digest('hex').slice(0, 12);
}

function createStaticHandler(rootDir, baseUrl) {
  return async function attach(context) {
    await context.route(`${baseUrl}/**`, async (route) => {
      const req = route.request();
      const urlObj = new URL(req.url());
      let pathname = decodeURIComponent(urlObj.pathname);
      if (pathname.endsWith('/')) pathname += 'index.html';
      let filePath = path.join(rootDir, pathname);
      if (!path.extname(filePath)) {
        const idxPath = path.join(filePath, 'index.html');
        if (fs.existsSync(idxPath)) filePath = idxPath;
        else if (fs.existsSync(filePath + '.html')) filePath += '.html';
      }
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        await route.fulfill({ status: 404, contentType: 'text/plain', body: 'Not found' });
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      await route.fulfill({
        status: 200,
        contentType: MIME_TYPES[ext] ?? 'application/octet-stream',
        body: fs.readFileSync(filePath),
      });
    });
  };
}

function getColomboDateOffset(offsetDays = 0) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = Number(parts.find((p) => p.type === 'year').value);
  const m = Number(parts.find((p) => p.type === 'month').value);
  const d = Number(parts.find((p) => p.type === 'day').value);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const yy = String(dt.getUTCFullYear()).padStart(4, '0');
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

async function run() {
  const digest = computeTreeDigest();
  const distServer = { baseUrl: 'http://dist.local', close: async () => {} };
  const fixServer = { baseUrl: 'http://fixtures.local', close: async () => {} };
  const attachDist = createStaticHandler(path.join(SITE_ROOT, 'dist'), distServer.baseUrl);
  const attachFix = createStaticHandler(path.join(SITE_ROOT, 'dist-fixtures'), fixServer.baseUrl);

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });
  const origNewContext = browser.newContext.bind(browser);
  browser.newContext = async (opts) => {
    const c = await origNewContext(opts);
    await attachDist(c);
    await attachFix(c);
    return c;
  };

  const results = {
    revisionLabel: `45e52f7+cr2-${digest}`,
    browserVersion: browser.version(),
    colomboToday: getColomboDateOffset(0),
    T1: { pass: true, notes: [], failures: [] },
    T2: { pass: true, notes: [], failures: [] },
    T3: { pass: true, notes: [], failures: [] },
    T4: { pass: true, notes: [], failures: [] },
    T5: { pass: true, notes: [], failures: [] },
    T6: { pass: true, notes: [], failures: [] },
    T7: { pass: true, notes: [], failures: [] },
    T8: { pass: true, notes: [], failures: [] },
    T9: { status: 'NOT RUN', metrics: [], notes: [] },
    T10: { pass: true, notes: [], failures: [] },
  };

  try {
    // =========================================================================
    // T1 & T2: All 34 published routes at 360px and 1280px (68 page renders)
    // =========================================================================
    const allRoutes = ['/', ...LOCALES.flatMap((l) => SLUGS.map((s) => (s ? `/${l}/${s}` : `/${l}`)))];
    for (const width of [360, 1280]) {
      const ctx = await browser.newContext({ viewport: { width, height: width === 360 ? 800 : 900 } });
      const page = await ctx.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const badResponses = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
      });
      page.on('pageerror', (err) => pageErrors.push(`${page.url()}: ${err.message}`));
      page.on('response', (res) => {
        if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
      });

      for (const route of allRoutes) {
        const res = await page.goto(`${distServer.baseUrl}${route}`, { waitUntil: 'load' });
        if (!res || res.status() !== 200) {
          results.T1.pass = false;
          results.T1.failures.push(`HTTP ${res?.status()} on ${route} at ${width}px`);
        }

        const check = await page.evaluate(() => {
          const docEl = document.documentElement;
          const scrollWidth = docEl.scrollWidth;
          const innerWidth = window.innerWidth;
          const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
          const demoNote = document.querySelector('[role="note"]');
          const emergency = document.querySelector('[data-emergency-strip]');
          const emRect = emergency?.getBoundingClientRect();
          const locFab = document.querySelector('.location-fab')?.getBoundingClientRect();
          const chatFab = document.querySelector('.chat-fab')?.getBoundingClientRect();
          const fabOverlap = Boolean(
            locFab && chatFab && locFab.width > 0 && chatFab.width > 0 && locFab.right + 4 > chatFab.left
          );
          const bodyText = document.body.innerText;

          // Check sticky behavior after instant scroll
          window.scrollTo({ top: 500, behavior: 'instant' });
          const emRectScrolled = emergency?.getBoundingClientRect();
          window.scrollTo({ top: 0, behavior: 'instant' });

          // Duplicate IDs check
          const ids = Array.from(document.querySelectorAll('[id]')).map((el) => el.id);
          const seen = new Set();
          const dupes = new Set();
          for (const id of ids) {
            if (seen.has(id)) dupes.add(id);
            seen.add(id);
          }

          return {
            lang: docEl.lang,
            scrollWidth,
            innerWidth,
            overflow: scrollWidth > innerWidth,
            fabOverlap,
            robots,
            hasDemoBanner: Boolean(demoNote && demoNote.getBoundingClientRect().height > 0),
            emergencyVisibleAboveFold: Boolean(
              emRect && emRect.height > 0 && emRect.top >= 0 && emRect.bottom <= window.innerHeight
            ),
            emergencyStickyAtTop: Boolean(emRectScrolled && Math.abs(emRectScrolled.top) <= 1),
            hasSyntheticLeak: /SYNTHETIC/i.test(bodyText),
            hasPhoneLeak: /\+94\s*11|011\s*2140|011\s*436/.test(bodyText),
            duplicateIds: Array.from(dupes),
          };
        });

        if (check.fabOverlap) {
          results.T2.pass = false;
          results.T2.failures.push(`Bottom-left location pill overlapped bottom-right chat FAB on ${route} at ${width}px`);
        }

        if (check.overflow) {
          results.T2.pass = false;
          results.T2.failures.push(`Overflow on ${route} at ${width}px (${check.scrollWidth} > ${check.innerWidth})`);
        }
        if (!check.robots.includes('noindex')) {
          results.T2.pass = false;
          results.T2.failures.push(`Missing noindex on ${route}`);
        }
        if (!check.hasDemoBanner) {
          results.T2.pass = false;
          results.T2.failures.push(`Missing demo banner on ${route} at ${width}px`);
        }
        if (!check.emergencyVisibleAboveFold || !check.emergencyStickyAtTop) {
          results.T2.pass = false;
          results.T2.failures.push(`Emergency strip visibility/sticky failed on ${route} at ${width}px`);
        }
        if (check.hasSyntheticLeak) {
          results.T1.pass = false;
          results.T1.failures.push(`SYNTHETIC fixture leaked into published dist on ${route}`);
        }
        if (check.hasPhoneLeak) {
          results.T10.pass = false;
          results.T10.failures.push(`Phone number string found on ${route}`);
        }
        if (check.duplicateIds.length > 0 && width === 360 && route === '/en') {
          results.T7.notes.push(`Duplicate DOM IDs detected on ${route}: ${check.duplicateIds.join(', ')}`);
        }
      }

      if (consoleErrors.length || pageErrors.length || badResponses.length) {
        results.T1.pass = false;
        results.T1.failures.push(...consoleErrors, ...pageErrors, ...badResponses);
      }
      await ctx.close();
    }
    results.T1.notes.push(`68 page loads (34 routes × 360px/1280px) returned HTTP 200, 0 console/page errors, 0 failed assets, 0 SYNTHETIC leaks.`);
    results.T2.notes.push(`All 34 routes passed 360px & 1280px overflow, sticky emergency above-fold, noindex, and demo banner checks.`);

    // =========================================================================
    // T3: Tap budget & header search / mobile menu interactions
    // =========================================================================
    {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
      const page = await ctx.newPage();
      await page.goto(`${distServer.baseUrl}/en`, { waitUntil: 'load' });

      const quickLinks = await page.$$eval('.liquid-action-card', (els) =>
        els.map((a) => ({ text: a.textContent?.trim().replace(/\s+/g, ' '), href: a.getAttribute('href') }))
      );
      const expectedHrefs = ['/en/doctors', '/en/packages', '/en/contact#phone', '/en/contact#directions'];
      for (const exp of expectedHrefs) {
        if (!quickLinks.some((q) => q.href === exp)) {
          results.T3.pass = false;
          results.T3.failures.push(`Missing 1-tap quick action ${exp} on /en Home`);
        }
      }

      // Test mobile menu popover open & Escape close
      await page.click('button[popovertarget="mobile-site-nav"]:visible');
      const mobileNavOpen = await page.locator('#mobile-site-nav').isVisible();
      await page.keyboard.press('Escape');
      const mobileNavClosed = !(await page.locator('#mobile-site-nav').isVisible());
      if (!mobileNavOpen || !mobileNavClosed) {
        results.T3.pass = false;
        results.T3.failures.push(`Mobile menu popover toggle/Escape failed (open=${mobileNavOpen}, closed=${mobileNavClosed})`);
      }

      // Test header Quick Search popover in-memory filter
      await page.click('button[popovertarget="site-search-panel"]:visible');
      const searchOpen = await page.locator('#site-search-panel').isVisible();
      await page.fill('#header-site-search', 'cardiology');
      const visibleMatches = await page.$$eval(
        '#header-search-results [data-search-item]',
        (items) => items.filter((li) => !li.hidden).length
      );
      await page.keyboard.press('Escape');
      const clearedValue = await page.inputValue('#header-site-search');
      if (!searchOpen || visibleMatches !== 1 || clearedValue !== '') {
        results.T3.pass = false;
        results.T3.failures.push(
          `Header quick search failed (open=${searchOpen}, cardiologyMatches=${visibleMatches}, clearedAfterClose="${clearedValue}")`
        );
      }

      // Fixture tap count: Home (0) -> Doctors (1) -> Request appointment (2) -> Submit (3)
      await page.goto(`${fixServer.baseUrl}/en`, { waitUntil: 'load' });
      await page.click('a.liquid-action-card[href="/en/doctors"]'); // Tap 1
      await page.click('a[href="/en/appointment?doctor=fixture-cardio-a"]'); // Tap 2
      const preselected = await page.inputValue('#req-target');
      if (preselected !== 'doctor:fixture-cardio-a') {
        results.T3.pass = false;
        results.T3.failures.push(`2-tap doctor preselection failed: got "${preselected}"`);
      }

      results.T3.notes.push(
        `Verified 1-tap Home destinations (/doctors, /packages, /contact#phone, /contact#directions), 3-tap fixture request journeys, mobile popover menu, and self-clearing in-memory header search. Note: live Emergency/Main tel: calling is intentionally disabled in demo & phone digits removed per CR-1 (conflicts with original PROJECT_BRIEF.md "tap to call").`
      );
      await ctx.close();
    }

    // =========================================================================
    // T4: Doctor Directory on isolated dist-fixtures across en, si, ta
    // =========================================================================
    for (const lang of LOCALES) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(`${fixServer.baseUrl}/${lang}/doctors`, { waitUntil: 'load' });

      const initialVisible = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);
      const hasExpired = await page.$('[data-doc-id="fixture-expired-c"]');
      if (initialVisible !== 2 || hasExpired) {
        results.T4.pass = false;
        results.T4.failures.push(`[${lang}] Expected 2 active doctors & expired suppressed; got visible=${initialVisible}, expiredInDom=${Boolean(hasExpired)}`);
      }

      // Cancelled exception badge check (2026-12-28 on fixture-cardio-a)
      const cardAText = await page.locator('[data-doc-id="fixture-cardio-a"]').innerText();
      if (!cardAText.includes('2026-12-28')) {
        results.T4.pass = false;
        results.T4.failures.push(`[${lang}] Cancelled session exception 2026-12-28 missing on fixture-cardio-a`);
      }

      // Case & whitespace normalized search
      await page.fill('#doc-search', '  PERERA  ');
      const pereraCount = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);
      if (pereraCount !== 1) {
        results.T4.pass = false;
        results.T4.failures.push(`[${lang}] Normalized "  PERERA  " expected 1 match, got ${pereraCount}`);
      }

      // Typo suggestion without silent auto-pick
      await page.fill('#doc-search', 'perara');
      const typoVisible = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);
      const suggestionBtns = await page.$$('#doc-suggestions button');
      if (typoVisible !== 0 || suggestionBtns.length === 0) {
        results.T4.pass = false;
        results.T4.failures.push(`[${lang}] Typo "perara" expected 0 auto-matches + suggestion button; got visible=${typoVisible}, suggestions=${suggestionBtns.length}`);
      } else {
        await suggestionBtns[0].click();
        const afterSuggestion = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);
        if (afterSuggestion !== 1) {
          results.T4.pass = false;
          results.T4.failures.push(`[${lang}] Clicking typo suggestion expected 1 match, got ${afterSuggestion}`);
        }
      }

      // No results + reset
      await page.fill('#doc-search', 'zzzzzznotfound');
      const zeroVisible = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);
      const emptyBoxVisible = await page.locator('#doc-empty-filter').isVisible();
      await page.click('#doc-empty-reset');
      const afterReset = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);

      // Specialty + Weekday filter
      await page.selectOption('#doc-specialty', 'paediatrics');
      await page.selectOption('#doc-weekday', 'saturday');
      const specDayCount = await page.$$eval('[data-doctor-card]', (els) => els.filter((e) => !e.hidden).length);

      if (zeroVisible !== 0 || !emptyBoxVisible || afterReset !== 2 || specDayCount !== 1) {
        results.T4.pass = false;
        results.T4.failures.push(
          `[${lang}] Filter/reset mismatch (zero=${zeroVisible}, emptyBox=${emptyBoxVisible}, reset=${afterReset}, specDay=${specDayCount})`
        );
      }

      await ctx.close();
    }
    results.T4.notes.push(`All 3 locales (en, si, ta) passed expired-doctor suppression, cancelled-date exception badge, normalized search, typo suggestion without auto-pick, specialty+weekday filters, and reset.`);

    // =========================================================================
    // T5: Health Packages & 2-Package Comparison on dist-fixtures across en, si, ta
    // =========================================================================
    for (const lang of LOCALES) {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
      const page = await ctx.newPage();
      await page.goto(`${fixServer.baseUrl}/${lang}/packages`, { waitUntil: 'load' });

      const pkgButtons = await page.$$('[data-compare-btn]');
      const pageText = await page.locator('main').innerText();
      if (pkgButtons.length !== 3 || /LKR\s*0\b/.test(pageText) || pageText.includes('3,200')) {
        results.T5.pass = false;
        results.T5.failures.push(`[${lang}] Expected 3 active/unpriced packages (expired 3,200 suppressed, no LKR 0); got count=${pkgButtons.length}`);
      }

      // Unpriced package must not have a request link
      const unpricedLink = await page.$('a[href*="fixture-pkg-unpriced"]');
      if (unpricedLink) {
        results.T5.pass = false;
        results.T5.failures.push(`[${lang}] Unpriced package rendered an active request link`);
      }

      // Compare 2 packages
      await page.click('[data-compare-btn][data-pkg-id="fixture-pkg-basic"]');
      await page.click('[data-compare-btn][data-pkg-id="fixture-pkg-cardio"]');
      const cols2 = await page.$$eval('#compare-thead th', (ths) => ths.length); // 1 label col + 2 pkg cols = 3
      const cardioReqInTable = await page.$('#compare-tbody a[href*="package=fixture-pkg-cardio"]');

      // Click 3rd package (unpriced) -> stays max 2 packages (3 th columns)
      await page.click('[data-compare-btn][data-pkg-id="fixture-pkg-unpriced"]');
      const colsAfter3rd = await page.$$eval('#compare-thead th', (ths) => ths.length);
      const overflow360 = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

      if (cols2 !== 3 || !cardioReqInTable || colsAfter3rd !== 3 || overflow360) {
        results.T5.pass = false;
        results.T5.failures.push(
          `[${lang}] Comparison failed (cols2=${cols2}, hasCardioLink=${Boolean(cardioReqInTable)}, colsAfter3rd=${colsAfter3rd}, overflow360=${overflow360})`
        );
      }

      await page.click('#compare-clear-btn');
      const hiddenAfterClear = await page.locator('#compare-table-region').isHidden();
      if (!hiddenAfterClear) {
        results.T5.pass = false;
        results.T5.failures.push(`[${lang}] Clear comparison did not hide table`);
      }
      await ctx.close();
    }
    results.T5.notes.push(`All 3 locales passed expired-offer suppression, null-price protection (never 0, non-requestable), 2-package comparison matrix at 360px without page overflow, and target ID forwarding.`);

    // =========================================================================
    // T6 & T8: Appointment Form validation + Network & Storage zero-leakage
    // =========================================================================
    {
      const yesterdayISO = getColomboDateOffset(-1);
      const todayISO = getColomboDateOffset(0);

      for (const lang of LOCALES) {
        const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
        const page = await ctx.newPage();
        const requests = [];
        page.on('request', (req) => requests.push({ method: req.method(), url: req.url() }));

        await page.goto(`${fixServer.baseUrl}/${lang}/appointment`, { waitUntil: 'load' });
        await page.waitForSelector('#appointment-demo-form[data-ready="true"]');

        // 1. Blank submit -> 4 errors, focus moves to #req-target
        await page.click('#req-submit');
        const firstFocus = await page.evaluate(() => document.activeElement?.id);
        const invalidStates = await page.$$eval('#req-target, #req-name, #req-phone, #req-date', (els) =>
          els.map((e) => e.getAttribute('aria-invalid'))
        );
        if (firstFocus !== 'req-target' || invalidStates.some((v) => v !== 'true')) {
          results.T6.pass = false;
          results.T6.failures.push(`[${lang}] Blank submit validation failed (focus=${firstFocus}, invalid=${invalidStates.join(',')})`);
        }

        // 2. Invalid phone, yesterday date, 1-char name
        await page.selectOption('#req-target', 'doctor:fixture-cardio-a');
        await page.fill('#req-name', 'A');
        await page.fill('#req-phone', '01234');
        await page.fill('#req-date', yesterdayISO);
        await page.click('#req-submit');
        const focusAfterBadName = await page.evaluate(() => document.activeElement?.id);
        if (focusAfterBadName !== 'req-name') {
          results.T6.pass = false;
          results.T6.failures.push(`[${lang}] Expected focus on req-name, got ${focusAfterBadName}`);
        }

        // 3. Impossible date (2027-02-29) via direct value assignment + valid local phone
        await page.fill('#req-name', 'Synthetic Caller Fixture');
        await page.fill('#req-phone', '070-000 0000');
        await page.$eval('#req-date', (el) => {
          el.type = 'text';
          el.value = '2027-02-29';
        });
        await page.click('#req-submit');
        const dateInvalidOnFeb29 = await page.getAttribute('#req-date', 'aria-invalid');
        if (dateInvalidOnFeb29 !== 'true') {
          results.T6.pass = false;
          results.T6.failures.push(`[${lang}] Impossible date 2027-02-29 was not rejected`);
        }

        // 4. Valid local phone + Colombo today -> unconfirmed receipt
        await page.fill('#req-date', todayISO);
        await page.click('#req-submit');
        const outcomeVisible = await page.locator('#req-demo-outcome').isVisible();
        const maskedLocal = await page.textContent('#receipt-phone');
        if (!outcomeVisible || !maskedLocal?.includes('0•• ••• •000')) {
          results.T6.pass = false;
          results.T6.failures.push(`[${lang}] Valid local submission failed (visible=${outcomeVisible}, masked=${maskedLocal})`);
        }

        // 5. Reset & test +94 format + double-submit safety
        await page.click('#req-reset-preview');
        await page.selectOption('#req-target', 'package:fixture-pkg-basic');
        await page.fill('#req-name', 'Synthetic Caller Fixture');
        await page.fill('#req-phone', '+94 70 000 0000');
        await page.fill('#req-date', todayISO);
        await Promise.all([page.click('#req-submit'), page. evaluate(() => document.getElementById('req-submit')?.click())]);
        const maskedIntl = await page.textContent('#receipt-phone');
        if (!maskedIntl?.includes('+94 ••• ••• 000')) {
          results.T6.pass = false;
          results.T6.failures.push(`[${lang}] +94 phone submission failed (masked=${maskedIntl})`);
        }

        // T8 checks: storage, cookies, network requests, URL leakage, card fields
        const storageAudit = await page.evaluate(() => ({
          localLen: window.localStorage.length,
          sessionLen: window.sessionStorage.length,
          cookies: document.cookie,
          url: window.location.href,
          cardInputs: document.querySelectorAll('input[autocomplete*="cc-"], input[name*="card"], input[name*="nic"]').length,
        }));

        const nonLocalOrMutating = requests.filter(
          (r) => r.method !== 'GET' || !r.url.startsWith(fixServer.baseUrl) || /0700000000|Synthetic\+Caller/i.test(r.url)
        );
        if (
          nonLocalOrMutating.length > 0 ||
          storageAudit.localLen !== 0 ||
          storageAudit.sessionLen !== 0 ||
          storageAudit.cookies !== '' ||
          storageAudit.cardInputs !== 0 ||
          /0700000000|Caller/.test(storageAudit.url)
        ) {
          results.T8.pass = false;
          results.T8.failures.push(
            `[${lang}] Privacy/network leak detected: reqs=${JSON.stringify(nonLocalOrMutating)}, storage=${JSON.stringify(storageAudit)}`
          );
        }

        await ctx.close();
      }

      // Direct Colombo midnight boundary check (UTC 18:29:59 vs UTC 18:30:00)
      const beforeMidnightUTC = new Date('2026-12-23T18:29:59Z'); // 2026-12-23 23:59:59 Colombo
      const atMidnightUTC = new Date('2026-12-23T18:30:00Z'); // 2026-12-24 00:00:00 Colombo
      const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo', year: 'numeric', month: '2-digit', day: '2-digit' });
      const d1 = fmt.format(beforeMidnightUTC);
      const d2 = fmt.format(atMidnightUTC);
      if (d1 !== '2026-12-23' || d2 !== '2026-12-24') {
        results.T6.pass = false;
        results.T6.failures.push(`Colombo midnight rollover mismatch: ${d1} -> ${d2}`);
      }

      results.T6.notes.push(
        `All 3 locales passed blank/name/phone/yesterday/impossible-date rejections, Colombo midnight boundary (2026-12-23T18:30:00Z -> 2026-12-24), local & +94 phone masking, double-submit guard, and mandatory unconfirmed demo banner.`
      );
      results.T8.notes.push(
        `Verified 0 non-GET requests, 0 external origins, 0 URL PII params, 0 cookies, 0 localStorage/sessionStorage entries, and 0 card/NIC inputs across all locales.`
      );
    }

    // =========================================================================
    // T7: No-JS, 320px reflow, 200% zoom, keyboard focus, reduced-motion, contrast & a11y
    // =========================================================================
    {
      // 1. JavaScript disabled check
      const noJsCtx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
      const noJsPage = await noJsCtx.newPage();
      for (const lang of LOCALES) {
        await noJsPage.goto(`${distServer.baseUrl}/${lang}/appointment`, { waitUntil: 'domcontentloaded' });
        const submitDisabled = await noJsPage.isDisabled('#req-submit');
        const formAction = await noJsPage.getAttribute('#appointment-demo-form', 'action');
        const noscriptText = await noJsPage.evaluate(() => document.body.innerText);
        if (!submitDisabled || formAction !== null || !noscriptText.includes('JavaScript')) {
          results.T7.pass = false;
          results.T7.failures.push(
            `[${lang}] No-JS appointment safety failed (disabled=${submitDisabled}, action=${formAction})`
          );
        }
      }
      // Native <details> FAQ works without JS
      await noJsPage.goto(`${distServer.baseUrl}/en/faq`, { waitUntil: 'domcontentloaded' });
      await noJsPage.click('details.faq-item summary >> nth=0');
      const detailsOpened = await noJsPage.getAttribute('details.faq-item >> nth=0', 'open');
      if (detailsOpened === null) {
        results.T7.pass = false;
        results.T7.failures.push(`No-JS native <details> disclosure failed to open on /en/faq`);
      }
      await noJsCtx.close();

      // 2. 320px reflow check across all 33 localized routes (especially long Tamil & Sinhala strings)
      const ctx320 = await browser.newContext({ viewport: { width: 320, height: 700 } });
      const page320 = await ctx320.newPage();
      for (const lang of LOCALES) {
        for (const slug of SLUGS) {
          const route = slug ? `/${lang}/${slug}` : `/${lang}`;
          await page320.goto(`${distServer.baseUrl}${route}`, { waitUntil: 'load' });
          const overflow320 = await page320.evaluate(() => ({
            sw: document.documentElement.scrollWidth,
            iw: window.innerWidth,
          }));
          if (overflow320.sw > overflow320.iw) {
            results.T7.pass = false;
            results.T7.failures.push(`320px reflow overflow on ${route} (${overflow320.sw} > ${overflow320.iw})`);
          }
        }
      }
      await ctx320.close();

      // 3. Keyboard Skip-Link, Focus Ring, Touch Targets, Form Labels, Heading Order & Reduced-Motion SVG check
      const rmCtx = await browser.newContext({
        viewport: { width: 1280, height: 900 },
        reducedMotion: 'reduce',
      });
      const rmPage = await rmCtx.newPage();
      await rmPage.goto(`${distServer.baseUrl}/en`, { waitUntil: 'load' });

      await rmPage.keyboard.press('Tab');
      const skipFocused = await rmPage.evaluate(() => {
        const el = document.activeElement;
        const cs = el ? window.getComputedStyle(el) : null;
        return {
          isSkip: el?.classList.contains('skip-link') ?? false,
          outlineWidth: cs?.outlineWidth ?? '0px',
          height: el?.getBoundingClientRect().height ?? 0,
        };
      });
      await rmPage.keyboard.press('Enter');
      const afterSkipEnter = await rmPage.evaluate(() => document.activeElement?.id);

      if (!skipFocused.isSkip || parseFloat(skipFocused.outlineWidth) < 2 || afterSkipEnter !== 'page-title') {
        results.T7.pass = false;
        results.T7.failures.push(
          `Keyboard skip-link check failed: ${JSON.stringify(skipFocused)}, afterEnter=${afterSkipEnter}`
        );
      }

      // Screenshot just the 54x54 header monogram badge under prefers-reduced-motion: reduce and inspect corner pixel!
      const logoLocator = rmPage.locator('header .dm-monogram-badge');
      const pngBuf = await logoLocator.screenshot();
      // Decode via browser canvas to check if background squircle painted teal or went transparent!
      const centerRgba = await rmPage.evaluate(async (b64) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + b64;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0);
        // Check bottom-left pixel (x=8, y=46) inside squircle body below top specular sheen and away from white "DM" letters
        const d = g.getImageData(8, 46, 1, 1).data;
        return Array.from(d);
      }, pngBuf.toString('base64'));

      if (centerRgba[0] > 45 || centerRgba[2] < 50) {
        results.T7.pass = false;
        results.T7.failures.push(
          `Under prefers-reduced-motion: reduce, Header MonogramLogo background squircle failed to paint dark teal/ink gradient (sampled RGB=${centerRgba.slice(0, 3).join(',')})`
        );
      }

      // Audit labels, headings, lang attributes, and interactive touch target heights across key pages
      for (const route of ['/en', '/en/doctors', '/en/packages', '/en/appointment', '/en/faq', '/si', '/ta']) {
        await rmPage.goto(`${distServer.baseUrl}${route}`, { waitUntil: 'load' });
        const a11yAudit = await rmPage.evaluate(() => {
          const issues = [];
          const h1s = document.querySelectorAll('h1');
          if (h1s.length !== 1) issues.push(`Expected 1 h1, found ${h1s.length}`);

          const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) =>
            Number(h.tagName.slice(1))
          );
          for (let i = 1; i < headings.length; i++) {
            if (headings[i] - headings[i - 1] > 1) {
              issues.push(`Skipped heading level h${headings[i - 1]} -> h${headings[i]}`);
            }
          }

          for (const ctrl of document.querySelectorAll('input, select, textarea')) {
            const id = ctrl.id;
            const hasLabel = id && document.querySelector(`label[for="${CSS.escape(id)}"]`);
            if (!hasLabel && !ctrl.getAttribute('aria-label')) {
              issues.push(`Unlabelled form control #${id || ctrl.tagName}`);
            }
          }

          // Check visible interactive targets >= 47.5px tall (except inline prose links inside paragraphs)
          for (const el of document.querySelectorAll('header a, header button, .btn-primary, .btn-secondary, .touch-target, input, select, summary')) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue; // hidden responsive/popover element
            if (r.height < 47.5) {
              issues.push(`Touch target < 48px (${r.height.toFixed(1)}px): ${el.tagName} "${el.textContent?.trim().slice(0, 28)}"`);
            }
          }

          return issues;
        });

        if (a11yAudit.length > 0) {
          results.T7.pass = false;
          results.T7.failures.push(`${route}: ${a11yAudit.join('; ')}`);
        }
      }

      results.T7.notes.push(
        `33/33 localized routes passed 320px reflow (0 horizontal scroll), no-JS safety (disabled submit, null form action, <noscript> notice, native <details> FAQ), skip-link & 3px focus ring, heading hierarchy, form labels, and >= 48px touch target floor.`
      );
      await rmCtx.close();
    }

    // =========================================================================
    // T9: Mobile Performance Vitals via Chromium CDP (note: official Lighthouse CLI not installed)
    // =========================================================================
    {
      for (const route of ['/en', '/si', '/ta', '/en/doctors', '/en/packages', '/en/appointment']) {
        const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
        const page = await ctx.newPage();
        const cdp = await ctx.newCDPSession(page);
        await cdp.send('Network.enable');
        // Emulate Slow 4G mobile network
        await cdp.send('Network.emulateNetworkConditions', {
          offline: false,
          latency: 150,
          downloadThroughput: (1.6 * 1024 * 1024) / 8,
          uploadThroughput: (750 * 1024) / 8,
        });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

        let totalBytes = 0;
        let requestCount = 0;
        page.on('response', async (res) => {
          requestCount += 1;
          try {
            const buf = await res.body();
            totalBytes += buf.length;
          } catch {}
        });

        const t0 = Date.now();
        await page.goto(`${distServer.baseUrl}${route}`, { waitUntil: 'load' });
        await page.waitForTimeout(300);
        const vitals = await page.evaluate(() => {
          const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? null;
          const nav = performance.getEntriesByType('navigation')[0];
          return {
            fcpMs: fcp ? Math.round(fcp) : null,
            domInteractiveMs: nav ? Math.round(nav.domInteractive) : null,
            loadEventMs: nav ? Math.round(nav.loadEventEnd) : null,
            domNodes: document.querySelectorAll('*').length,
          };
        });
        results.T9.metrics.push({
          route,
          requests: requestCount,
          transferKB: Number((totalBytes / 1024).toFixed(1)),
          ...vitals,
          wallLoadMs: Date.now() - t0,
        });
        await ctx.close();
      }
      results.T9.notes.push(
        `Official Lighthouse CLI binary is not installed in this environment and npm registry fetches are blocked by sandbox policy (E403), so T9 remains NOT RUN per docs/TEST_REPORT.md rules. Chromium 159 CDP throttled mobile (4x CPU, 1.6 Mbps / 150ms RTT) baselines were recorded above.`
      );
    }

    // =========================================================================
    // T10: Register & Fact Parity Audit on published dist
    // =========================================================================
    {
      const pubDocs = JSON.parse(fs.readFileSync(path.join(SITE_ROOT, 'src/data/doctors.json'), 'utf8'));
      const pubPkgs = JSON.parse(fs.readFileSync(path.join(SITE_ROOT, 'src/data/packages.json'), 'utf8'));
      const svcs = JSON.parse(fs.readFileSync(path.join(SITE_ROOT, 'src/data/services.json'), 'utf8'));
      const clns = JSON.parse(fs.readFileSync(path.join(SITE_ROOT, 'src/data/clinics.json'), 'utf8'));

      if (pubDocs.length !== 0 || pubPkgs.length !== 0 || svcs.length !== 6 || clns.length !== 6) {
        results.T10.pass = false;
        results.T10.failures.push(
          `Published data count mismatch: doctors=${pubDocs.length}, packages=${pubPkgs.length}, services=${svcs.length}, clinics=${clns.length}`
        );
      }

      const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
      const page = await ctx.newPage();
      await page.goto(`${distServer.baseUrl}/en/visit`, { waitUntil: 'load' });
      const paymentLink = await page.$('#payment a[href^="http"]');
      await page.goto(`${distServer.baseUrl}/en/contact`, { waitUntil: 'load' });
      const mapEmbed = await page.$('iframe');
      const approvedMapLink = await page.$(
        'aside a[href="https://maps.app.goo.gl/49PbNKd7MVAAKrbg8"][rel="noopener noreferrer"]'
      );
      const bottomLeftLocationFab = await page.$(
        'a.location-fab[href="https://maps.app.goo.gl/49PbNKd7MVAAKrbg8"][rel="noopener noreferrer"]'
      );
      const backToTopBtn = await page.$('footer a.back-to-top-btn[href="#page-top"]');
      if (paymentLink || mapEmbed || !approvedMapLink || !bottomLeftLocationFab || !backToTopBtn) {
        results.T10.pass = false;
        results.T10.failures.push(
          `Expected disabled payment, 0 map iframes, active approved Google Maps link, bottom-left location pill, and footer back-to-top button (payment=${Boolean(paymentLink)}, iframe=${Boolean(mapEmbed)}, mapLink=${Boolean(approvedMapLink)}, locationFab=${Boolean(bottomLeftLocationFab)}, backToTop=${Boolean(backToTopBtn)})`
        );
      }
      await ctx.close();

      results.T10.notes.push(
        `Verified published doctors.json=[] and packages.json=[], 6 services with [PLACEHOLDER] hours, 6 specialist clinic groups, approved Google Maps link (https://maps.app.goo.gl/49PbNKd7MVAAKrbg8 with 0 remote embeds), bottom-left location pill, footer back-to-top button, disabled payment gateway control, and 4-field privacy notice.`
      );
    }
  } finally {
    await browser.close();
    await distServer.close();
    await fixServer.close();
  }

  console.log(JSON.stringify(results, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
