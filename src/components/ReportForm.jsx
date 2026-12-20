import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Sparkles, 
  User, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle,
  ShieldAlert,
  Check,
  MapPin,
  Camera,
  Building2,
  Scale,
  RotateCcw
} from 'lucide-react';
import IssueSelector from './IssueSelector';
import LocationPicker from './LocationPicker';
import AuthoritySelector from './AuthoritySelector';
import MailPreviewModal from './MailPreviewModal';
import { determineResponsibleAuthorities, getCityById, getDistrict, DEFAULT_CITY_ID } from '../data/cities';
import { ISSUE_TYPES } from '../data/issueTypes';
import { scrollToElement, safeGetItem, safeSetItem, safeRemoveItem } from '../utils/helpers';

export default function ReportForm({ preselectedDistrict }) {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isMock = urlParams?.get('mock') === '1';
  const isPreview = urlParams?.get('preview') === '1';

  const kadikoyDistrict = getDistrict('istanbul', 'kadikoy');
  const initialCityId = preselectedDistrict?.cityId
    || (isMock ? 'istanbul' : getCityById(safeGetItem('kentgozu-city', DEFAULT_CITY_ID)).id);

  // Form durumları
  const [selectedIssue, setSelectedIssue] = useState(isMock ? ISSUE_TYPES[0] : null);
  const [locationData, setLocationData] = useState({
    cityId: initialCityId,
    latitude: isMock ? '40.9632' : '',
    longitude: isMock ? '29.0768' : '',
    districtObj: preselectedDistrict || (isMock ? kadikoyDistrict : null),
    districtName: preselectedDistrict ? preselectedDistrict.district : (isMock ? 'Kadıköy' : ''),
    neighbourhood: isMock ? 'Suadiye Mah.' : '',
    road: isMock ? 'Bağdat Caddesi' : '',
    buildingNo: isMock ? 'No: 412' : '',
    landmark: isMock ? 'Şaşkınbakkal Işıklar Yakını' : '',
    fullAddress: isMock ? 'Suadiye Mah. Bağdat Caddesi No: 412, Kadıköy / İstanbul' : '',
    isDetected: isMock
  });
  const [roadType, setRoadType] = useState(isMock ? 'main_artery' : 'neighborhood');
  const [userNote, setUserNote] = useState(isMock ? 'Bağdat Caddesi üzerinde sağ şeritte yaklaşık 20 cm derinliğinde, araç ve motosiklet trafiğini tehlikeye atan derin bir çukur oluşmuştur. Acilen asfalt yama yapılması gerekmektedir.' : '');
  const [userName, setUserName] = useState(() => {
    if (isMock) return 'Vatandaş Bildirimi';
    return safeGetItem('kentgozu-user-name', '');
  });
  const [isDisclaimerAccepted, setIsDisclaimerAccepted] = useState(isMock);
  const [districtAlertDismissed, setDistrictAlertDismissed] = useState(false);

  // Dinamik yetkililer
  const [authorities, setAuthorities] = useState([]);
  const [selectedEmails, setSelectedEmails] = useState([]);
  const authorityListKeyRef = useRef('');
  // Gönderilen bildirimin içeriği; form değişmedikçe tekrar taslak olarak saklanmaz
  const sentDraftKeyRef = useRef(null);

  // Validasyon hata mesajı ve aktif hata adımı
  const [validationError, setValidationError] = useState(null);
  const [validationStep, setValidationStep] = useState(null);

  const clearValidation = () => {
    setValidationError(null);
    setValidationStep(null);
  };

  // Modal durumu
  const [isModalOpen, setIsModalOpen] = useState(isMock && isPreview);

  // Yarım kalan taslak kontrolü (Yalnızca gönder/kopyala açılmadan kapatılan oturumlar için)
  const [draftAlert, setDraftAlert] = useState(() => {
    if (typeof window === 'undefined' || isMock || preselectedDistrict) return null;
    try {
      const saved = safeGetItem('kentgozu-draft-report');
      if (saved) {
        const parsed = JSON.parse(saved);
        const isFresh = Date.now() - (parsed.timestamp || 0) < 48 * 60 * 60 * 1000;
        const hasData = Boolean(
          parsed.issueId || 
          (parsed.userNote && parsed.userNote.trim()) || 
          parsed.locationData?.latitude || 
          parsed.locationData?.districtId
        );
        if (isFresh && hasData) {
          return parsed;
        } else {
          safeRemoveItem('kentgozu-draft-report');
        }
      }
    } catch {
      safeRemoveItem('kentgozu-draft-report');
    }
    return null;
  });

  // Yarım kalan taslağı geri yükle
  const handleRestoreDraft = () => {
    if (!draftAlert) return;
    if (draftAlert.issueId) {
      const matched = ISSUE_TYPES.find((i) => i.id === draftAlert.issueId);
      if (matched) setSelectedIssue(matched);
    }
    if (draftAlert.locationData) {
      const loc = draftAlert.locationData;
      const cityId = getCityById(loc.cityId || DEFAULT_CITY_ID).id;
      const matchedDist = getDistrict(cityId, loc.districtId);
      setLocationData({
        cityId,
        latitude: loc.latitude || '',
        longitude: loc.longitude || '',
        districtObj: matchedDist,
        districtName: loc.districtName || (matchedDist ? matchedDist.district : ''),
        neighbourhood: loc.neighbourhood || '',
        road: loc.road || '',
        buildingNo: loc.buildingNo || '',
        landmark: loc.landmark || '',
        fullAddress: loc.fullAddress || '',
        isDetected: Boolean(loc.isDetected)
      });
    }
    if (draftAlert.roadType) {
      setRoadType(draftAlert.roadType);
    }
    if (draftAlert.userNote) {
      setUserNote(draftAlert.userNote);
    }
    setDraftAlert(null);
  };

  // Taslağı sil ve sıfırla
  const handleDiscardDraft = () => {
    safeRemoveItem('kentgozu-draft-report');
    setDraftAlert(null);
  };

  // Taslakta saklanan form içeriği (zaman damgası hariç)
  const buildDraftContent = () => ({
    issueId: selectedIssue?.id || null,
    locationData: {
      cityId: locationData.cityId,
      latitude: locationData.latitude,
      longitude: locationData.longitude,
      districtId: locationData.districtObj?.id || null,
      districtName: locationData.districtName,
      neighbourhood: locationData.neighbourhood,
      road: locationData.road,
      buildingNo: locationData.buildingNo,
      landmark: locationData.landmark,
      fullAddress: locationData.fullAddress,
      isDetected: locationData.isDetected
    },
    roadType,
    userNote
  });

  // Form doldurulurken taslağı yerel hafızaya kaydet (Gönder/kopyala modalı açılmadığı sürece)
  useEffect(() => {
    if (isMock || isModalOpen || draftAlert) return;

    const hasContent = Boolean(
      selectedIssue ||
      (userNote && userNote.trim()) ||
      locationData.latitude ||
      (locationData.fullAddress && !preselectedDistrict)
    );

    if (!hasContent) {
      safeRemoveItem('kentgozu-draft-report');
      return;
    }

    const draftContent = buildDraftContent();
    const draftKey = JSON.stringify(draftContent);
    if (sentDraftKeyRef.current === draftKey) return;

    const timer = setTimeout(() => {
      safeSetItem('kentgozu-draft-report', JSON.stringify({ ...draftContent, timestamp: Date.now() }));
    }, 600);

    return () => clearTimeout(timer);
  }, [selectedIssue, locationData, roadType, userNote, isMock, isModalOpen, draftAlert, preselectedDistrict]);

  useEffect(() => {
    if (preselectedDistrict) {
      setDistrictAlertDismissed(false);
      setLocationData((prev) => {
        const isDifferentDistrict = prev.districtObj && prev.districtObj.id !== preselectedDistrict.id;
        if (isDifferentDistrict) {
          return {
            cityId: preselectedDistrict.cityId,
            latitude: '',
            longitude: '',
            districtObj: preselectedDistrict,
            districtName: preselectedDistrict.district,
            neighbourhood: '',
            road: '',
            buildingNo: '',
            landmark: '',
            fullAddress: `${preselectedDistrict.district} / ${getCityById(preselectedDistrict.cityId).name}`,
            isDetected: false
          };
        }
        return {
          ...prev,
          cityId: preselectedDistrict.cityId,
          districtObj: preselectedDistrict,
          districtName: preselectedDistrict.district,
          fullAddress: prev.fullAddress || `${preselectedDistrict.district} / ${getCityById(preselectedDistrict.cityId).name}`
        };
      });
      clearValidation();
    }
  }, [preselectedDistrict]);

  useEffect(() => {
    const list = determineResponsibleAuthorities({
      cityId: locationData.cityId,
      districtObj: locationData.districtObj,
      roadType,
      issueTypeId: selectedIssue?.id || ''
    });

    setAuthorities(list);
    // Kurum listesi değiştiğinde e-postası olan tüm kurumlar varsayılan olarak seçilir:
    // asıl yetkili "Kime", diğerleri "Bilgi (CC)". Liste aynı kalırsa kullanıcının seçimi korunur.
    const newEmails = list.map((a) => a.email).filter(Boolean);
    const listKey = newEmails.join('|');
    const sameList = authorityListKeyRef.current === listKey;
    authorityListKeyRef.current = listKey;
    setSelectedEmails((prevSelected) => {
      if (sameList && prevSelected.length > 0) {
        return newEmails.filter((email) => prevSelected.includes(email));
      }
      return newEmails;
    });
  }, [locationData.cityId, locationData.districtObj, roadType, selectedIssue]);

  // Son seçilen ili bir sonraki ziyaret için hatırla
  useEffect(() => {
    if (!isMock && locationData.cityId) safeSetItem('kentgozu-city', locationData.cityId);
  }, [locationData.cityId, isMock]);

  const handleSelectIssue = (issue) => {
    setSelectedIssue(issue);
    clearValidation();
    if (issue) {
      const sample = (issue.placeholder || '').replace(/^Örn:\s*/, '');
      const sampleTexts = ISSUE_TYPES.map((i) => (i.placeholder || '').replace(/^Örn:\s*/, ''));
      const isPreviousSample = sampleTexts.includes(userNote.trim());
      if (!userNote.trim() || isPreviousSample) {
        setUserNote(sample);
      }
    }
  };

  // Seçim sırası her zaman kurum listesinin sırasını izler; böylece asıl yetkili "Kime" alanında kalır
  const orderByAuthorities = (emails) =>
    authorities.map((a) => a.email).filter((e) => e && emails.includes(e));

  const toggleEmailSelection = (email) => {
    clearValidation();
    setSelectedEmails((prev) => {
      if (prev.includes(email)) {
        if (prev.length === 1) return prev;
        return prev.filter((e) => e !== email);
      }
      return orderByAuthorities([...prev, email]);
    });
  };

  const handleReportSent = () => {
    safeRemoveItem('kentgozu-draft-report');
    sentDraftKeyRef.current = JSON.stringify(buildDraftContent());
  };

  const handleOpenPreview = (e) => {
    e.preventDefault();
    clearValidation();

    if (!selectedIssue) {
      setValidationError('Lütfen bildirmek istediğiniz sorun türünü seçiniz (Adım 1).');
      setValidationStep(1);
      scrollToElement('step-issue-selector');
      return;
    }

    if (!locationData.districtObj && roadType !== 'highway') {
      setValidationError('Lütfen sorunun bulunduğu ilçeyi seçiniz veya GPS ile konumunuzu belirleyiniz (Adım 2).');
      setValidationStep(2);
      scrollToElement('step-location-picker');
      return;
    }

    if (selectedEmails.length === 0) {
      setValidationError(authorities.some((a) => a.email)
        ? 'Lütfen en az bir yetkili kurum e-posta adresi seçiniz (Adım 4).'
        : 'Bu kurumlar e-posta adresi yayımlamıyor. Adım 4\'teki "Resmi siteden başvur" bağlantısını kullanabilir veya ilçe seçerek ilçe belediyesini ekleyebilirsiniz.');
      setValidationStep(4);
      scrollToElement('step-authority-selector');
      return;
    }

    if (!isDisclaimerAccepted) {
      setValidationError('Devam etmeden önce lütfen yasal sorumluluk onay kutusunu işaretleyiniz (Adım 5).');
      setValidationStep(5);
      scrollToElement('step-disclaimer');
      return;
    }

    if (!isMock) {
      safeSetItem('kentgozu-draft-report', JSON.stringify({ ...buildDraftContent(), timestamp: Date.now() }));
    }
    // Taslak burada silinmez: kullanıcı e-posta uygulamasına geçerken Android uygulamayı kapatırsa
    // form kaybolmasın. Taslak ancak gönder/kopyala/paylaş kullanılınca (handleReportSent) silinir.
    setDraftAlert(null);
    setIsModalOpen(true);
  };

  // İlerleme adımları hesaplama
  const isStep1Done = Boolean(selectedIssue);
  const isStep2Done = Boolean(locationData.districtObj || roadType === 'highway');
  const isStep3Done = userNote.trim().length > 0;
  const isStep4Done = selectedEmails.length > 0;
  const isFormReady = isStep1Done && isStep2Done && isStep4Done && isDisclaimerAccepted;

  const missingSteps = [
    !isStep1Done && 'Adım 1 (Sorun Türü)',
    !isStep2Done && 'Adım 2 (İlçe)',
    !isStep4Done && 'Adım 4 (Yetkili Kurum)',
    !isDisclaimerAccepted && 'Adım 5 (Yasal Onay)'
  ].filter(Boolean);

  const sampleText = selectedIssue ? (selectedIssue.placeholder || '').replace(/^Örn:\s*/, '').trim() : '';
  const isUsingSampleNote = Boolean(sampleText && userNote.trim() === sampleText);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs relative overflow-hidden transition-colors">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-xs font-semibold border border-blue-200/60 dark:border-blue-800/60">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Hızlı & Doğrudan Resmi Bildirim</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Kentsel Aksaklığı Bildirin, Yetkili Kuruma İletelim
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Yoldaki bir çukur, kırık mazgal, yanmayan sokak lambası veya kaldırım çökmesi ile mi karşılaştınız?
            Sorunu ve konumu seçin; KentGözü yetkili kurumu (ilçe belediyesi, büyükşehir belediyesi, su idaresi, elektrik dağıtım şirketi veya Karayolları) eşleştirip mevzuata uygun resmi başvuru taslağınızı hazırlasın.
          </p>
        </div>
      </div>

      {/* Kurum Rehberinden Seçilen İlçe Bilgilendirme Bandı */}
      {preselectedDistrict && !districtAlertDismissed && (
        <div className="p-3.5 sm:p-4 bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/80 rounded-2xl flex items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-emerald-900 dark:text-emerald-200 block">
                {preselectedDistrict.district} Belediyesi Seçildi
              </span>
              <p className="text-emerald-800/90 dark:text-emerald-300/90 text-[11px]">
                Rehberden seçtiğiniz ilçe forma tanımlandı. Aşağıdan sorun türünü seçerek devam edebilirsiniz.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDistrictAlertDismissed(true)}
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-200 px-2 py-1 rounded-lg hover:bg-emerald-100/60 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer shrink-0"
          >
            Tamam
          </button>
        </div>
      )}

      {/* Yarım Kalan Bildirim Taslağı Bildirimi */}
      {draftAlert && (
        <div className="p-3.5 sm:p-4 bg-blue-50/90 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-800/80 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <RotateCcw className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-blue-900 dark:text-blue-100 block">
                Yarım Kalan Bildirim Taslağınız Var
              </span>
              <p className="text-blue-700 dark:text-blue-300 text-[11px]">
                Önceki oturumunuzda doldurduğunuz ancak henüz göndermediğiniz taslağa kaldığınız yerden devam edebilirsiniz.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              type="button"
              onClick={handleRestoreDraft}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl cursor-pointer transition-colors shadow-2xs"
            >
              Kaldığım Yerden Devam Et
            </button>
            <button
              type="button"
              onClick={handleDiscardDraft}
              className="px-2.5 py-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium cursor-pointer"
            >
              Temizle
            </button>
          </div>
        </div>
      )}

      {/* Adım İlerleme Çubuğu (Stepper - Responsive & Accessible) */}
      <nav aria-label="Bildirim adımları" className="bg-white dark:bg-slate-900 p-2.5 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center justify-between w-full text-xs gap-1 sm:gap-2">
          {/* Adım 1 */}
          <button 
            type="button" 
            onClick={() => scrollToElement('step-issue-selector')}
            className="flex items-center gap-1 sm:gap-1.5 cursor-pointer group shrink-0"
            aria-label="Adım 1: Sorun Türü"
            aria-current={validationStep === 1 ? 'step' : undefined}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
              isStep1Done ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white'
            }`}>
              {isStep1Done ? '✓' : '1'}
            </span>
            <span className={`font-semibold hidden xs:inline sm:inline text-[11px] sm:text-xs ${isStep1Done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`}>
              Sorun
            </span>
          </button>

          <div className="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700 min-w-1 sm:min-w-3" aria-hidden="true" />

          {/* Adım 2 */}
          <button 
            type="button" 
            onClick={() => scrollToElement('step-location-picker')}
            className="flex items-center gap-1 sm:gap-1.5 cursor-pointer group shrink-0"
            aria-label="Adım 2: Konum"
            aria-current={validationStep === 2 ? 'step' : undefined}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
              isStep2Done ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}>
              {isStep2Done ? '✓' : '2'}
            </span>
            <span className={`font-semibold hidden xs:inline sm:inline text-[11px] sm:text-xs ${isStep2Done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
              Konum
            </span>
          </button>

          <div className="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700 min-w-1 sm:min-w-3" aria-hidden="true" />

          {/* Adım 3 */}
          <button 
            type="button" 
            onClick={() => scrollToElement('step-description')}
            className="flex items-center gap-1 sm:gap-1.5 cursor-pointer group shrink-0"
            aria-label="Adım 3: Açıklama"
            aria-current={validationStep === 3 ? 'step' : undefined}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
              isStep3Done ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}>
              {isStep3Done ? '✓' : '3'}
            </span>
            <span className={`font-semibold hidden xs:inline sm:inline text-[11px] sm:text-xs ${isStep3Done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
              Açıklama
            </span>
          </button>

          <div className="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700 min-w-1 sm:min-w-3" aria-hidden="true" />

          {/* Adım 4 */}
          <button 
            type="button" 
            onClick={() => scrollToElement('step-authority-selector')}
            className="flex items-center gap-1 sm:gap-1.5 cursor-pointer group shrink-0"
            aria-label="Adım 4: Yetkili Kurum"
            aria-current={validationStep === 4 ? 'step' : undefined}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
              isStep4Done ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}>
              {isStep4Done ? '✓' : '4'}
            </span>
            <span className={`font-semibold hidden xs:inline sm:inline text-[11px] sm:text-xs ${isStep4Done ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
              Yetkili
            </span>
          </button>

          <div className="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700 min-w-1 sm:min-w-3" aria-hidden="true" />

          {/* Adım 5 */}
          <button 
            type="button" 
            onClick={() => scrollToElement('step-disclaimer')}
            className="flex items-center gap-1 sm:gap-1.5 cursor-pointer group shrink-0"
            aria-label="Adım 5: Yasal Onay"
            aria-current={validationStep === 5 ? 'step' : undefined}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors ${
              isDisclaimerAccepted ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}>
              {isDisclaimerAccepted ? '✓' : '5'}
            </span>
            <span className={`font-semibold hidden xs:inline sm:inline text-[11px] sm:text-xs ${isDisclaimerAccepted ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
              Onay
            </span>
          </button>
        </div>
      </nav>

      {/* Validasyon Hata Bildirimi (Inline Alert) */}
      {validationError && (
        <div className="p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-2xl flex items-start gap-3 animate-in fade-in duration-200">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-red-900 dark:text-red-200">Eksik Bilgi Bulunuyor</h4>
            <p className="text-xs text-red-700 dark:text-red-300">{validationError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleOpenPreview} className="space-y-5">
        {/* Adım 1: Sorun Türü */}
        <IssueSelector
          selectedIssue={selectedIssue}
          onSelectIssue={handleSelectIssue}
          isInvalid={validationStep === 1}
        />

        {/* Adım 2: Konum ve Yol Sorumluluk Tipi */}
        <LocationPicker
          locationData={locationData}
          setLocationData={(data) => {
            setLocationData(data);
            clearValidation();
          }}
          roadType={roadType}
          setRoadType={(type) => {
            setRoadType(type);
            clearValidation();
          }}
          isInvalid={validationStep === 2}
        />

        {/* Adım 3: Açıklama ve Vatandaş Bilgisi */}
        <div 
          id="step-description"
          className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 transition-colors"
        >
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <label htmlFor="report-user-note" className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Adım 3: Sorun Açıklaması & Notunuz</span>
                </label>
              </div>

              {selectedIssue && (
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => {
                      const sample = (selectedIssue.placeholder || '').replace(/^Örn:\s*/, '');
                      setUserNote(sample);
                    }}
                    className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer transition-colors"
                    title="Seçili kategoriye özel örnek açıklamayı doldur"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Örnek Metni Doldur</span>
                  </button>
                  {userNote && (
                    <button
                      type="button"
                      onClick={() => setUserNote('')}
                      className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-medium cursor-pointer"
                      title="Açıklamayı temizle"
                    >
                      Temizle
                    </button>
                  )}
                </div>
              )}
            </div>

            <textarea
              id="report-user-note"
              rows={3}
              maxLength={1000}
              placeholder={
                selectedIssue?.placeholder ||
                'Sorunun tam yeri, boyutu veya trafiğe etkisine dair eklemek istediğiniz detaylar...'
              }
              value={userNote}
              onChange={(e) => setUserNote(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              <span className={userNote.length >= 950 ? 'text-amber-600 dark:text-amber-400 font-semibold' : ''}>
                {userNote.length} / 1000 karakter
              </span>
              {isUsingSampleNote && (
                <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>Örnek açıklama eklendi; dilediğiniz gibi düzenleyebilirsiniz.</span>
                </span>
              )}
            </div>
          </div>

          <div className="p-3 bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 rounded-xl text-xs text-blue-900 dark:text-blue-200 flex items-center gap-2.5">
            <Camera className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Varsa olay yeri fotoğraflarını mail uygulamanızdaki ataç butonundan ekleyiniz.</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label htmlFor="report-user-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Adınız Soyadınız (Opsiyonel):
              </label>
              <div className="relative">
                <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  id="report-user-name"
                  type="text"
                  placeholder="Örn: Ahmet Yılmaz"
                  value={userName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setUserName(val);
                    safeSetItem('kentgozu-user-name', val);
                  }}
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                Resmi dilekçe formatında imza yerine eklenir. Boş bırakabilirsiniz.
              </p>
            </div>
          </div>
        </div>

        {/* Adım 4: Yetkili Kurumlar ve İletişim */}
        <AuthoritySelector
          authorities={authorities}
          selectedEmails={selectedEmails}
          toggleEmailSelection={toggleEmailSelection}
          onSetSelectedEmails={(emails) => {
            clearValidation();
            setSelectedEmails(emails);
          }}
          isInvalid={validationStep === 4}
        />

        {/* Adım 5: Yasal Sorumluluk & Doğruluk Onay Kutusu */}
        <div 
          id="step-disclaimer"
          className={`p-4 rounded-2xl border transition-all ${
            validationStep === 5
              ? 'bg-red-50/80 dark:bg-red-950/40 border-red-500 ring-2 ring-red-500/20'
              : 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-200/90 dark:border-amber-900/60'
          }`}
        >
          <label htmlFor="report-disclaimer-checkbox" className="flex items-start gap-3 cursor-pointer select-none">
            <input
              id="report-disclaimer-checkbox"
              type="checkbox"
              checked={isDisclaimerAccepted}
              onChange={(e) => {
                setIsDisclaimerAccepted(e.target.checked);
                clearValidation();
              }}
              className="mt-0.5 w-4 h-4 text-blue-600 rounded border-amber-300 dark:border-amber-700 focus:ring-blue-500 cursor-pointer shrink-0"
            />
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-950 dark:text-amber-200 block flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                <span>Adım 5: Yasal Sorumluluk ve Doğruluk Beyanı:</span>
              </span>
              <p className="text-xs text-amber-900/90 dark:text-amber-300/90 leading-relaxed">
                Gönderilen iletilerdeki ifadelerin ve fotoğrafların doğruluğu tarafıma aittir. Kasıtlı asılsız ihbar veya hakaret niteliğindeki bildirimlerin yasal yaptırıma tabi olabileceğini kabul ve beyan ederim.
              </p>
            </div>
          </label>
        </div>

        {/* Aksiyon Butonu (Sticky Bottom Action Bar) */}
        <div className="sticky bottom-4 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl border border-blue-200 dark:border-blue-900/60 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 transition-colors">
          <div className="text-xs text-slate-600 dark:text-slate-400 text-center sm:text-left">
            <span className="font-bold text-slate-900 dark:text-slate-100 block">
              Hazırlanan Taslak: {selectedEmails.length} Yetkili Kuruma Gönderilecek
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {isFormReady
                ? 'E-posta istemciniz açılacak; kontrol edip tek tıkla göndereceksiniz.'
                : `Devam etmek için eksik adımları tamamlayın: ${missingSteps.join(', ')}.`}
            </span>
          </div>

          <button
            type="submit"
            className={`w-full sm:w-auto px-6 py-3.5 text-white text-sm font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isFormReady
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/25 hover:scale-[1.01] active:scale-[0.99]'
                : 'bg-slate-500 hover:bg-slate-600 dark:bg-slate-700 dark:hover:bg-slate-600 shadow-none'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>E-Posta Taslağını İncele ve Gönder</span>
          </button>
        </div>
      </form>

      {/* Önizleme Modalı */}
      <MailPreviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedIssue={selectedIssue}
        locationData={locationData}
        roadType={roadType}
        userNote={userNote}
        userName={userName}
        selectedEmails={selectedEmails}
        authorities={authorities}
        onSent={handleReportSent}
      />
    </div>
  );
}
