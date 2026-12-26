import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Globe } from 'lucide-react';
import { Modal } from './Modal';
import { SUPPORTED_LANGUAGES } from '../i18n/languages';
import { applyDocumentLanguage } from '../i18n';

interface WelcomeLanguageModalProps {
  open: boolean;
  onClose: () => void;
}

export const WelcomeLanguageModal: React.FC<WelcomeLanguageModalProps> = ({ open, onClose }) => {
  const { i18n, t } = useTranslation();
  const [selected, setSelected] = useState(i18n.language || 'en');

  const handleSelect = (code: string) => {
    setSelected(code);
    i18n.changeLanguage(code);
    applyDocumentLanguage(code);
  };

  const handleContinue = () => {
    localStorage.setItem('raktsetu_lang_selected', 'true');
    onClose();
  };

  return (
    <Modal open={open} onClose={handleContinue} size="lg">
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E63950]/15 text-[#FF8FA3] ring-1 ring-[#E63950]/35">
          <Globe className="h-6 w-6" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">{t('welcome.title')}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#92929D]">{t('welcome.subtitle')}</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {SUPPORTED_LANGUAGES.map((lang) => {
          const active = selected === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              dir={lang.dir}
              className={`group flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition ${
                active
                  ? 'border-[#FF355E] bg-[#E63950]/18 text-white shadow-[0_0_20px_rgba(230,57,80,0.22)]'
                  : 'border-white/8 bg-white/[0.03] text-[#F8F8FA]/85 hover:border-white/20 hover:bg-white/[0.06]'
              }`}
            >
              <div>
                <div className="text-sm font-semibold">{lang.nativeName}</div>
                <div className="text-[11px] text-[#92929D]">
                  {lang.name} {lang.dir === 'rtl' ? '· RTL' : ''}
                </div>
              </div>
              {active && <Check className="h-4 w-4 shrink-0 text-[#FF8FA3]" />}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-center gap-2">
        <button
          onClick={handleContinue}
          className="btn-blood w-full max-w-xs rounded-full px-6 py-3 text-sm font-semibold text-white"
        >
          {t('welcome.continue')}
        </button>
        <p className="text-[11px] text-[#92929D]">
          Demo Mode · Urdu enables full Right-to-Left (RTL) layout.
        </p>
      </div>
    </Modal>
  );
};
