import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Building2, 
  Search, 
  Mail, 
  Phone, 
  MessageSquare, 
  Globe, 
  ExternalLink, 
  Car, 
  Droplet, 
  Lightbulb, 
  Send,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
  Zap,
  X
} from 'lucide-react';
import { CITIES, DEFAULT_CITY_ID, getCityById, getAllElectricityCompanies } from '../data/cities';
import { normalizeTurkish, formatWhatsAppUrl, getCleanPhoneNumber, copyTextToClipboard, safeGetItem, safeSetItem } from '../utils/helpers';

const KIND_STYLES = {
  kgm: { label: 'Otoyol & Devlet Yolu', icon: Car, badge: 'bg-red-100 dark:bg-red-950/80 text-red-800 dark:text-red-300 border-red-200 dark:border-red-900' },
  metro: { label: 'Büyükşehir', icon: Building2, badge: 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-900' },
  water: { label: 'Altyapı & Mazgal', icon: Droplet, badge: 'bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-900' },
  electricity: { label: 'Aydınlatma & Enerji', icon: Zap, badge: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900' }
};

export default function DirectoryView({ onSelectDistrictForReport }) {
  const [cityId, setCityId] = useState(() => getCityById(safeGetItem('kentgozu-city', DEFAULT_CITY_ID)).id);
  const [searchTerm, setSearchTerm] = useState('');
  const [sideFilter, setSideFilter] = useState('ALL');
  const [expandedCards, setExpandedCards] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const toggleCardExpand = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyEmail = async (email, e) => {
    e.stopPropagation();
    const ok = await copyTextToClipboard(email);
    if (ok) {
      setCopiedEmail(email);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(null), 2000);
    }
  };

  const city = getCityById(cityId);

  const handleCityChange = (e) => {
    setCityId(e.target.value);
    setSideFilter('ALL');
    setSearchTerm('');
    safeSetItem('kentgozu-city', e.target.value);
  };

  const mainAuthorities = useMemo(() => [
    { key: `${city.id}-kgm`, auth: city.kgm, kind: 'kgm' },
    { key: `${city.id}-metro`, auth: city.metro, kind: 'metro' },
    { key: `${city.id}-water`, auth: city.water, kind: 'water' },
    ...getAllElectricityCompanies(city).map((auth) => ({ key: `${city.id}-${auth.id}`, auth, kind: 'electricity' }))
  ], [city]);

  const filteredDistricts = useMemo(() => {
    const cleanSearch = normalizeTurkish(searchTerm);
    return city.districts.filter((d) => {
      const cleanDistrict = normalizeTurkish(d.district);
      const cleanName = normalizeTurkish(d.name || '');
      const cleanPhone = (d.phone || '').replace(/\s+/g, '');
      const cleanEmail = normalizeTurkish(d.email || '');

      const matchesSearch = !cleanSearch ||
        cleanDistrict.includes(cleanSearch) ||
        cleanName.includes(cleanSearch) ||
        cleanPhone.includes(cleanSearch) ||
        cleanEmail.includes(cleanSearch);

      const matchesSide = sideFilter === 'ALL' || d.side === sideFilter;
      return matchesSearch && matchesSide;
    });
  }, [city, searchTerm, sideFilter]);

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-800 rounded-2xl p-5 sm:p-6 text-white shadow-md relative overflow-hidden">
        <div className="max-w-2xl space-y-1.5 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-blue-100 text-xs font-semibold backdrop-blur-xs">
            <Building2 className="w-3.5 h-3.5" />
            <span>{city.name} Kurumsal İletişim Rehberi</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Yetkili Kurum & {city.districts.length} İlçe Belediyesi Rehberi
          </h2>
          <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
            Karayolları, {city.metro.shortName}, {city.water.shortName}, elektrik dağıtım şirketi ve {city.name} ilçe belediyelerinin resmi iletişim kanalları.
          </p>
          <div className="pt-2">
            <label htmlFor="directory-city-select" className="sr-only">İl seçin</label>
            <select
              id="directory-city-select"
              value={city.id}
              onChange={handleCityChange}
              className="px-3 py-1.5 rounded-xl bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer"
            >
              {CITIES.map((c) => (
                <option key={c.id} value={c.id} className="text-slate-900">{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Bölgesel ve Kentsel Ana İdareler */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Bölgesel ve Kentsel Ana İdareler</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {mainAuthorities.map(({ key, auth, kind }) => {
            const style = KIND_STYLES[kind];
            const Icon = style.icon;
            const cleanPhone = getCleanPhoneNumber(auth.phone);
            return (
              <div key={key} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${style.badge}`}>
                      <Icon className="w-3 h-3" />
                      {style.label}
                    </span>
                    {auth.phone && cleanPhone && (
                      <a href={`tel:${cleanPhone}`} className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        {auth.phone.split(' / ')[0]}
                      </a>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{auth.name}</h4>
                  <p className={`text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed ${expandedCards[key] ? '' : 'line-clamp-2'}`}>
                    {auth.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleCardExpand(key)}
                    className="text-[11px] text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold mt-1 inline-flex items-center gap-0.5 cursor-pointer select-none"
                  >
                    <span>{expandedCards[key] ? 'Daha Az Göster' : 'Devamını Göster'}</span>
                    {expandedCards[key] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 mt-3 flex items-center justify-between text-xs">
                  {auth.email ? (
                    <>
                      <a
                        href={`mailto:${auth.email}`}
                        className="text-blue-600 dark:text-blue-400 font-medium hover:underline inline-flex items-center gap-1 font-mono text-[11px] min-w-0"
                      >
                        <Mail className="w-3 h-3 shrink-0" />
                        <span className="truncate">{auth.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={(e) => handleCopyEmail(auth.email, e)}
                        className="p-1 text-slate-400 hover:text-blue-600 cursor-pointer shrink-0"
                        title="E-postayı kopyala"
                      >
                        {copiedEmail === auth.email ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </>
                  ) : (
                    <a
                      href={auth.contactUrl || auth.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 inline-flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3" />
                      <span>E-posta yok · Resmi siteden başvur</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* İlçe Belediyeleri */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {city.name} İlçe Belediyeleri
            </h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {filteredDistricts.length} İlçe
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            {/* Arama */}
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                aria-label="İlçe veya telefon ara"
                placeholder="İlçe veya telefon ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-7 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-100 w-full"
              />
              {searchTerm && (
                <button
                  type="button"
                  aria-label="Aramayı temizle"
                  onClick={() => setSearchTerm('')}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 absolute right-1.5 top-1.5 cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Yakaya göre filtre (yalnızca yakası olan iller) */}
            {city.sides && (
              <div className="flex items-center justify-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-xs shrink-0">
                {[{ id: 'ALL', label: 'Tümü' }, ...city.sides.map((side) => ({ id: side.id, label: side.id }))].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSideFilter(opt.id)}
                    className={`px-2 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                      sideFilter === opt.id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs font-semibold' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filteredDistricts.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs text-slate-500 dark:text-slate-400 space-y-2">
            <p className="font-bold text-slate-700 dark:text-slate-200 text-sm">Aramanıza uygun ilçe bulunamadı.</p>
            <p>"{searchTerm}" araması için sonuç yok. Filtreleri temizleyip tekrar deneyebilirsiniz.</p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSideFilter('ALL');
              }}
              className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 rounded-xl font-semibold hover:bg-blue-100 cursor-pointer transition-colors"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredDistricts.map((d) => (
              <div
                key={d.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{d.name}</span>
                    {d.side && (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        d.side === 'Anadolu'
                          ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900'
                          : 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900'
                      }`}>
                        {d.side} Yakası
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 my-2.5">
                    {d.email ? (
                      <div className="flex items-center justify-between gap-1.5 font-mono text-blue-600 dark:text-blue-400 bg-slate-50 dark:bg-slate-800/60 px-2 py-1 rounded-lg">
                        <a href={`mailto:${d.email}`} className="flex items-center gap-1.5 truncate hover:underline">
                          <Mail className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{d.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={(e) => handleCopyEmail(d.email, e)}
                          className="p-1 text-slate-400 hover:text-blue-600 cursor-pointer shrink-0"
                          title="E-postayı kopyala"
                        >
                          {copiedEmail === d.email ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-2 py-1 rounded-lg">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>E-posta yayımlanmıyor, resmi siteden başvurun</span>
                      </div>
                    )}

                    {d.phone && (
                      <a
                        href={`tel:${getCleanPhoneNumber(d.phone)}`}
                        className="flex items-center gap-1.5 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 px-1 transition-colors"
                        title="Telefonla ara"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>{d.phone}</span>
                      </a>
                    )}

                    {d.whatsapp && (
                      <a
                        href={formatWhatsAppUrl(d.whatsapp, 'Merhaba, kentsel aksaklık bildirimi için iletişime geçiyorum.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 px-1 transition-colors hover:underline"
                        title="WhatsApp ihbar hattına mesaj gönder"
                      >
                        <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                        <span>WP: {d.whatsapp}</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mt-2">
                  {(d.contactUrl || d.website) ? (
                    <a
                      href={d.contactUrl || d.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 inline-flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Web Sitesi</span>
                    </a>
                  ) : <span />}

                  <button
                    type="button"
                    onClick={() => onSelectDistrictForReport(d)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 dark:bg-blue-950/70 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-bold transition-colors cursor-pointer border border-blue-200/60 dark:border-blue-800/60 active:scale-95"
                  >
                    <Send className="w-3 h-3" />
                    <span>Bu İlçeye Bildir</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
