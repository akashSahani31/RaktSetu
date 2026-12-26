import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ExternalLink, PhoneCall } from 'lucide-react';
import { RaktSetuLogo } from './RaktSetuLogo';
import { HeartbeatLine } from './HeartbeatLine';
import { APP_CONFIG } from '../config/constants';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="relative z-10 mt-16 border-t border-white/8 bg-[#0B0B10]/90 pb-24 pt-6 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HeartbeatLine subtle className="mb-8" />

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <RaktSetuLogo label={t('brand.name')} />
            <p className="max-w-xs text-sm leading-relaxed text-[#92929D]">
              {t('brand.tagline')} India-focused community blood donor and emergency volunteer bridge.
            </p>
            <a
              href={`tel:${APP_CONFIG.emergencyNumber}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF355E]/40 bg-[#E63950]/15 px-3.5 py-2 text-xs font-semibold text-[#FF8FA3] transition hover:bg-[#E63950]/25"
            >
              <PhoneCall className="h-3.5 w-3.5" /> Emergency India: {APP_CONFIG.emergencyNumber} / {APP_CONFIG.ambulanceNumber}
            </a>
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2 text-sm text-[#92929D]">
              <li><Link className="hover:text-[#FF8FA3]" to="/">{t('nav.home')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/find-blood">{t('nav.findBlood')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/become-a-donor">{t('nav.becomeDonor')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/emergency">{t('nav.emergency')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/volunteers">{t('nav.volunteers')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/hospitals">{t('nav.hospitals')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/community">{t('nav.community')}</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/about">{t('nav.about')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer.support')}
            </h3>
            <ul className="space-y-2 text-sm text-[#92929D]">
              <li><Link className="hover:text-[#FF8FA3]" to="/faq">Help Centre & FAQs</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/faq#contact">Contact Us</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/profile">Privacy & DPDP Consent</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/faq#terms">Terms & Conditions</Link></li>
              <li><Link className="hover:text-[#FF8FA3]" to="/admin">Admin Dashboard (Demo)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer.officialResources')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#92929D]">
              <li>
                <a
                  href={APP_CONFIG.eraktkoshUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FF8FA3]"
                >
                  e-RaktKosh (Govt. of India) <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.whoBloodSafetyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FF8FA3]"
                >
                  WHO Blood Safety Guidelines <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.nhpIndiaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FF8FA3]"
                >
                  National Health Portal <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.nbtcsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#FF8FA3]"
                >
                  NBTC / Blood Services <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-[#92929D]/80">
              WHO is referenced solely for educational awareness, not live blood inventory.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-center text-xs text-[#92929D] sm:flex-row sm:text-left">
          <p className="font-medium text-[#FF8FA3]/90">{t('footer.tagline')}</p>
          <p>{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};
