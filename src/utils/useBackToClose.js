import { useEffect, useRef } from 'react';

/**
 * Pencere (veya Rehber sekmesi) açıkken tarayıcı/Android geri tuşu uygulamadan çıkmak yerine pencereyi kapatır.
 * Açılışta geçmişe bir kayıt eklenir; geri tuşu bu kaydı tüketip onClose'u çağırır.
 * Pencere başka yolla kapanırsa eklenen kayıt geri alınır.
 * Kayıt bir sonraki tick'te eklenir: StrictMode'daki çift mount ekstra kayıt bırakmasın.
 */
export default function useBackToClose(isOpen, onClose) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return undefined;

    const marker = `kg-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let pushed = false;
    let closedByBack = false;

    const onPop = () => {
      if (!pushed || closedByBack) return;
      // Hâlâ kendi kaydımızdaysak üstteki başka bir pencere kapanmıştır; bu katman açık kalır
      if (window.history.state?.kgModal === marker) return;
      closedByBack = true;
      onCloseRef.current?.();
    };

    const timer = setTimeout(() => {
      window.history.pushState({ ...(window.history.state || {}), kgModal: marker }, '');
      pushed = true;
      window.addEventListener('popstate', onPop);
    }, 0);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('popstate', onPop);
      if (pushed && !closedByBack && window.history.state?.kgModal === marker) {
        window.history.back();
      }
    };
  }, [isOpen]);
}
