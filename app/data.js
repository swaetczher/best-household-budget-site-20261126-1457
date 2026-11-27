// Data: The American Household Budget — ronde 2.
// Semua angka dari sumber primer pemerintah AS (BLS, Census, BEA, Federal
// Reserve, NY Fed, USDA, Freddie Mac). Tanggal akses: 27 November 2026.
// Angka "per bulan" = tahunan / 12 (hitungan turunan, diberi label).
// Hitungan turunan lain diberi label "hitungan turunan" di tampilannya.
export const DATA = {
  updated: "27 November 2026",
  title: "The American Household Budget",
  subtitle: "Anggaran rumah tangga Amerika Serikat dalam angka — dari data resmi pemerintah AS, bukan tebakan.",
  badges: ["CPI Okt 2026", "BEA Okt 2026", "PMMS 25 Nov 2026", "NY Fed Q3 2026"],

  headline: {
    totalSpending: 81905, totalSpendingMonthly: 6825, totalChange: "+4,3% dari 2024 ($78.527, direvisi)",
    avgIncome: 110847, medianIncome: 87460, medianAfterTax: 76060, medianAfterTaxMonthly: 6338,
    savingRate: 4.1, emergency400: 63, emergency3mo: 55, householdDebt: 19.105,
    povertyRate: 10.2, mortgageRate30y: 7.21, cardApr: 22.36, consumerUnits: 137994000,
  },

  // 14 kategori BLS CES 2025. Jumlah komponen $81.904 — selisih $1 dari total
  // resmi $81.905 karena pembulatan tiap komponen ke dolar terdekat (BLS).
  categories: [
    { id: "housing", label: "Housing (perumahan)", value: 27790, share: 33.9, change: "+5,8% YoY (signifikan)",
      note: "Kategori terbesar; didorong shelter +8,0%.",
      subs: [
        { label: "Shelter (tempat tinggal)", value: 17626, change: "sewa $6.272 (+10,8%); rumah milik $9.988",
          subs: [
            { label: "Rumah milik (owned dwellings)", value: 9988, change: "+7,3%" },
            { label: "Sewa (rented dwellings)", value: 6272, change: "+10,8% (signifikan)" },
            { label: "Penginapan lain (other lodging)", value: 1366, change: "+1,4%" },
          ] },
        { label: "Utilitas / bahan bakar / layanan publik", value: 4931, change: "+4,1% (signifikan)" },
        { label: "Operasional rumah tangga", value: 2034, change: "+5,9%" },
        { label: "Perlengkapan rumah tangga", value: 844, change: "−3,8%" },
        { label: "Furnitur & peralatan rumah", value: 2355, change: "−2,4%" },
      ] },
    { id: "transportation", label: "Transportasi", value: 13492, share: 16.5, change: "+1,3% (tidak signifikan)",
      note: "Bensin turun karena harga turun, bukan pemakaian turun.",
      subs: [
        { label: "Pembelian kendaraan", value: 5023, change: "−5,9%" },
        { label: "Bensin & oli", value: 2503, change: "−5,4% (signifikan)" },
        { label: "Biaya kendaraan lain (asuransi, reparasi, bunga pinjaman)", value: 4765, change: "+13,3% (signifikan)" },
        { label: "Transportasi publik / lain", value: 1199, change: "" },
      ] },
    { id: "food", label: "Makanan", value: 10633, share: 13.0, change: "+4,6% (signifikan)",
      note: "Didorong daging/unggas/ikan/telur +11,7%. Rasio di rumah : di luar ≈ 61 : 39.",
      subs: [
        { label: "Makanan di rumah", value: 6491, change: "$541/bulan",
          subs: [
            { label: "Daging / unggas / ikan / telur", value: 1579, change: "+11,7% (signifikan)" },
            { label: "Serealia & roti", value: 741, change: "−4,9%" },
            { label: "Produk susu", value: 644, change: "+2,1%" },
            { label: "Buah & sayur", value: 988, change: "+3,7%" },
            { label: "Makanan lain di rumah", value: 2539, change: "+3,8%" },
          ] },
        { label: "Makanan di luar rumah", value: 4142, change: "$345/bulan" },
      ] },
    { id: "insurance_pensions", label: "Asuransi pribadi + pensiun", value: 10175, share: 12.4, change: "+3,9%",
      note: "Kategori ke-4 terbesar; sebagian besar iuran pensiun / Jamsostek (payroll).", subs: [] },
    { id: "healthcare", label: "Kesehatan", value: 6470, share: 7.9, change: "+4,4%",
      note: "Asuransi kesehatan $4.310 (+6,3%, signifikan).",
      subs: [
        { label: "Asuransi kesehatan", value: 4310, change: "+6,3% (signifikan)" },
        { label: "Layanan medis", value: 1260, change: "" },
        { label: "Obat-obatan", value: 672, change: "" },
        { label: "Perlengkapan medis", value: 228, change: "" },
      ] },
    { id: "entertainment", label: "Hiburan", value: 4084, share: 5.0, change: "+13,2% YoY — kenaikan % terbesar", note: "Rebound belanja hiburan.", subs: [] },
    { id: "cash_contributions", label: "Kontribusi tunai", value: 2237, share: 2.7, change: "−2,4%", note: "", subs: [] },
    { id: "apparel", label: "Pakaian & jasa pakaian", value: 2010, share: 2.5, change: "+0,4%", note: "", subs: [] },
    { id: "education", label: "Pendidikan", value: 1583, share: 1.9, change: "+0,9%", note: "", subs: [] },
    { id: "miscellaneous", label: "Lain-lain", value: 1335, share: 1.6, change: "+10,3%", note: "", subs: [] },
    { id: "personal_care", label: "Perawatan pribadi", value: 986, share: 1.2, change: "+0,8%", note: "", subs: [] },
    { id: "alcohol", label: "Minuman beralkohol", value: 630, share: 0.8, change: "−2,0%", note: "", subs: [] },
    { id: "tobacco", label: "Tembakau", value: 365, share: 0.4, change: "+3,7%", note: "", subs: [] },
    { id: "reading", label: "Bacaan", value: 114, share: 0.1, change: "−8,8%", note: "", subs: [] },
  ],
  totalOfficial: 81905,

  quintiles: [
    { label: "Kuintil 1 — 20% terbawah", income: 18125, spending: 37935, note: "Ditutup dari tabungan / utang / bantuan — bukan kesalahan hitung." },
    { label: "Kuintil 2", income: 46080, spending: 51405, note: "" },
    { label: "Kuintil 3 — tengah", income: 78584, spending: 68983, note: "" },
    { label: "Kuintil 4", income: 126349, spending: 92250, note: "" },
    { label: "Kuintil 5 — 20% teratas", income: 286188, spending: 159512, note: "" },
  ],

  medianByRace: [
    { label: "Asia", value: 126300, change: "tertinggi dari semua kelompok" },
    { label: "Kulit putih (non-Hispanik)", value: 91930, change: "+3,0% YoY" },
    { label: "Hispanik", value: 73260, change: "tidak berubah signifikan" },
    { label: "Kulit hitam", value: 59980, change: "+4,8% YoY — kenaikan tercepat" },
  ],

  poverty: {
    rate: 10.2, rateChange: "−0,5 poin dari 2024", child: 13.4, childNote: "terendah sepanjang sejarah pencatatan",
    spm: 13.1, threshold4: 32970, gini: 0.49, uninsured: 7.9, uninsuredPeople: "26,7 juta orang",
    top10: "+1,7% riil", bottom10: "praktis datar",
  },

  pay400: {
    methods: [
      { label: "Tunai / setara tunai", value: 63 },
      { label: "Kartu kredit, dicicil", value: 15 },
      { label: "Pinjam teman / keluarga", value: 10 },
      { label: "Jual barang", value: 7 },
      { label: "Pinjaman bank / koperasi", value: 3 },
      { label: "Payday loan / overdraft", value: 2 },
    ],
    cannotPay: 12,
    byAgeCash: [ { label: "18–29 thn", value: 45 }, { label: "30–44 thn", value: 57 }, { label: "45–59 thn", value: 66 }, { label: "60+ thn", value: 78 } ],
    byAgeFund3mo: [ { label: "18–29 thn", value: 37 }, { label: "30–44 thn", value: 49 }, { label: "45–59 thn", value: 55 }, { label: "60+ thn", value: 71 } ],
    byEduCash: [ { label: "Tanpa ijazah SMA", value: 26 }, { label: "Lulusan SMA", value: 51 }, { label: "Sebagian kuliah", value: 59 }, { label: "Sarjana+", value: 81 } ],
    byRaceCash: [ { label: "Asia", value: 77 }, { label: "Kulit putih", value: 73 }, { label: "Hispanik", value: 46 }, { label: "Kulit hitam", value: 40 } ],
    emergency5000: 38, doingOkay: 73,
  },

  debt: {
    total: 19.105, totalChange: "+$334 miliar (+1,8%) dalam kuartal — rekor nominal",
    mortgage: 13.374, heloc: 0.481, auto: 1.73, student: 1.66, card: 1.285, other: 0.575,
    delinquency: 5.0, delinquencyChange: "+0,3 poin dari Q2 2026",
    originations: { mortgage: 595, auto: 208, cardLimitUp: 115, helocJump: 23, helocLimitUp: 31 },
    flow: [
      { label: "Semua utang", value: 2.64, prev: 3.03 },
      { label: "KPR", value: 1.60, prev: 1.28 },
      { label: "HELOC", value: 1.17, prev: 1.27 },
      { label: "Student loan", value: 7.72, prev: 14.26 },
      { label: "Kredit mobil", value: 3.02, prev: 2.99 },
      { label: "Kartu kredit", value: 6.87, prev: 7.05 },
      { label: "Lain-lain", value: 5.13, prev: null },
    ],
  },

  rates: {
    cardAprAssessed: 22.36, cardAprAll: 21.19, personalLoan: 11.90, revolving: 1.352,
    mortgage30y: 7.21, mortgage15y: 6.54,
    mortgageTrail: [ { label: "5 Nov", value: 7.18 }, { label: "12 Nov", value: 7.11 }, { label: "19 Nov", value: 7.28 }, { label: "25 Nov", value: 7.21 } ],
  },

  prices: {
    pce: 3.8, pceCore: 3.3, pceNote: "DPI riil +0,5% MoM; PCE +$63,8 miliar (+0,3%: barang +$11,8 jt, jasa +$52,1 jt)",
    cpiMom: 0.4, cpiPrevMom: 0.6, cpiNote: "Shelter +0,3% (>30% kenaikan bulanan); makanan +0,5% (di rumah +0,4%, di luar +0,5%); energi +0,7% (setelah +5,2% Sep); inti +0,3%. CPI 12-bulanan Okt 2026 tidak diterbitkan BLS (tidak ada pengumpulan data Okt 2025).",
  },

  snap: {
    participants: 42.1, participantsShare: 12.3, spending: 101.7, benefit: 187.94, benefitPerDay: 6.26,
    totalAssistance: 147.9, wic: 6.9, childNutrition: 32.5, cesFoodMonthly: 886, cesFoodPerDay: 29.53,
  },

  thriftyFoodPlan: 994,

  derived: [
    { id: "card_interest_5000", label: "Bunga setahun saldo kartu $5.000 di 22,36% (bunga sederhana)", value: 1118, unit: "$/tahun", note: "hitungan turunan, bukan angka resmi" },
    { id: "personal_loan_10000", label: "Pinjaman pribadi $10.000/24 bln di 11,90%: cicilan $470/bulan, total bunga $1.286", value: 470, unit: "$/bulan", note: "amortisasi standar, tanpa fee — hitungan turunan" },
    { id: "card_delinq_flow_usd", label: "Saldo kartu yang masuk delinquency serius per tahun pada laju 6,87%", value: 88, unit: "$ miliar/tahun", note: "6,87% × $1,285T — hitungan turunan" },
    { id: "snap_per_day", label: "Manfaat SNAP per orang per hari", value: 6.26, unit: "$/hari", note: "$187,94 / 30 — hitungan turunan" },
    { id: "apr_gap", label: "Selisih bunga kartu kredit vs pinjaman pribadi", value: 10.46, unit: "poin persentase", note: "22,36 − 11,90 — hitungan turunan" },
    { id: "big3_share", label: "Housing + transportasi + makanan dari total pengeluaran", value: 63.4, unit: "%", note: "33,9 + 16,5 + 13,0 — hitungan turunan" },
  ],

  sources: [
    { label: "BLS — Consumer Expenditures 2025 (rilis 29 Okt 2026)", url: "https://www.bls.gov/news.release/cesan.nr0.htm" },
    { label: "BLS — CPI News Release Okt 2026 (USDL-26-1685, 10 Nov 2026)", url: "https://www.bls.gov/news.release/archives/cpi_11102026.htm" },
    { label: "U.S. Census Bureau — Income, Poverty and Health Insurance Coverage: 2025 (15 Sep 2026)", url: "https://www.census.gov/newsroom/press-releases/2026/income-poverty-health-insurance-coverage.html" },
    { label: "BEA — Personal Income and Outlays Okt 2026 (25 Nov 2026)", url: "https://bea.gov/news/2026/personal-income-and-outlays-october-2026" },
    { label: "Federal Reserve — SHED 2025 (laporan + tabel visualisasi)", url: "https://www.federalreserve.gov/consumerscommunities/sheddataviz/unexpectedexpenses-table.html" },
    { label: "Federal Reserve — G.19 Consumer Credit (rilis 7 Okt 2026)", url: "https://www.federalreserve.gov/releases/g19/current/" },
    { label: "NY Fed — Household Debt and Credit Q3 2026 (10 Nov 2026)", url: "https://www.newyorkfed.org/newsevents/news/research/2026/20261110" },
    { label: "Freddie Mac — Primary Mortgage Market Survey (25 Nov 2026)", url: "https://www.freddiemac.com/pmms/pmms_archives" },
    { label: "USDA ERS — Food and Nutrition Assistance Landscape FY2025 (EIB-304)", url: "https://www.ers.usda.gov/topics/food-nutrition-assistance/supplemental-nutrition-assistance-program-snap/key-statistics-and-research" },
    { label: "FRED — TERMCBCCINTNS (bunga kartu kredit, akun yang dikenai bunga)", url: "https://fred.stlouisfed.org/series/TERMCBCCINTNS" },
    { label: "FRED — TERMCBPER24NS (bunga pinjaman pribadi 24 bulan)", url: "https://fred.stlouisfed.org/series/TERMCBPER24NS" },
  ],

  notes: [
    "Rata-rata BUKAN median: pendapatan rata-rata $110.847 vs median $87.460 — selisih $23.387 karena pendapatan sangat tinggi menarik rata-rata ke atas.",
    "Lubang koleksi CES Okt–Nov 2025: akibat lapse in federal appropriations, BLS memakai penyesuaian bobot untuk dua bulan itu.",
    "Total 2024 direvisi: $78.527 (bukan $78.535 di rilis lama) — dipakai untuk YoY +4,3%.",
    "Jumlah komponen tabel pengeluaran $81.904 vs total resmi $81.905: selisih $1 karena pembulatan tiap komponen ke dolar terdekat (BLS). Persentase dihitung dari total resmi $81.905; jumlah persentase 99,9% karena pembulatan satu desimal.",
    "Sub-kategori transportasi menjumlah $13.490 vs total kategori $13.492 (selisih $2, pembulatan BLS).",
    "Consumer unit BLS ≠ household Census secara persis — jangan dicampur tanpa penjelasan.",
    "Personal saving rate 4,1% adalah aliran makro (tabungan ÷ disposable income nasional), bukan saldo tabungan rumah tangga.",
    "Aturan 50/30/20 adalah patokan praktis dari buku All Your Worth (Warren & Tyagi, 2005), BUKAN statistik resmi.",
    "PMMS Freddie Mac = rata-rata mingguan untuk peminjam kredit sangat baik + DP 20%, pinjaman conforming — bukan rate yang dibayar kebanyakan orang.",
    "G.19 revolving $1,352T ≠ saldo kartu NY Fed $1,285T: G.19 mengukur dari sisi pemberi pinjaman (termasuk jalur kredit non-kartu), NY Fed dari sisi laporan kredit konsumen.",
    "Student loan 14,26% → 7,72%: penurunan tercatat di tabel resmi NY Fed, tapi jangan ditafsirkan sebagai perbaikan permanen — periode ini mencakup dimulainya kembali penagihan/pelaporan pasca-jeda.",
    "CPI 12-bulanan Okt 2026 tidak tersedia: BLS tidak mengumpulkan data Okt 2025, sehingga tidak bisa menerbitkan perubahan 12 bulan.",
    "Angka median per ras: Asia $126.300 dari presentasi Census; Kulit putih / Hispanik / Kulit hitam disilangkan dari 2 sumber sekunder yang mengutip rilis Census.",
    "SNAP FY2025 memakai angka USDA ERS (42,1 jt peserta, $187,94/orang); tabel FNA/FNS memakai definisi berbeda ($188,26/orang, total biaya $102,5 miliar incl. admin) — jangan dicampur.",
    "Thrifty Food Plan $994/bulan = maks. alokasi SNAP FY2026 (keluarga 4 orang); reevaluasi TFP 2026 dijadwalkan selesai 31 Des 2026 dan bisa berubah.",
    "Angka resmi pemerintah AS, domain publik. Bukan nasihat keuangan.",
  ],
};
