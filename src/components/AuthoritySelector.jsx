import React, { useState, useRef, useEffect } from 'react';
import { Building2, Check, Mail, Phone, ShieldCheck, Info, MessageSquare, Globe } from 'lucide-react';
import { getCleanPhoneNumber, formatWhatsAppUrl } from '../utils/helpers';

export default function AuthoritySelector({
  authorities,
  selectedEmails,
  toggleEmailSelection,
  onSetSelectedEmails,
  isInvalid = false
}) {
  const [minSelectionHint, setMinSelectionHint] = useState(false);
  const hintTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    };
  }, []);

  const handleToggleEmail = (email) => {
    if (selectedEmails.includes(email) && selectedEmails.length === 1) {
      setMinSelectionHint(true);
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      hintTimerRef.current = setTimeout(() => setMinSelectionHint(false), 2500);
      return;
    }
    setMinSelectionHint(false);
    toggleEmailSelection(email);
  };

  const selectAll = () => {
    setMinSelectionHint(false);
    if (onSetSelectedEmails) {
      onSetSelectedEmails(authorities.map((a) => a.email).filter(Boolean));
    } else {
      authorities.forEach((auth) => {
        if (auth.email && !selectedEmails.includes(auth.email)) {
          toggleEmailSelection(auth.email);
        }
      });
    }
  };

  const selectOnlyPrimary = () => {
    setMinSelectionHint(false);
    const mailable = authorities.filter((a) => a.email);
    const primary = mailable.find((a) => a.isPrimary) || mailable[0];
    if (primary) {
      if (onSetSelectedEmails) {
        onSetSelectedEmails([primary.email]);
      } else {
        authorities.forEach((auth) => {
          if (auth.email === primary.email && !selectedEmails.includes(auth.email)) {
            toggleEmailSelection(auth.email);
          } else if (auth.email !== primary.email && selectedEmails.includes(auth.email)) {
            toggleEmailSelection(auth.email);
          }
        });
      }
    }
  };

  return (
    <div 
      id="step-authority-selector" 
      className={`bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border transition-all ${
        isInvalid 
          ? 'border-red-500 ring-2 ring-red-500/20 shadow-md' 
          : 'border-slate-200 dark:border-slate-800 shadow-xs'
      } space-y-3.5`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
            4
          </span>
          <div>
            <label className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <span>Adım 4: Yetkili Kurumlar & İletişim Kanalları</span>
            </label>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Konumunuza ve sorun türüne göre eşleşen kurumlar. Asıl yetkili kurum "Kime", diğerleri "Bilgi (CC)" olarak eklenir; istemediğinizi kaldırabilirsiniz.
            </p>
          </div>
        </div>

        {authorities.length > 1 && (
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
            <button
              type="button"
              onClick={selectAll}
              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
            >
              Tümünü Seç
            </button>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <button
              type="button"
              onClick={selectOnlyPrimary}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium cursor-pointer"
            >
              Sadece Asıl Yetkili
            </button>
          </div>
        )}
      </div>

      {minSelectionHint && (
        <div
          role="status"
          className="px-3 py-2 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 rounded-xl text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2 animate-in fade-in duration-150"
        >
          <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>En az bir yetkili kurum seçili kalmalıdır.</span>
        </div>
      )}

      {authorities.length === 0 ? (
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-600 dark:text-slate-400 text-center flex items-center justify-center gap-2">
          <Info className="w-4 h-4 text-blue-500" />
          <span>Yetkili kurumları listelemek için lütfen yukarıdan ilçe veya yol tipini seçiniz.</span>
        </div>
      ) : (
        <div className="space-y-2.5">
          {authorities.map((auth) => {
            const hasEmail = Boolean(auth.email);
            const isChecked = hasEmail && selectedEmails.includes(auth.email);
            const isTo = isChecked && selectedEmails[0] === auth.email;
            const cleanPhone = getCleanPhoneNumber(auth.phone);
            const wpUrl = auth.whatsapp ? formatWhatsAppUrl(auth.whatsapp, 'Merhaba, kentsel aksaklık bildirimi için iletişime geçiyorum.') : null;

            return (
              <div
                key={auth.email || `${auth.cityId || ''}:${auth.id}`}
                role={hasEmail ? 'checkbox' : 'group'}
                aria-checked={hasEmail ? isChecked : undefined}
                aria-label={`${auth.name} (${auth.role || 'Yetkili Kurum'})${hasEmail ? ' seçimi' : ''}`}
                tabIndex={hasEmail ? 0 : -1}
                onClick={() => hasEmail && handleToggleEmail(auth.email)}
                onKeyDown={(e) => {
                  if (hasEmail && (e.key === ' ' || e.key === 'Enter')) {
                    e.preventDefault();
                    handleToggleEmail(auth.email);
                  }
                }}
                className={`p-3 sm:p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
                  !hasEmail
                    ? 'border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/40'
                    : isChecked
                    ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/50 shadow-xs ring-1 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 opacity-70 hover:opacity-100'
                } ${hasEmail ? 'cursor-pointer' : ''}`}
              >
                <div className="flex items-start gap-3">
                  {hasEmail ? (
                    <div
                      className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                        isChecked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  ) : (
                    <Phone className="mt-0.5 w-5 h-5 p-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {auth.name}
                      </h5>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        auth.isPrimary
                          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}>
                        {auth.role || 'Yetkili Kurum'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mt-1 flex-wrap">
                      {hasEmail ? (
                        <span className="inline-flex items-center gap-1 font-mono text-blue-700 dark:text-blue-400 font-medium">
                          <Mail className="w-3.5 h-3.5" />
                          {auth.email}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Mail className="w-3.5 h-3.5" />
                          E-posta adresi yayımlanmıyor
                        </span>
                      )}

                      {auth.phone && cleanPhone && (
                        <a
                          href={`tel:${cleanPhone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                          title="Telefonla doğrudan ara"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{auth.phone}</span>
                        </a>
                      )}

                      {!hasEmail && (auth.contactUrl || auth.website) && (
                        <a
                          href={auth.contactUrl || auth.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                          title="Kurumun resmi sitesinden başvuru yapın"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Resmi siteden başvur</span>
                        </a>
                      )}

                      {wpUrl && (
                        <a
                          href={wpUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                          title="WhatsApp ihbar hattına mesaj at"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>

                    {auth.description && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {auth.description}
                      </p>
                    )}
                  </div>
                </div>

                {hasEmail && (
                  <div className="text-right shrink-0">
                    <span className={`text-[11px] font-semibold px-2 py-1 rounded-lg ${
                      isTo
                        ? 'text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-900/40'
                        : isChecked
                        ? 'text-blue-700 dark:text-blue-300 bg-blue-100/60 dark:bg-blue-900/40'
                        : 'text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800'
                    }`}>
                      {isTo ? '✓ Kime (Asıl Alıcı)' : isChecked ? '✓ Bilgi (CC)' : 'Gönderilmeyecek'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
          <p className="text-[11px] text-slate-400 dark:text-slate-500 flex items-start gap-1.5 pt-0.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-px" />
            <span>İletişim bilgileri kamuya açık kaynaklardan derlenmiştir ve güncel olmayabilir. Göndermeden önce alıcıları kontrol ediniz.</span>
          </p>
        </div>
      )}
    </div>
  );
}
