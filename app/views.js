// View: render HTML per rute dari DATA. Semua teks/angka dari data.js.
import { fmt$, fmtPct, money, monthly, perLabel } from "./main.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const pct1 = (v) => v.toFixed(1).replace(".", ",");
const ratio = (a, b) => pct1((a / b) * 100);

function kpi(num, label, sub, src, hot = false) {
  return `<div class="kpi${hot ? " hot" : ""}"><div class="num">${num}</div><div class="lbl">${label}</div><div class="sub">${sub}</div><div class="src">${src}</div></div>`;
}
function barRow(label, value, max, cls = "", valText = "") {
  const w = Math.max(1.5, (value / max) * 100);
  return `<div class="bar-row"><span>${label}</span><div class="bar-track"><div class="bar-fill ${cls}" style="width:${w}%"></div></div><span class="bar-val">${valText}</span></div>`;
}
function toolbar() {
  return `<div class="toolbar"><button class="btn ghost" type="button" data-action="toggle-mode">Tampilkan ${"per bulan (÷12)"}</button>
  <button class="btn ghost" type="button" data-action="dl-json">Unduh data (JSON)</button>
  <button class="btn ghost" type="button" data-action="dl-csv">Unduh data (CSV)</button></div>`;
}

export function viewHome(D, st) {
  const h = D.headline;
  const top = [...D.categories].sort((a, b) => b.value - a.value).slice(0, 6);
  const max = top[0].value;
  return `
  <section class="hero">
    <p class="kicker">Data per ${esc(D.updated)} · ~150 angka resmi · 9 kalkulator · 0 request eksternal</p>
    <h1>${esc(D.title)}</h1>
    <p class="lede">${esc(D.subtitle)} Rata-rata rumah tangga AS membelanjakan <strong>${fmt$(h.totalSpending)}/tahun (${fmt$(h.totalSpendingMonthly)}/bulan)</strong> — naik ${esc(h.totalChange)}.</p>
    <div class="badges">${D.badges.map((b) => `<span class="badge">● ${esc(b)}</span>`).join("")}</div>
    ${toolbar()}
  </section>

  <section class="kpis" aria-label="Angka utama">
    ${kpi(fmt$(h.totalSpendingMonthly) + "/bln", "Total belanja rata-rata", "2025 · " + esc(h.totalChange), "BLS CES 2025")}
    ${kpi(fmt$(h.medianIncome), "Median pendapatan", "Rata-rata $110.847 — selisih $23.387", "Census CPS ASEC 2025")}
    ${kpi("33,9%", "Housing dari belanja", "$27.790/tahun — kategori terbesar", "BLS CES 2025")}
    ${kpi(fmtPct(h.savingRate), "Personal saving rate", "Okt 2026 · Sep: 3,6%", "BEA")}
    ${kpi(fmtPct(h.emergency400, 0), "Bisa bayar darurat $400", "12% tidak bisa bayar sama sekali", "Fed SHED 2025")}
    ${kpi("$" + h.householdDebt.toFixed(1).replace(".", ",") + " T", "Total utang rumah tangga", "Q3 2026 · 5,0% menunggak", "NY Fed")}
    ${kpi(fmtPct(h.povertyRate), "Tingkat kemiskinan", "Anak 13,4% — terendah sepanjang sejarah", "Census 2025", true)}
    ${kpi(fmtPct(h.mortgageRate30y, 2), "KPR 30 tahun fixed", "25 Nov 2026 · 15 thn: 6,54%", "Freddie Mac PMMS", true)}
    ${kpi(fmtPct(h.cardApr, 2), "Bunga kartu kredit", "Akun yang dikenai bunga · Agu 2026", "Fed G.19", true)}
  </section>

  <section class="card">
    <h2>Ke mana uang pergi — 6 kategori terbesar</h2>
    <p class="fine">BLS Consumer Expenditures 2025, ${perLabel()}. Housing + transportasi + makanan = <strong>63,4%</strong> pengeluaran.</p>
    ${top.map((c) => barRow(c.label, c.value, max, "", money(c.value) + " · " + pct1(c.share) + "%")).join("")}
    <p><a href="#/spending">Lihat tabel lengkap 14 kategori + sub-kategori →</a> · <a href="#/calculator">Hitung budgetmu (50/30/20) →</a></p>
  </section>

  <section class="card">
    <h2>Menurut penghasilan — jurang yang lebar</h2>
    <p>Kuintil terbawah membelanjakan <strong>209,3%</strong> dari pendapatannya ($37.935 dari $18.125); kuintil teratas hanya 55,7%. <a href="#/spending">Tabel kuintil lengkap 5 baris →</a></p>
    ${D.quintiles.map((q) => barRow(q.label, q.spending, 159512, q.income < q.spending ? "red" : "blue", fmt$(q.spending) + " / " + fmt$(q.income))).join("")}
  </section>

  <section class="card">
    <h2>Budget menurut umurmu — puncak belanja di 45–54 tahun</h2>
    <p>Rata-rata belanja rumah tangga 45–54 tahun <strong>$106.700/tahun</strong> — hampir dua kali lipat 75+ tahun ($58.000). Selisihnya <strong>~$49.000/tahun</strong> (hitungan turunan). Di usia 75+, perumahan makan <strong>39%</strong> belanja dan kesehatan <strong>14%</strong> — lebih besar dari transportasi. <a href="#/age">Tabel 7 kelompok umur + 4 generasi →</a> · <a href="#/calculator">Bandingkan dengan kelompok umurmu →</a></p>
    ${D.ageGroups.filter((g) => g.spending).map((g) => barRow(g.label, g.spending, 106700, g.spending >= 106700 ? "blue" : "", fmt$(g.spending))).join("")}
  </section>

  <section class="card">
    <h2>Sisi pemasukan: median $87.460 — tertinggi sejak 1967</h2>
    <p>Median pendapatan rumah tangga <strong>$87.460/tahun</strong> (+2,6% riil) — rekor sejak pencatatan 1967. Rata-rata $126.700, alias <strong>1,27× median</strong> (hitungan turunan). Sarjana+ $138.300 vs SMA saja $60.790 — premi pendidikan <strong>2,28×</strong>. Social Security naik <strong>3,6%</strong> (COLA 2027): pensiunan rata-rata $2.095 → <strong>$2.170/bulan</strong>. <a href="#/income">Pemasukan + COLA 2027 →</a></p>
  </section>

  <section class="card">
    <h2>Sewa vs beli: pasar perumahan membeku</h2>
    <p>Penjualan rumah existing <strong>3,75 juta/tahun</strong> — laju terendah sejak Agustus 2010 — sementara harga median <strong>$416.700</strong> tetap naik (+0,4% YoY, bulan ke-40 berturut-turut). Inventaris 1,59 juta unit = pasokan <strong>5,1 bulan</strong>. <a href="#/housing">Pasar perumahan + kalkulator sewa vs beli →</a></p>
  </section>

  <section class="card">
    <h2>Apakah orang Amerika menabung?</h2>
    <p>Personal saving rate <strong>4,1%</strong> (Okt 2026) — tabungan $1,00 triliun. Tapi <strong>59%</strong> dewasa mengalami ≥1 pengeluaran besar tak terduga setahun terakhir, <strong>49%</strong> dewasa di bawah 30 tahun tinggal dengan orang tua, dan hanya <strong>35%</strong> non-pensiunan yang merasa tabungan pensiunnya on track. <a href="#/savings">Tabungan &amp; hardship →</a> · <a href="#/prices">Harga bulan ini, per kategori →</a></p>
  </section>

  <section class="card">
    <h2>Utang: kredit masih mengalir, tunggakan naik</h2>
    <p>Total utang <strong>$19,105 triliun</strong> (Q3 2026). Originasi KPR baru <strong>$595 miliar</strong> dalam satu kuartal — sementara <strong>5,0%</strong> utang sudah menunggak dan arus kartu kredit ke delinquency serius <strong>6,87%/tahun</strong>. <a href="#/debt">Delinquency + kalkulator bunga →</a></p>
    <div class="grid3">
      <div class="stat"><div class="n">22,36%</div>Bunga kartu kredit (akun yang dikenai bunga, Agu 2026)</div>
      <div class="stat"><div class="n">11,90%</div>Bunga pinjaman pribadi 24 bulan — selisih 10,46 poin</div>
      <div class="stat"><div class="n">7,21%</div>KPR 30 tahun fixed (25 Nov 2026)</div>
    </div>
  </section>

  <section class="card">
    <h2>Siapa yang paling rentan</h2>
    <p>Kemiskinan <strong>10,2%</strong>; ambang keluarga 4 orang <strong>$32.970/tahun</strong> vs median pasca-pajak $76.060. Yang bisa bayar darurat $400 tunai: umur 18–29 hanya <strong>45%</strong> vs 60+ <strong>78%</strong>; tanpa ijazah SMA <strong>26%</strong> vs sarjana+ <strong>81%</strong>. <a href="#/vulnerable">Selengkapnya →</a></p>
  </section>

  <section class="card">
    <h2>Harga saat ini &amp; bantuan pangan</h2>
    <p>Inflasi PCE <strong>3,8% YoY</strong> (inti 3,3%) vs target Fed 2%; CPI Okt 2026 <strong>+0,4% MoM</strong>. SNAP menjangkau <strong>42,1 juta orang</strong> (12,3% populasi) dengan manfaat rata-rata <strong>$187,94/orang/bulan ≈ $6,26/hari</strong>. <a href="#/vulnerable">Bantuan pangan + kalkulator SNAP →</a></p>
  </section>`;
}

