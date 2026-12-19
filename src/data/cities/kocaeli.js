// Kocaeli: kurumlar ve 12 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'kocaeli',
  name: 'Kocaeli',
  center: [40.7654, 29.9408],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '29.3157266,41.417,30.5117269,40.52354',
  metro: {
    id: 'kbb',
    name: 'Kocaeli Büyükşehir Belediyesi',
    shortName: 'KBB Çağrı Merkezi',
    abbr: 'KBB',
    email: 'buyuksehir153@kocaeli.bel.tr',
    phone: 'ALO 153',
    website: 'https://www.kocaeli.bel.tr',
    description: 'Ana caddeler, bulvarlar, meydanlar, tramvay güzergahları ve trafik sinyalizasyonu Kocaeli Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'isu',
    name: 'İSU Genel Müdürlüğü (İzmit Su ve Kanalizasyon)',
    shortName: 'İSU',
    email: 'alo185@isu.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.isu.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları İSU sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'sedas',
    name: 'SEDAŞ (Sakarya Elektrik Dağıtım)',
    shortName: 'SEDAŞ',
    email: 'info@sedas.com',
    phone: 'ALO 186',
    website: 'https://www.sedas.com',
    description: 'Kocaeli genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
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
    { id: 'basiskele', district: 'Başiskele', email: 'cozum@basiskele.bel.tr', website: 'https://www.basiskele.bel.tr', coords: [40.7129, 29.9287] },
    { id: 'cayirova', district: 'Çayırova', email: 'iletisim@cayirova.bel.tr', website: 'https://www.cayirova.bel.tr', coords: [40.8337, 29.3815] },
    { id: 'darica', district: 'Darıca', email: 'dimer@darica.bel.tr', website: 'https://www.darica.bel.tr', coords: [40.7575, 29.3841] },
    { id: 'derince', district: 'Derince', email: 'bilgi@derince.bel.tr', website: 'https://www.derince.bel.tr', coords: [40.7574, 29.8308] },
    { id: 'dilovasi', district: 'Dilovası', email: '', website: 'https://www.dilovasi.bel.tr', contactUrl: 'https://www.dilovasi.bel.tr/iletisim', coords: [40.7756, 29.5261] },
    { id: 'gebze', district: 'Gebze', email: 'gebze@gebze.bel.tr', website: 'https://www.gebze.bel.tr', coords: [40.8007, 29.4318] },
    { id: 'golcuk', district: 'Gölcük', email: 'bilgi@golcuk.bel.tr', website: 'https://www.golcuk.bel.tr', coords: [40.7169, 29.8196] },
    { id: 'izmit', district: 'İzmit', email: 'fenisleri@izmit.bel.tr', website: 'https://izmit.bel.tr', coords: [40.7654, 29.9407] },
    { id: 'kandira', district: 'Kandıra', email: 'bilgi@kandira.bel.tr', website: 'https://www.kandira.bel.tr', coords: [41.0704, 30.1523] },
    { id: 'karamursel', district: 'Karamürsel', email: 'info@karamursel.bel.tr', website: 'https://www.karamursel.bel.tr', coords: [40.6913, 29.6166] },
    { id: 'kartepe', district: 'Kartepe', email: 'bilgi@kartepe.bel.tr', website: 'https://www.kartepe.bel.tr', coords: [40.7454, 30.0113] },
    { id: 'korfez', district: 'Körfez', email: 'bilgi@korfez.bel.tr', website: 'https://www.korfez.bel.tr', coords: [40.7608, 29.7839] }
  ]
};
