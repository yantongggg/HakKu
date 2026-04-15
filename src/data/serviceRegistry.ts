// ──────────────────────────────────────────────────────────────
// Centralized Service & Token Registry — single source of truth
// All AI agents, UI screens, and benefit calculators read from here.
// ──────────────────────────────────────────────────────────────

export interface ServiceMeta {
  id: string;
  title: string;
  titleBM: string;
  category: string;
  icon: string;
  description: string;
  descriptionBM: string;
  eligibilityRequirements: string[];
  requiredTokens: string[];
  benefitAmount: string;
  benefitBreakdown: string;
  urgencyWeight: number;
  popularityScore: number;
  processingDays: number;
  approvalRate: number;
  applicationDeadline: string;
  issuedBy: string;
  policyReference: string;
}

export interface TokenMeta {
  id: string;
  name: string;
  nameBM: string;
  issuer: string;
  verificationSources: string[];
  validityPeriod: string;
  expiryDate: string;
  description: string;
  descriptionBM: string;
  icon: string;
}

export const serviceRegistry: ServiceMeta[] = [
  {
    id: 'student-grant',
    title: 'Student Grant',
    titleBM: 'Bantuan Kewangan Pelajar',
    category: 'Education',
    icon: 'GraduationCap',
    description: 'Financial assistance for education expenses',
    descriptionBM: 'Bantuan kewangan untuk perbelanjaan pendidikan',
    eligibilityRequirements: ['Student Status', 'B40 Eligibility'],
    requiredTokens: ['student', 'b40'],
    benefitAmount: 'RM 300.00',
    benefitBreakdown: 'One-off grant for undergraduate students from B40 households. Credited directly to linked bank account within 14 working days.',
    urgencyWeight: 8,
    popularityScore: 95,
    processingDays: 14,
    approvalRate: 0.92,
    applicationDeadline: '31 Dec 2026',
    issuedBy: 'Ministry of Higher Education (MOHE)',
    policyReference: 'Pekeliling MOHE/BKP/2026-01',
  },
  {
    id: 'transport-subsidy',
    title: 'Transport Subsidy',
    titleBM: 'Subsidi Pengangkutan',
    category: 'Transportation',
    icon: 'Bus',
    description: 'Reduced fares for public transportation',
    descriptionBM: 'Tambang pengangkutan awam yang dikurangkan',
    eligibilityRequirements: ['Student Status', 'B40 Eligibility'],
    requiredTokens: ['student', 'b40'],
    benefitAmount: 'RM 50/month (My50 Pass)',
    benefitBreakdown: 'Monthly unlimited travel pass covering all Prasarana services (LRT, MRT, Monorail, RapidKL buses). 50% student concession on KTM Komuter.',
    urgencyWeight: 7,
    popularityScore: 88,
    processingDays: 3,
    approvalRate: 0.98,
    applicationDeadline: 'Ongoing',
    issuedBy: 'Ministry of Transport (MOT) / Prasarana',
    policyReference: 'Dasar Pengangkutan Negara 2030',
  },
  {
    id: 'healthcare-benefit',
    title: 'Healthcare Benefit',
    titleBM: 'Manfaat Penjagaan Kesihatan',
    category: 'Healthcare',
    icon: 'Hospital',
    description: 'Access to subsidized medical services',
    descriptionBM: 'Akses kepada perkhidmatan perubatan bersubsidi',
    eligibilityRequirements: ['B40 Eligibility', 'Regional Eligibility'],
    requiredTokens: ['b40'],
    benefitAmount: 'RM 75.00/year (Madani Medical)',
    benefitBreakdown: 'Annual allocation for visits to registered private clinics under Skim Perubatan Madani. Covers consultation, basic medication, and lab tests.',
    urgencyWeight: 9,
    popularityScore: 82,
    processingDays: 1,
    approvalRate: 0.95,
    applicationDeadline: '31 Dec 2026',
    issuedBy: 'ProtectHealth / KKM',
    policyReference: 'Pekeliling KKM SPM/2026',
  },
  {
    id: 'senior-care',
    title: 'Senior Care Program',
    titleBM: 'Program Penjagaan Warga Emas',
    category: 'Social Services',
    icon: 'Heart',
    description: 'Comprehensive care services for elderly citizens',
    descriptionBM: 'Perkhidmatan penjagaan komprehensif untuk warga emas',
    eligibilityRequirements: ['Senior Citizen Eligibility'],
    requiredTokens: ['senior'],
    benefitAmount: 'RM 500/month (Bantuan Warga Emas)',
    benefitBreakdown: 'Monthly financial assistance for citizens aged 60 and above with household income below RM 2,000. Includes access to community care centres.',
    urgencyWeight: 9,
    popularityScore: 78,
    processingDays: 21,
    approvalRate: 0.88,
    applicationDeadline: '30 Jun 2026',
    issuedBy: 'Jabatan Kebajikan Masyarakat (JKM)',
    policyReference: 'Dasar Warga Emas Negara',
  },
  {
    id: 'digital-access',
    title: 'Digital Access Program',
    titleBM: 'Program Akses Digital',
    category: 'Technology',
    icon: 'Laptop',
    description: 'Free internet and device assistance',
    descriptionBM: 'Internet percuma dan bantuan peranti',
    eligibilityRequirements: ['B40 Eligibility', 'Regional Eligibility'],
    requiredTokens: ['b40'],
    benefitAmount: 'Free device + 12-month broadband',
    benefitBreakdown: 'Under JENDELA and Peranti Siswa: one subsidised laptop/tablet plus 12 months of free broadband (30 Mbps). For students and B40 households in underserved areas.',
    urgencyWeight: 7,
    popularityScore: 91,
    processingDays: 30,
    approvalRate: 0.85,
    applicationDeadline: '31 Aug 2026',
    issuedBy: 'MCMC / MDEC',
    policyReference: 'JENDELA Phase 2',
  },
  {
    id: 'food-assistance',
    title: 'Food Assistance',
    titleBM: 'Bantuan Makanan',
    category: 'Social Services',
    icon: 'Wheat',
    description: 'Monthly food support for eligible households',
    descriptionBM: 'Bantuan makanan bulanan untuk isi rumah yang layak',
    eligibilityRequirements: ['B40 Eligibility'],
    requiredTokens: ['b40'],
    benefitAmount: 'RM 100/month food voucher',
    benefitBreakdown: 'Monthly food voucher redeemable at Menu Rahmah participating restaurants and AgroMadani markets. Covers nutritious meals for up to 4 household members.',
    urgencyWeight: 10,
    popularityScore: 86,
    processingDays: 7,
    approvalRate: 0.94,
    applicationDeadline: 'Ongoing',
    issuedBy: 'KPDN / MOA',
    policyReference: 'Program Menu Rahmah 2026',
  },
  {
    id: 'flysiswa',
    title: 'FlySiswa 2025',
    titleBM: 'FlySiswa 2025',
    category: 'Education',
    icon: 'Plane',
    description: 'Subsidised flight tickets for East Malaysian students',
    descriptionBM: 'Subsidi tiket penerbangan pelajar Malaysia Timur',
    eligibilityRequirements: ['Student Status', 'Regional Eligibility'],
    requiredTokens: ['student', 'regional'],
    benefitAmount: 'RM 300.00 (Digital Voucher)',
    benefitBreakdown: 'One digital flight voucher per year for students from Sabah/Sarawak/Labuan studying in Peninsular Malaysia. Redeemable on AirAsia, MAS, and Firefly.',
    urgencyWeight: 6,
    popularityScore: 89,
    processingDays: 1,
    approvalRate: 0.97,
    applicationDeadline: '31 Dec 2025',
    issuedBy: 'Ministry of Transport (MOT)',
    policyReference: 'Inisiatif FlySiswa 2025',
  },
  {
    id: 'ptptn',
    title: 'PTPTN Loan Repayment Exemption',
    titleBM: 'Pengecualian Bayaran Balik PTPTN',
    category: 'Education',
    icon: 'BookOpen',
    description: 'Full loan exemption for First Class Honours graduates',
    descriptionBM: 'Pengecualian penuh pinjaman bagi graduan Kelas Pertama',
    eligibilityRequirements: ['Student Status', 'B40 Eligibility'],
    requiredTokens: ['student'],
    benefitAmount: 'Up to RM 60,000 (Full Exemption)',
    benefitBreakdown: 'Full loan-to-scholarship conversion for graduates achieving First Class Honours (CGPA ≥ 3.75). Conditional on maintaining academic performance until graduation.',
    urgencyWeight: 10,
    popularityScore: 97,
    processingDays: 60,
    approvalRate: 0.78,
    applicationDeadline: 'Upon graduation',
    issuedBy: 'PTPTN / MOHE',
    policyReference: 'Pekeliling PTPTN 2026-03',
  },
  {
    id: 'jpa',
    title: 'JPA Scholarship',
    titleBM: 'Biasiswa JPA',
    category: 'Education',
    icon: 'Award',
    description: 'Public Service Department scholarship for outstanding students',
    descriptionBM: 'Biasiswa Jabatan Perkhidmatan Awam untuk pelajar cemerlang',
    eligibilityRequirements: ['Student Status'],
    requiredTokens: ['student'],
    benefitAmount: 'Full tuition + RM 12,800/year allowance',
    benefitBreakdown: 'Covers full tuition fees, living allowance (RM 12,800/year), book allowance, and return flight tickets for overseas scholars.',
    urgencyWeight: 9,
    popularityScore: 93,
    processingDays: 90,
    approvalRate: 0.15,
    applicationDeadline: '30 Apr 2026',
    issuedBy: 'Jabatan Perkhidmatan Awam (JPA)',
    policyReference: 'Program Halatuju Sijil Tinggi Persekolahan',
  },
  {
    id: 'str',
    title: 'Sumbangan Tunai Rahmah (STR)',
    titleBM: 'Sumbangan Tunai Rahmah',
    category: 'Social Services',
    icon: 'DollarSign',
    description: 'Cash assistance for eligible Malaysian households',
    descriptionBM: 'Bantuan tunai untuk isi rumah Malaysia yang layak',
    eligibilityRequirements: ['B40 Eligibility'],
    requiredTokens: ['b40'],
    benefitAmount: 'RM 2,500/year (household)',
    benefitBreakdown: 'Annual cash transfer disbursed in 3 phases: Phase 1 (Feb) RM 1,000, Phase 2 (May) RM 750, Phase 3 (Sep) RM 750. For B40 households with income ≤ RM 5,000/month.',
    urgencyWeight: 10,
    popularityScore: 99,
    processingDays: 30,
    approvalRate: 0.91,
    applicationDeadline: '28 Feb 2026',
    issuedBy: 'Ministry of Finance / LHDN',
    policyReference: 'Belanjawan 2026 - Sumbangan Tunai Rahmah',
  },
];