export function viewAge(D, st) {
  const known = D.ageGroups.filter((g) => g.spending);
  const max = Math.max(...known.map((g) => g.spending));
  return `
  <h1>Budget menurut umurmu</h1>
  <p>Belanja rata-rata mencapai puncak di <strong>45–54 tahun ($106.700/tahun)</strong>, lalu turun tajam setelah pensiun: 75+ tahun hanya $58.000. Jurang puncak vs tertua <strong>~$49.000/tahun</strong> (hitungan turunan). Angka per kelompok dari Investopedia yang mengutip BLS/FRED (<strong>SEKUNDER</strong>); kelompok 25–34 tahun tidak ditemukan di sumber yang dibaca — selnya dikosongkan, bukan ditebak.</p>
  <section class="card">
    <h2>Belanja rata-rata per kelompok umur (2025)</h2>
    ${D.ageGroups.map((g) => g.spending
      ? barRow(g.label, g.spending, max, g.spending === max ? "blue" : "", fmt$(g.spending) + " · " + g.note)
      : `<div class="bar-row"><span>${esc(g.label)}</span><div class="bar-track"><div class="bar-fill" style="width:1.5%"></div></div><span class="bar-val">data tidak tersedia</span></div>`).join("")}
    <p class="fine">BLS CES 2025, Tabel “age of reference person”, via Investopedia (sekunder). Puncak 45–54 thn +6,3% vs 2024 (~$100.000), sementara semua rumah tangga +4,3%.</p>
  </section>
  <section class="card">
    <h2>Pangsa belanja berubah drastis dengan umur</h2>
    <div class="grid3">
      <div class="stat"><div class="n">39%</div>Perumahan dari belanja, usia 75+ (25–34 thn: ~37%; shelter saja ~25% untuk 25–34 thn)</div>
      <div class="stat"><div class="n">14%</div>Kesehatan dari belanja, usia 75+ (di bawah 25 thn: ~3%) — di 75+, kesehatan lebih besar dari transportasi</div>
      <div class="stat"><div class="n">$18.000</div>Transportasi 45–54 thn/tahun → $12.000 (65–74 thn) → $7.500 (75+ thn)</div>
    </div>
    <p class="fine">Premi asuransi ≈ 2/3 belanja kesehatan usia 65+.</p>
  </section>
  <section class="card">
    <h2>Menurut generasi (2025)</h2>
    <div class="tablewrap"><table><thead><tr><th>Generasi</th><th class="num">Belanja/tahun</th><th class="num">Pendapatan/tahun</th></tr></thead>
    <tbody>${D.generations.map((g) => `<tr><td><strong>${esc(g.label)}</strong></td><td class="num">${fmt$(g.spending)}</td><td class="num">${g.income ? fmt$(g.income) : "—"}</td></tr>`).join("")}</tbody></table></div>
    <p class="fine">BLS via shoppingstatistics.com (sekunder). Gen X membelanjakan paling banyak ($100.602); Gen Z paling sedikit ($61.717) dengan pendapatan $72.916.</p>
    <p><a href="#/calculator">Bandingkan belanjamu dengan kelompok umurmu →</a></p>
  </section>`;
}

