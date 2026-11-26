// HTML builders for the budget site. Every value comes from data.js;
// nothing is fetched from the network.

import { CATEGORIES, DEBT, HEADLINE, META, QUINTILES, RULE_503020, SOURCES, THRIFTY, TOTAL_SPENDING, fmt, fmtMonthly } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const srcLink = (url, label) => `<a class="src" href="${esc(url)}" target="_blank" rel="noopener">Source ↗</a>`;

export function kpiCards() {
  const h = HEADLINE;
  const cards = [
    { id: 'total-spending', big: fmtMonthly(h.totalSpending.annual), per: '/month', label: 'Average total spending', detail: `${fmt(h.totalSpending.annual)}/year · ${h.totalSpending.change}`, period: h.totalSpending.period, copy: `${fmt(h.totalSpending.annual)} per year (${fmtMonthly(h.totalSpending.annual)} per month), 2025`, src: h.totalSpending.url },
    { id: 'median-income', big: fmt(h.medianIncome.annual), per: '/year', label: 'Median household income', detail: `${fmt(h.medianIncome.monthly)}/month · ${h.medianIncome.change}`, period: h.medianIncome.period, copy: `${fmt(h.medianIncome.annual)} per year, 2025`, src: h.medianIncome.url },
    { id: 'housing-share', big: '33.9%', per: 'of spending', label: 'Housing share', detail: `${fmt(27790)}/year (${fmtMonthly(27790)}/month) · +5.8% YoY`, period: '2025', copy: 'Housing 33.9% of spending, $27,790 per year, 2025', src: h.totalSpending.url },
    { id: 'saving-rate', big: '4.1%', per: 'saving rate', label: 'Personal saving rate', detail: `${h.savingRate.change} · a macro flow, not a household balance`, period: h.savingRate.period, copy: 'Personal saving rate 4.1%, Oct 2026', src: h.savingRate.url },
    { id: 'emergency-400', big: '63%', per: 'of adults', label: 'Could cover a $400 emergency in cash', detail: `${h.emergency400.change}`, period: h.emergency400.period, copy: '63% of adults could cover a $400 emergency in cash, 2025', src: h.emergency400.url },
    { id: 'household-debt', big: '$19.1T', per: 'total debt', label: 'Household debt', detail: `${fmt(19.105 * 1000)} billion · ${h.householdDebt.change}`, period: h.householdDebt.period, copy: 'Household debt $19.105 trillion, Q3 2026', src: h.householdDebt.url },
  ];
  return cards.map((c) => `<article class="kpi-card" data-kpi="${c.id}">
    <div class="kpi-big">${c.big} <span class="kpi-per">${c.per}</span></div>
    <h3>${c.label}</h3>
    <p>${c.detail}</p>
    <div class="kpi-foot"><span class="kpi-period">${c.period}</span>
    <button class="copy-btn" data-copy="${esc(c.copy)}" type="button">Copy figure</button>
    ${srcLink(c.src)}</div>
  </article>`).join('');
}

export function categoryRows(period) {
  const money = (c) => (period === 'monthly' ? fmtMonthly(c.annual) : fmt(c.annual));
  return CATEGORIES.map((c) => {
    const subs = c.subs.length
      ? `<tr class="sub-row" data-parent="${c.id}"><td colspan="4">${c.subs.map((s) => `<div class="sub"><span>${esc(s.name)}</span><span>${fmt(s.annual)}/yr · ${fmtMonthly(s.annual)}/mo${s.note ? ` · ${esc(s.note)}` : ''}</span></div>`).join('')}</td></tr>`
      : '';
    return `<tr class="cat-row" data-name="${esc(c.name.toLowerCase())}" data-annual="${c.annual}" data-share="${c.share}">
      <td><strong>${esc(c.name)}</strong>${c.derived ? ' <span class="tag-derived">derived</span>' : ''}${c.subs.length ? ` <button class="sub-toggle" data-sub="${c.id}" type="button" aria-expanded="false">details +</button>` : ''}<div class="cat-note">${esc(c.note)}${c.change ? ` ${esc(c.change)}` : ''}</div></td>
      <td class="num">${money(c)}</td>
      <td class="num">${c.share.toFixed(1)}%</td>
      <td><div class="bar"><div class="bar-fill" style="width:${Math.min(100, c.share * 2.5)}%"></div></div></td>
    </tr>${subs}`;
  }).join('');
}

