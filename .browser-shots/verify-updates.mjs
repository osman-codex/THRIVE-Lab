/**
 * Browser verification for the minor update request.
 * Static export served at http://localhost:3460.
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = 'http://localhost:3460';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SHOTS = '.browser-shots/updates';
fs.mkdirSync(SHOTS, { recursive: true });

const results = [];
function check(name, pass, detail = '') {
  results.push({ name, pass });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--window-size=1440,900'],
  defaultViewport: { width: 1440, height: 900 },
});

try {
  const page = await browser.newPage();
  await page.goto(`${BASE}/team/`, { waitUntil: 'networkidle0' });
  await sleep(1200);

  const team = await page.evaluate(() => {
    const text = document.body.innerText;
    const toggles = [...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Bio');
    return {
      bioCount: toggles.length,
      allCollapsed: toggles.every((b) => b.getAttribute('aria-expanded') === 'false'),
      hasAsare: text.includes('Ebenezer Asare'),
      ensignLink: document.querySelector('a[href="https://ensign.edu.gh/"]')?.getAttribute('href') ?? '',
      ensignLogo: [...document.querySelectorAll('img')].some((i) => i.alt === 'Ensign Global University, Ghana logo'),
      past: ['Angela Ama Kpeli Sam', 'Emmanuel Ekpor', 'Benjamin Baah Konadu'].every((n) => text.includes(n)),
      behavioral: text.includes('Department of Social and Behavioral Sciences'),
      hasBehavioural: text.includes('Behavioural'),
    };
  });
  check('team: every card shows a Bio control, all collapsed', team.bioCount > 0 && team.allCollapsed, `${team.bioCount} controls`);
  check('team: Ebenezer Asare removed', !team.hasAsare);
  check('team: Ensign logo linked to official site', team.ensignLogo && team.ensignLink === 'https://ensign.edu.gh/');
  check('team: three past members listed', team.past);
  check('team: American spelling Behavioural -> Behavioral', team.behavioral && !team.hasBehavioural);

  // Open first bio, then a second one: single-open accordion.
  const bioButtons = await page.$$('button[aria-expanded]');
  const bioHandles = [];
  for (const b of bioButtons) {
    const label = await page.evaluate((el) => el.textContent.trim(), b);
    if (label === 'Bio') bioHandles.push(b);
  }
  await bioHandles[0].click();
  await sleep(600);
  const firstOpen = await page.evaluate(() =>
    [...document.querySelectorAll('button[aria-expanded]')].filter((b) => b.getAttribute('aria-expanded') === 'true').length,
  );
  const panelHeight = await page.evaluate(() => {
    const panel = document.querySelector('[id^="member-bio-"]');
    return panel ? panel.getBoundingClientRect().height : 0;
  });
  check('team: first Bio expands with visible panel', firstOpen === 1 && panelHeight > 40, `${firstOpen} open, ${Math.round(panelHeight)}px`);
  await page.screenshot({ path: `${SHOTS}/01-team-bio-open.png` });

  await bioHandles[1].click();
  await sleep(700);
  const afterSecond = await page.evaluate(() =>
    [...document.querySelectorAll('button[aria-expanded]')].filter((b) => b.getAttribute('aria-expanded') === 'true').length,
  );
  check('team: opening a second Bio closes the first', afterSecond === 1, `${afterSecond} open`);
  await page.screenshot({ path: `${SHOTS}/02-team-single-open.png` });

  // Ensign card region screenshot.
  const ensign = await page.$('img[alt="Ensign Global University, Ghana logo"]');
  if (ensign) {
    const card = await ensign.evaluateHandle((el) => el.closest('article'));
    await card.asElement().screenshot({ path: `${SHOTS}/03-ensign-card.png` });
  }

  // News page director updates.
  await page.goto(`${BASE}/news/`, { waitUntil: 'networkidle0' });
  await sleep(1200);
  const news = await page.evaluate(() => {
    const text = document.body.innerText;
    const h2 = [...document.querySelectorAll('h2')].map((h) => h.textContent.trim());
    return {
      heading: h2.includes('Updates from Our Director'),
      profileLink: !!document.querySelector('a[href*="gloria-aidoo-frimpong"]'),
      keepsNews: text.includes('Lab News & Stories') && text.includes('Gallery'),
    };
  });
  check('news: Updates from Our Director subsection', news.heading);
  check('news: links to director LinkedIn profile', news.profileLink);
  check('news: existing sections retained', news.keepsNews);
  const dirHeading = await page.evaluateHandle(() =>
    [...document.querySelectorAll('h2')].find((h) => h.textContent.trim() === 'Updates from Our Director'),
  );
  const dirSection = await dirHeading.evaluateHandle((h) => h.closest('section'));
  await dirSection.asElement().screenshot({ path: `${SHOTS}/04-news-director.png` });

  // Mobile.
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/team/`, { waitUntil: 'networkidle0' });
  await sleep(1000);
  const mobile = await page.evaluate(() => {
    const toggles = [...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Bio');
    return {
      overflow: document.documentElement.scrollWidth <= window.innerWidth + 2,
      bioCount: toggles.length,
    };
  });
  check('mobile: no horizontal overflow on team page', mobile.overflow && mobile.bioCount > 0);
  const mobileOpened = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === 'Bio' && b.getAttribute('aria-expanded') === 'false',
    );
    if (!btn) return false;
    btn.scrollIntoView({ block: 'center' });
    btn.click();
    return true;
  });
  check('mobile: Bio control is clickable', mobileOpened);
  await sleep(600);
  await page.screenshot({ path: `${SHOTS}/05-mobile-team-bio.png` });
  await page.goto(`${BASE}/news/`, { waitUntil: 'networkidle0' });
  await sleep(800);
  const mobileNews = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);
  check('mobile: no horizontal overflow on news page', mobileNews);
} catch (err) {
  check('script completed without crash', false, String(err).slice(0, 400));
} finally {
  await browser.close();
  const passed = results.filter((r) => r.pass).length;
  console.log(`\n${passed}/${results.length} checks passed`);
  process.exit(passed === results.length ? 0 : 1);
}