export function viewHousing(D, st) {
  const m = D.housingMarket;
  return `
  <h1>Sewa vs beli: pasar perumahan membeku</h1>
  <p>Penjualan rumah existing <strong>${m.salesSAAR.toFixed(2).replace(".", ",")} juta/tahun</strong> (−5,5% MoM; −8,8% YoY) — laju terendah sejak Agustus 2010 — sementara harga median <strong>${fmt$(m.medianPrice)}</strong> tetap naik ${fmtPct(m.medianPriceYoY, 1)} YoY dari ${fmt$(m.medianPricePrev)}, bulan ke-${m.monthsRising} berturut-turut naik. Penjualan jatuh, harga tidak jatuh: itulah kenapa sewa terasa mahal.</p>
  <section class="card">
    <h2>Pasar perumahan, Oktober 2026 (NAR, primer)</h2>
    <div class="grid3">
      <div class="stat"><div class="n">${fmt$(m.medianPrice)}</div>Harga median rumah existing (semua tipe), +0,4% YoY</div>
      <div class="stat"><div class="n">${m.salesSAAR.toFixed(2).replace(".", ",")} jt</div>Penjualan existing-home (SAAR) — terendah sejak Agu 2010</div>
      <div class="stat"><div class="n">${m.monthsSupply.toFixed(1).replace(".", ",")} bln</div>Pasokan inventaris (1,59 jt unit; Sep 4,7 bln; Okt 2025 4,4 bln)</div>
    </div>
    <div class="tablewrap"><table><thead><tr><th>Wilayah</th><th class="num">Harga median</th><th class="num">Perubahan YoY</th></tr></thead>
    <tbody>${m.regional.map((r) => `<tr><td><strong>${esc(r.label)}</strong></td><td class="num">${fmt$(r.value)}</td><td class="num">${esc(r.change)}</td></tr>`).join("")}</tbody></table></div>
    <p class="fine">Single-family median $421.900 (+0,4% YoY; penjualan 3,41 jt SAAR, −5,8% MoM); kondominium/ko-op $365.100 (+0,3% YoY). KPR 30 tahun fixed 7,21% (Freddie Mac PMMS, 25 Nov 2026).</p>
  </section>
  <section class="card">
    <h2>Berapa yang dibayar rumah tangga untuk tempat tinggal (CES 2025)</h2>
    <p>Shelter rata-rata <strong>$17.626/tahun</strong>. Di dalamnya: rumah milik $9.988 (+7,3%) dan sewa $6.272 (+10,8%, signifikan) — <strong>angka ini rata-rata SELURUH consumer unit, bukan rata-rata penyewa/pemilik saja</strong>. $6.272 BUKAN “rata-rata sewa yang dibayar penyewa”.</p>
    <p><a href="#/calculator">Kalkulator sewa vs beli — masukkan harga rumah &amp; sewamu →</a></p>
  </section>`;
}

export function viewIncome(D, st) {
  const c = D.cola;
  return `
  <h1>Sisi pemasukan: berapa penghasilan orang Amerika</h1>
  <p>Median pendapatan rumah tangga <strong>${fmt$(D.headline.medianIncome)}/tahun</strong> (+2,6% riil dari 2024, $85.210) — <strong>TERTINGGI sejak pencatatan 1967</strong> (Census, Figure 1 P60-289, primer). Rata-rata $126.700 — <strong>1,27× median</strong> (hitungan turunan): pendapatan sangat tinggi menarik rata-rata ke atas.</p>
  <section class="card">
    <h2>Median pendapatan menurut pendidikan kepala rumah tangga (25+ thn, 2025)</h2>
    ${D.incomeByEducation.map((e) => barRow(e.label, e.value, 138300, e.value >= 138300 ? "blue" : "", fmt$(e.value) + " · " + e.change)).join("")}
    <p><strong>Premi pendidikan:</strong> sarjana+ <strong>2,28×</strong> SMA saja ($138.300 ÷ $60.790) dan <strong>3,73×</strong> tanpa ijazah ($138.300 ÷ $37.090) — hitungan turunan. Pekerja penuh waktu sepanjang tahun: sarjana+ $92.170 vs SMA $51.480 (sekunder, Walnut mengutip Census).</p>
    <h3>Median pendapatan KELUARGA menurut gelar (sekunder, Fool mengutip Census)</h3>
    <div class="tablewrap"><table><thead><tr><th>Gelar tertinggi</th><th class="num">Median/tahun</th></tr></thead>
    <tbody>${D.incomeByDegreeFamily.map((e) => `<tr><td><strong>${esc(e.label)}</strong></td><td class="num">${fmt$(e.value)}</td></tr>`).join("")}</tbody></table></div>
  </section>
  <section class="card">
    <h2>Social Security COLA 2027: +3,6% (SSA, primer)</h2>
    <p>COLA 2027 <strong>${fmtPct(c.rate2027, 1)}</strong> (2026: 2,8%; 2025: 2,5%; terbesar sejak 8,7% di 2023), berlaku Januari 2027. Rata-rata manfaat pensiunan <strong>$2.095 → $2.170/bulan</strong> (+$75/bulan, +$900/tahun — turunan).</p>
    <div class="tablewrap"><table><thead><tr><th>Tipe rumah tangga</th><th class="num">2026/bulan</th><th class="num">Jan 2027/bulan</th><th class="num">Naik/bulan</th></tr></thead>
    <tbody>${c.benefits.map((b) => `<tr><td><strong>${esc(b.label)}</strong></td><td class="num">${fmt$(b.before)}</td><td class="num">${fmt$(b.after)}</td><td class="num">+${fmt$(b.after - b.before)}</td></tr>`).join("")}</tbody></table></div>
    <p>Batas penghasilan kena pajak (wage base) <strong>${fmt$(c.wageBase)}/tahun</strong> (2026: ${fmt$(c.wageBase2026)}). Earnings test: di bawah usia pensiun penuh ${fmt$(c.earningsTestUnderFRA)}/tahun (dari ${fmt$(c.earningsTestUnderFRA2026)}); tahun mencapai usia pensiun penuh ${fmt$(c.earningsTestFRAYear)}/tahun (dari ${fmt$(c.earningsTestFRAYear2026)}). Upah untuk 1 kuartal coverage: ${fmt$(c.quarterCoverage)} (dari ${fmt$(c.quarterCoverage2026)}).</p>
    <p class="fine">Manfaat maksimum di usia pensiun penuh: $4.188/bulan (dari $4.152) — sekunder (Fool). Premi Medicare Part B 2027: $209,40/bulan (naik $6,50 dari $202,90); deductible $292 (+$9) — sekunder (CMS via Fool). Kenaikan bersih rata-rata pensiunan setelah Part B: <strong>+$68,50/bulan</strong> ($75,00 − $6,50 — hitungan turunan).</p>
    <p><a href="#/calculator">Kalkulator COLA 2027 — masukkan manfaatmu sekarang →</a></p>
  </section>`;
}