export function chartBars(period) {
  const money = (c) => (period === 'monthly' ? fmtMonthly(c.annual) : fmt(c.annual));
  const top = [...CATEGORIES].sort((a, b) => b.annual - a.annual).slice(0, 8);
  return top.map((c) => `<div class="chart-row"><span class="chart-label">${esc(c.name)}</span>
    <div class="chart-track"><div class="chart-fill" style="width:${(c.share / 33.9 * 100).toFixed(1)}%"></div></div>
    <span class="chart-value">${money(c)} · ${c.share.toFixed(1)}%</span></div>`).join('');
}

export function quintileRows() {
  return QUINTILES.map((q, i) => `<tr data-quintile="${i}" data-income="${q.income}">
    <td><strong>${q.label}</strong></td>
    <td class="num">${fmt(q.income)}</td>
    <td class="num">${fmt(q.spending)}</td>
    <td class="num">${q.ratio}%</td>
    <td>${esc(q.note)}</td>
  </tr>`).join('');
}

export function debtBars() {
  const max = DEBT.items[0].value;
  return DEBT.items.map((d) => `<div class="chart-row"><span class="chart-label">${esc(d.name)}</span>
    <div class="chart-track"><div class="chart-fill debt-fill" style="width:${(d.value / max * 100).toFixed(1)}%"></div></div>
    <span class="chart-value">$${d.value}T${d.change ? ` · ${esc(d.change)}` : ''}</span></div>`).join('');
}

export function sourceList() {
  return SOURCES.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join('');
}

