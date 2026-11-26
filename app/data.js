// Data: U.S. household budget figures, all from primary U.S. government sources.
// Accessed 26 November 2026. See the Sources section on the page for URLs.
// Monthly figures are annual / 12 (derived, labelled as such on the page).
// Averages are AVERAGES, not medians — see the Data notes section.

export const META = {
  updated: '26 November 2026',
  title: 'The American Household Budget',
  subtitle: 'What U.S. households earn, spend, save, and owe — in real numbers.',
  currency: 'USD',
  monthlyNote: 'Monthly = annual ÷ 12',
};

export const HEADLINE = {
  totalSpending: { annual: 81905, monthly: 6825, change: '+4.3% from 2024 ($78,527, revised)', period: '2025', source: 'BLS, Consumer Expenditures 2025', url: 'https://www.bls.gov/news.release/cesan.nr0.htm' },
  avgIncome: { annual: 110847, monthly: 9237, change: '+6.4% from 2024', period: '2025', source: 'BLS, Consumer Expenditures 2025', url: 'https://www.bls.gov/news.release/cesan.nr0.htm' },
  medianIncome: { annual: 87460, monthly: 7288, change: '+2.6% in real terms; highest since 1967', period: '2025', source: 'U.S. Census Bureau, CPS ASEC', url: 'https://www.census.gov/newsroom/press-releases/2026/income-poverty-health-insurance-coverage.html' },
  medianAfterTax: { annual: 76060, monthly: 6338, change: '+3.1% from $73,760 in 2024', period: '2025', source: 'U.S. Census Bureau, CPS ASEC', url: 'https://www.census.gov/newsroom/press-releases/2026/income-poverty-health-insurance-coverage.html' },
  savingRate: { value: 4.1, unit: '% of disposable income', change: 'Sep 2026: 3.6%; personal saving $1.00 trillion', period: 'Oct 2026', source: 'BEA, Personal Income and Outlays', url: 'https://bea.gov/news/2026/personal-income-and-outlays-october-2026' },
  emergency400: { value: 63, unit: '% of adults', change: 'Unchanged from 2024; 12% could not pay $400 at all', period: '2025', source: 'Federal Reserve, SHED 2025', url: 'https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-savings-investments.htm' },
  emergency3mo: { value: 55, unit: '% of adults', change: '21% at income under $25k; 75% at $100k+', period: '2025', source: 'Federal Reserve, SHED 2025', url: 'https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-savings-investments.htm' },
  householdDebt: { value: 19.105, unit: '$ trillion', change: '+$334 billion (+1.8%) in the quarter', period: 'Q3 2026', source: 'NY Fed, Household Debt and Credit', url: 'https://www.newyorkfed.org/newsevents/news/research/2026/20261110' },
};

// BLS Consumer Expenditures 2025, average spending per consumer unit.
// Share = annual / 81,905. "Other categories" is the derived remainder
// (81,905 minus the named categories = $1,110) so the table adds to the total.
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', annual: 27790, share: 33.9, change: '+5.8% YoY (significant)', note: 'Largest category. Driven by shelter +8.0%.', subs: [
    { name: 'Shelter', annual: 17626, note: 'Rent $6,272 (+10.8%); owned home $9,988 (+7.3%)' },
    { name: 'Utilities, fuels & public services', annual: 4931, note: '+4.1%' } ] },
  { id: 'transportation', name: 'Transportation', annual: 13492, share: 16.5, change: '+1.3% (not significant)', note: 'Gasoline $2,503 (−5.4%: prices fell, not use); other vehicle expenses $4,765 (+13.3%).', subs: [
    { name: 'Vehicle purchases', annual: 5023, note: '−5.9%' },
    { name: 'Gasoline & motor oil', annual: 2503, note: '−5.4% (significant — lower prices)' },
    { name: 'Other vehicle expenses', annual: 4765, note: '+13.3% (significant): insurance, repairs, loan interest' },
    { name: 'Public & other transportation', annual: 1199, note: '' } ] },
  { id: 'food', name: 'Food', annual: 10633, share: 13.0, change: '+4.6% (significant)', note: 'Driven by meat, poultry, fish & eggs +11.7%.', subs: [
    { name: 'Food at home', annual: 6491, note: '$541/month' },
    { name: 'Food away from home', annual: 4142, note: '$345/month' } ] },
  { id: 'insurance-pensions', name: 'Personal insurance & pensions', annual: 10175, share: 12.4, change: '+3.9%', note: 'Mostly pension & payroll (Social Security) contributions — often forgotten in amateur budgets.', subs: [] },
  { id: 'healthcare', name: 'Healthcare', annual: 6470, share: 7.9, change: '+4.4%', note: 'Health insurance $4,310 (+6.3%, significant).', subs: [
    { name: 'Health insurance', annual: 4310, note: '+6.3% (significant)' },
    { name: 'Medical services', annual: 1260, note: '' },
    { name: 'Prescription drugs', annual: 672, note: '' },
    { name: 'Medical supplies', annual: 228, note: '' } ] },
  { id: 'entertainment', name: 'Entertainment', annual: 4084, share: 5.0, change: '+13.2% YoY — largest % rise of any category', note: 'Entertainment-spending rebound.', subs: [] },
  { id: 'cash-contributions', name: 'Cash contributions', annual: 2237, share: 2.7, change: '−2.4%', note: '', subs: [] },
  { id: 'apparel', name: 'Apparel & services', annual: 2010, share: 2.5, change: '+0.4%', note: '', subs: [] },
  { id: 'education', name: 'Education', annual: 1583, share: 1.9, change: '+0.9%', note: '', subs: [] },
  { id: 'other', name: 'All other goods & services', annual: 1335, share: 1.6, change: '—', note: '', subs: [] },
  { id: 'personal-care', name: 'Personal care', annual: 986, share: 1.2, change: '—', note: '', subs: [] },
  { id: 'remainder', name: 'Other categories (remainder)', annual: 1110, share: 1.4, change: 'derived', note: 'Derived remainder: $81,905 total minus the named categories above ($1,110). Covers 3 BLS Table 1 lines not shown separately — Alcoholic beverages $630 + Reading $114 + Tobacco $365 = $1,109 (≈$1,110 rounding).', derived: true, subs: [] },
];

