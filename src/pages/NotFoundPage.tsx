import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarCheck, Stethoscope } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pageSeo } from '../data/seoMetadata';
import { translations } from '../data/translations';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t(pageSeo.notFound.title)}
        description={t(pageSeo.notFound.description)}
        keywords={t(pageSeo.notFound.keywords)}
        path="/404"
        noindex
      />

      <section className="bg-gradient-to-b from-[#EAF4FF]/70 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-[760px] px-4 text-center sm:px-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#1769D2]">
            <Stethoscope className="h-7 w-7" strokeWidth={1.7} />
          </div>

          <p className="font-num mt-5 text-sm font-bold tracking-wider text-[#1769D2]">
            404
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0B2D5C]">
            {lang === 'bn'
              ? 'অনুরোধকৃত পৃষ্ঠাটি খুঁজে পাওয়া যায়নি'
              : 'Page Not Found'}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#172B4D]/80 leading-relaxed">
            {t(pageSeo.notFound.description)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0B2D5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1769D2]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t(translations.nav.home)}</span>
            </Link>
            <Link
              to="/treatments"
              className="inline-flex min-h-[46px] items-center rounded-xl border border-[#0B2D5C]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF]"
            >
              {t(translations.nav.treatments)}
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#1769D2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B2D5C]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{t(translations.nav.bookAppointment)}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