export function viewSavings(D, st) {
  const s = D.savings;
  return `
  <h1>Apakah orang Amerika menabung?</h1>
  <p>Personal saving rate <strong>${fmtPct(s.rate, 1)}</strong> (Okt 2026) — tabungan <strong>$${s.amount.toFixed(2).replace(".", ",")} triliun</strong>. Pendapatan pribadi +0,7% MoM (+$201,8 miliar); disposable income +0,8% (+$200,5 miliar); DPI riil +0,5% MoM (BEA, primer, rilis 25 Nov 2026).</p>
  <section class="card">
    <h2>Jejak saving rate 2026</h2>
    ${s.trail.map((t) => barRow(t.label, t.value, 4.4, t.value === 4.1 ? "blue" : "", fmtPct(t.value, 1))).join("")}
    <p class="fine">Saving rate adalah aliran makro (tabungan ÷ disposable income nasional), bukan saldo tabungan rumah tangga.</p>
  </section>
  <section class="card">
    <h2>Hardship — Fed SHED 2025 (primer)</h2>
    ${s.hardship.map((x) => barRow(x.label, x.value, 59, x.value >= 50 ? "red" : "amber", x.value + "%" + (x.note ? " · " + x.note : ""))).join("")}
    <p>Hanya <strong>${s.retirementOnTrack}%</strong> dewasa non-pensiunan yang merasa tabungan pensiunnya “on track” (2024: sama; 2021: 40%). Menurut umur: ${s.onTrackByAge.map((x) => x.label + " " + x.value + "%").join(" · ")}. Menurut income: di bawah $25rb/tahun 7% vs $100rb+ 59%.</p>
    <p>${s.childcare.note}.</p>
    <p><a href="#/calculator">Kalkulator tabungan vs benchmark — bandingkan dengan saving rate nasional 4,1% →</a></p>
  </section>`;
}

export function viewPrices(D, st) {
  return `
  <h1>Harga bulan ini, per kategori</h1>
  <p>CPI-U Oktober 2026 <strong>+0,4% MoM</strong> (Sep +0,6%); indeks 337,511 (1982–84=100); CPI-W 331,147 (BLS, primer, rilis 10 Nov 2026). <strong>Perubahan 12-bulanan tidak tersedia untuk sebagian besar seri</strong> — BLS tidak mengumpulkan data Oktober 2025 (lapse in appropriations), jadi tidak ada pembanding 12 bulan. Pengecualian: kendaraan baru +0,7%; mobil bekas −3,3%.</p>
  <section class="card">
    <h2>CPI Oktober 2026 per kategori (% MoM, seasonally adjusted)</h2>
    <div class="tablewrap"><table><thead><tr><th>Kategori</th><th class="num">MoM</th><th>Rincian</th></tr></thead>
    <tbody>${D.cpiCategories.map((x) => `<tr><td><strong>${esc(x.label)}</strong></td><td class="num">${x.mom === null ? "—" : "+" + fmtPct(x.mom, 1)}</td><td>${esc(x.note)}</td></tr>`).join("")}</tbody></table></div>
    <p class="fine">CPI November 2026 baru rilis 10 Desember 2026 — di luar jangkauan ronde 3. Angka bensin 12-bulanan +37,4% di Tabel A rilis ini TIDAK dipakai (tidak konsisten dengan narasi rilis).</p>
    <p>Inflasi PCE (BEA): <strong>3,8% YoY</strong>, inti 3,3% — vs target Fed 2%. DPI riil +0,5% MoM; PCE +$63,8 miliar (+0,3%: barang +$11,8 jt, jasa +$52,1 jt).</p>
  </section>`;
}

export function viewSpending(D, st) {
  const cats = [...D.categories];
  const key = st.sortKey || "value", dir = st.sortDir || -1;
  cats.sort((a, b) => key === "label" ? a.label.localeCompare(b.label) * dir : (a[key] - b[key]) * dir);
  const sum = D.categories.reduce((s, c) => s + c.value, 0);
  const shareSum = D.categories.reduce((s, c) => s + c.share, 0);
  const rows = cats.map((c) => {
    const subRows = (c.subs || []).map((s) => {
      const inner = (s.subs || []).map((t) =>
        `<tr class="sub2" data-label="${esc(t.label.toLowerCase())}"><td>${esc(t.label)}</td><td class="num">${money(t.value)}</td><td class="num">—</td><td>${esc(t.change || "")}</td></tr>`).join("");
      return `<tr class="sub" data-label="${esc(s.label.toLowerCase())}"><td>${esc(s.label)}</td><td class="num">${money(s.value)}</td><td class="num">—</td><td>${esc(s.change || "")}</td></tr>` + inner;
    }).join("");
    return `<tr data-label="${esc(c.label.toLowerCase())}"><td><strong>${esc(c.label)}</strong>${c.note ? `<br><span class="fine">${esc(c.note)}</span>` : ""}</td><td class="num">${money(c.value)}</td><td class="num">${pct1(c.share)}%</td><td>${esc(c.change)}</td></tr>` + subRows;
  }).join("");
  return `
  <h1>Pengeluaran lengkap — 14 kategori BLS 2025</h1>
  <p>Total resmi <strong>${fmt$(D.totalOfficial)}/tahun (${fmt$(monthly(D.totalOfficial))}/bulan)</strong>. Klik header kolom untuk mengurutkan; ketik untuk mencari kategori. Jumlah komponen <strong>${fmt$(sum)}</strong> — selisih $1 dari total resmi karena pembulatan tiap komponen ke dolar terdekat (BLS); jumlah persentase ${pct1(shareSum)}% karena pembulatan satu desimal.</p>
  <div class="toolbar">
    <input type="text" id="spendFilter" placeholder="Cari kategori… (mis. makanan)" aria-label="Cari kategori">
    <button class="btn ghost" type="button" data-action="toggle-mode">Tampilkan ${st.mode === "annual" ? "per bulan (÷12)" : "per tahun"}</button>
    <button class="btn ghost" type="button" data-action="toggle-subs">Sembunyikan sub-kategori</button>
    <button class="btn ghost" type="button" data-action="dl-json">Unduh data (JSON)</button>
    <button class="btn ghost" type="button" data-action="dl-csv">Unduh data (CSV)</button>
  </div>
  <div class="tablewrap"><table id="spendTable">
    <thead><tr><th data-sort="label">Kategori ▾</th><th class="num" data-sort="value">Jumlah (${perLabel()}) ▾</th><th class="num" data-sort="share">Bagian ▾</th><th data-sort="change">Perubahan YoY</th></tr></thead>
    <tbody>${rows}
    <tr class="total"><td>TOTAL (resmi BLS)</td><td class="num">${money(D.totalOfficial)}</td><td class="num">100,0%</td><td>${esc(D.headline.totalChange)}</td></tr>
    </tbody></table></div>
  <p class="fine">Sumber: BLS, Consumer Expenditures 2025 (rilis 29 Okt 2026), Tabel 1 &amp; 2. “Signifikan” = signifikan secara statistik (95%) menurut BLS. Sub-kategori transportasi menjumlah $13.490 vs total kategori $13.492 (selisih $2, pembulatan BLS).</p>

  <section class="card" id="quintile">
    <h2>Menurut penghasilan — tabel kuintil lengkap (5 baris)</h2>
    <p>BLS CES 2025, Tabel 3. “% pendapatan yang dibelanjakan” = belanja ÷ pendapatan (hitungan turunan).</p>
    <div class="tablewrap"><table id="quintileTable">
      <thead><tr><th>Kuintil</th><th class="num">Pendapatan (${perLabel()})</th><th class="num">Belanja (${perLabel()})</th><th class="num">% pendapatan yang dibelanjakan</th><th>Catatan</th></tr></thead>
      <tbody>${D.quintiles.map((q) => `<tr data-qincome="${q.income}"><td><strong>${esc(q.label)}</strong></td><td class="num">${money(q.income)}</td><td class="num">${money(q.spending)}</td><td class="num">${ratio(q.spending, q.income)}%</td><td>${esc(q.note)}</td></tr>`).join("")}</tbody>
    </table></div>
    <label class="f" for="inQuintile">Geser pendapatanmu (tahunan) → sorot kuintil terdekat</label>
    <input type="range" id="inQuintile" min="15000" max="300000" step="1000" value="78584">
    <div id="outQuintile" aria-live="polite"></div>
    <p class="fine">Median pendapatan rumah tangga (Census): $87.460/tahun. Median pasca-pajak: $76.060/tahun — angka paling dekat dengan “uang yang benar-benar masuk” untuk aturan 50/30/20.</p>
  </section>`;
}

