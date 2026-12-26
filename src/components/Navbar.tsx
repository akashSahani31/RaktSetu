import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  ChevronDown,
  Globe,
  Menu,
  PhoneCall,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { RaktSetuLogo } from './RaktSetuLogo';
import { SUPPORTED_LANGUAGES, getLanguageMeta } from '../i18n/languages';
import { applyDocumentLanguage } from '../i18n';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { APP_CONFIG } from '../config/constants';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } = useAppData();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setLangOpen(false);
        setNotifOpen(false);
        setUserOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const currentLang = getLanguageMeta(i18n.language || 'en');

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/find-blood', label: t('nav.findBlood') },
    { to: '/become-a-donor', label: t('nav.becomeDonor') },
    { to: '/emergency', label: t('nav.emergency') },
    { to: '/volunteers', label: t('nav.volunteers') },
    { to: '/hospitals', label: t('nav.hospitals') },
    { to: '/community', label: t('nav.community') },
    { to: '/about', label: t('nav.about') },
  ];

  const handleLangChange = (code: string) => {
    i18n.changeLanguage(code);
    applyDocumentLanguage(code);
    setLangOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#09090D]/88 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.45)]'
          : 'border-b border-white/5 bg-[#09090D]/60 backdrop-blur-xl'
      }`}
    >
      {/* Subtle Demo Mode / Fallback ribbon */}
      <div className="border-b border-white/5 bg-[#15080D]/85 px-4 py-1 text-center text-[11px] text-[#FF8FA3]/90">
        <span className="font-semibold text-[#FF8FA3]">{t('brand.demoBadge')}</span>
        <span className="mx-2 opacity-40">|</span>
        <span className="text-[#F8F8FA]/75">{t('common.emergencyDisclaimer')}</span>
        {currentLang.code !== 'en' && currentLang.code !== 'hi' && (
          <span className="ml-2 hidden text-white/60 sm:inline">({t('common.fallbackNotice')})</span>
        )}
      </div>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <RaktSetuLogo label={t('brand.name')} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
                  isActive
                    ? 'text-white'
                    : 'text-[#92929D] hover:bg-white/[0.04] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 -z-10 rounded-full border border-[#E63950]/40 bg-[#E63950]/18"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="whitespace-nowrap">{link.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => {
                setLangOpen((v) => !v);
                setNotifOpen(false);
                setUserOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#F8F8FA] transition hover:border-white/20 hover:bg-white/[0.08]"
              aria-label="Select Language"
            >
              <Globe className="h-3.5 w-3.5 text-[#FF8FA3]" />
              <span className="hidden sm:inline">{currentLang.nativeName}</span>
              <span className="sm:hidden uppercase">{currentLang.code}</span>
              <ChevronDown className="h-3 w-3 text-[#92929D]" />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  className="glass-strong absolute right-0 mt-2 w-60 max-h-80 overflow-y-auto rounded-2xl p-2 shadow-2xl"
                >
                  <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#92929D]">
                    {t('nav.language')} (13 Indian Languages)
                  </div>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLangChange(lang.code)}
                      dir={lang.dir}
                      className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        currentLang.code === lang.code
                          ? 'bg-[#E63950]/20 text-white'
                          : 'text-[#F8F8FA]/80 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="font-semibold">{lang.nativeName}</span>
                      <span className="text-[11px] text-[#92929D]">
                        {lang.name}
                        {lang.dir === 'rtl' ? ' · RTL' : ''}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen((v) => !v);
                setLangOpen(false);
                setUserOpen(false);
              }}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F8F8FA] transition hover:border-white/20 hover:bg-white/[0.08]"
              aria-label={t('nav.notifications')}
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF355E] px-1 text-[10px] font-bold text-white shadow-[0_0_10px_#FF355E]">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  className="glass-strong absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                    <span className="text-xs font-semibold text-white">
                      {t('nav.notifications')} ({unreadCount} unread)
                    </span>
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-[#FF8FA3] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.actionUrl) navigate(n.actionUrl);
                        }}
                        className={`block w-full px-4 py-3 text-left transition hover:bg-white/[0.05] ${
                          n.isRead ? 'opacity-70' : 'bg-[#E63950]/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white">{n.title}</span>
                          <span className="shrink-0 text-[10px] text-[#92929D]">{n.createdAt}</span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#92929D]">{n.message}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Emergency SOS CTA */}
          <Link
            to="/emergency"
            className="hidden items-center gap-1.5 rounded-full border border-[#FF355E]/50 bg-[#C8102E]/90 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,53,94,0.45)] transition hover:bg-[#FF355E] sm:inline-flex"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>{t('nav.emergencyCta')}</span>
          </Link>

          {/* Auth / User Menu */}
          {user ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => {
                  setUserOpen((v) => !v);
                  setLangOpen(false);
                  setNotifOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/[0.1]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E63950]/25 text-[11px] font-bold text-[#FF8FA3]">
                  {user.fullName.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[90px] truncate">{user.fullName}</span>
                <ChevronDown className="h-3 w-3 text-[#92929D]" />
              </button>

              <AnimatePresence>
                {userOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="glass-strong absolute right-0 mt-2 w-52 rounded-2xl p-2 shadow-2xl"
                  >
                    <div className="border-b border-white/8 px-3 py-2">
                      <p className="truncate text-xs font-semibold text-white">{user.fullName}</p>
                      <p className="text-[11px] capitalize text-[#FF8FA3]">{user.role.replace('_', ' ')}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setUserOpen(false)}
                      className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-white/85 hover:bg-white/[0.06]"
                    >
                      <User className="h-3.5 w-3.5" /> {t('nav.profile')}
                    </Link>
                    <Link
                      to="/admin"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-white/85 hover:bg-white/[0.06]"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" /> {t('nav.admin')} Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserOpen(false);
                        navigate('/');
                      }}
                      className="mt-1 w-full rounded-xl px-3 py-2 text-left text-xs text-[#FF8FA3] hover:bg-[#E63950]/15"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden items-center gap-1.5 md:flex">
              <Link
                to="/login"
                className="rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-[#F8F8FA] transition hover:bg-white/[0.06]"
              >
                {t('nav.login')}
              </Link>
              <Link
                to="/register"
                className="btn-blood rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                {t('nav.register')}
              </Link>
            </div>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white xl:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0C0C11]/98 backdrop-blur-2xl xl:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#E63950]/20 text-white border border-[#E63950]/35'
                        : 'text-[#92929D] hover:bg-white/[0.05] hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/faq"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#92929D] hover:bg-white/[0.05] hover:text-white"
              >
                {t('nav.faq')}
              </NavLink>
              <NavLink
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#92929D] hover:bg-white/[0.05] hover:text-white"
              >
                {t('nav.admin')} Dashboard (Demo)
              </NavLink>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                {user ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-full border border-white/15 py-2 text-center text-xs font-semibold text-white"
                    >
                      {t('nav.profile')}
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="flex-1 rounded-full bg-[#E63950]/20 py-2 text-xs font-semibold text-[#FF8FA3]"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-full border border-white/15 py-2 text-center text-xs font-semibold text-white"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="btn-blood flex-1 rounded-full py-2 text-center text-xs font-semibold text-white"
                    >
                      {t('nav.register')}
                    </Link>
                  </>
                )}
              </div>

              <a
                href={`tel:${APP_CONFIG.emergencyNumber}`}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#C8102E] py-2.5 text-xs font-bold text-white"
              >
                <PhoneCall className="h-4 w-4" /> Call Emergency {APP_CONFIG.emergencyNumber} (India)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
