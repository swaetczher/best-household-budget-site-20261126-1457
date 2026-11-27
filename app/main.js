// Router + kontrol bersama. Semua angka dirender dari data.js; tidak ada
// request jaringan, tidak ada dependensi luar.
import { DATA } from "./data.js";
import { viewHome, viewSpending, viewCalculator, viewDebt, viewVulnerable, viewData } from "./views.js";

const app = document.getElementById("app");
const state = {
  mode: localStorage.getItem("ahb-mode") || "annual",
  theme: localStorage.getItem("ahb-theme") || "light",
};

export const fmt$ = (v) => "$" + Math.round(v).toLocaleString("id-ID");
export const fmtPct = (v, d = 1) => v.toFixed(d).replace(".", ",") + "%";
export const monthly = (annual) => annual / 12;
export function money(annual) {
  return state.mode === "monthly" ? fmt$(monthly(annual)) + "/bln" : fmt$(annual) + "/thn";
}
export function perLabel() { return state.mode === "monthly" ? "per bulan (tahunan ÷ 12)" : "per tahun"; }

const ROUTES = { "": viewHome, spending: viewSpending, calculator: viewCalculator, debt: viewDebt, vulnerable: viewVulnerable, data: viewData };

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const b = document.getElementById("themeBtn");
  if (b) b.textContent = state.theme === "dark" ? "☀ Mode terang" : "◐ Mode gelap";
}

