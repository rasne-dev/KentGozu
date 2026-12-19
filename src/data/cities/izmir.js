// İzmir: kurumlar ve 30 ilçe belediyesi
// Boş e-posta: resmi kaynakta doğrulanamadı; kurum telefon/web ile gösterilir.
export default {
  id: 'izmir',
  name: 'İzmir',
  center: [38.4192, 27.1287],
  // Nominatim viewbox: batı,kuzey,doğu,güney
  viewbox: '26.1707911,39.3854872,28.4930754,37.8152305',
  metro: {
    id: 'izbb',
    name: 'İzmir Büyükşehir Belediyesi (Hemşehri İletişim Merkezi)',
    shortName: 'İzBB HİM',
    abbr: 'İzBB',
    email: 'him@izmir.bel.tr',
    phone: 'ALO 153',
    website: 'https://www.izmir.bel.tr',
    description: 'Ana caddeler, bulvarlar, meydanlar, sahil yolları, raylı sistem güzergahları ve trafik sinyalizasyonu İzmir Büyükşehir Belediyesi sorumluluğundadır.',
    badge: 'Ana Arter & Bulvarlar'
  },
  water: {
    id: 'izsu',
    name: 'İZSU Genel Müdürlüğü (İzmir Su ve Kanalizasyon)',
    shortName: 'İZSU',
    email: 'bim@izsu.gov.tr',
    phone: 'ALO 185',
    website: 'https://www.izsu.gov.tr',
    description: 'Kanalizasyon hatları, yağmur suyu mazgalları, rögar kapakları ve içme suyu arızaları İZSU sorumluluğundadır.',
    badge: 'Mazgal & Altyapı'
  },
  electricity: {
    id: 'gdz',
    name: 'Gediz Elektrik Dağıtım (GDZ Elektrik)',
    shortName: 'GDZ Elektrik',
    email: 'bilgi@gdzelektrik.com.tr',
    phone: 'ALO 186',
    website: 'https://www.gdzelektrik.com.tr',
    description: 'İzmir genelinde sokak aydınlatmaları, trafolar ve elektrik direkleri sorumlusudur.',
    badge: 'Sokak Lambası & Elektrik'
  },
  kgm: {
    id: 'kgm',
    name: 'Karayolları Genel Müdürlüğü (2. Bölge Müdürlüğü - İzmir)',
    shortName: 'Karayolları (KGM)',
    regionLabel: '2. Bölge Müdürlüğü',
    email: 'info@kgm.gov.tr',
    phone: 'ALO 159',
    website: 'https://www.kgm.gov.tr',
    description: 'Otoyollar, devlet yolları, çevre yolları ve bağlantı kavşaklarının bakımı Karayolları Genel Müdürlüğü sorumluluğundadır.',
    badge: 'Otoyol & Devlet Yolları'
  },
  districts: [
    { id: 'aliaga', district: 'Aliağa', email: 'bilgi@aliaga.bel.tr', website: 'https://www.aliaga.bel.tr', coords: [38.8034, 26.9714] },
    { id: 'balcova', district: 'Balçova', email: 'info@balcova.bel.tr', website: 'https://www.balcova.bel.tr', coords: [38.3953, 27.0579] },
    { id: 'bayindir', district: 'Bayındır', email: 'info@bayindir.bel.tr', website: 'https://www.bayindir.bel.tr', coords: [38.22, 27.6484] },
    { id: 'bayrakli', district: 'Bayraklı', email: 'iletisim@bayrakli.bel.tr', website: 'https://www.bayrakli.bel.tr', coords: [38.4651, 27.1634] },
    { id: 'bergama', district: 'Bergama', email: 'info@bergama.bel.tr', website: 'https://www.bergama.bel.tr', coords: [39.1189, 27.1774] },
    { id: 'beydag', district: 'Beydağ', email: '', website: 'https://www.beydag.bel.tr', contactUrl: 'https://www.beydag.bel.tr/iletisim/', coords: [38.087, 28.2107] },
    { id: 'bornova', district: 'Bornova', email: 'iletisimmerkezi@bornova.bel.tr', website: 'https://www.bornova.bel.tr', coords: [38.4662, 27.2192] },
    { id: 'buca', district: 'Buca', email: 'info@buca.bel.tr', website: 'https://www.buca.bel.tr', coords: [38.3835, 27.1687] },
    { id: 'cesme', district: 'Çeşme', email: 'info@cesme.bel.tr', website: 'https://www.cesme.bel.tr', coords: [38.3244, 26.303] },
    { id: 'cigli', district: 'Çiğli', email: 'halklailiskiler@cigli.bel.tr', website: 'https://www.cigli.bel.tr', coords: [38.4944, 27.0616] },
    { id: 'dikili', district: 'Dikili', email: 'info@izmir-dikili.bel.tr', website: 'https://izmir-dikili.bel.tr', coords: [39.075, 26.8892] },
    { id: 'foca', district: 'Foça', email: 'bilgi@foca.bel.tr', website: 'https://www.foca.bel.tr', coords: [38.6689, 26.7548] },
    { id: 'gaziemir', district: 'Gaziemir', email: 'info@gaziemir.bel.tr', website: 'https://www.gaziemir.bel.tr', coords: [38.3213, 27.1269] },
    { id: 'guzelbahce', district: 'Güzelbahçe', email: 'info@guzelbahce.bel.tr', website: 'https://www.guzelbahce.bel.tr', coords: [38.3755, 26.8756] },
    { id: 'karabaglar', district: 'Karabağlar', email: 'him@karabaglar.bel.tr', website: 'https://www.karabaglar.bel.tr', coords: [38.399, 27.1269] },
    { id: 'karaburun', district: 'Karaburun', email: 'info@karaburun.bel.tr', website: 'https://www.karaburun.bel.tr', coords: [38.6354, 26.5098] },
    { id: 'karsiyaka', district: 'Karşıyaka', email: 'info@karsiyaka.bel.tr', website: 'https://www.karsiyaka.bel.tr', coords: [38.5034, 27.1135] },
    { id: 'kemalpasa', district: 'Kemalpaşa', email: 'info@izmir-kemalpasa.bel.tr', website: 'https://izmir-kemalpasa.bel.tr', coords: [38.4276, 27.4164] },
    { id: 'kinik', district: 'Kınık', email: 'info@kinik.bel.tr', website: 'https://www.kinik.bel.tr', coords: [39.0876, 27.3805] },
    { id: 'kiraz', district: 'Kiraz', email: 'bilgi@kiraz.bel.tr', website: 'https://www.kiraz.bel.tr', coords: [38.2304, 28.2016] },
    { id: 'konak', district: 'Konak', email: 'konak@konak.bel.tr', website: 'https://www.konak.bel.tr', coords: [38.4193, 27.1285] },
    { id: 'menderes', district: 'Menderes', email: 'info@menderes.bel.tr', website: 'https://www.menderes.bel.tr', coords: [38.2552, 27.1381] },
    { id: 'menemen', district: 'Menemen', email: 'belediyeiletisim@menemen.bel.tr', website: 'https://www.menemen.bel.tr', coords: [38.6114, 27.0718] },
    { id: 'narlidere', district: 'Narlıdere', email: 'info@narlidere.bel.tr', website: 'https://www.narlidere.bel.tr', coords: [38.3954, 27.0011] },
    { id: 'odemis', district: 'Ödemiş', email: '', website: 'https://www.odemis.bel.tr', contactUrl: 'https://www.odemis.bel.tr/iletisim', coords: [38.2282, 27.9772] },
    { id: 'seferihisar', district: 'Seferihisar', email: 'destek@seferihisar.bel.tr', website: 'https://www.seferihisar.bel.tr', coords: [38.195, 26.8342] },
    { id: 'selcuk', district: 'Selçuk', email: 'info@selcuk.bel.tr', website: 'https://www.selcuk.bel.tr', coords: [37.948, 27.3685] },
    { id: 'tire', district: 'Tire', email: 'tirebel@tire.bel.tr', website: 'https://www.tire.bel.tr', coords: [38.0895, 27.7318] },
    { id: 'torbali', district: 'Torbalı', email: 'torbali@torbali.bel.tr', website: 'https://www.torbali.bel.tr', coords: [38.15, 27.3616] },
    { id: 'urla', district: 'Urla', email: 'info@urla.bel.tr', website: 'https://www.urla.bel.tr', coords: [38.3228, 26.7673] }
  ]
};
