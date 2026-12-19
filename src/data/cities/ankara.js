// Ankara: kurumlar ve 25 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'ankara',
  name: 'Ankara',
  center: [39.9334, 32.8597],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '30.8343831,40.7562828,33.8732462,38.6728587',
  metro: {
    id: 'abb',
    name: 'Ankara Büyükşehir Belediyesi',
    shortName: 'ABB Başkent 153',
    abbr: 'ABB',
    email: '',
    phone: 'ALO 153',
    website: 'https://www.ankara.bel.tr',
    contactUrl: 'https://www.ankara.bel.tr/iletisim',
    description: 'Ana caddeler, bulvarlar, meydanlar, raylı sistem güzergahları ve trafik sinyalizasyonu Ankara Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'aski',
    name: 'ASKİ Genel Müdürlüğü (Ankara Su ve Kanalizasyon)',
    shortName: 'ASKİ',
    email: 'bilgi@aski.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.aski.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları ASKİ sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'baskentedas',
    name: 'Başkent EDAŞ (Başkent Elektrik Dağıtım)',
    shortName: 'Başkent EDAŞ',
    email: '',
    phone: 'ALO 186',
    website: 'https://www.baskentedas.com.tr',
    contactUrl: 'https://www.baskentedas.com.tr/iletisim',
    description: 'Ankara genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
    badge: 'Sokak Lambası & Elektrik'
  },
  kgm: {
    id: 'kgm',
    name: 'Karayolları Genel Müdürlüğü (4. Bölge Müdürlüğü - Ankara)',
    shortName: 'Karayolları (KGM)',
    regionLabel: '4. Bölge Müdürlüğü',
    email: 'info@kgm.gov.tr',
    phone: 'ALO 159',
    website: 'https://www.kgm.gov.tr',
    description: 'Otoyollar, devlet yolları, çevre yolları ve bağlantı kavşaklarının bakımı Karayolları Genel Müdürlüğü sorumluluğundadır.',
    badge: 'Otoyol & Devlet Yolları'
  },
  districts: [
    { id: 'akyurt', district: 'Akyurt', email: 'akyurt@akyurt.bel.tr', website: 'https://www.akyurt.bel.tr', coords: [40.1308, 33.0871] },
    { id: 'altindag', district: 'Altındağ', email: 'altinmasa@altindag.bel.tr', website: 'https://www.altindag.bel.tr', coords: [39.9524, 32.8662] },
    { id: 'ayas', district: 'Ayaş', email: 'info@ayas.bel.tr', website: 'https://www.ayas.bel.tr', coords: [40.0151, 32.3324] },
    { id: 'bala', district: 'Bala', email: 'info@bala.bel.tr', website: 'https://www.bala.bel.tr', coords: [39.5534, 33.1238] },
    { id: 'beypazari', district: 'Beypazarı', email: 'belediye@beypazari.bel.tr', website: 'https://www.beypazari.bel.tr', coords: [40.1656, 31.9205] },
    { id: 'camlidere', district: 'Çamlıdere', email: 'info@camlidere.bel.tr', website: 'https://www.camlidere.bel.tr', coords: [40.4915, 32.4758] },
    { id: 'cankaya', district: 'Çankaya', email: 'iletisimmerkezi@cankaya.bel.tr', website: 'https://www.cankaya.bel.tr', coords: [39.9208, 32.854] },
    { id: 'cubuk', district: 'Çubuk', email: 'akmasa@cubuk.bel.tr', website: 'https://www.cubuk.bel.tr', coords: [40.2389, 33.0289] },
    { id: 'elmadag', district: 'Elmadağ', email: 'info@elmadag.bel.tr', website: 'https://www.elmadag.bel.tr', coords: [39.9173, 33.2344] },
    { id: 'etimesgut', district: 'Etimesgut', email: '', website: 'https://www.etimesgut.bel.tr', contactUrl: 'https://ulakbel.etimesgut.bel.tr/WebBasvuru', coords: [39.9489, 32.6621] },
    { id: 'evren', district: 'Evren', email: 'iletisim@evren.bel.tr', website: 'https://www.evren.bel.tr', coords: [39.0221, 33.8079] },
    { id: 'golbasi', district: 'Gölbaşı', email: 'info@ankaragolbasi.bel.tr', website: 'https://www.ankaragolbasi.bel.tr', coords: [39.7925, 32.8067] },
    { id: 'gudul', district: 'Güdül', email: 'bilgi@gudul.bel.tr', website: 'https://www.gudul.bel.tr', coords: [40.2105, 32.2432] },
    { id: 'haymana', district: 'Haymana', email: 'haymana@haymana.bel.tr', website: 'https://www.haymana.bel.tr', coords: [39.4341, 32.4988] },
    { id: 'kahramankazan', district: 'Kahramankazan', email: 'info@kahramankazan.bel.tr', website: 'https://www.kahramankazan.bel.tr', coords: [40.2054, 32.6813] },
    { id: 'kalecik', district: 'Kalecik', email: 'bilgi@kalecik.bel.tr', website: 'https://www.kalecik.bel.tr', coords: [40.1038, 33.4102] },
    { id: 'kecioren', district: 'Keçiören', email: 'netmasa@kecioren.bel.tr', website: 'https://www.kecioren.bel.tr', coords: [39.9777, 32.867] },
    { id: 'kizilcahamam', district: 'Kızılcahamam', email: 'bilgi@kizilcahamam.bel.tr', website: 'https://www.kizilcahamam.bel.tr', coords: [40.4701, 32.6529] },
    { id: 'mamak', district: 'Mamak', email: '', website: 'https://www.mamak.bel.tr', contactUrl: 'https://www.mamak.bel.tr/iletisim/mamak-cozum-merkezi/', coords: [39.933, 32.9082] },
    { id: 'nallihan', district: 'Nallıhan', email: 'belediye@nallihan.bel.tr', website: 'https://www.nallihan.bel.tr', coords: [40.1888, 31.3503] },
    { id: 'polatli', district: 'Polatlı', email: 'belediye@polatli.bel.tr', website: 'https://www.polatli.bel.tr', coords: [39.5852, 32.1437] },
    { id: 'pursaklar', district: 'Pursaklar', email: '', website: 'https://www.pursaklar.bel.tr', contactUrl: 'https://www.pursaklar.bel.tr/iletisim/pursaklar-belediyesi-telefon-numaralari', coords: [40.0381, 32.8969] },
    { id: 'sincan', district: 'Sincan', email: 'bilgi@sincan.bel.tr', website: 'https://www.sincan.bel.tr', coords: [39.9655, 32.5794] },
    { id: 'sereflikochisar', district: 'Şereflikoçhisar', email: 'info@sereflikochisar.bel.tr', website: 'https://www.sereflikochisar.bel.tr', coords: [38.9389, 33.5439] },
    { id: 'yenimahalle', district: 'Yenimahalle', email: 'halklailiskiler@yenimahalle.bel.tr', website: 'https://www.yenimahalle.bel.tr', coords: [39.9661, 32.8088] }
  ]
};
