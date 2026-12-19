// Bursa: kurumlar ve 17 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'bursa',
  name: 'Bursa',
  center: [40.1885, 29.061],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '28.0876836,40.75773,29.9100426,39.5935135',
  metro: {
    id: 'bbb',
    name: 'Bursa Büyükşehir Belediyesi (Beyaz Masa)',
    shortName: 'BBB Beyaz Masa',
    abbr: 'BBB',
    email: 'beyazmasa@bursa.bel.tr',
    phone: 'ALO 153',
    website: 'https://www.bursa.bel.tr',
    description: 'Ana caddeler, bulvarlar, meydanlar, raylı sistem güzergahları ve trafik sinyalizasyonu Bursa Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'buski',
    name: 'BUSKİ Genel Müdürlüğü (Bursa Su ve Kanalizasyon)',
    shortName: 'BUSKİ',
    email: 'buskihizmet@buski.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.buski.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları BUSKİ sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'uedas',
    name: 'UEDAŞ (Uludağ Elektrik Dağıtım)',
    shortName: 'UEDAŞ',
    email: 'halklailiskiler@uedas.com.tr',
    phone: 'ALO 186',
    website: 'https://www.uedas.com.tr',
    description: 'Bursa genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
    badge: 'Sokak Lambası & Elektrik'
  },
  kgm: {
    id: 'kgm',
    name: 'Karayolları Genel Müdürlüğü (14. Bölge Müdürlüğü - Bursa)',
    shortName: 'Karayolları (KGM)',
    regionLabel: '14. Bölge Müdürlüğü',
    email: 'info@kgm.gov.tr',
    phone: 'ALO 159',
    website: 'https://www.kgm.gov.tr',
    description: 'Otoyollar, devlet yolları, çevre yolları ve bağlantı kavşaklarının bakımı Karayolları Genel Müdürlüğü sorumluluğundadır.',
    badge: 'Otoyol & Devlet Yolları'
  },
  districts: [
    { id: 'buyukorhan', district: 'Büyükorhan', email: 'belediye@buyukorhan.bel.tr', website: 'https://www.buyukorhan.bel.tr', coords: [39.7709, 28.8854] },
    { id: 'gemlik', district: 'Gemlik', email: 'cagrimerkezi@gemlik.bel.tr', website: 'https://www.gemlik.bel.tr', coords: [40.4302, 29.1571] },
    { id: 'gursu', district: 'Gürsu', email: 'info@gursu.bel.tr', website: 'https://www.gursu.bel.tr', coords: [40.2176, 29.1936] },
    { id: 'harmancik', district: 'Harmancık', email: 'iletisim@harmancik.bel.tr', website: 'https://www.harmancik.bel.tr', coords: [39.6772, 29.1538] },
    { id: 'inegol', district: 'İnegöl', email: 'belediye@inegol.bel.tr', website: 'https://www.inegol.bel.tr', coords: [40.08, 29.5097] },
    { id: 'iznik', district: 'İznik', email: 'izbim@iznik.bel.tr', website: 'https://www.iznik.bel.tr', coords: [40.4303, 29.7224] },
    { id: 'karacabey', district: 'Karacabey', email: 'bilgi@karacabey.bel.tr', website: 'https://www.karacabey.bel.tr', coords: [40.216, 28.3591] },
    { id: 'keles', district: 'Keles', email: 'iletisim@keles.bel.tr', website: 'https://www.keles.bel.tr', coords: [39.9129, 29.2342] },
    { id: 'kestel', district: 'Kestel', email: 'belediye@kestel.bel.tr', website: 'https://www.kestel.bel.tr', coords: [40.2008, 29.2129] },
    { id: 'mudanya', district: 'Mudanya', email: 'mudanyabelediyesi@mudanya.bel.tr', website: 'https://www.mudanya.bel.tr', coords: [40.3753, 28.8838] },
    { id: 'mustafakemalpasa', district: 'Mustafakemalpaşa', email: 'mkpbld@mustafakemalpasa.bel.tr', website: 'https://www.mustafakemalpasa.bel.tr', coords: [40.035, 28.4133] },
    { id: 'nilufer', district: 'Nilüfer', email: 'nilufer@nilufer.bel.tr', website: 'https://www.nilufer.bel.tr', coords: [40.217, 28.9848] },
    { id: 'orhaneli', district: 'Orhaneli', email: 'ozelkalem@orhaneli.bel.tr', website: 'https://www.orhaneli.bel.tr', coords: [39.9027, 28.9867] },
    { id: 'orhangazi', district: 'Orhangazi', email: 'orhangazi@orhangazi.bel.tr', website: 'https://www.orhangazi.bel.tr', coords: [40.4955, 29.3108] },
    { id: 'osmangazi', district: 'Osmangazi', email: 'hizmetmasasi@osmangazi.bel.tr', website: 'https://www.osmangazi.bel.tr', coords: [40.1826, 29.0675] },
    { id: 'yenisehir', district: 'Yenişehir', email: 'bilgi@bursa-yenisehir.bel.tr', website: 'https://bursa-yenisehir.bel.tr', coords: [40.2626, 29.6522] },
    { id: 'yildirim', district: 'Yıldırım', email: 'halklailiskiler@yildirim.bel.tr', website: 'https://www.yildirim.bel.tr', coords: [40.1866, 29.1282] }
  ]
};