export function viewCalculator(D, st) {
  const h = D.headline;
  return `
  <h1>Kalkulator budget — 9 alat, semua jalan di browser</h1>
  <p>Semua hitungan memakai angka resmi di atas. Tidak ada data yang dikirim ke mana pun.</p>

  <section class="card">
    <h2>1 · Aturan 50/30/20 vs realita AS</h2>
    <p class="fine">Aturan praktis (rule of thumb) dari buku <em>All Your Worth</em> (Warren &amp; Tyagi, 2005) — <strong>bukan statistik resmi</strong>. Basis default = median pasca-pajak $76.060/tahun = $6.338/bulan.</p>
    <label class="f" for="in5030">Take-home pay bulanan ($)</label>
    <input type="number" id="in5030" value="6338" min="1" step="1">
    <div id="out5030" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>2 · Kalkulator dana darurat</h2>
    <label class="f" for="inEmerg">Pengeluaran bulananmu ($)</label>
    <input type="number" id="inEmerg" value="6825" min="1" step="1">
    <div id="outEmerg" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>3 · Kalkulator SNAP vs belanja makanan nyata</h2>
    <label class="f" for="inFamSize">Ukuran keluarga (orang)</label>
    <input type="number" id="inFamSize" value="4" min="1" max="12" step="1">
    <div id="outSnap" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>6 · Bandingkan dengan kelompok umurmu</h2>
    <p class="fine">Pembanding = belanja rata-rata kelompok umur (BLS CES 2025 via Investopedia, <strong>sekunder</strong>). Kelompok 25–34 tahun tidak ada datanya — kalkulator mengatakannya, bukan menebak.</p>
    <label class="f" for="inAge">Umurmu (tahun)</label>
    <input type="number" id="inAge" value="40" min="18" max="90" step="1">
    <label class="f" for="inAgeSpend">Total belanjamu setahun ($)</label>
    <input type="number" id="inAgeSpend" value="81905" min="1" step="100">
    <div id="outAge" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>7 · Sewa vs beli</h2>
    <p class="fine">Harga default = median NAR Okt 2026 ($416.700); rate default 7,21% (PMMS 25 Nov 2026). JANGAN pakai $6.272 CES sebagai “sewa rata-rata” — itu rata-rata seluruh consumer unit. Tanpa pajak properti, asuransi, dan PMI.</p>
    <label class="f" for="inBuyPrice">Harga rumah ($)</label>
    <input type="number" id="inBuyPrice" value="416700" min="1" step="1000">
    <label class="f" for="inBuyDown">Uang muka / DP (%)</label>
    <input type="number" id="inBuyDown" value="20" min="0" max="99" step="1">
    <label class="f" for="inBuyRate">Bunga KPR (% per tahun)</label>
    <input type="number" id="inBuyRate" value="7.21" min="0" step="0.01">
    <label class="f" for="inRent">Sewa bulanan yang kamu bayar / pertimbangkan ($)</label>
    <input type="number" id="inRent" value="1800" min="0" step="10">
    <div id="outRentBuy" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>8 · Kalkulator COLA 2027</h2>
    <p class="fine">COLA 2027 = +3,6% (SSA, primer). Opsional kurangi premi Medicare Part B 2027 $209,40/bulan (sekunder, CMS via Fool).</p>
    <label class="f" for="inColaBenefit">Manfaat Social Security bulananmu sekarang ($)</label>
    <input type="number" id="inColaBenefit" value="2095" min="0" step="1">
    <label class="f" for="inColaPartB">Kurangi premi Part B? (1 = ya, 0 = tidak)</label>
    <input type="number" id="inColaPartB" value="1" min="0" max="1" step="1">
    <div id="outCola" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>9 · Tabungan vs benchmark nasional</h2>
    <p class="fine">Benchmark = personal saving rate nasional 4,1% (BEA, Okt 2026). Target 10% dan 20% adalah patokan praktis, bukan angka resmi.</p>
    <label class="f" for="inSaveIncome">Pendapatan bulanan setelah pajak / DPI ($)</label>
    <input type="number" id="inSaveIncome" value="6338" min="1" step="1">
    <label class="f" for="inSaveActual">Yang benar-benar kamu tabung per bulan ($)</label>
    <input type="number" id="inSaveActual" value="260" min="0" step="1">
    <label class="f" for="inSaveSpend">Pengeluaran bulananmu ($) — untuk dana darurat</label>
    <input type="number" id="inSaveSpend" value="6825" min="1" step="1">
    <div id="outSave" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>Kenapa 50/30/20 sulit dipenuhi?</h2>
    <p>Rata-rata rumah tangga AS: housing $2.316/bulan saja sudah 36,6% dari median pasca-pajak $6.338/bulan. Tambah transportasi $1.124 dan makanan $886 — tiga kebutuhan ini sudah <strong>68,2%</strong> dari $6.338 (hitungan turunan). Itu sebabnya kalkulator di atas jujur menunjukkan kesenjangan, bukan pura-pura semua orang bisa 50%.</p>
    <p><a href="#/data">Lihat semua sumber &amp; catatan data →</a></p>
  </section>`;
}

