// ──────────────────────────────────────────────────────────────
// Crisis / Disaster Relief Data — Track 2: Citizens First
// Grounded on official Malaysian flood relief & emergency programs
// ──────────────────────────────────────────────────────────────

export interface ReliefProgram {
  id: string;
  title: string;
  titleBM: string;
  type: 'financial' | 'shelter' | 'healthcare' | 'food' | 'transport' | 'infrastructure';
  description: string;
  amount?: string;
  eligibility: string;
  provider: string;
  contactInfo: string;
  isActive: boolean;
}

export const floodReliefPrograms: ReliefProgram[] = [
  {
    id: 'bwi-flood',
    title: 'Flood Disaster Cash Aid (BWI)',
    titleBM: 'Bantuan Wang Ihsan Banjir',
    type: 'financial',
    description: 'Immediate cash assistance for flood-affected households to cover essential needs during displacement.',
    amount: 'RM 1,000 per household',
    eligibility: 'Households in gazetted flood disaster areas; verified via MyKad address or evacuation centre registration.',
    provider: 'NADMA (National Disaster Management Agency)',
    contactInfo: 'Hotline: 03-8064 2400 | nadma.gov.my',
    isActive: true,
  },
  {
    id: 'jkm-emergency',
    title: 'Emergency Welfare Assistance',
    titleBM: 'Bantuan Kebajikan Kecemasan',
    type: 'financial',
    description: 'Emergency welfare support including food supplies, clothing, and temporary financial aid.',
    amount: 'RM 500 per individual',
    eligibility: 'All citizens affected by declared natural disasters; B40 households receive priority.',
    provider: 'Jabatan Kebajikan Masyarakat (JKM)',
    contactInfo: 'Hotline: 15999 (Talian Kasih) | jkm.gov.my',
    isActive: true,
  },
  {
    id: 'pps-shelter',
    title: 'Temporary Evacuation Centres (PPS)',
    titleBM: 'Pusat Pemindahan Sementara',
    type: 'shelter',
    description: 'Government-operated evacuation centres providing shelter, food, medical care, and clean water.',
    eligibility: 'All displaced citizens. Registration at entry with MyKad or MyDigital ID.',
    provider: 'State Disaster Operations Centre',
    contactInfo: 'Call local JKKK/PBT or 999',
    isActive: true,
  },
  {
    id: 'health-mobile',
    title: 'Mobile Health Clinics',
    titleBM: 'Klinik Bergerak Kesihatan',
    type: 'healthcare',
    description: 'Deployed mobile health units providing free medical treatment, vaccinations, and clean water supply.',
    eligibility: 'All citizens in flood-affected areas. No registration required.',
    provider: 'Kementerian Kesihatan Malaysia (KKM)',
    contactInfo: 'Hotline: 03-8883 6000 | moh.gov.my',
    isActive: true,
  },
  {
    id: 'food-distribution',
    title: 'Emergency Food Distribution',
    titleBM: 'Agihan Makanan Kecemasan',
    type: 'food',
    description: 'Prepared meals and dry food packs distributed at evacuation centres and affected communities.',
    eligibility: 'All affected citizens at registered distribution points.',
    provider: 'KPDN + Civil Defence (APM) + NGOs',
    contactInfo: 'Updates via local PBT and MySejahtera',
    isActive: true,
  },
  {
    id: 'transport-rescue',
    title: 'Free Emergency Transport',
    titleBM: 'Pengangkutan Kecemasan Percuma',
    type: 'transport',
    description: 'Free bus and boat services from flooded areas to evacuation centres. Prasarana and KTM waive fares in disaster zones.',
    eligibility: 'All citizens in gazetted disaster areas.',
    provider: 'MOT / Prasarana / KTM',
    contactInfo: 'KTM Hotline: 1-300-88-5862',
    isActive: true,
  },
  {
    id: 'home-repair',
    title: 'Home Repair Assistance',
    titleBM: 'Bantuan Pembaikan Rumah',
    type: 'infrastructure',
    description: 'Financial assistance for repairing flood-damaged homes including structural and electrical restoration.',
    amount: 'Up to RM 5,000',
    eligibility: 'Home owners in B40/M40 households with documented flood damage. Assessment by JKR required.',
    provider: 'KPKT + JKR',
    contactInfo: 'Apply via local PBT office or nadma.gov.my',
    isActive: true,
  },
];

export const affectedDistricts = [
  { state: 'Kelantan', districts: ['Kota Bharu', 'Pasir Mas', 'Tumpat', 'Bachok', 'Kuala Krai'] },
  { state: 'Terengganu', districts: ['Kuala Terengganu', 'Besut', 'Dungun', 'Kemaman'] },
  { state: 'Pahang', districts: ['Kuantan', 'Temerloh', 'Pekan', 'Maran', 'Bera'] },
  { state: 'Johor', districts: ['Kota Tinggi', 'Mersing', 'Segamat'] },
  { state: 'Selangor', districts: ['Hulu Langat', 'Klang', 'Sepang', 'Kuala Langat'] },
  { state: 'Sabah', districts: ['Penampang', 'Tuaran', 'Kota Kinabalu'] },
  { state: 'Sarawak', districts: ['Kuching', 'Sibu', 'Bintulu'] },
];

export function getReliefContext(): string {
  const active = floodReliefPrograms.filter(p => p.isActive);
  return `
CRISIS RELIEF DATA (Official Malaysian Government Programs):

Active Relief Programs:
${active.map(p => `- ${p.title}: ${p.description}${p.amount ? ` Amount: ${p.amount}.` : ''} Provider: ${p.provider}. Contact: ${p.contactInfo}`).join('\n')}

Recently Affected Areas:
${affectedDistricts.map(a => `- ${a.state}: ${a.districts.join(', ')}`).join('\n')}

Emergency Contacts:
- NADMA Hotline: 03-8064 2400
- Talian Kasih (JKM): 15999
- Emergency: 999
- Fire & Rescue: 994
  `.trim();
}
