import React from 'react';
import { Eye, Building2, ShieldCheck, AlertCircle, Sun, Moon, Smartphone, HelpCircle } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, onOpenLegal, onOpenOnboarding, darkMode, onToggleDarkMode, hideApk = false }) {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 shadow-xs transition-colors duration-200 safe-top">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          {/* Logo & Slogan */}
          <div 
            role="button"
            tabIndex={0}
            aria-label="KentGözü Ana Sayfa - Bildirim Formu"
            onClick={() => setActiveTab('report')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveTab('report');
              }
            }}
            className="flex items-center gap-3 cursor-pointer select-none group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Eye className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  Kent<span className="text-blue-600 dark:text-blue-400">Gözü</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800/60">
                  8 Büyükşehir
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Kentsel Aksaklık, Çukur ve Yol Sorunlarını Yetkili Kuruma Bildirin
              </p>
            </div>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full scrollbar-none py-0.5">
            <button
              type="button"
              onClick={() => setActiveTab('report')}
              aria-current={activeTab === 'report' ? 'page' : undefined}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 ${
                activeTab === 'report'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              <span>Bildirim Yap</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('directory')}
              aria-current={activeTab === 'directory' ? 'page' : undefined}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 ${
                activeTab === 'directory'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span className="sm:hidden">Rehber</span>
              <span className="hidden sm:inline">Kurum Rehberi</span>
            </button>

            <button
              onClick={onOpenOnboarding}
              title="Nasıl Çalışır? (Kullanım Rehberi)"
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden sm:inline">Nasıl Çalışır?</span>
            </button>

            {!hideApk && (
              <a
                href="https://github.com/rasne-dev/KentGozu/releases/latest"
                target="_blank"
                rel="noreferrer"
                title="Resmi Android Uygulamasını (APK) İndir"
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden sm:inline">APK</span>
              </a>
            )}

            <button
              onClick={onOpenLegal}
              title="Yasal Haklar ve Bilgilendirme"
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden md:inline">Yasal Haklar</span>
            </button>

            {/* Dark Mode Toggle Button */}
            <button
              onClick={onToggleDarkMode}
              title={darkMode ? 'Aydınlık Temaya Geç' : 'Karanlık Temaya Geç'}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
