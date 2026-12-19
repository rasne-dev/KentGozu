// Sakarya: kurumlar ve 16 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'sakarya',
  name: 'Sakarya',
  center: [40.7569, 30.3783],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '29.9669815,41.351,31.0126662,40.2944101',
  metro: {
    id: 'sbb',
    name: 'Sakarya Büyükşehir Belediyesi',
    shortName: 'SBB İletişim',
    abbr: 'SBB',
    email: 'iletisim@sakarya.bel.tr',
    phone: 'ALO 153',
    website: 'https://www.sakarya.bel.tr',
    description: 'Ana caddeler, bulvarlar, meydanlar ve trafik sinyalizasyonu Sakarya Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'saski',
    name: 'SASKİ Genel Müdürlüğü (Sakarya Su ve Kanalizasyon)',
    shortName: 'SASKİ',
    email: 'saski@saski.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.saski.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları SASKİ sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'sedas',
    name: 'SEDAŞ (Sakarya Elektrik Dağıtım)',
    shortName: 'SEDAŞ',
    email: 'info@sedas.com',
    phone: 'ALO 186',
    website: 'https://www.sedas.com',
    description: 'Sakarya genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
    badge: 'Sokak Lambası & Elektrik'
  },
  kgm: {
    id: 'kgm',
    name: 'Karayolları Genel Müdürlüğü',
    shortName: 'Karayolları (KGM)',
    regionLabel: '',
    email: 'info@kgm.gov.tr',
    phone: 'ALO 159',
    website: 'https://www.kgm.gov.tr',
    description: 'Otoyollar, devlet yolları, çevre yolları ve bağlantı kavşaklarının bakımı Karayolları Genel Müdürlüğü sorumluluğundadır.',
    badge: 'Otoyol & Devlet Yolları'
  },
  districts: [
    { id: 'adapazari', district: 'Adapazarı', email: 'adim@adapazari.bel.tr', website: 'https://www.adapazari.bel.tr', coords: [40.7726, 30.4039] },
    { id: 'akyazi', district: 'Akyazı', email: 'info@akyazi.bel.tr', website: 'https://www.akyazi.bel.tr', coords: [40.6814, 30.6246] },
    { id: 'arifiye', district: 'Arifiye', email: 'bilgi@arifiye.bel.tr', website: 'https://www.arifiye.bel.tr', coords: [40.7145, 30.3621] },
    { id: 'erenler', district: 'Erenler', email: 'info@erenler.bel.tr', website: 'https://www.erenler.bel.tr', coords: [40.7564, 30.4109] },
    { id: 'ferizli', district: 'Ferizli', email: '', website: 'https://www.ferizli.bel.tr', coords: [40.9402, 30.4846] },
    { id: 'geyve', district: 'Geyve', email: 'iletisim@geyve.bel.tr', website: 'https://www.geyve.bel.tr', coords: [40.5091, 30.2903] },
    { id: 'hendek', district: 'Hendek', email: 'bilgi@hendek.bel.tr', website: 'https://www.hendek.bel.tr', coords: [40.7955, 30.7453] },
    { id: 'karapurcek', district: 'Karapürçek', email: 'info@karapurcek.bel.tr', website: 'https://www.karapurcek.bel.tr', coords: [40.6422, 30.5375] },
    { id: 'karasu', district: 'Karasu', email: 'info@karasu.bel.tr', website: 'https://www.karasu.bel.tr', coords: [41.0956, 30.6925] },
    { id: 'kaynarca', district: 'Kaynarca', email: 'bilgi@sakaryakaynarca.bel.tr', website: 'https://www.sakaryakaynarca.bel.tr', coords: [41.034, 30.3055] },
    { id: 'kocaali', district: 'Kocaali', email: 'bilgi@kocaali.bel.tr', website: 'https://kocaali.bel.tr', coords: [41.0543, 30.8507] },
    { id: 'pamukova', district: 'Pamukova', email: 'bilgi@pamukova.bel.tr', website: 'https://www.pamukova.bel.tr', coords: [40.5056, 30.1693] },
    { id: 'sapanca', district: 'Sapanca', email: 'belediye@sapanca.bel.tr', website: 'https://www.sapanca.bel.tr', coords: [40.6916, 30.2674] },
    { id: 'serdivan', district: 'Serdivan', email: 'info@serdivan.bel.tr', website: 'https://www.serdivan.bel.tr', coords: [40.7604, 30.363] },
    { id: 'sogutlu', district: 'Söğütlü', email: '', website: 'https://www.sogutlu.bel.tr', contactUrl: 'https://www.sogutlu.bel.tr/hizmetler/iletisim-merkezi', coords: [40.9039, 30.4717] },
    { id: 'tarakli', district: 'Taraklı', email: 'info@tarakli.bel.tr', website: 'https://www.tarakli.bel.tr', coords: [40.3966, 30.4922] }
  ]
};
