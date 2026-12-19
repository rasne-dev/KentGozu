import { normalizeTurkish } from '../../utils/helpers.js';
import istanbul from './istanbul.js';
import ankara from './ankara.js';
import izmir from './izmir.js';
import bursa from './bursa.js';
import kocaeli from './kocaeli.js';
import sakarya from './sakarya.js';
import tekirdag from './tekirdag.js';
import antalya from './antalya.js';

// Desteklenen büyükşehirler. Her şehir dosyası aynı şemayı izler:
// { id, name, center, viewbox, sides?, highwayLabel?, metro, water, electricity, kgm, districts[] }
// electricity tek kurum ya da `sides` varsa yaka adına göre { Avrupa: {...}, Anadolu: {...} } olabilir.
// İlçe kayıtlarında email boş bırakılabilir: doğrulanamayan adres tahmin edilmez, kurum yalnızca telefon/web ile gösterilir.
const RAW_CITIES = [istanbul, ankara, izmir, bursa, kocaeli, sakarya, tekirdag, antalya];

export const CITIES = RAW_CITIES.map((city) => ({
  ...city,
  districts: city.districts.map((d) => ({
    ...d,
    cityId: city.id,
    name: d.name || `${d.district} Belediyesi`
  }))
}));

export const DEFAULT_CITY_ID = 'istanbul';

export function getCityById(cityId) {
  return CITIES.find((c) => c.id === cityId) || CITIES.find((c) => c.id === DEFAULT_CITY_ID);
}

export function findCityByProvince(provinceName) {
  if (!provinceName) return null;
  const clean = normalizeTurkish(provinceName).replace(/\s*(ili|il)\s*$/g, '').trim();
  return CITIES.find((c) => clean.includes(normalizeTurkish(c.name))) || null;
}

export function getDistrict(cityId, districtId) {
  if (!districtId) return null;
  return getCityById(cityId).districts.find((d) => d.id === districtId) || null;
}

export function getElectricityCompany(city, districtObj) {
  if (!city.sides) return city.electricity;
  const side = districtObj?.side || city.sides[0].id;
  return city.electricity[side] || city.electricity[city.sides[0].id];
}

export function getAllElectricityCompanies(city) {
  return city.sides ? city.sides.map((s) => city.electricity[s.id]).filter(Boolean) : [city.electricity];
}

export function getRoadTypes(city) {
  const abbr = city.metro.abbr;
  return [
    {
      id: 'neighborhood',
      label: 'Mahalle İçi / Ara Sokak',
      authorityDesc: 'İlçe Belediyesi yetkisindedir.'
    },
    {
      id: 'main_artery',
      label: 'Ana Cadde / Bulvar / Meydan',
      authorityDesc: `${abbr} (${city.name} Büyükşehir Belediyesi) yetkisindedir.`
    },
    {
      id: 'highway',
      label: city.highwayLabel || 'Otoyol / Devlet Yolu / Çevre Yolu',
      authorityDesc: city.kgm.regionLabel
        ? `Karayolları Genel Müdürlüğü (${city.kgm.regionLabel}) yetkisindedir.`
        : 'Karayolları Genel Müdürlüğü yetkisindedir.'
    },
    {
      id: 'unknown',
      label: 'Emin Değilim (Her İki Kuruma da Gönder)',
      authorityDesc: `İlçe Belediyesi ve ${abbr} ortak bilgilendirilir.`
    }
  ];
}

const SPECIALIZED_ISSUES = [
  'rogar_mazgal',
  'aydinlatma_direk',
  'elektrik_kablo_pano',
  'trafik_isik',
  'yarali_hayvan',
  'basibos_hayvan',
  'hasere_ilaclama',
  'altyapi_kazi',
  'metruk_bina',
  'gida_ruhsat'
];