export function viewDebt(D, st) {
  const d = D.debt, r = D.rates;
  return `
  <h1>Utang: dua sisi</h1>
  <p>Kredit masih mengalir deras — originasi KPR baru <strong>$595 miliar</strong> dalam satu kuartal — sementara <strong>${fmtPct(d.delinquency, 1)}</strong> total utang sudah menunggak (${esc(d.delinquencyChange)}). Total utang <strong>$${d.total.toFixed(3).replace(".", ",")} triliun</strong> (${esc(d.totalChange)}).</p>

  <section class="card" id="borrowing">
    <h2>Berapa biaya berutang — sekarang</h2>
    <div class="grid3">
      <div class="stat"><div class="n">${fmtPct(r.cardAprAssessed, 2)}</div>Bunga kartu kredit, akun yang dikenai bunga (Agu 2026, Fed G.19). Semua akun: ${fmtPct(r.cardAprAll, 2)}.</div>
      <div class="stat"><div class="n">${fmtPct(r.personalLoan, 2)}</div>Bunga pinjaman pribadi 24 bulan (Agu 2026). Selisih vs kartu: <strong>10,46 poin</strong> (hitungan turunan).</div>
      <div class="stat"><div class="n">${fmtPct(r.mortgage30y, 2)}</div>KPR 30 tahun fixed, 25 Nov 2026 (15 thn: ${fmtPct(r.mortgage15y, 2)}). Jejak Nov: ${r.mortgageTrail.map((t) => t.label + " " + fmtPct(t.value, 2)).join(" → ")}.</div>
    </div>
    <div class="callout red"><strong>Saldo kartu $5.000 setahun di 22,36% ≈ $1.118 bunga</strong> (bunga sederhana — hitungan turunan). Pinjaman pribadi $10.000/24 bulan di 11,90% ≈ $470/bulan, total bunga $1.286 (amortisasi standar, tanpa fee).</div>
  </section>

  <section class="card">
    <h2>Kalkulator biaya bunga kartu kredit</h2>
    <label class="f" for="inCardBal">Saldo kartu kredit ($)</label>
    <input type="number" id="inCardBal" value="5000" min="0" step="100">
    <label class="f" for="inCardApr">Bunga kartu (% per tahun)</label>
    <input type="number" id="inCardApr" value="22.36" min="0" step="0.01">
    <label class="f" for="inLoanApr">Bunga pinjaman pribadi pembanding (% per tahun)</label>
    <input type="number" id="inLoanApr" value="11.9" min="0" step="0.01">
    <div id="outCard" aria-live="polite"></div>
  </section>

  <section class="card">
    <h2>Kalkulator cicilan KPR</h2>
    <label class="f" for="inHomePrice">Harga rumah ($)</label>
    <input type="number" id="inHomePrice" value="400000" min="1" step="1000">
    <label class="f" for="inDownPct">Uang muka / DP (%)</label>
    <input type="number" id="inDownPct" value="20" min="0" max="99" step="1">
    <label class="f" for="inMortRate">Bunga KPR (% per tahun)</label>
    <input type="number" id="inMortRate" value="7.21" min="0" step="0.01">
    <label class="f" for="inMortYears">Tenor (tahun)</label>
    <input type="number" id="inMortYears" value="30" min="1" max="40" step="1">
    <div id="outMort" aria-live="polite"></div>
  </section>

  <section class="card" id="delinquency">
    <h2>Arus ke delinquency serius (90+ hari, tahunan)</h2>
    <p class="fine">NY Fed, Household Debt and Credit Q3 2026 — tabel “Flow into Serious Delinquency”. Definisi: saldo yang <em>baru</em> menunggak 90+ hari, tahunan.</p>
    <div class="tablewrap"><table>
      <thead><tr><th>Jenis utang</th><th class="num">Q3 2026</th><th class="num">Setahun lalu</th><th>Δ (poin)</th></tr></thead>
      <tbody>${d.flow.map((f) => {
        const delta = f.prev === null ? "—" : (f.value - f.prev >= 0 ? "+" : "") + (f.value - f.prev).toFixed(2).replace(".", ",");
        const cls = f.prev !== null && f.value > f.prev ? "red" : "";
        return `<tr><td><strong>${esc(f.label)}</strong></td><td class="num ${cls}">${pct1(f.value)}%</td><td class="num">${f.prev === null ? "—" : pct1(f.prev) + "%"}</td><td>${delta}</td></tr>`;
      }).join("")}</tbody>
    </table></div>
    <div class="callout"><strong>Student loan 14,26% → 7,72%:</strong> penurunan besar ini tercatat di tabel resmi NY Fed — tapi jangan ditafsirkan sebagai perbaikan permanen; periode ini mencakup dimulainya kembali penagihan/pelaporan pasca-jeda. <strong>KPR memburuk 1,28% → 1,60%.</strong></div>
    <p>Saldo kartu yang masuk delinquency serius per tahun pada laju 6,87% ≈ <strong>$88 miliar/tahun</strong> (6,87% × $1,285T — hitungan turunan).</p>
  </section>

  <section class="card">
    <h2>Saldo utang per produk (Q3 2026)</h2>
    ${barRow("KPR", d.mortgage, d.mortgage, "blue", "$13,374 T")}
    ${barRow("Kredit mobil", d.auto, d.mortgage, "", "$1,73 T")}
    ${barRow("Student loan", d.student, d.mortgage, "", "$1,66 T")}
    ${barRow("Kartu kredit", d.card, d.mortgage, "red", "$1,285 T")}
    ${barRow("Utang lain (kartu retail + consumer finance)", d.other, d.mortgage, "", "$0,575 T")}
    ${barRow("HELOC", d.heloc, d.mortgage, "amber", "$0,481 T")}
    <p>HELOC: saldo +$23 miliar — kenaikan terbesar sejak 2005; limit HELOC +$31 miliar. Limit kartu kredit naik $115 miliar ke <strong>$${D.debt.cardLimitTotal.toFixed(3).replace(".", ",")} triliun</strong>. Kredit revolving (G.19, <strong>Sep 2026</strong>): $${D.rates.revolving.toFixed(4).replace(".", ",")} triliun, <strong>+14,5% annual rate</strong> — laju tercepat sejak Nov 2023 (Agu −4,4%; Jul +2,4%). Berbeda dengan saldo kartu NY Fed $1,285T karena definisi (lihat catatan data). Bunga pinjaman mobil baru: 60 bulan 7,54%; 72 bulan 7,17% (survei bank Agu 2026).</p>
  </section>

  <section class="card" id="debt-age">
    <h2>Utang menurut umur (Q3 2026, SEKUNDER)</h2>
    <p class="fine">NY Fed via nextmentors.com (sekunder). Saldo terbesar di 40–49 tahun ($5,006T); arus ke delinquency serius tertinggi di 18–29 tahun (3,985%/tahun).</p>
    <div class="tablewrap"><table><thead><tr><th>Kelompok umur</th><th class="num">Saldo utang ($ triliun)</th><th class="num">Arus ke delinquency serius (%/tahun)</th></tr></thead>
    <tbody>${D.debt.debtByAge.map((row, i) => `<tr><td><strong>${esc(row.label)}</strong></td><td class="num">${row.value === null ? "data tidak tersedia" : "$" + row.value.toFixed(3).replace(".", ",") + " T"}</td><td class="num">${pct1(D.debt.delinqByAge[i].value)}%</td></tr>`).join("")}</tbody></table></div>
    <p>Semua umur: 2,601%/tahun. Originasi KPR Q3 2026 menurut umur: ${D.debt.originationsByAge.map((o) => o.label + " $" + o.value.toFixed(1).replace(".", ",") + " miliar").join(" · ")}.</p>
    <p class="fine">Stok delinquency (sekunder, TheStreet + Walnut, 2 sumber konsisten — Verifikator WAJIB cek laporan lengkap NY Fed sebelum jadi headline): utang menunggak ${fmtPct(D.debt.delinqStock.all, 2)} (tertinggi sejak Q1 2016); serius (90+ hari) ${fmtPct(D.debt.delinqStock.serious, 2)}; kartu 90+ hari ${fmtPct(D.debt.delinqStock.card90, 2)}; mobil 90+ hari ${fmtPct(D.debt.delinqStock.auto90, 2)} (rekor sejak 2003); KPR 90+ hari ${fmtPct(D.debt.delinqStock.mortgage90, 2)}; utilisasi kartu ${fmtPct(D.debt.delinqStock.cardUtilization, 2)} (terendah sejak Q2 2023). Turunan: saldo kartu 90+ hari ≈ $166 miliar; total utang menunggak ≈ $948 miliar.</p>
  </section>`;
}

