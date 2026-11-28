// Data: The American Household Budget — ronde 3.
// Semua angka dari sumber primer pemerintah AS (BLS, Census, BEA, Federal
// Reserve, NY Fed, USDA, Freddie Mac, SSA, NAR) + sekunder berlabel
// (Investopedia, KFF, Fool, TheStreet). Tanggal akses: 28 November 2026.
// Angka "per bulan" = tahunan / 12 (hitungan turunan, diberi label).
// Hitungan turunan lain diberi label "hitungan turunan" di tampilannya.
export const DATA = {
  updated: "28 November 2026",
  title: "The American Household Budget",
  subtitle: "Anggaran rumah tangga Amerika Serikat dalam angka — dari data resmi pemerintah AS, bukan tebakan.",
  badges: ["CPI Okt 2026", "BEA Okt 2026", "PMMS 25 Nov 2026", "NY Fed Q3 2026", "NAR Okt 2026", "SSA COLA 2027", "KFF 2025"],

  headline: {
    totalSpending: 81905, totalSpendingMonthly: 6825, totalChange: "+4,3% dari 2024 ($78.527, direvisi)",
    avgIncome: 110847, medianIncome: 87460, medianAfterTax: 76060, medianAfterTaxMonthly: 6338,
    savingRate: 4.1, emergency400: 63, emergency3mo: 55, householdDebt: 19.105,
    povertyRate: 10.2, mortgageRate30y: 7.21, cardApr: 22.36, consumerUnits: 137994000,
  },

  // R3 BARU — belanja menurut umur (BLS CES 2025, Tabel "age of reference
  // person"). Angka per kelompok dari Investopedia yang mengutip BLS/FRED
  // (SEKUNDER — beri label di tampilan); total 25–34 thn tidak ditemukan
  // di sumber yang dibaca, jadi kelompok itu TIDAK diisi (lihat catatan).
  ageGroups: [
    { label: "<25 tahun", spending: 54000, note: "~$54.000 (sumber lain: $54.136)" },
    { label: "25–34 tahun", spending: null, note: "data kelompok ini tidak ditemukan di BLS 2025 yang dibaca" },
    { label: "35–44 tahun", spending: 93600, note: "~$93.600" },
    { label: "45–54 tahun — PUNCAK", spending: 106700, note: "+6,3% vs 2024 (~$100.000)" },
    { label: "55–64 tahun", spending: 85000, note: ">$85.000" },
    { label: "65–74 tahun", spending: 69000, note: ">$69.000" },
    { label: "75+ tahun", spending: 58000, note: "~$58.000" },
  ],
  ageShares: {
    housing75plus: 39, housing25to34: 37, shelter25to34: 25,
    transport45to54: 18000, transport65to74: 12000, transport75plus: 7500,
    healthUnder25: 3, health75plus: 14,
    peakVsOldestGap: 49000,
  },
  generations: [
    { label: "Gen Z (lahir ≥1997)", spending: 61717, income: 72916 },
    { label: "Milenial (1981–1996)", spending: 89354, income: 134104 },
    { label: "Gen X (1965–1980)", spending: 100602, income: null },
    { label: "Boomer (1946–1964)", spending: 70795, income: null },
  ],

  // R3 BARU — pemasukan menurut pendidikan (Census P60-289, primer) +
  // median keluarga menurut gelar (sekunder, Fool mengutip Census).
  incomeByEducation: [
    { label: "Tanpa ijazah SMA", value: 37090, change: "−1,7% riil" },
    { label: "SMA saja", value: 60790, change: "+2,6% riil" },
    { label: "Sebagian kuliah", value: 79880, change: "+2,4% riil" },
    { label: "Sarjana+", value: 138300, change: "+1,9% riil" },
  ],
  incomeByDegreeFamily: [
    { label: "Profesional (JD/MD)", value: 229200 },
    { label: "Doktor", value: 226100 },
    { label: "Master", value: 176500 },
    { label: "Sarjana", value: 152600 },
    { label: "SMA", value: 77490 },
  ],
  incomeFullTime: { bachelorPlus: 92170, highSchool: 51480 },

  // R3 BARU — Social Security COLA 2027 (SSA, fact sheet resmi, primer;
  // diumumkan 14 Okt 2026). Manfaat maksimum + Part B: sekunder (Fool).
  cola: {
    rate2027: 3.6, rate2026: 2.8, rate2025: 2.5, rate2023: 8.7,
    benefits: [
      { label: "Pensiunan rata-rata", before: 2095, after: 2170 },
      { label: "Pasangan lansia, keduanya menerima", before: 3238, after: 3355 },
      { label: "Janda + 2 anak", before: 3932, after: 4074 },
      { label: "Janda/duda lansia sendirian", before: 1936, after: 2005 },
      { label: "Semua pekerja disabilitas", before: 1642, after: 1701 },
      { label: "Pekerja disabilitas + pasangan + anak", before: 2970, after: 3077 },
    ],
    wageBase: 192300, wageBase2026: 184500,
    earningsTestUnderFRA: 25560, earningsTestUnderFRA2026: 24480,
    earningsTestFRAYear: 67920, earningsTestFRAYear2026: 65160,
    quarterCoverage: 1970, quarterCoverage2026: 1890,
    maxBenefitFRA: 4188, maxBenefitFRA2026: 4152,
    partBPremium: 209.40, partBPremium2026: 202.90, partBDeductible: 292,
  },

  // R3 BARU — tabungan & hardship (BEA Okt 2026 primer + Fed SHED 2025 primer).
  savings: {
    rate: 4.1, amount: 1.00,
    trail: [ { label: "Jun 2026", value: 4.2 }, { label: "Jul", value: 4.4 }, { label: "Agu", value: 3.9 }, { label: "Sep", value: 3.6 }, { label: "Okt", value: 4.1 } ],
    incomeMom: 0.7, dpiMom: 0.8, dpiRealMom: 0.5,
    hardship: [
      { label: "Harga naik membuat keuangan memburuk", value: 58, note: "2024: 60%; 2023: 65%" },
      { label: "Mengalami ≥1 pengeluaran besar tak terduga (12 bln)", value: 59, note: "" },
      { label: "Dewasa <30 thn tinggal dengan orang tua", value: 49, note: "" },
      { label: "Dewasa 18–29 menerima bantuan dari luar rumah tangga", value: 47, note: "untuk membayar pengeluaran, 12 bln terakhir" },
      { label: "Melewatkan pengeluaran medis karena biaya", value: 26, note: "2024: 28%" },
      { label: "Tidak membayar semua tagihan bulan lalu", value: 16, note: "" },
      { label: "Keluarga kadang/sering kekurangan makan", value: 8, note: "" },
      { label: "Dewasa 18–29 memakai buy now, pay later", value: 22, note: "30–44 thn 21%; 45–59 thn 17%; 60+ thn 9%; semua dewasa 16% — SEKUNDER, wajib cek laporan SHED" },
    ],
    retirementOnTrack: 35,
    onTrackByAge: [ { label: "18–29 thn", value: 22 }, { label: "30–44 thn", value: 35 }, { label: "45–59 thn", value: 43 }, { label: "60+ thn", value: 53 } ],
    childcare: { paidShare: 25, note: "1 dari 4 orang tua dgn anak <13 thn memakai penitipan anak berbayar; mayoritas yang membayar penitipan + perumahan menghabiskan ≥50% dari biaya perumahan untuk penitipan" },
  },

  // R3 BARU — pasar perumahan (NAR Existing-Home Sales Okt 2026, primer).
  housingMarket: {
    medianPrice: 416700, medianPriceYoY: 0.4, medianPricePrev: 414900, monthsRising: 40,
    salesSAAR: 3.75, salesMom: -5.5, salesYoY: -8.8, salesNote: "laju terendah sejak Agu 2010",
    inventory: 1.59, inventoryMom: 1.3, inventoryYoY: 4.6, monthsSupply: 5.1, monthsSupplySep: 4.7, monthsSupplyPrev: 4.4,
    singleFamilyMedian: 421900, condoMedian: 365100, singleFamilySales: 3.41,
    regional: [
      { label: "Northeast", value: 519600, change: "+3,2% YoY" },
      { label: "Midwest", value: 324300, change: "+1,5% YoY" },
      { label: "South", value: 360900, change: "−0,4% YoY" },
      { label: "West", value: 624300, change: "datar YoY" },
    ],
  },

  // R3 BARU — harga per kategori, CPI Okt 2026 (BLS, primer, dibaca utuh).
  // Perubahan 12-bulanan TIDAK tersedia untuk sebagian besar seri (data Okt
  // 2025 tidak dikumpulkan — lapse in appropriations). Pengecualian:
  // kendaraan baru +0,7%; mobil bekas −3,3%.
  cpiCategories: [
    { label: "CPI-U keseluruhan", mom: 0.4, note: "indeks 337,511 (1982–84=100); Sep +0,6% MoM" },
    { label: "Shelter", mom: 0.3, note: ">30% dari kenaikan bulanan; sewa tempat tinggal (OER) +0,3%; sewa +0,2%; penginapan +0,6%" },
    { label: "Makanan", mom: 0.5, note: "di rumah +0,4% (daging sapi +0,9%, buah & sayur +0,6%, susu +0,6%, snacks +1,0%); di luar +0,5% (full service +0,7%)" },
    { label: "Energi", mom: 0.7, note: "setelah +5,2% Sep; bensin +1,0% MoM (tidak disesuaikan musiman: −0,7%); listrik +0,9%; gas pipa −0,8%" },
    { label: "Inti (ex food & energy)", mom: 0.3, note: "rekreasi +0,8%; asuransi kendaraan bermotor +0,7%; perawatan medis +0,3%; pendidikan +0,3%; kendaraan baru +0,2%; mobil bekas −1,2%" },
    { label: "Kendaraan baru (12 bln)", mom: null, note: "+0,7% dalam 12 bulan — salah satu dari sedikit seri 12-bulanan yang tersedia" },
    { label: "Mobil bekas (12 bln)", mom: null, note: "−3,3% dalam 12 bulan; −1,2% MoM" },
  ],

  // R3 BARU — kredit konsumen G.19 September 2026 (Fed, primer, dibaca utuh).
  g19: {
    total: 5224.4, totalAnnualRate: 6.4, q3AnnualRate: 4.2,
    revolving: 1368.5, revolvingAnnualRate: 14.5, revolvingPrevAug: -4.4, revolvingPrevJul: 2.4, revolvingQ3: 4.1,
    nonrevolving: 3856.0, nonrevolvingAnnualRate: 3.6, nonrevolvingQ3: 4.2,
    flowTotal: 334.1, flowRevolving: 195.6, flowNonrevolving: 138.5,
    autoLoan60mo: 7.54, autoLoan72mo: 7.17, prime: 7.00,
    studentMemo: 1884.6, motorMemo: 1589.8,
  },

  // R3 BARU — biaya kesehatan yang tidak terlihat di CES (KFF 2025 Employer
  // Health Benefits Survey, PRIMER, kff.org). Premi yang dibayar pemberi
  // kerja TIDAK masuk belanja rumah tangga CES — jadi biaya kesehatan
  // "asli" jauh lebih besar dari $6.470/thn yang tercatat di CES.
  kff: {
    premiumSingle: 9325, premiumFamily: 26993, premiumSingleYoY: 5, premiumFamilyYoY: 6,
    workerSingle: 1440, workerFamily: 6850, employerSingle: 7885, employerFamily: 20143,
    deductibleSingle: 1886,
    smallFirmFamilyPremium: 26054, largeFirmFamilyPremium: 27280,
    smallFirmWorkerFamily: 8889, largeFirmWorkerFamily: 6227,
  },

  // R3 BARU — tabungan pensiun (Fed SHED 2025 Tabel 28–29, PRIMER +
  // SCF 2025; median SCF menurut umur SEKUNDER — binarydecimal mengutip
  // Tabel 6 SCF, verifikasi ulang ke buletin Fed sebelum dipakai headline).
  retirement: {
    hasTaxPreferred: 61, hasDefinedBenefit: 29, hasEither: 67,
    byAge: [
      { label: "18–24 thn", account: 28, pension: 5, either: 29 },
      { label: "25–54 thn", account: 63, pension: 20, either: 66 },
      { label: "55–64 thn", account: 73, pension: 39, either: 79 },
      { label: "65+ thn", account: 62, pension: 52, either: 78 },
    ],
    scfHasAccount: 54.9, scfMedian: 106000,
    scfMedianByAge: [
      { label: "<35 thn", value: 21000 }, { label: "35–44 thn", value: 61200 },
      { label: "45–54 thn", value: 133000 }, { label: "55–64 thn", value: 239000 },
      { label: "65–74 thn", value: 257000 }, { label: "75+ thn", value: 257000 },
    ],
    scfNoAccount: [ { label: "<35 thn", value: 51 }, { label: "45–54 thn", value: 37 }, { label: "75+ thn", value: 55 } ],
  },

  // R3 BARU — biaya penitipan anak (Census Bureau, CPS ASEC 2025, Working
  // Paper SEHSD FY 2026-08, PRIMER, census.gov). Harga nasional Child Care
  // Aware 2025 SEKUNDER (opsional, beri label).
  childcare: {
    paidShare: 23.9, paidHouseholds: 7.3, totalHouseholds: 30.4, avgCost: 10520, avgShareIncome: 5.6,
    under6PaidShare: 33.4, under6AvgCost: 12600, age6to13AvgCost: 5900,
    highIncomePaidShare: 33.4, highIncomeAvgCost: 13400, belowPovertyPaidShare: 11.5, belowPovertyAvgCost: 4200,
    nationalAvgSecondary: 13184, infantCenterSecondary: 15636,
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
    byIncomeFund3mo: [ { label: "Di bawah $25rb/tahun", value: 21 }, { label: "Di $100rb+/tahun", value: 75 } ],
  },

  debt: {
    total: 19.105, totalChange: "+$334 miliar (+1,8%) dalam kuartal — rekor nominal",
    mortgage: 13.374, heloc: 0.481, auto: 1.73, student: 1.66, card: 1.285, other: 0.575,
    delinquency: 5.0, delinquencyChange: "+0,3 poin dari Q2 2026",
    cardLimitTotal: 5.674,
    // R3 BARU — utang menurut umur (NY Fed Q3 2026 via nextmentors, SEKUNDER).
    debtByAge: [
      { label: "18–29 thn", value: 1.187 }, { label: "30–39 thn", value: 4.117 },
      { label: "40–49 thn — TERBESAR", value: 5.006 }, { label: "50–59 thn", value: 4.185 },
      { label: "60–69 thn", value: null }, { label: "70+ thn", value: 1.795 },
    ],
    delinqByAge: [
      { label: "18–29 thn — TERTINGGI", value: 3.985 }, { label: "30–39 thn", value: 2.948 },
      { label: "40–49 thn", value: 2.605 }, { label: "50–59 thn", value: 2.748 },
      { label: "60–69 thn", value: 1.829 }, { label: "70+ thn", value: 1.768 },
    ],
    delinqByAgeAll: 2.601,
    originationsByAge: [
      { label: "30–39 thn — terbesar", value: 169.2 }, { label: "40–49 thn", value: 139.1 },
      { label: "50–59 thn", value: 116.6 },
    ],
    // R3 BARU — stok delinquency (TheStreet + Walnut, SEKUNDER, 2 sumber
    // konsisten — Verifikator WAJIB cek laporan lengkap NY Fed sebelum
    // angka ini jadi headline).
    delinqStock: { all: 4.96, serious: 3.43, card90: 12.90, auto90: 5.66, mortgage90: 1.13, cardUtilization: 22.65 },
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
    cardAprAssessed: 22.36, cardAprAll: 21.19, personalLoan: 11.90, revolving: 1.3685,
    revolvingNote: "Sep 2026 (G.19, rilis 6 Nov 2026): +14,5% annual rate — laju tercepat sejak Nov 2023; Agu −4,4%; Jul +2,4%",
    mortgage30y: 7.21, mortgage15y: 6.54,
    autoLoan60mo: 7.54, autoLoan72mo: 7.17,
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

  // R3 DIPERBARUI: TFP Juni 2026 $1.023,20/bulan (r2 memakai $994 = Juni
  // 2025). Tier lain (Mei 2026, beri label bulan): low-cost $1.122,
  // moderate $1.387, liberal $1.675. Okt 2026 (sekunder): thrifty $1.025,
  // moderate $1.393.
  thriftyFoodPlan: 1023.20,
  thriftyFoodPlanTiers: { lowCost: 1122, moderateCost: 1387, liberalCost: 1675, tierMonth: "Mei 2026", octThrifty: 1025, octModerate: 1393 },
  thriftyFoodPlanPerPerson: [
    { label: "Pria 20–50 thn", value: 318.50 }, { label: "Wanita 20–50 thn", value: 253.40 },
    { label: "Anak 6–8 thn", value: 209.40 }, { label: "Anak 9–11 thn", value: 241.90 },
  ],

  derived: [
    { id: "card_interest_5000", label: "Bunga setahun saldo kartu $5.000 di 22,36% (bunga sederhana)", value: 1118, unit: "$/tahun", note: "hitungan turunan, bukan angka resmi" },
    { id: "personal_loan_10000", label: "Pinjaman pribadi $10.000/24 bln di 11,90%: cicilan $470/bulan, total bunga $1.286", value: 470, unit: "$/bulan", note: "amortisasi standar, tanpa fee — hitungan turunan" },
    { id: "card_delinq_flow_usd", label: "Saldo kartu yang masuk delinquency serius per tahun pada laju 6,87%", value: 88, unit: "$ miliar/tahun", note: "6,87% × $1,285T — hitungan turunan" },
    { id: "snap_per_day", label: "Manfaat SNAP per orang per hari", value: 6.26, unit: "$/hari", note: "$187,94 / 30 — hitungan turunan" },
    { id: "apr_gap", label: "Selisih bunga kartu kredit vs pinjaman pribadi", value: 10.46, unit: "poin persentase", note: "22,36 − 11,90 — hitungan turunan" },
    { id: "big3_share", label: "Housing + transportasi + makanan dari total pengeluaran", value: 63.4, unit: "%", note: "33,9 + 16,5 + 13,0 — hitungan turunan" },
    // R3 BARU — hitungan turunan ronde 3 (semua berlabel, bukan angka resmi).
    { id: "quintile1_spending_ratio", label: "Kuintil terbawah: belanja 209% dari pendapatan", value: 209, unit: "%", note: "$37.935 ÷ $18.125 — hitungan turunan" },
    { id: "quintile3_spending_ratio", label: "Kuintil tengah: belanja 88% dari pendapatan", value: 88, unit: "%", note: "$68.983 ÷ $78.584 — hitungan turunan" },
    { id: "quintile5_spending_ratio", label: "Kuintil teratas: belanja 56% dari pendapatan", value: 56, unit: "%", note: "$159.512 ÷ $286.188 — hitungan turunan" },
    { id: "mean_median_ratio", label: "Pendapatan rata-rata 1,27× median", value: 1.27, unit: "×", note: "$126.700 ÷ $87.460 — hitungan turunan" },
    { id: "edu_premium_bachelor_vs_hs", label: "Premi pendidikan: sarjana+ 2,28× SMA saja", value: 2.28, unit: "×", note: "$138.300 ÷ $60.790 — hitungan turunan" },
    { id: "edu_premium_bachelor_vs_nodiploma", label: "Premi pendidikan: sarjana+ 3,73× tanpa ijazah", value: 3.73, unit: "×", note: "$138.300 ÷ $37.090 — hitungan turunan" },
    { id: "health_insurance_share", label: "Asuransi kesehatan 66,6% dari belanja kesehatan", value: 66.6, unit: "%", note: "$4.310 ÷ $6.470 — hitungan turunan" },
    { id: "cola_net_retiree", label: "Kenaikan bersih pensiunan rata-rata setelah premi Part B 2027", value: 68.50, unit: "$/bulan", note: "$75,00 − $6,50 (premi Part B sekunder) — hitungan turunan" },
    { id: "tfp_yoy", label: "Thrifty Food Plan Juni 2026 naik 2,9% dari Juni 2025", value: 2.9, unit: "%", note: "$1.023,20 ÷ $994 — hitungan turunan" },
    { id: "card_delinq_usd", label: "Saldo kartu 90+ hari menunggak (12,90% × $1,285T)", value: 166, unit: "$ miliar", note: "laju stok sekunder × saldo primer — hitungan turunan" },
    { id: "total_delinq_usd", label: "Total utang menunggak (4,96% × $19,105T)", value: 948, unit: "$ miliar", note: "laju stok sekunder × total primer — hitungan turunan" },
    { id: "revolving_monthly_gain", label: "Kredit revolving naik dalam sebulan (Sep vs Agu 2026)", value: 16.3, unit: "$ miliar", note: "$1.368,5 − $1.352,2 miliar — hitungan turunan" },
    { id: "kff_family_premium_vs_ces", label: "Premi kesehatan keluarga (KFF) ≈ 4,2× belanja kesehatan CES", value: 4.2, unit: "×", note: "$26.993 ÷ $6.470 — hitungan turunan; premi pemberi kerja tidak masuk CES" },
  ],

  sources: [
    { label: "BLS — Consumer Expenditures 2025 (rilis 29 Okt 2026)", url: "https://www.bls.gov/news.release/cesan.nr0.htm" },
    { label: "BLS — CPI News Release Okt 2026 (USDL-26-1685, 10 Nov 2026)", url: "https://www.bls.gov/news.release/archives/cpi_11102026.htm" },
    { label: "U.S. Census Bureau — Income, Poverty and Health Insurance Coverage: 2025 (15 Sep 2026)", url: "https://www.census.gov/newsroom/press-releases/2026/income-poverty-health-insurance-coverage.html" },
    { label: "BEA — Personal Income and Outlays Okt 2026 (25 Nov 2026)", url: "https://bea.gov/news/2026/personal-income-and-outlays-october-2026" },
    { label: "Federal Reserve — SHED 2025 (laporan + tabel visualisasi)", url: "https://www.federalreserve.gov/consumerscommunities/sheddataviz/unexpectedexpenses-table.html" },
    { label: "Federal Reserve — G.19 Consumer Credit, September 2026 (rilis 6 Nov 2026)", url: "https://www.federalreserve.gov/releases/g19/current/" },
    { label: "Social Security Administration — 2027 COLA Fact Sheet (14 Okt 2026)", url: "https://www.ssa.gov/cola/factsheets/2027.html" },
    { label: "National Association of Realtors — Existing-Home Sales Okt 2026 (12 Nov 2026)", url: "https://www.nar.realtor/newsroom/existing-home-sales-decreased-5-5-percent-october-nar-report" },
    { label: "KFF — 2025 Employer Health Benefits Survey (primer)", url: "https://www.kff.org/health-costs/2025-employer-health-benefits-survey/" },
    { label: "U.S. Census Bureau — Child Care Costs, CPS ASEC 2025 (Working Paper SEHSD FY 2026-08)", url: "https://www2.census.gov/library/working-papers/2026/demo/sehsd-wp2026-08.pdf" },
    { label: "Investopedia — How Your Spending Compares to People Your Age (mengutip BLS/FRED, SEKUNDER)", url: "https://www.investopedia.com/how-your-spending-compares-to-people-your-age-see-the-new-federal-numbers-12198209" },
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
    "G.19 revolving $1,368,5 miliar (Sep 2026) ≠ saldo kartu NY Fed $1,285T: G.19 mengukur dari sisi pemberi pinjaman (termasuk jalur kredit non-kartu), NY Fed dari sisi laporan kredit konsumen.",
    "Student loan 14,26% → 7,72%: penurunan tercatat di tabel resmi NY Fed, tapi jangan ditafsirkan sebagai perbaikan permanen — periode ini mencakup dimulainya kembali penagihan/pelaporan pasca-jeda.",
    "CPI 12-bulanan Okt 2026 tidak tersedia: BLS tidak mengumpulkan data Okt 2025, sehingga tidak bisa menerbitkan perubahan 12 bulan.",
    "Angka median per ras: Asia $126.300 dari presentasi Census; Kulit putih / Hispanik / Kulit hitam disilangkan dari 2 sumber sekunder yang mengutip rilis Census.",
    "SNAP FY2025 memakai angka USDA ERS (42,1 jt peserta, $187,94/orang); tabel FNA/FNS memakai definisi berbeda ($188,26/orang, total biaya $102,5 miliar incl. admin) — jangan dicampur.",
    "Thrifty Food Plan $1.023,20/bulan (Juni 2026) menggantikan $994 (Juni 2025) yang dipakai ronde 2. Alokasi SNAP maksimum keluarga 4 FY2027 ≈ $1.023/bulan adalah HIPOTESIS (alokasi maksimum mengikuti TFP Juni) — BELUM terverifikasi dari pengumuman FNS, jangan tampilkan sebagai fakta.",
    "Angka belanja menurut umur & generasi dari Investopedia / shoppingstatistics yang mengutip BLS/FRED (SEKUNDER): total belanja kelompok 25–34 tahun tidak ditemukan di sumber yang dibaca — sel itu dikosongkan, bukan diisi tebakan. Saldo utang kelompok 60–69 tahun juga tidak ditemukan di sumber sekunder NY Fed yang dibaca.",
    "Angka bensin 12-bulanan +37,4% di Tabel A rilis CPI Okt 2026 TIDAK dipakai: tidak konsisten dengan narasi rilis — butuh verifikasi.",
    "Angka BNPL SHED 22% (18–29 thn) dari satu sumber sekunder — wajib dicek di laporan SHED sebelum dipakai sebagai headline.",
    "Angka CES shelter ($9.988 rumah milik, $6.272 sewa) adalah RATA-RATA SELURUH consumer unit, bukan rata-rata penyewa/pemilik saja — $6.272 BUKAN 'rata-rata sewa yang dibayar penyewa'. Kenaikan +13,3% 'other vehicle expenses' sebagian disebabkan BLS mengganti sumber publikasi satu subkomponen dari Interview Survey ke Diary Survey.",
    "G.19 student loans $1.884,6 miliar dan motor vehicle loans $1.589,8 miliar memakai definisi LEBIH LUAS dari NY Fed — jangan samakan: NY Fed student $1,656T dari laporan kredit konsumen; G.19 dari sisi pemberi pinjaman + federal.",
    "Median tabungan pensiun SCF menurut umur (binarydecimal mengutip Tabel 6 SCF) adalah SEKUNDER — verifikasi ulang ke buletin Fed sebelum dipakai sebagai headline.",
    "Angka resmi pemerintah AS, domain publik. Bukan nasihat keuangan.",
  ],
};
