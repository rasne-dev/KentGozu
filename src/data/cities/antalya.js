// Antalya: kurumlar ve 19 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'antalya',
  name: 'Antalya',
  center: [36.8969, 30.7133],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '29.1916608,37.4572863,32.626283,35.9229585',
  metro: {
    id: 'antbb',
    name: 'Antalya Büyükşehir Belediyesi',
    shortName: 'Antalya BB',
    abbr: 'Antalya BB',
    email: 'info@antalya.bel.tr',
    phone: 'ALO 153',
    website: 'https://www.antalya.bel.tr',
    description: 'Ana caddeler, bulvarlar, meydanlar, sahil yolları, tramvay güzergahları ve trafik sinyalizasyonu Antalya Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'asat',
    name: 'ASAT Genel Müdürlüğü (Antalya Su ve Atıksu)',
    shortName: 'ASAT',
    email: 'info@asat.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.asat.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları ASAT sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'aedas',
    name: 'AEDAŞ (Akdeniz Elektrik Dağıtım)',
    shortName: 'AEDAŞ',
    email: 'kurumsaliletisim@akdenizedas.com.tr',
    phone: 'ALO 186',
    website: 'https://www.akdenizedas.com.tr',
    description: 'Antalya genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
    badge: 'Sokak Lambası & Elektrik'
  },
  kgm: {
    id: 'kgm',
    name: 'Karayolları Genel Müdürlüğü (13. Bölge Müdürlüğü - Antalya)',
    shortName: 'Karayolları (KGM)',
    regionLabel: '13. Bölge Müdürlüğü',
    email: 'info@kgm.gov.tr',
    phone: 'ALO 159',
    website: 'https://www.kgm.gov.tr',
    description: 'Otoyollar, devlet yolları, çevre yolları ve bağlantı kavşaklarının bakımı Karayolları Genel Müdürlüğü sorumluluğundadır.',
    badge: 'Otoyol & Devlet Yolları'
  },
  districts: [
    { id: 'akseki', district: 'Akseki', email: 'info@akseki.bel.tr', website: 'https://www.akseki.bel.tr', coords: [37.0456, 31.7897] },
    { id: 'aksu', district: 'Aksu', email: 'info@aksu.bel.tr', website: 'https://www.aksu.bel.tr', coords: [36.9475, 30.8477] },
    { id: 'alanya', district: 'Alanya', email: 'cozummasasi@alanya.bel.tr', website: 'https://www.alanya.bel.tr', coords: [36.5438, 31.9998] },
    { id: 'demre', district: 'Demre', email: 'info@demre.bel.tr', website: 'https://www.demre.bel.tr', coords: [36.2446, 29.9876] },
    { id: 'dosemealti', district: 'Döşemealtı', email: '', website: 'https://www.dosemealti.bel.tr', contactUrl: 'https://www.dosemealti.bel.tr/tr/iletisim.html', coords: [37.023, 30.6013] },
    { id: 'elmali', district: 'Elmalı', email: 'info@elmali.bel.tr', website: 'https://www.elmali.bel.tr', coords: [36.7384, 29.9184] },
    { id: 'finike', district: 'Finike', email: 'info@finike.bel.tr', website: 'https://www.finike.bel.tr', coords: [36.3046, 30.1445] },
    { id: 'gazipasa', district: 'Gazipaşa', email: 'info@gazipasa.bel.tr', website: 'https://www.gazipasa.bel.tr', coords: [36.2683, 32.3175] },
    { id: 'gundogmus', district: 'Gündoğmuş', email: '', website: 'https://www.gundogmus.bel.tr', coords: [36.8143, 31.9983] },
    { id: 'ibradi', district: 'İbradı', email: 'info@ibradi.bel.tr', website: 'https://www.ibradi.bel.tr', coords: [37.0969, 31.5969] },
    { id: 'kas', district: 'Kaş', email: 'info@kas.bel.tr', website: 'https://www.kas.bel.tr', coords: [36.1994, 29.6413] },
    { id: 'kemer', district: 'Kemer', email: 'info@kemer.bel.tr', website: 'https://www.kemer.bel.tr', coords: [36.6014, 30.5639] },
    { id: 'kepez', district: 'Kepez', email: 'info@kepez-bld.gov.tr', website: 'https://www.kepez-bld.gov.tr', coords: [36.9176, 30.715] },
    { id: 'konyaalti', district: 'Konyaaltı', email: 'info@konyaalti.bel.tr', website: 'https://www.konyaalti.bel.tr', coords: [36.8726, 30.6504] },
    { id: 'korkuteli', district: 'Korkuteli', email: 'info@korkuteli.bel.tr', website: 'https://www.korkuteli.bel.tr', coords: [37.0667, 30.197] },
    { id: 'kumluca', district: 'Kumluca', email: 'bilgi@kumluca.bel.tr', website: 'https://www.kumluca.bel.tr', coords: [36.3669, 30.2858] },
    { id: 'manavgat', district: 'Manavgat', email: 'belediye@manavgat.bel.tr', website: 'https://www.manavgat.bel.tr', coords: [36.787, 31.4407] },
    { id: 'muratpasa', district: 'Muratpaşa', email: 'info@muratpasa-bld.gov.tr', website: 'https://www.muratpasa-bld.gov.tr', coords: [36.8841, 30.7056] },
    { id: 'serik', district: 'Serik', email: '', website: 'https://www.serik.bel.tr', coords: [36.9169, 31.1047] }
  ]
};