export function viewVulnerable(D, st) {
  const p = D.poverty, f = D.pay400, s = D.snap;
  return `
  <h1>Siapa yang paling rentan</h1>
  <p>Kemiskinan resmi <strong>${fmtPct(p.rate, 1)}</strong> (${esc(p.rateChange)}); kemiskinan anak <strong>${fmtPct(p.child, 1)}</strong> — ${esc(p.childNote)}. Supplemental Poverty Measure ${fmtPct(p.spm, 1)}. Ambang kemiskinan keluarga 4 orang: <strong>${fmt$(p.threshold4)}/tahun</strong> vs median pasca-pajak $76.060. Indeks Gini <strong>${String(p.gini).replace(".", ",")}</strong> (tidak berubah signifikan). Tanpa asuransi kesehatan sepanjang tahun: <strong>${fmtPct(p.uninsured, 1)}</strong> (${esc(p.uninsuredPeople)}). Ujung distribusi: pendapatan 10% teratas ${esc(p.top10)}; 10% terbawah ${esc(p.bottom10)}.</p>

  <section class="card">
    <h2>Median pendapatan menurut ras (2025)</h2>
    ${D.medianByRace.map((r) => barRow(r.label, r.value, 126300, r.value < 80000 ? "red" : "", fmt$(r.value) + " · " + r.change)).join("")}
    <p class="fine">Asia $126.300 dari presentasi Census; lainnya disilangkan dari 2 sumber sekunder yang mengutip rilis Census (lihat catatan data).</p>
  </section>

  <section class="card">
    <h2>Darurat $400: bagaimana orang membayarnya</h2>
    <p class="fine">Federal Reserve, SHED 2025. Cara-cara di bawah menjumlah 100%; terpisah dari itu, <strong>${f.cannotPay}% tidak bisa bayar sama sekali</strong>.</p>
    ${f.methods.map((m) => barRow(m.label, m.value, 63, m.value === 63 ? "blue" : "", m.value + "%")).join("")}
    <div class="callout red"><strong>${f.cannotPay}% dewasa tidak bisa membayar $400 dengan cara apa pun</strong> (turun sedikit dari 13% di 2024). Hanya <strong>${f.emergency5000}%</strong> bisa menutup darurat $5.000+ hanya dari tabungan (62% tidak bisa). Meski begitu, <strong>${f.doingOkay}%</strong> dewasa merasa “doing okay / living comfortably”.</div>
  </section>

  <section class="card">
    <h2>Jurang umur, pendidikan, dan ras</h2>
    <h3>Bisa bayar $400 tunai, menurut umur</h3>
    ${f.byAgeCash.map((x) => barRow(x.label, x.value, 78, x.value < 60 ? "amber" : "blue", x.value + "%")).join("")}
    <h3>Punya dana darurat 3 bulan, menurut umur</h3>
    ${f.byAgeFund3mo.map((x) => barRow(x.label, x.value, 71, x.value < 50 ? "amber" : "blue", x.value + "%")).join("")}
    <h3>Bisa bayar $400 tunai, menurut pendidikan</h3>
    ${f.byEduCash.map((x) => barRow(x.label, x.value, 81, x.value < 50 ? "red" : "blue", x.value + "%")).join("")}
    <h3>Bisa bayar $400 tunai, menurut ras</h3>
    ${f.byRaceCash.map((x) => barRow(x.label, x.value, 77, x.value < 50 ? "red" : "blue", x.value + "%")).join("")}
  </section>

  <section class="card">
    <h2>Harga saat ini &amp; bantuan pangan</h2>
    <div class="grid3">
      <div class="stat"><div class="n">${fmtPct(D.prices.pce, 1)}</div>Inflasi PCE YoY, Okt 2026 (inti ${fmtPct(D.prices.pceCore, 1)}; target Fed 2%). ${esc(D.prices.pceNote)}</div>
      <div class="stat"><div class="n">+${fmtPct(D.prices.cpiMom, 1)}</div>CPI-U Okt 2026 MoM (Sep +${fmtPct(D.prices.cpiPrevMom, 1)}). ${esc(D.prices.cpiNote)}</div>
      <div class="stat"><div class="n">${fmtPct(D.headline.savingRate, 1)}</div>Personal saving rate, Okt 2026 (tabungan $1,00 triliun). Aliran makro — bukan saldo tabungan.</div>
    </div>
    <h3>SNAP — ketahanan pangan (USDA ERS, FY2025)</h3>
    <p><strong>${s.participants.toFixed(1).replace(".", ",")} juta orang/bulan</strong> (${pct1(s.participantsShare)}% populasi — satu dari delapan orang AS); belanja federal <strong>$${s.spending.toFixed(1).replace(".", ",")} miliar</strong>; manfaat rata-rata <strong>$${s.benefit.toFixed(2).replace(".", ",")}/orang/bulan ≈ $${s.benefitPerDay.toFixed(2).replace(".", ",")}/hari</strong> (hitungan turunan). Total belanja bantuan pangan USDA $${s.totalAssistance.toFixed(1).replace(".", ",")} miliar; WIC ${s.wic.toFixed(1).replace(".", ",")} juta peserta/bulan; gizi anak $${s.childNutrition.toFixed(1).replace(".", ",")} miliar.</p>
    <p>Bandungkan: belanja makanan rata-rata CES $${s.cesFoodMonthly}/bulan per consumer unit (≈ $${s.cesFoodPerDay.toFixed(2)}/hari). <a href="#/calculator">Kalkulator SNAP vs belanja nyata →</a></p>
    <p class="fine">Thrifty Food Plan = biaya belanja keluarga 4 orang (2 dewasa 20–50 thn + 2 anak 6–8 &amp; 9–11 thn); biaya TFP bulan Juni = manfaat SNAP maksimum keluarga 4 orang Okt–Sep berikutnya. TFP <strong>$1.023,20/bulan (Juni 2026)</strong> — naik 2,9% dari $994 (Juni 2025, yang dipakai ronde 2). Tier lain (Mei 2026): low-cost $1.122; moderate $1.387; liberal $1.675. Per orang/bulan (Juni 2026): pria 20–50 $318,50; wanita 20–50 $253,40; anak 6–8 $209,40; anak 9–11 $241,90.</p>
  </section>

  <section class="card">
    <h2>Biaya kesehatan yang tidak terlihat di CES (KFF 2025, primer)</h2>
    <p>Belanja kesehatan CES hanya <strong>$6.470/tahun</strong> — tapi premi kesehatan keluarga rata-rata <strong>$26.993/tahun</strong> (≈ 4,2× belanja kesehatan CES — hitungan turunan). Kenapa? Premi yang dibayar pemberi kerja <strong>tidak masuk</strong> belanja rumah tangga CES.</p>
    <div class="grid3">
      <div class="stat"><div class="n">$26.993</div>Premi tahunan rata-rata, keluarga (+6% YoY); single $9.325 (+5%)</div>
      <div class="stat"><div class="n">$6.850</div>Iuran pekerja, keluarga/tahun ($571/bulan); single $1.440/tahun ($120/bulan)</div>
      <div class="stat"><div class="n">$1.886</div>Deductible rata-rata, single (plan dengan deductible)</div>
    </div>
    <p>Pemberi kerja membayar $20.143 (keluarga) / $7.885 (single) per tahun. Perusahaan kecil (10–199 pekerja) vs besar (200+): premi keluarga $26.054 vs $27.280 — tapi iuran pekerja keluarga $8.889 vs $6.227 (pekerja perusahaan kecil membayar 36% vs 23% dari premi).</p>
    <p class="fine">Sumber: KFF 2025 Employer Health Benefits Survey (primer).</p>
  </section>

  <section class="card">
    <h2>Pensiun: siapa yang punya, siapa yang tidak (Fed SHED 2025 + SCF 2025)</h2>
    <p><strong>61%</strong> dewasa punya tax-preferred retirement account (401(k)/IRA); 29% punya defined benefit pension; 67% punya salah satunya. Hanya <strong>35%</strong> dewasa non-pensiunan yang merasa tabungan pensiunnya on track.</p>
    <div class="tablewrap"><table><thead><tr><th>Kelompok umur</th><th class="num">Punya akun pensiun</th><th class="num">Punya pensiun defined benefit</th><th class="num">Punya salah satu</th></tr></thead>
    <tbody>${D.retirement.byAge.map((r) => `<tr><td><strong>${esc(r.label)}</strong></td><td class="num">${r.account}%</td><td class="num">${r.pension}%</td><td class="num">${r.either}%</td></tr>`).join("")}</tbody></table></div>
    <p>SCF 2025 (rilis Okt 2026): 54,9% keluarga punya retirement account, median <strong>$106.000</strong> (di antara yang punya). Median menurut umur (SEKUNDER — binarydecimal mengutip Tabel 6 SCF): ${D.retirement.scfMedianByAge.map((x) => x.label + " " + fmt$(x.value)).join(" · ")}. Tanpa akun sama sekali: ${D.retirement.scfNoAccount.map((x) => x.label + " " + x.value + "%").join(" · ")}.</p>
  </section>

  <section class="card">
    <h2>Biaya penitipan anak (Census CPS ASEC 2025, primer)</h2>
    <p><strong>23,9%</strong> rumah tangga dengan anak ≤13 tahun membayar penitipan anak (7,3 juta dari 30,4 juta rumah tangga); rata-rata yang membayar <strong>$10.520/tahun</strong> (5,6% dari pendapatan). Anak termuda di bawah 6 tahun: 33,4% membayar, rata-rata <strong>$12.600/tahun</strong>; anak 6–13 tahun: $5.900/tahun.</p>
    <p>Menurut kemiskinan: di atas 400% garis kemiskinan 33,4% membayar ($13.400/tahun); di bawah garis kemiskinan 11,5% membayar ($4.200/tahun). Harga rata-rata nasional 2025 menurut Child Care Aware: $13.184/tahun (SEKUNDER); infant center care ~$15.636 (sekunder).</p>
    <p class="fine">Sumber: Census Bureau, Working Paper SEHSD FY 2026-08 (primer).</p>
  </section>`;
}

