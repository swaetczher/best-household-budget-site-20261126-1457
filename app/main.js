// Interactions for the budget site. All data is inline (data.js);
// no network requests are made. window.__shotReady tells a screenshot
// script the page has rendered.

import { CATEGORIES, DEBT, HEADLINE, QUINTILES, TOTAL_SPENDING, fmt, fmtMonthly } from './data.js';
import { page, categoryRows, chartBars } from './views.js';

const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

let period = 'annual';
let sortKey = null;
let sortDir = 1;

function money(annual) {
  return period === 'monthly' ? fmtMonthly(annual) : fmt(annual);
}

function render() {
  window.__shotReady = false;
  app.innerHTML = page();
  bind();
  refreshSpending();
  calc503020();
  calcEmergency();
  highlightQuintile();
  updateCatCount();
  scrollToHash();
  window.__shotReady = true;
}

function scrollToHash() {
  const target = location.hash.replace(/^#\/?/, '');
  if (!target) return;
  const el = document.getElementById(target);
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
}

function refreshSpending() {
  $('#chart').innerHTML = chartBars(period);
  $('#cat-body').innerHTML = categoryRows(period);
  applySort();
  applySearch();
  $('#per-year').classList.toggle('active', period === 'annual');
  $('#per-month').classList.toggle('active', period === 'monthly');
}

function applySearch() {
  const q = ($('#cat-search').value || '').trim().toLowerCase();
  let shown = 0;
  $$('#cat-body .cat-row').forEach((row) => {
    const hit = !q || row.dataset.name.includes(q);
    row.style.display = hit ? '' : 'none';
    const sub = row.nextElementSibling;
    if (sub && sub.classList.contains('sub-row')) {
      sub.style.display = hit && sub.dataset.open === '1' ? '' : 'none';
    }
    if (hit) shown++;
  });
  updateCatCount(shown);
}

function updateCatCount(shown) {
  const el = $('#cat-count');
  if (!el) return;
  const n = shown ?? $$('#cat-body .cat-row').filter((r) => r.style.display !== 'none').length;
  el.textContent = `Showing ${n} of ${CATEGORIES.length} categories · Total ${fmt(TOTAL_SPENDING)}/year (${fmtMonthly(TOTAL_SPENDING)}/month)`;
}

function applySort() {
  if (!sortKey) return;
  const body = $('#cat-body');
  const rows = $$('.cat-row', body);
  const key = (r) => (sortKey === 'name' ? r.dataset.name : Number(r.dataset[sortKey]));
  rows.sort((a, b) => {
    const x = key(a); const y = key(b);
    return (x < y ? -1 : x > y ? 1 : 0) * sortDir;
  });
  // Capture each row's sub-row BEFORE moving anything.
  const pairs = rows.map((row) => {
    const next = row.nextElementSibling;
    return { row, sub: next && next.classList.contains('sub-row') ? next : null };
  });
  pairs.forEach(({ row, sub }) => {
    body.appendChild(row);
    if (sub) body.appendChild(sub);
  });
}

function calc503020() {
  const pay = Math.max(0, Number($('#takehome').value) || 0);
  const needs = pay * 0.5; const wants = pay * 0.3; const save = pay * 0.2;
  $('#alloc').innerHTML = [
    ['Needs (50%)', needs, 'Housing, food, transport, bills, insurance'],
    ['Wants (30%)', wants, 'Eating out, streaming, travel, hobbies'],
    ['Saving & debt payoff (20%)', save, 'Emergency fund, retirement, extra debt payments'],
  ].map(([label, v, note]) => `<div class="alloc-row"><span>${label}</span><strong>${fmt(v)}/mo</strong><span class="alloc-note">${note}</span></div>`).join('');
  const bigThree = pay * 0.634;
  $('#verdict').textContent = pay === 0
    ? 'Enter your monthly take-home pay to see your 50/30/20 split.'
    : `Housing + transport + food alone would take ${fmt(bigThree)}/month (63.4% of average spending) — ${fmt(Math.max(0, bigThree - needs))} over your 50% needs budget of ${fmt(needs)}. That is why the average U.S. household cannot hit 50/30/20.`;
  const reality = [
    ['Housing (33.9%)', pay * 0.339],
    ['Transportation (16.5%)', pay * 0.165],
    ['Food (13.0%)', pay * 0.13],
    ['Insurance & pensions (12.4%)', pay * 0.124],
    ['Healthcare (7.9%)', pay * 0.079],
    ['Entertainment (5.0%)', pay * 0.05],
    ['Everything else (11.3%)', pay * 0.113],
  ];
  $('#reality').innerHTML = reality.map(([label, v]) => `<div class="alloc-row"><span>${label}</span><strong>${fmt(v)}/mo</strong></div>`).join('');
}

function calcEmergency() {
  const spend = Math.max(0, Number($('#monthly-spend').value) || 0);
  const three = spend * 3; const six = spend * 6;
  $('#emergency-out').innerHTML = [
    ['3-month fund (the SHED benchmark)', three, 'Only 55% of U.S. adults have this.'],
    ['6-month fund (the cautious target)', six, 'Covers a longer job loss or major repair.'],
  ].map(([label, v, note]) => `<div class="alloc-row"><span>${label}</span><strong>${fmt(v)}</strong><span class="alloc-note">${note}</span></div>`).join('') +
  `<div class="progress" role="img" aria-label="55 percent of adults have a 3-month fund"><div class="progress-fill" style="width:55%"></div><span>55% of adults have a 3-month fund</span></div>`;
}

function highlightQuintile() {
  const income = Number($('#income-slider').value);
  $('#income-out').textContent = fmt(income);
  let best = 0; let bestDiff = Infinity;
  QUINTILES.forEach((q, i) => {
    const d = Math.abs(Math.log(income / q.income));
    if (d < bestDiff) { bestDiff = d; best = i; }
  });
  $$('#quintile-body tr').forEach((tr, i) => tr.classList.toggle('active', i === best));
  const q = QUINTILES[best];
  $('#quintile-msg').textContent = `Closest to the ${q.label.toLowerCase()} quintile: income ${fmt(q.income)}/year, spending ${fmt(q.spending)}/year (${q.ratio}% of income). ${q.note}`;
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function exportJSON() {
  return JSON.stringify({
    updated: '2026-11-26',
    currency: 'USD',
    monthly_note: 'monthly = annual / 12',
    total_spending_annual_usd: TOTAL_SPENDING,
    headline: HEADLINE,
    categories: CATEGORIES.map((c) => ({ name: c.name, annual_usd: c.annual, monthly_usd: Math.round(c.annual / 12), share_pct: c.share, change: c.change, note: c.note, subcategories: c.subs })),
    quintiles: QUINTILES,
    debt_trillion_usd: DEBT,
    thrifty_food_plan_family_of_4_monthly_usd: 994,
    rule_50_30_20: { needs_pct: 50, wants_pct: 30, savings_pct: 20, note: 'Rule of thumb (Warren & Tyagi, 2005), not an official statistic' },
  }, null, 2);
}

function exportCSV() {
  const lines = ['category,annual_usd,monthly_usd,share_pct,change'];
  CATEGORIES.forEach((c) => lines.push([`"${c.name}"`, c.annual, Math.round(c.annual / 12), c.share, `"${c.change}"`].join(',')));
  return lines.join('\n');
}

function bind() {
  // Theme: persisted, defaults to light.
  const saved = localStorage.getItem('hbs-theme');
  if (saved === 'dark') {
    document.documentElement.dataset.theme = 'dark';
    $('#theme-toggle').textContent = '☀️ Light';
  }
  $('#theme-toggle').addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('hbs-theme', dark ? 'dark' : 'light');
    $('#theme-toggle').textContent = dark ? '☀️ Light' : '🌙 Dark';
  });

  // Hero pay <-> calculator pay stay in sync.
  $('#hero-pay').addEventListener('input', (e) => { $('#takehome').value = e.target.value; calc503020(); });
  $('#takehome').addEventListener('input', (e) => { $('#hero-pay').value = e.target.value; calc503020(); });
  $('#monthly-spend').addEventListener('input', calcEmergency);

  // Period toggle.
  $('#per-year').addEventListener('click', () => { period = 'annual'; refreshSpending(); });
  $('#per-month').addEventListener('click', () => { period = 'monthly'; refreshSpending(); });

  // Search + sub-categories.
  $('#cat-search').addEventListener('input', applySearch);
  $('#show-subs').addEventListener('change', (e) => {
    $$('#cat-body .sub-row').forEach((row) => {
      const open = e.target.checked;
      row.dataset.open = open ? '1' : '';
      row.style.display = open && row.previousElementSibling.style.display !== 'none' ? '' : 'none';
    });
    $$('.sub-toggle').forEach((b) => { b.textContent = e.target.checked ? 'details −' : 'details +'; b.setAttribute('aria-expanded', String(e.target.checked)); });
  });

  // Sort + sub-category toggles (delegated: rows re-render on sort/period).
  $('#cat-table').addEventListener('click', (e) => {
    const sort = e.target.closest('.sort-btn');
    if (sort) {
      const k = sort.dataset.sort;
      if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = 1; }
      $$('.sort-btn').forEach((b) => b.classList.remove('sorted'));
      sort.classList.add('sorted');
      applySort();
      return;
    }
    const sub = e.target.closest('.sub-toggle');
    if (sub) {
      const row = sub.closest('tr').nextElementSibling;
      const open = row.dataset.open !== '1';
      row.dataset.open = open ? '1' : '';
      row.style.display = open ? '' : 'none';
      sub.textContent = open ? 'details −' : 'details +';
      sub.setAttribute('aria-expanded', String(open));
    }
  });

  // Copy buttons (delegated: KPI cards are static, but keep one handler).
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-btn');
    if (!btn) return;
    const text = btn.dataset.copy;
    const done = () => { btn.textContent = 'Copied ✓'; setTimeout(() => { btn.textContent = 'Copy figure'; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  });

  // Quintile slider.
  $('#income-slider').addEventListener('input', highlightQuintile);

  // Downloads (static blobs from inline data — no server).
  $('#dl-json').addEventListener('click', () => download('us-household-budget-2025.json', exportJSON(), 'application/json'));
  $('#dl-csv').addEventListener('click', () => download('us-household-budget-2025.csv', exportCSV(), 'text/csv'));
}

function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
  ta.remove();
  done();
}

window.addEventListener('hashchange', scrollToHash);
render();