// Yol tipine ve sorun türüne göre yetkili kurum listesini üretir.
export function determineResponsibleAuthorities({
  cityId = DEFAULT_CITY_ID,
  districtObj,
  roadType = 'neighborhood',
  issueTypeId = ''
}) {
  const city = getCityById(cityId);
  const { metro, water, kgm } = city;
  const abbr = metro.abbr;
  const list = [];

  if (roadType === 'highway') {
    list.push({ ...kgm, role: 'Birincil Yetkili (Otoyol / Devlet Yolu İdaresi)', isPrimary: true });
    list.push({ ...metro, role: 'Bilgilendirme (Büyükşehir Belediyesi)', isPrimary: false });
  } else if (roadType === 'main_artery') {
    list.push({ ...metro, role: 'Birincil Yetkili (Ana Arter & Bulvar İdaresi)', isPrimary: true });
    if (districtObj) {
      list.push({ ...districtObj, role: `İlgili İlçe Belediyesi (${districtObj.district})`, isPrimary: false });
    }
  } else {
    if (districtObj) {
      list.push({ ...districtObj, role: 'Birincil Yetkili (İlçe Belediyesi Fen İşleri / Çözüm Merkezi)', isPrimary: true });
    }
    list.push({ ...metro, role: `Koordinasyon / Destek (${metro.shortName})`, isPrimary: false });
  }

  // Özel ihtisas kurumu devreye girdiğinde genel yol kurumları koordinasyona iner
  if (SPECIALIZED_ISSUES.includes(issueTypeId)) {
    list.forEach((a) => {
      a.isPrimary = false;
      if (a.role?.includes('Birincil Yetkili')) {
        a.role = a.role.replace('Birincil Yetkili', 'Koordinasyon & Saha Desteği');
      }
    });
  }

  const districtRole = (label) => districtObj && { ...districtObj, role: `${label}`, isPrimary: true };
  const dn = districtObj?.district;

  switch (issueTypeId) {
    case 'rogar_mazgal':
      list.unshift({ ...water, role: 'İhtisas Yetkilisi (Kanalizasyon & Yağmursuyu Mazgal İdaresi)', isPrimary: true });
      break;
    case 'aydinlatma_direk':
    case 'elektrik_kablo_pano': {
      const area = districtObj?.side || city.name;
      list.unshift({
        ...getElectricityCompany(city, districtObj),
        role: issueTypeId === 'elektrik_kablo_pano'
          ? `Acil İhtisas Yetkilisi (${area} Elektrik Şebeke İdaresi)`
          : `İhtisas Yetkilisi (${area} Elektrik & Aydınlatma Dağıtım)`,
        isPrimary: true
      });
      break;
    }
    case 'trafik_isik':
      list.unshift({ ...metro, role: `Birincil Yetkili (${abbr} Trafik & Sinyalizasyon İdaresi)`, isPrimary: true });
      break;
    case 'yarali_hayvan':
      if (districtObj) list.unshift(districtRole(`Acil Yetkili (${dn} Bel. Veterinerlik & Acil Müdahale)`));
      break;
    case 'basibos_hayvan':
      if (districtObj) list.unshift(districtRole(`Birincil Yetkili (${dn} Bel. Veterinerlik & Zabıta Müdürlüğü)`));
      break;
    case 'hasere_ilaclama':
      if (districtObj) list.unshift(districtRole(`Birincil Yetkili (${dn} Bel. Çevre Koruma & Temizlik İşleri)`));
      break;
    case 'altyapi_kazi':
      if (districtObj) list.unshift({ ...districtObj, role: `Saha Denetim (${dn} Bel. Fen İşleri)`, isPrimary: false });
      list.unshift({ ...metro, role: `Altyapı Denetim (${abbr} AYKOME - Altyapı Koordinasyon)`, isPrimary: true });
      break;
    case 'metruk_bina':
      if (districtObj) list.unshift(districtRole(`Birincil Yetkili (${dn} Bel. İmar ve Şehircilik Müdürlüğü)`));
      break;
    case 'gida_ruhsat':
      if (districtObj) list.unshift(districtRole(`Birincil Yetkili (${dn} Bel. Zabıta ve Ruhsat Denetim)`));
      break;
    default:
      break;
  }

  // Aynı kurumu tekrar listeleme (e-postasız kurumlar id ile ayırt edilir)
  const unique = [];
  const seen = new Set();
  for (const auth of list) {
    const key = auth?.email || `${auth?.cityId || city.id}:${auth?.id}`;
    if (auth && !seen.has(key)) {
      seen.add(key);
      unique.push(auth);
    }
  }

  if (unique.length > 0 && !unique.some((a) => a.isPrimary)) {
    unique[0] = { ...unique[0], isPrimary: true };
  }

  // Asıl yetkili(ler) en üstte; e-postası olan kurumlar aynı önem sırasında önce gelir.
  // Gönderimde listedeki ilk e-posta "Kime", diğerleri "Bilgi (CC)" olur.
  const rank = (a) => (a.isPrimary ? 0 : 2) + (a.email ? 0 : 1);
  return unique
    .map((a, i) => ({ a, i }))
    .sort((x, y) => rank(x.a) - rank(y.a) || x.i - y.i)
    .map(({ a }) => a);
}

export function findDistrictByName(cityId, districtName) {
  if (!districtName) return null;
  const districts = getCityById(cityId).districts;
  const clean = normalizeTurkish(districtName)
    .replace(/\s*(ilcesi|belediyesi|ilce|belediye)\s*/g, '')
    .trim();

  const exact = districts.find((d) => normalizeTurkish(d.district) === clean);
  if (exact) return exact;

  return districts.find((d) => {
    const dClean = normalizeTurkish(d.district);
    return clean.includes(dClean) || (clean.length >= 4 && dClean.includes(clean));
  }) || null;
}

// Nominatim yanıtından il ve ilçe eşleştirmesi
export function resolveLocationFromNominatim(data, fallbackCityId = DEFAULT_CITY_ID) {
  const addr = data?.address || {};
  const province = addr.province || addr.state || addr.city || '';
  // İl alanı yoksa görünen adın son parçalarına bak ("Ankara Caddesi" gibi sokak adları yanıltmasın)
  const tailOfDisplayName = (data?.display_name || '').split(',').slice(-3).join(',');
  const detectedCity = findCityByProvince(province)
    || (!province && CITIES.find((c) => normalizeTurkish(tailOfDisplayName).includes(normalizeTurkish(c.name))))
    || null;
  const cityId = detectedCity?.id || fallbackCityId;
  const rawDistrict = addr.county || addr.city_district || addr.town || addr.district || addr.municipality || '';

  let matchedDistrict = detectedCity || !province ? findDistrictByName(cityId, rawDistrict) : null;
  if (!matchedDistrict && detectedCity && data?.display_name) {
    const cleanDisplay = normalizeTurkish(data.display_name);
    const sorted = [...detectedCity.districts].sort((a, b) => b.district.length - a.district.length);
    matchedDistrict = sorted.find((d) => cleanDisplay.includes(normalizeTurkish(d.district))) || null;
  }

  return {
    province,
    detectedCity,
    cityId,
    matchedDistrict,
    rawDistrict,
    isSupported: Boolean(detectedCity)
  };
}