export function page() {
  return `
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="#/">$ Household Budget <span>USA</span></a>
    <nav>
      <a href="#spending">Spending</a>
      <a href="#calculator">Calculator</a>
      <a href="#emergency">Emergency fund</a>
      <a href="#debt">Debt</a>
      <a href="#income">By income</a>
      <a href="#notes">Data notes</a>
    </nav>
    <button id="theme-toggle" type="button" aria-label="Toggle dark mode">🌙 Dark</button>
  </div>
</header>

<main class="wrap">
  <section class="hero">
    <p class="eyebrow">United States · Data per ${META.updated}</p>
    <h1>${META.title}</h1>
    <p class="lede">${META.subtitle} Average spending <strong>${fmt(TOTAL_SPENDING)} a year</strong> ($6,825 a month). Median income <strong>${fmt(HEADLINE.medianIncome.annual)}</strong> — a full ${fmt(HEADLINE.avgIncome.annual - HEADLINE.medianIncome.annual)} below the average, because very high incomes pull the average up.</p>
    <p class="badges"><span>Sources: BLS · Census · BEA · Federal Reserve · NY Fed · USDA</span><span>100% static — no tracking, no login, no network requests</span></p>
    <div class="hero-calc">
      <label for="hero-pay">Your monthly take-home pay</label>
      <div class="hero-calc-row">
        <span class="dollar">$</span>
        <input id="hero-pay" type="number" min="0" step="50" value="6338" inputmode="decimal">
        <span class="per">/month</span>
        <a class="btn" href="#calculator">See my 50/30/20 budget ↓</a>
      </div>
      <p class="hint">Defaults to the U.S. median after-tax income ($6,338/month). The calculator below uses this number.</p>
    </div>
  </section>

  <section class="kpis" aria-label="Key figures">
    ${kpiCards()}
  </section>
  <p class="avg-note"><strong>Average ≠ median.</strong> The average income ($110,847) is $23,387 above the median ($87,460). Averages are pulled up by very high incomes; the median is the middle household. <a href="#notes">Why this matters ↓</a></p>

  <section id="spending" class="section">
    <h2>Where the money goes</h2>
    <p>Average spending per consumer unit, BLS Consumer Expenditures 2025. Total <strong>${fmt(TOTAL_SPENDING)}/year</strong> (${fmtMonthly(TOTAL_SPENDING)}/month), +4.3% from 2024 — statistically significant. CPI-U rose 2.6% over the same period, so real spending rose about 1.7%.</p>
    <div class="controls">
      <div class="seg" role="group" aria-label="Period">
        <button id="per-year" type="button" class="seg-btn active">Per year</button>
        <button id="per-month" type="button" class="seg-btn">Per month</button>
      </div>
      <input id="cat-search" type="search" placeholder="Search a category — try “food”" aria-label="Search categories">
      <label class="check"><input id="show-subs" type="checkbox"> Show sub-categories</label>
    </div>
    <div class="chart" id="chart" aria-label="Largest spending categories">${chartBars('annual')}</div>
    <table class="tbl" id="cat-table">
      <thead><tr>
        <th><button class="sort-btn" data-sort="name" type="button">Category ↕</button></th>
        <th><button class="sort-btn" data-sort="annual" type="button">Amount ↕</button></th>
        <th><button class="sort-btn" data-sort="share" type="button">Share ↕</button></th>
        <th>Share of total</th>
      </tr></thead>
      <tbody id="cat-body">${categoryRows('annual')}</tbody>
    </table>
    <p class="table-foot" id="cat-count"></p>
    <p class="table-foot">Monthly = annual ÷ 12. Shares are of the $81,905 total; they may not add to exactly 100% because of rounding. <a href="https://www.bls.gov/news.release/cesan.nr0.htm" target="_blank" rel="noopener">BLS release ↗</a></p>
  </section>

  <section id="calculator" class="section">
    <h2>The 50/30/20 calculator — vs. American reality</h2>
    <p>The <strong>50/30/20 rule</strong> is a rule of thumb from Warren &amp; Tyagi’s <em>All Your Worth</em> (2005), used in CFPB education material — <strong>not an official statistic</strong>. It says: 50% needs, 30% wants, 20% saving &amp; debt payoff, from take-home pay.</p>
    <div class="calc-grid">
      <div class="calc-box">
        <label for="takehome">Monthly take-home pay ($)</label>
        <input id="takehome" type="number" min="0" step="50" value="6338" inputmode="decimal">
        <p class="hint">Median after-tax income: $76,060/year ($6,338/month). Average before-tax income: $110,847/year ($9,237/month).</p>
        <div class="alloc" id="alloc"></div>
        <p class="verdict" id="verdict"></p>
      </div>
      <div class="calc-box">
        <h3>If you spent like the average household</h3>
        <p class="hint">Same take-home pay, split by the actual BLS 2025 shares of spending.</p>
        <div class="alloc" id="reality"></div>
        <p class="verdict">${RULE_503020.realityNote}</p>
      </div>
    </div>
  </section>

  <section id="emergency" class="section">
    <h2>Emergency fund &amp; resilience</h2>
    <div class="stat-trio">
      <div class="stat"><span class="stat-big">63%</span><span>of adults could cover a $400 emergency in cash or equivalent — unchanged from 2024, down from a 68% peak in 2021. Ages 18–29: only 45%; ages 60+: 78%.</span></div>
      <div class="stat"><span class="stat-big">55%</span><span>have a 3-month emergency fund — unchanged from 2024, down from 59% in 2021. Only 21% at incomes under $25k vs. 75% at $100k+.</span></div>
      <div class="stat"><span class="stat-big">12%</span><span>could not pay $400 by any method. 30% could not cover 3 months by any method. (Federal Reserve SHED 2025.)</span></div>
    </div>
    <div class="calc-grid">
      <div class="calc-box">
        <label for="monthly-spend">Your monthly spending ($)</label>
        <input id="monthly-spend" type="number" min="0" step="50" value="6825" inputmode="decimal">
        <p class="hint">U.S. average: $6,825/month.</p>
        <div class="alloc" id="emergency-out"></div>
      </div>
      <div class="calc-box">
        <h3>About the saving rate</h3>
        <p>The personal saving rate is <strong>4.1%</strong> (Oct 2026, BEA) — up from 3.6% in September. But it is a <strong>macro flow</strong> (total personal saving ÷ total national disposable income), not “the average household saves 4.1% of its pay” and not a savings balance. Don’t mix it with the SHED emergency-fund figures above.</p>
      </div>
    </div>
  </section>

  <section id="debt" class="section">
    <h2>Household debt: $19.105 trillion</h2>
    <p>NY Fed, Q3 2026 — ${DEBT.totalChange}. ${DEBT.delinquency}. These are <strong>national totals, not per-household debt</strong>.</p>
    <div class="chart">${debtBars()}</div>
    <p class="table-foot">Credit-card balances $1.285T (+$22B in the quarter). HELOCs $481B (+$23B, the largest rise since 2005). Components do not sum to the total; the rest is other debt.</p>
  </section>

  <section id="income" class="section">
    <h2>By income: the gap is the story</h2>
    <p>Drag the slider to your household’s annual income — the nearest quintile lights up. BLS CES 2025, Table 3. The lowest quintile spends <strong>209% of its income</strong>; the highest spends 56%.</p>
    <label for="income-slider">Annual household income: <output id="income-out">$78,584</output></label>
    <input id="income-slider" type="range" min="10000" max="300000" step="1000" value="78584">
    <table class="tbl">
      <thead><tr><th>Quintile</th><th>Income / year</th><th>Spending / year</th><th>Spending as % of income</th><th>What it means</th></tr></thead>
      <tbody id="quintile-body">${quintileRows()}</tbody>
    </table>
    <p class="table-foot">Only the lowest, middle and highest quintiles are shown — the 2nd and 4th quintiles were not captured in this research and are not guessed here. <a href="#notes">Data notes ↓</a></p>
    <p id="quintile-msg" class="verdict"></p>
  </section>

  <section id="food" class="section">
    <h2>Food on a budget</h2>
    <p>Food is <strong>${fmt(10633)}/year</strong> (${fmtMonthly(10633)}/month, 13.0% of spending): <strong>${fmt(6491)}</strong> at home ($541/month) and <strong>${fmt(4142)}</strong> away from home ($345/month) — about a 61/39 split. The USDA Thrifty Food Plan sets the maximum SNAP allotment for a family of four at <strong>${fmt(THRIFTY.familyOfFour)}/month</strong> (FY2026, from 1 Oct 2025). ${THRIFTY.note}</p>
  </section>

  <section id="notes" class="section">
    <h2>Data notes — read this before trusting any budget site</h2>
    <ul class="notes">
      <li><strong>Average is not median.</strong> Average income $110,847 vs. median $87,460 — a $23,387 gap, because very high incomes pull the average up. This site shows both, side by side.</li>
      <li><strong>Collection gap, Oct–Nov 2025.</strong> During the lapse in federal appropriations, the Census Bureau could not collect Consumer Expenditure data for October–November 2025; BLS applied a weight adjustment. The 2025 figures are official, but the method was not the same as in a normal year.</li>
      <li><strong>2024 total revised.</strong> The 2024 total is $78,527 in the CES 2025 release (the CES 2024 release said $78,535; BLS notes post-publication corrections). Year-on-year +4.3% uses $78,527.</li>
      <li><strong>50/30/20 is a rule of thumb, not a statistic.</strong> No survey “measures” it. Housing + transport + food alone are 63.4% of average spending, so the average household cannot hit a 50% needs target.</li>
      <li><strong>The saving rate is a macro flow</strong> (national saving ÷ national disposable income), not a household savings balance.</li>
      <li><strong>Debt is a national total</strong> ($19.105T). Dividing it by a household count needs a consistent denominator (BLS: 137,994,000 consumer units; Census: ~131 million households) — so no per-household debt figure is claimed here.</li>
      <li><strong>“Consumer unit” (BLS) ≠ “household” (Census).</strong> BLS counts families, single people, or people sharing major expenses; Census counts households. They are not mixed in one sentence here.</li>
      <li><strong>Thrifty Food Plan $994/month</strong> is the FY2026 maximum SNAP allotment for a family of four; monthly USDA figures move, so it is labelled with its effective date.</li>
    </ul>
  </section>

  <section id="download" class="section">
    <h2>Take the data with you</h2>
    <p>Every figure on this page, as a file — no account, no request to a server.</p>
    <div class="dl-row">
      <button id="dl-json" type="button" class="btn">Download data (JSON)</button>
      <button id="dl-csv" type="button" class="btn">Download data (CSV)</button>
    </div>
  </section>

  <section id="sources" class="section">
    <h2>Sources &amp; methodology</h2>
    <p>All figures are official U.S. government statistics (public domain), accessed ${META.updated}. No figure on this page is invented; monthly figures are annual ÷ 12 and labelled as such; derived figures are labelled “derived”.</p>
    <ol class="sources">${sourceList()}</ol>
    <p class="disclaimer">Not financial advice. Figures describe the average and median U.S. household; your budget will differ.</p>
  </section>
</main>

<footer class="foot">
  <div class="wrap">
    <p>The American Household Budget — data per ${META.updated} · Sources: BLS, Census, BEA, Federal Reserve, NY Fed, USDA.</p>
    <p><a href="#/">Back to top ↑</a></p>
  </div>
</footer>`;
}