function render() {
  const route = (location.hash.replace(/^#\/?/, "").split("/")[0]) || "";
  const view = ROUTES[route] || viewHome;
  app.innerHTML = view(DATA, state);
  document.querySelectorAll(".mainnav a").forEach((a) =>
    a.classList.toggle("active", (a.dataset.route || "") === route));
  wireCalculators();
  window.scrollTo(0, 0);
}

function num(id, fallback) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = parseFloat(String(el.value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

// Amortisasi standar: cicilan bulanan tetap.
export function pmt(principal, annualRatePct, years) {
  const r = annualRatePct / 100 / 12, n = years * 12;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return (principal * r * f) / (f - 1);
}

function wireCalculators() {
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("input", fn); };
  const out = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  const calc5030 = () => {
    const pay = num("in5030", 6338);
    const needs = pay * 0.5, wants = pay * 0.3, save = pay * 0.2;
    const big3 = pay * 0.634; // housing+transport+makanan = 63,4% pengeluaran rata-rata
    out("out5030", `<p class="result">Kebutuhan ${fmt$(needs)} · Keinginan ${fmt$(wants)} · Tabungan ${fmt$(save)} <span class="fine">/bulan</span></p>
      <div class="vsbar"><div style="width:50%;background:#166534">50% kebutuhan</div><div style="width:30%;background:#b45309">30% keinginan</div><div style="width:20%;background:#1e40af">20% tabungan</div></div>
      <p><strong>Realita AS:</strong> housing + transportasi + makanan saja sudah <strong>63,4%</strong> dari pengeluaran rata-rata — ${fmt$(big3)} dari take-home pay ${fmt$(pay)}/bulan. Rata-rata rumah tangga AS <strong>tidak memenuhi</strong> 50/30/20; saving rate makro hanya 4,1% (BEA, Okt 2026).</p>`);
  };
  const calcEmergency = () => {
    const spend = num("inEmerg", 6825);
    out("outEmerg", `<p class="result">Target 3 bulan: ${fmt$(spend * 3)} &nbsp;·&nbsp; 6 bulan: ${fmt$(spend * 6)}</p>
      <p>Hanya <strong>55%</strong> dewasa AS punya dana darurat 3 bulan (Fed SHED 2025). Di bawah $25rb/tahun: 21%. Di $100rb+: 75%.</p>
      <div class="progress" role="img" aria-label="55 persen punya dana darurat 3 bulan"><i style="width:55%"></i></div>
      <p class="fine">Batang di atas = 55% dewasa AS yang punya dana darurat 3 bulan.</p>`);
  };
  const calcCard = () => {
    const bal = num("inCardBal", 5000), apr = num("inCardApr", 22.36), pl = num("inLoanApr", 11.9);
    const yCard = bal * apr / 100, yLoan = bal * pl / 100;
    out("outCard", `<p class="result">Bunga kartu: ${fmt$(yCard)}/tahun (${fmt$(yCard / 12)}/bulan)</p>
      <p>Pinjaman pribadi ${fmtPct(pl, 2)} atas saldo yang sama: ${fmt$(yLoan)}/tahun — <strong>hemat ${fmt$(yCard - yLoan)}/tahun</strong> (hitungan bunga sederhana; selisih rate ${(apr - pl).toFixed(2).replace(".", ",")} poin).</p>
      <p class="fine">Bunga kartu dihitung sederhana (saldo × rate), bukan amortisasi minimum-payment. Rate kartu = akun yang dikenai bunga, Agu 2026 (Fed G.19).</p>`);
  };
  const calcMortgage = () => {
    const price = num("inHomePrice", 400000), dpPct = num("inDownPct", 20), rate = num("inMortRate", 7.21), yrs = num("inMortYears", 30);
    const loan = price * (1 - dpPct / 100), m = pmt(loan, rate, yrs), total = m * yrs * 12;
    out("outMort", `<p class="result">Pinjaman ${fmt$(loan)} → cicilan ${fmt$(m)}/bulan (pokok + bunga)</p>
      <p>Total dibayar ${fmt$(total)} selama ${yrs} tahun; total bunga <strong>${fmt$(total - loan)}</strong>.</p>
      <p class="fine">Rate default 7,21% = Freddie Mac PMMS 25 Nov 2026 (peminjam kredit sangat baik, DP 20%, conforming). Tanpa pajak properti, asuransi, dan PMI.</p>`);
  };
  const calcSnap = () => {    const size = Math.max(1, Math.round(num("inFamSize", 4)));
    const snap = size * 187.94;
    const tfp = size === 4 ? `<p>Thrifty Food Plan (keluarga 4): <strong>$994/bulan</strong> — maks. alokasi SNAP FY2026.</p>` : `<p class="fine">Thrifty Food Plan $994/bulan hanya berlaku untuk keluarga 4 orang.</p>`;
    out("outSnap", `<p class="result">Manfaat SNAP rata-rata keluarga ${size} orang: ${fmt$(snap)}/bulan (${fmt$(snap / 30)}/hari per keluarga)</p>
      <p>Belanja makanan rata-rata CES: <strong>$886/bulan</strong> per consumer unit (≈ $29,53/hari). Manfaat SNAP per orang: <strong>$187,94/bulan ≈ $6,26/hari</strong> (hitungan turunan).</p>${tfp}
      <p class="fine">SNAP menjangkau 42,1 juta orang/bulan (12,3% populasi AS), FY2025, USDA ERS.</p>`);
  };
  ["in5030", "inEmerg", "inCardBal", "inCardApr", "inLoanApr", "inHomePrice", "inDownPct", "inMortRate", "inMortYears", "inFamSize"]
    .forEach((id) => bind(id, () => { calc5030(); calcEmergency(); calcCard(); calcMortgage(); calcSnap(); }));
  calc5030(); calcEmergency(); calcCard(); calcMortgage(); calcSnap();

  // Filter tabel pengeluaran (cocokkan teks baris).
  const filt = document.getElementById("spendFilter");
  if (filt) filt.addEventListener("input", () => {
    const q = filt.value.trim().toLowerCase();
    document.querySelectorAll("#spendTable tbody tr").forEach((tr) => {
      if (tr.classList.contains("total")) return;
      tr.style.display = !q || (tr.dataset.label || "").includes(q) ? "" : "none";
    });
  });

  // Slider kuintil: sorot baris terdekat dengan pendapatan input.
  const qSlider = document.getElementById("inQuintile");
  const qOut = document.getElementById("outQuintile");
  const highlightQuintile = () => {
    if (!qSlider || !qOut) return;
    const v = parseFloat(qSlider.value);
    let best = null, bestD = Infinity;
    document.querySelectorAll("#quintileTable tbody tr").forEach((tr) => {
      const inc = parseFloat(tr.dataset.qincome || "0");
      tr.classList.remove("total");
      if (Math.abs(inc - v) < bestD) { bestD = Math.abs(inc - v); best = tr; }
    });
    if (best) {
      best.classList.add("total");
      const cells = best.querySelectorAll("td");
      qOut.innerHTML = `<p class="result">Pendapatan ${fmt$(v)}/tahun → ${cells[0].textContent}</p>
        <p>Belanja rata-rata kuintil itu ${cells[2].textContent} (${cells[3].textContent} dari pendapatan).</p>`;
    }
  };
  if (qSlider) { qSlider.addEventListener("input", highlightQuintile); highlightQuintile(); }
}

// Unduh seluruh angka (63 baris: 17 r1 + 46 r2) sebagai JSON/CSV — dibuat
// di browser dari data.js, tanpa server.
function flatRows() {
  const rows = [];
  const push = (id, label, value, unit, period, change, source) =>
    rows.push({ id, label, value, unit, period, change: change || "", source });
  const h = DATA.headline;
  push("total_spending", "Total pengeluaran rata-rata", h.totalSpending, "$/tahun", "2025", h.totalChange, "BLS, Consumer Expenditures 2025");
  push("avg_income", "Pendapatan rata-rata sebelum pajak", h.avgIncome, "$/tahun", "2025", "+6,4% dari 2024", "BLS, Consumer Expenditures 2025");
  push("median_income", "Median pendapatan rumah tangga", h.medianIncome, "$/tahun", "2025", "+2,6% riil; tertinggi sejak 1967", "U.S. Census Bureau, CPS ASEC");
  push("median_income_after_tax", "Median pendapatan pasca-pajak", h.medianAfterTax, "$/tahun", "2025", "+3,1% dari $73.760 (2024)", "U.S. Census Bureau, CPS ASEC");
  push("saving_rate", "Personal saving rate", h.savingRate, "% dari disposable income", "Okt 2026", "Sep 2026: 3,6%", "BEA, Personal Income and Outlays");
  push("emergency_400", "Bisa bayar darurat $400 tunai", h.emergency400, "% dewasa", "2025", "12% tidak bisa bayar sama sekali", "Federal Reserve, SHED 2025");
  push("emergency_3mo", "Punya dana darurat 3 bulan", h.emergency3mo, "% dewasa", "2025", "21% di income <$25rb; 75% di ≥$100rb", "Federal Reserve, SHED 2025");
  push("household_debt", "Total utang rumah tangga", h.householdDebt, "$ triliun", "Q3 2026", DATA.debt.totalChange, "NY Fed, Household Debt and Credit");
  push("thrifty_food_plan", "Thrifty Food Plan, keluarga 4 orang", DATA.thriftyFoodPlan, "$/bulan", "FY2026", "maks. alokasi SNAP", "USDA Thrifty Food Plan / FNS");
  DATA.categories.forEach((c) => {
    push(c.id, c.label, c.value, "$/tahun", "2025", c.change, "BLS, Consumer Expenditures 2025");
    (c.subs || []).forEach((s) => {
      push(c.id + "_" + s.label.slice(0, 18).replace(/[^a-z0-9]+/gi, "_").toLowerCase(), c.label + " — " + s.label, s.value, "$/tahun", "2025", s.change || "", "BLS, Consumer Expenditures 2025");
      (s.subs || []).forEach((t) => push(c.id + "_" + t.label.slice(0, 18).replace(/[^a-z0-9]+/gi, "_").toLowerCase(), c.label + " — " + t.label, t.value, "$/tahun", "2025", t.change || "", "BLS, Consumer Expenditures 2025"));
    });
  });
  DATA.quintiles.forEach((q, i) => {
    push("quintile_" + (i + 1) + "_income", q.label + ": pendapatan", q.income, "$/tahun", "2025", "", "BLS, Consumer Expenditures 2025, Tabel 3");
    push("quintile_" + (i + 1) + "_spending", q.label + ": belanja", q.spending, "$/tahun", "2025", "belanja " + (q.spending / q.income * 100).toFixed(1).replace(".", ",") + "% dari pendapatan", "BLS, Consumer Expenditures 2025, Tabel 3");
  });
  const p = DATA.poverty;
  push("poverty_rate", "Tingkat kemiskinan resmi", p.rate, "% penduduk", "2025", p.rateChange, "U.S. Census Bureau, Income/Poverty 2025");
  push("child_poverty", "Kemiskinan anak", p.child, "% anak", "2025", p.childNote, "U.S. Census Bureau, Income/Poverty 2025");
  push("spm_rate", "Supplemental Poverty Measure", p.spm, "% penduduk", "2025", "tidak berubah signifikan dari 2024", "U.S. Census Bureau, Income/Poverty 2025");
  push("poverty_threshold_4", "Ambang kemiskinan, keluarga 4 orang", p.threshold4, "$/tahun", "2025", "rata-rata tertimbang", "U.S. Census Bureau, Income/Poverty 2025");
  push("gini", "Indeks Gini", p.gini, "indeks 0–1", "2025", "tidak berubah signifikan dari 2024", "U.S. Census Bureau, Income/Poverty 2025");
  push("uninsured", "Tanpa asuransi kesehatan sepanjang tahun", p.uninsured, "% penduduk (26,7 juta orang)", "2025", "", "U.S. Census Bureau, Income/Poverty 2025");
  DATA.medianByRace.forEach((r) => push("median_" + r.label.slice(0, 8).replace(/[^a-z0-9]+/gi, "_").toLowerCase(), "Median pendapatan, rumah tangga " + r.label, r.value, "$/tahun", "2025", r.change, "U.S. Census Bureau, Income/Poverty 2025"));
  DATA.pay400.methods.forEach((m) => push("pay400_" + m.label.slice(0, 12).replace(/[^a-z0-9]+/gi, "_").toLowerCase(), "Darurat $400: " + m.label, m.value, "% dewasa", "2025", "", "Federal Reserve, SHED 2025"));
  push("pay400_cannot", "Darurat $400: tidak bisa bayar sama sekali", DATA.pay400.cannotPay, "% dewasa", "2025", "", "Federal Reserve, SHED 2025");
  push("emergency_5000", "Bisa menutup darurat $5.000+ hanya dari tabungan", DATA.pay400.emergency5000, "% dewasa", "2025", "62% tidak bisa", "Federal Reserve, SHED 2025");
  push("doing_okay", "Doing okay / living comfortably", DATA.pay400.doingOkay, "% dewasa", "2025", "sama dengan 2024; di bawah puncak 78% (2021)", "Federal Reserve, SHED 2025");
  DATA.debt.flow.forEach((f) => push("flow_" + f.label.replace(/[^a-z0-9]+/gi, "_").toLowerCase(), "Arus ke delinquency serius, " + f.label, f.value, "% saldo, tahunan", "Q3 2026", f.prev === null ? "" : "dari " + f.prev + "% setahun lalu", "NY Fed, Household Debt and Credit Q3 2026"));
  push("delinquency_all", "Utang dalam tahap delinquency", DATA.debt.delinquency, "% dari total utang", "Q3 2026", DATA.debt.delinquencyChange, "NY Fed, Household Debt and Credit Q3 2026");
  push("mortgage_originations", "Originasi KPR baru", DATA.debt.originations.mortgage, "$ miliar/kuartal", "Q3 2026", "", "NY Fed, Household Debt and Credit Q3 2026");
  push("auto_originations", "Originasi kredit mobil baru", DATA.debt.originations.auto, "$ miliar/kuartal", "Q3 2026", "", "NY Fed, Household Debt and Credit Q3 2026");
  push("card_limits_up", "Kenaikan limit kartu kredit", DATA.debt.originations.cardLimitUp, "$ miliar/kuartal", "Q3 2026", "", "NY Fed, Household Debt and Credit Q3 2026");
  push("heloc_jump", "Kenaikan saldo HELOC", DATA.debt.originations.helocJump, "$ miliar/kuartal", "Q3 2026", "terbesar sejak 2005; limit +$31 miliar", "NY Fed, Household Debt and Credit Q3 2026");
  push("other_debt", "Utang lain (kartu retail + consumer finance)", DATA.debt.other, "$ triliun", "Q3 2026", "+$7 miliar per kuartal", "NY Fed, Household Debt and Credit Q3 2026");
  const r = DATA.rates;
  push("card_apr_assessed", "Bunga kartu kredit, akun yang dikenai bunga", r.cardAprAssessed, "% per tahun", "Agu 2026", "vs 21,19% semua akun", "Federal Reserve, G.19 Consumer Credit");
  push("card_apr_all", "Bunga kartu kredit, semua akun", r.cardAprAll, "% per tahun", "Agu 2026", "", "Federal Reserve, G.19 Consumer Credit");
  push("personal_loan_rate", "Bunga pinjaman pribadi 24 bulan", r.personalLoan, "% per tahun", "Agu 2026", "Mei 2026: 11,86%", "Federal Reserve, G.19 Consumer Credit");
  push("revolving_credit", "Kredit revolving (mayoritas kartu kredit)", r.revolving, "$ triliun", "Agu 2026", "", "Federal Reserve, G.19 Consumer Credit");
  push("mortgage_rate_30y", "KPR 30 tahun fixed (Freddie Mac PMMS)", r.mortgage30y, "% per tahun", "25 Nov 2026", "15 tahun: 6,54%; minggu lalu 7,28%", "Freddie Mac, Primary Mortgage Market Survey");
  push("pce_inflation", "Inflasi PCE (YoY)", DATA.prices.pce, "% YoY", "Okt 2026", "inti 3,3% YoY; target Fed 2%", "BEA, Personal Income and Outlays Okt 2026");
  push("pce_core", "Inflasi PCE inti (ex food & energy)", DATA.prices.pceCore, "% YoY", "Okt 2026", "DPI riil +0,5% MoM", "BEA, Personal Income and Outlays Okt 2026");
  push("cpi_oct_mom", "CPI-U Okt 2026 (MoM)", DATA.prices.cpiMom, "% MoM", "Okt 2026", "Sep +0,6%; shelter +0,3%; makanan +0,5%", "BLS, CPI News Release Okt 2026");
  const s = DATA.snap;
  push("snap_participants", "SNAP: peserta rata-rata per bulan", s.participants, "juta orang (12,3% populasi)", "FY2025", "", "USDA ERS, Food and Nutrition Assistance Landscape FY2025");
  push("snap_spending", "SNAP: belanja federal", s.spending, "$ miliar", "FY2025", "~69% dari total bantuan pangan USDA", "USDA ERS, Food and Nutrition Assistance Landscape FY2025");
  push("snap_benefit", "SNAP: manfaat rata-rata per orang", s.benefit, "$/bulan (~$6,26/hari, turunan)", "FY2025", "+0,9% dari $186,17 (FY2024)", "USDA ERS, Food and Nutrition Assistance Landscape FY2025");
  push("usda_food_assistance_total", "Total belanja bantuan pangan USDA", s.totalAssistance, "$ miliar", "FY2025", "WIC $7,7 miliar; gizi anak $32,5 miliar", "USDA ERS, Food and Nutrition Assistance Landscape FY2025");
  push("wic_participants", "WIC: peserta rata-rata per bulan", s.wic, "juta orang", "FY2025", "+2,4% dari FY2024 (6,7 juta)", "USDA ERS, Food and Nutrition Assistance Landscape FY2025");
  DATA.derived.forEach((d) => push(d.id, d.label + " — " + d.note, d.value, d.unit, "hitungan turunan", d.note, "Hitungan turunan dari angka resmi di atas"));
  return rows;
}

function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

document.addEventListener("click", (e) => {
  const th = e.target.closest("th[data-sort]");
  if (th) {
    const key = th.dataset.sort;
    if (state.sortKey === key) state.sortDir = -state.sortDir;
    else { state.sortKey = key; state.sortDir = key === "label" ? 1 : -1; }
    render();
    return;
  }
  const t = e.target.closest("[data-action]");
  if (!t) return;
  const act = t.dataset.action;
  if (act === "toggle-mode") {
    state.mode = state.mode === "annual" ? "monthly" : "annual";
    localStorage.setItem("ahb-mode", state.mode);
    render();
  } else if (act === "toggle-subs") {
    const tbl = document.getElementById("spendTable");
    if (tbl) tbl.classList.toggle("hide-subs");
    t.textContent = tbl && tbl.classList.contains("hide-subs") ? "Tampilkan sub-kategori" : "Sembunyikan sub-kategori";
  } else if (act === "copy") {
    const txt = t.dataset.copy || "";
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => { t.textContent = "Disalin ✓"; setTimeout(() => { t.textContent = "Salin angka"; }, 1200); });
  } else if (act === "dl-json") {
    download("american-household-budget-2026-11-27.json", JSON.stringify({ updated: DATA.updated, rows: flatRows() }, null, 2), "application/json");
  } else if (act === "dl-csv") {
    const rows = flatRows();
    const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    const csv = ["id,label,value,unit,period,change,source"].concat(rows.map((r) => [r.id, q(r.label), r.value, q(r.unit), q(r.period), q(r.change), q(r.source)].join(","))).join("\n");
    download("american-household-budget-2026-11-27.csv", csv, "text/csv");
  }
});

document.getElementById("themeBtn").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem("ahb-theme", state.theme);
  applyTheme();
});

window.addEventListener("hashchange", render);
applyTheme();
render();