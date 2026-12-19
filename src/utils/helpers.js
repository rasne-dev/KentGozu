/**
 * KentGözü Yardımcı Fonksiyonlar ve Formatlayıcılar
 */

/**
 * Türkçe karakterleri ve aksanları duyarsız hale getirerek arama ve eşleştirme sağlar.
 * Örn: "Kadıköy" -> "kadikoy", "ŞİŞLİ" -> "sisli", "Üsküdar" -> "uskudar"
 */
export function normalizeTurkish(text) {
  if (!text) return '';
  return text
    .toString()
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/i̇/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u');
}

/**
 * Dosya boyutunu insan odaklı okunaklı formata dönüştürür (KB veya MB).
 */
export function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  if (bytes < k * 1024) {
    return `${Math.round(bytes / k)} KB`;
  }
  return `${(bytes / (k * k)).toFixed(1)} MB`;
}

/**
 * İlgili DOM elementine akıcı bir şekilde odaklanıp kaydırır ve dikkat çeker.
 */
export function scrollToElement(elementId) {
  const el = document.getElementById(elementId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('outline-2', 'outline-blue-500', 'transition-all');
    setTimeout(() => {
      el.classList.remove('outline-2', 'outline-blue-500', 'transition-all');
    }, 1800);
  }
}

/**
 * Türkiye telefon numaralarını WhatsApp evrensel bağlantısına (wa.me) dönüştürür.
 * Örn: "0533 123 45 67" -> "https://wa.me/905331234567?text=..."
 */
export function formatWhatsAppUrl(rawPhone, text = '') {
  if (!rawPhone) return null;
  let digits = rawPhone.toString().replace(/[^0-9]/g, '');
  if (!digits) return null;
  if (digits.startsWith('0')) {
    digits = '90' + digits.substring(1);
  } else if (!digits.startsWith('90')) {
    digits = '90' + digits;
  }
  const encodedText = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${encodedText}`;
}

/**
 * Telefon metnini güvenli tel: bağlantı numarasına dönüştürür.
 * Birden fazla numara (örn: "ALO 159 / 0212 312 90 00") varsa birincil numarayı ayıklar.
 */
export function getCleanPhoneNumber(rawPhone) {
  if (!rawPhone) return '';
  const str = rawPhone.toString().trim();
  // ALO 153, ALO 159, ALO 185, ALO 186 gibi kısa hat kontrolü (satır başı veya ALO öbeği ile sınırlı)
  const shortMatch = str.match(/^(?:alo\s*)?(15[39]|18[56])\b/i);
  if (shortMatch) return shortMatch[1];
  // Eğik çizgi veya tireyle ayrılmış ilk kısmı al
  const firstPart = str.split(/[\/|]/)[0].trim();
  return firstPart.replace(/[^0-9]/g, '');
}

/**
 * Kısıtlı tarayıcı/WebView ortamlarında çökme olmadan localStorage okuma yapar.
 */
export function safeGetItem(key, fallback = null) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Kısıtlı tarayıcı/WebView ortamlarında çökme olmadan localStorage yazma yapar.
 */
export function safeSetItem(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Kısıtlı tarayıcı/WebView ortamlarında çökme olmadan localStorage silme yapar.
 */
export function safeRemoveItem(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/**
 * Clipboard API'nin engellendiği WebView veya güvensiz ortamlarda yedek yöntemle panoya kopyalar.
 */
export async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback mekanizmasına geç
  }

  try {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Resmi Türk adresi hiyerarşisine göre açık adres metnini birleştirir.
 */
export function composeTurkishAddress({
  neighbourhood = '',
  road = '',
  buildingNo = '',
  landmark = '',
  districtName = '',
  cityName = 'İstanbul'
}) {
  const cleanBuilding = buildingNo
    ? (/^\s*no\s*:/i.test(buildingNo) ? buildingNo.trim() : `No: ${buildingNo.trim()}`)
    : '';
  const parts = [
    neighbourhood?.trim(),
    road?.trim(),
    cleanBuilding,
    landmark?.trim() ? `(${landmark.trim()})` : '',
    districtName?.trim() ? `${districtName.trim()} / ${cityName}` : cityName
  ].filter(Boolean);

  return parts.join(', ');
}

/**
 * "41.0112210, 28.8439018", "41,0112210, 28,8439018" veya "41.01 28.84" gibi
 * enlem/boylam metnini çözer. Ondalık ayırıcı nokta ya da virgül olabilir.
 * Yazım sırasında yarım değerle iğnenin zıplamaması için her iki sayıda en az 2 ondalık basamak aranır.
 * Geçerli koordinat değilse null döner.
 */
export const parseCoordinates = (text) => {
  const match = String(text || '').trim().match(/^(-?\d{1,3}[.,]\d{2,})\s*[,;\s]\s*(-?\d{1,3}[.,]\d{2,})$/);
  if (!match) return null;
  const lat = parseFloat(match[1].replace(',', '.'));
  const lon = parseFloat(match[2].replace(',', '.'));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { lat, lon };
};
