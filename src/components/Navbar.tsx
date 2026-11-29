import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bone, CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: translations.nav.home, end: true },
    { to: '/about', label: translations.nav.about },
    { to: '/treatments', label: translations.nav.treatments },
    { to: '/journals', label: translations.nav.journals },
    { to: '/blogs', label: translations.nav.blogs },
    { to: '/contact', label: translations.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#0B2D5C]/10 shadow-xs'
          : 'bg-white border-b border-[#0B2D5C]/8'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-[1200px] items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Doctor Brand Wordmark */}
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 sm:gap-2.5 text-[#0B2D5C] sm:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769D2] rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-[#0B2D5C] text-white shrink-0"
          >
            <Bone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2.1} aria-hidden="true" />
          </span>
          <span className="truncate text-[13px] sm:text-base font-bold tracking-tight">
            {t(siteConfig.doctor.shortBrand)}
          </span>
        </Link>

        {/* Zone 2: Clean Typography Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#172B4D]/80"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769D2] rounded-sm ${
                  isActive
                    ? 'text-[#0B2D5C] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#1769D2] after:rounded-full'
                    : 'hover:text-[#0B2D5C]'
                }`
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Appointment CTA + Mobile Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-lg bg-[#F6F8FB] p-0.5 border border-[#0B2D5C]/10"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-label="English"
              aria-pressed={lang === 'en'}
              className={`font-num min-h-[28px] sm:min-h-[34px] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0B2D5C] text-white'
                  : 'text-[#172B4D]/75 hover:text-[#0B2D5C]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              aria-label="Bangla"
              aria-pressed={lang === 'bn'}
              className={`font-num min-h-[28px] sm:min-h-[34px] px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#0B2D5C] text-white'
                  : 'text-[#172B4D]/75 hover:text-[#0B2D5C]'
              }`}
            >
              BN
            </button>
          </div>

          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#1769D2] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B2D5C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2D5C]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" />
            <span>{t(translations.nav.bookAppointment)}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? t(translations.nav.menuClose) : t(translations.nav.menuOpen)
            }
            className="inline-flex lg:hidden h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[#0B2D5C]/12 text-[#0B2D5C] transition-colors hover:bg-[#F6F8FB] cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#0B2D5C]/10 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-[1200px] px-4 py-4 sm:px-6">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EAF4FF] text-[#0B2D5C] font-semibold'
                          : 'text-[#172B4D] hover:bg-[#F6F8FB]'
                      }`
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[#0B2D5C]/10 pt-4">
                <Link
                  to="/contact"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1769D2] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>{t(translations.nav.bookAppointment)}</span>
                </Link>
                <a
                  href={siteConfig.chamber.phones[0].tel}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0B2D5C]/15 bg-[#F6F8FB] px-4 py-2.5 text-sm font-semibold text-[#0B2D5C] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#1769D2]" />
                  <span>
                    {t(translations.nav.callNow)}:{' '}
                    {lang === 'bn'
                      ? siteConfig.chamber.phones[0].displayBn
                      : siteConfig.chamber.phones[0].display}
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
