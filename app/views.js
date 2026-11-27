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
    <p class="kicker">Data per ${esc(D.updated)} · 63 angka resmi · 0 request eksternal</p>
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
  <h1>Kalkulator budget — 5 alat, semua jalan di browser</h1>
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
    <p>HELOC: saldo +$23 miliar — kenaikan terbesar sejak 2005; limit HELOC +$31 miliar. Limit kartu kredit naik $115 miliar ke $5,674 triliun. Kredit revolving (G.19, Agu 2026): $1,352 triliun — berbeda dengan saldo kartu NY Fed $1,285T karena definisi (lihat catatan data).</p>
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
    <p class="fine">Thrifty Food Plan = biaya belanja keluarga 4 orang (2 dewasa 20–50 thn + 2 anak 6–8 &amp; 9–11 thn); biaya TFP bulan Juni = manfaat SNAP maksimum keluarga 4 orang Okt–Sep berikutnya. TFP $994/bulan = maks. alokasi SNAP FY2026.</p>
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
