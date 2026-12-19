// Tekirdağ: kurumlar ve 11 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'tekirdag',
  name: 'Tekirdağ',
  center: [40.978, 27.5115],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '26.6933334,41.6163247,28.3203487,40.5190975',
  metro: {
    id: 'tbb',
    name: 'Tekirdağ Büyükşehir Belediyesi',
    shortName: 'TBB Çağrı Merkezi',
    abbr: 'TBB',
    email: 'tbb@tekirdag.bel.tr',
    phone: 'ALO 153',
    website: 'https://www.tekirdag.bel.tr',
    description: 'Ana caddeler, bulvarlar, meydanlar ve trafik sinyalizasyonu Tekirdağ Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'teski',
    name: 'TESKİ Genel Müdürlüğü (Tekirdağ Su ve Kanalizasyon)',
    shortName: 'TESKİ',
    email: 'bilgi@teski.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.teski.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları TESKİ sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'tredas',
    name: 'TREDAŞ (Trakya Elektrik Dağıtım)',
    shortName: 'TREDAŞ',
    email: 'bilgi@tredas.com.tr',
    phone: 'ALO 186',
    website: 'https://www.tredas.com.tr',
    description: 'Tekirdağ genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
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
    { id: 'cerkezkoy', district: 'Çerkezköy', email: 'cerkezkoyiletisimmerkezi@cerkezkoy.bel.tr', website: 'https://www.cerkezkoy.bel.tr', coords: [41.2862, 27.9995] },
    { id: 'corlu', district: 'Çorlu', email: 'info@corlu.bel.tr', website: 'https://www.corlu.bel.tr', coords: [41.1591, 27.8041] },
    { id: 'ergene', district: 'Ergene', email: 'info@ergene.bel.tr', website: 'https://www.ergene.bel.tr', coords: [41.1877, 27.7678] },
    { id: 'hayrabolu', district: 'Hayrabolu', email: 'hayrabolu@hayrabolu.bel.tr', website: 'https://www.hayrabolu.bel.tr', coords: [41.2147, 27.1082] },
    { id: 'kapakli', district: 'Kapaklı', email: '', website: 'https://www.kapakli.bel.tr', contactUrl: 'https://www.kapakli.bel.tr/hizmetlerimiz/kapakli-iletisim-merkezi', coords: [41.3269, 27.9762] },
    { id: 'malkara', district: 'Malkara', email: 'info@malkara.bel.tr', website: 'https://www.malkara.bel.tr', coords: [40.8931, 26.9024] },
    { id: 'marmaraereglisi', district: 'Marmaraereğlisi', email: 'info@marmaraereglisi.bel.tr', website: 'https://www.marmaraereglisi.bel.tr', coords: [40.9694, 27.955] },
    { id: 'muratli', district: 'Muratlı', email: 'info@muratli.bel.tr', website: 'https://muratli.bel.tr', coords: [41.1723, 27.5015] },
    { id: 'saray', district: 'Saray', email: 'iletisim@saray.bel.tr', website: 'https://www.saray.bel.tr', coords: [41.4427, 27.9214] },
    { id: 'suleymanpasa', district: 'Süleymanpaşa', email: 'ozelkalem@suleymanpasa.bel.tr', website: 'https://www.suleymanpasa.bel.tr', coords: [40.9781, 27.5108] },
    { id: 'sarkoy', district: 'Şarköy', email: 'bilgi@sarkoy.bel.tr', website: 'https://www.sarkoy.bel.tr', coords: [40.6149, 27.1122] }
  ]
};