export const TOTAL_SPENDING = 81905;

// Quintiles, BLS CES 2025 Table 3. Only the lowest, middle and highest
// quintiles were captured in research — the 2nd and 4th are not shown
// rather than guessed.
export const QUINTILES = [
  { label: 'Lowest 20%', income: 18125, spending: 37935, ratio: 209, note: 'Spending is 2.1× income — covered by savings, debt and assistance, not a math error.' },
  { label: 'Middle 20%', income: 78584, spending: 68983, ratio: 88, note: 'Spending is 88% of income.' },
  { label: 'Highest 20%', income: 286188, spending: 159512, ratio: 56, note: 'Spending is 56% of income.' },
];

// NY Fed, Household Debt and Credit, Q3 2026 ($ trillion). Components do
// not sum to the total — the rest is other debt (e.g. other loans).
export const DEBT = {
  total: 19.105,
  totalChange: '+$334 billion (+1.8%) in the quarter — a nominal record',
  delinquency: '~5% of debt in some stage of delinquency',
  items: [
    { name: 'Mortgages', value: 13.4, change: '+$257 billion in the quarter' },
    { name: 'Auto loans', value: 1.73, change: '' },
    { name: 'Student loans', value: 1.66, change: '' },
    { name: 'Credit cards', value: 1.285, change: '+$22 billion; card limits rose $115B to $5.674T' },
    { name: 'HELOCs', value: 0.481, change: '+$23 billion — largest rise since 2005' },
  ],
};

// Thrifty Food Plan / SNAP, FY2026 (effective 1 Oct 2025).
export const THRIFTY = {
  familyOfFour: 994,
  unit: '$/month',
  note: 'Maximum SNAP allotment for a family of four, FY2026 (1 Oct 2025 – 30 Sep 2026), based on the Thrifty Food Plan. Monthly USDA figures move; this is the FY2026 maximum, not a single month’s Cost of Food report.',
};

// 50/30/20 — a rule of thumb from Warren & Tyagi, All Your Worth (2005),
// used in CFPB financial-education material. NOT an official statistic.
export const RULE_503020 = {
  needs: 50, wants: 30, savings: 20,
  source: 'Warren & Tyagi, All Your Worth (2005); CFPB',
  url: 'https://www.kiplinger.com/article/saving/t023-c000-s002-financial-rules-of-thumb-to-consider-breaking.html',
  realityNote: 'Housing + transportation + food alone are 63.4% of average spending (33.9 + 16.5 + 13.0) — before insurance, healthcare, or anything else. The average U.S. household does not meet 50/30/20.',
};

export const SOURCES = [
  { name: 'BLS — Consumer Expenditures 2025 (release 29 Oct 2026, USDL-26-1619)', url: 'https://www.bls.gov/news.release/cesan.nr0.htm' },
  { name: 'U.S. Census Bureau — Income in the United States: 2025 (CPS ASEC, release 15 Sep 2026)', url: 'https://www.census.gov/newsroom/press-releases/2026/income-poverty-health-insurance-coverage.html' },
  { name: 'BEA — Personal Income and Outlays, October 2026 (release 25 Nov 2026)', url: 'https://bea.gov/news/2026/personal-income-and-outlays-october-2026' },
  { name: 'Federal Reserve — Economic Well-Being of U.S. Households in 2025 (SHED, May 2026)', url: 'https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-savings-investments.htm' },
  { name: 'Federal Reserve Bank of New York — Household Debt and Credit, Q3 2026 (10 Nov 2026)', url: 'https://www.newyorkfed.org/newsevents/news/research/2026/20261110' },
  { name: 'USDA Thrifty Food Plan / FNS — maximum SNAP allotment, FY2026', url: 'https://benefitkarma.com/glossary/thrifty-food-plan' },
  { name: '50/30/20 rule — Warren & Tyagi, All Your Worth (2005); CFPB education material', url: 'https://www.kiplinger.com/article/saving/t023-c000-s002-financial-rules-of-thumb-to-consider-breaking.html' },
];

export const fmt = (n) => '$' + Math.round(n).toLocaleString('en-US');
export const fmtMonthly = (annual) => fmt(annual / 12);