export const tokenRegistry: Record<string, TokenMeta> = {
  student: {
    id: 'student',
    name: 'Student Status',
    nameBM: 'Status Pelajar',
    issuer: 'Ministry of Higher Education (MOHE)',
    verificationSources: [
      'University enrolment records',
      'Ministry of Higher Education linkage',
      'MyDigital ID authentication',
    ],
    validityPeriod: 'Until graduation or December 2026',
    expiryDate: '2026-12-31',
    description: 'Confirms active enrollment at a recognized higher education institution in Malaysia.',
    descriptionBM: 'Mengesahkan pendaftaran aktif di institusi pengajian tinggi yang diiktiraf di Malaysia.',
    icon: 'GraduationCap',
  },
  b40: {
    id: 'b40',
    name: 'B40 Household Eligibility',
    nameBM: 'Kelayakan Isi Rumah B40',
    issuer: 'DOSM + LHDN + MyDigital ID',
    verificationSources: [
      'Cross-verified with LHDN income records',
      'National household registry (eKasih)',
      'Authenticated via MyDigital ID',
    ],
    validityPeriod: '18 July 2025 – 17 July 2026',
    expiryDate: '2026-07-17',
    description: 'Confirms household income falls within the bottom 40% income bracket (≤ RM 5,000/month).',
    descriptionBM: 'Mengesahkan pendapatan isi rumah termasuk dalam kumpulan 40% terendah (≤ RM 5,000/bulan).',
    icon: 'Home',
  },
  regional: {
    id: 'regional',
    name: 'Regional Eligibility',
    nameBM: 'Kelayakan Wilayah',
    issuer: 'Jabatan Pendaftaran Negara (JPN)',
    verificationSources: [
      'MyKad registered address records',
      'JPN national database',
    ],
    validityPeriod: 'Based on registered address',
    expiryDate: '2027-12-31',
    description: 'Confirms permanent registered address in an eligible region (Sabah, Sarawak, Labuan, or designated rural areas).',
    descriptionBM: 'Mengesahkan alamat tetap di wilayah layak (Sabah, Sarawak, Labuan, atau kawasan luar bandar yang ditetapkan).',
    icon: 'MapPin',
  },
  senior: {
    id: 'senior',
    name: 'Senior Citizen Status',
    nameBM: 'Status Warga Emas',
    issuer: 'JPN + Jabatan Kebajikan Masyarakat',
    verificationSources: [
      'IC birth date verification',
      'JPN records',
      'Welfare department registry',
    ],
    validityPeriod: 'Permanent (age-based)',
    expiryDate: '9999-12-31',
    description: 'Confirms citizen is aged 60 and above based on official national records.',
    descriptionBM: 'Mengesahkan warganegara berumur 60 tahun ke atas berdasarkan rekod kebangsaan rasmi.',
    icon: 'Heart',
  },
};

/** Gets services a citizen qualifies for based on their tokens */
export function getEligibleServices(citizenTokens: string[]): ServiceMeta[] {
  return serviceRegistry.filter(s =>
    s.requiredTokens.every(t => citizenTokens.includes(t))
  );
}

/** Gets human-readable context string for AI prompts (no PII) */
export function getAnonymizedContext(citizenTokens: string[]): string {
  const tokens = citizenTokens.map(t => tokenRegistry[t]).filter(Boolean);
  const eligible = getEligibleServices(citizenTokens);
  return `
CITIZEN ELIGIBILITY PROFILE (Anonymized — no personal data):
Active Soulbound Eligibility Tokens (SETs):
${tokens.map(t => `- ${t.name}: ${t.description} [Issued by: ${t.issuer}] [Valid until: ${t.validityPeriod}]`).join('\n')}

Eligible Services (${eligible.length} matched):
${eligible.map(s => `- ${s.title} (${s.category}): ${s.description} — Benefit: ${s.benefitAmount} — Approval rate: ${Math.round(s.approvalRate * 100)}%`).join('\n')}
  `.trim();
}