export function viewData(D, st) {
  return `
  <h1>Sumber &amp; data — semua angka, semua sumber</h1>
  <p>Data per <strong>${esc(D.updated)}</strong>. ${D.derived.length} hitungan turunan diberi label jelas — bukan angka resmi.</p>
  ${toolbar()}
  <section class="card">
    <h2>Hitungan turunan (berlabel, bukan angka resmi)</h2>
    <div class="tablewrap"><table><thead><tr><th>Hitungan</th><th class="num">Nilai</th><th>Catatan</th></tr></thead>
    <tbody>${D.derived.map((x) => `<tr><td>${esc(x.label)}</td><td class="num"><strong>${typeof x.value === "number" ? x.value.toLocaleString("en-US") : esc(x.value)}</strong> ${esc(x.unit)}</td><td>${esc(x.note)}</td></tr>`).join("")}</tbody></table></div>
  </section>
  <section class="card">
    <h2>Sumber primer</h2>
    <ul class="notes">${D.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul>
    <p class="fine">Tautan di atas adalah sumbernya; site ini tidak memuat apa pun dari internet saat dibuka (0 request eksternal) — semua angka sudah inline di data.js.</p>
  </section>
  <section class="card">
    <h2>Catatan data — dibaca jujur</h2>
    <ol class="notes">${D.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ol>
  </section>`;
}
