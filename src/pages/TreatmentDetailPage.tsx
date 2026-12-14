import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Phone,
} from 'lucide-react';
import { getTreatmentBySlug, treatmentsData } from '../data/treatments';
import { siteConfig } from '../config/siteConfig';
import { translations } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { getTreatmentSeo, pageSeo } from '../data/seoMetadata';
import { mediaAssets } from '../data/media';
import { SeoHead, type BreadcrumbItem } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { AppointmentBanner } from '../components/AppointmentBanner';

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, tn, formatNum, tList } = useLanguage();
  const treatment = slug ? getTreatmentBySlug(slug) : undefined;

  if (!treatment) {
    return (
      <>
        <SeoHead
          title={t(pageSeo.notFound.title)}
          description={t(pageSeo.notFound.description)}
          path={`/treatments/${slug || ''}`}
          noindex
        />
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-[800px] px-4 text-center">
            <h1 className="text-2xl font-bold text-[#0B2D5C]">
              {t(translations.treatments.notFoundTitle)}
            </h1>
            <Link
              to="/treatments"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1769D2] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t(translations.treatments.backToDirectory)}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const currentIdx = treatmentsData.findIndex((item) => item.slug === treatment.slug);
  const nextTreatment =
    treatmentsData[(currentIdx + 1) % treatmentsData.length];

  const seo = getTreatmentSeo(treatment, lang);
  const breadcrumbs: BreadcrumbItem[] = [
    { name: t(translations.nav.home), path: '/' },
    { name: t(translations.nav.treatments), path: '/treatments' },
    { name: t(treatment.title), path: `/treatments/${treatment.slug}` },
  ];

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={`/treatments/${treatment.slug}`}
        imagePath={mediaAssets[treatment.imageKey]}
        imageAlt={`${t(treatment.title)} — ${t(siteConfig.chamber.name)}`}
        breadcrumbs={breadcrumbs}
        medicalCondition={{
          name: t(treatment.title),
          description: t(treatment.shortSummary),
        }}
      />

      {/* Breadcrumb & Hero Header */}
      <section className="bg-gradient-to-b from-[#EAF4FF]/70 to-white py-7 sm:py-14">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />
          <Link
            to="/treatments"
            className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>{t(translations.treatments.backToDirectory)}</span>
          </Link>

          <div className="mt-4 sm:mt-6 grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white border border-[#0B2D5C]/10 text-[#1769D2]">
                  <TreatmentIcon name={treatment.iconName} className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-[#0B2D5C]/55 tabular-nums">
                  {lang === 'bn'
                    ? `${treatment.orderNumber.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])} / ১৪`
                    : `${treatment.orderNumber} / 14`}
                </span>
              </div>

              <h1 className="mt-3 sm:mt-4 text-2xl sm:text-4xl font-bold text-[#0B2D5C] leading-tight">
                {t(treatment.title)}
              </h1>

              <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/85 leading-relaxed">
                {t(treatment.shortSummary)}
              </p>

              <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-1.5 sm:gap-2 rounded-xl bg-[#1769D2] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#0B2D5C]"
                >
                  <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{t(translations.nav.bookAppointment)}</span>
                </Link>
                <a
                  href={siteConfig.chamber.phones[0].tel}
                  className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-1.5 sm:gap-2 rounded-xl border border-[#0B2D5C]/15 bg-white px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
                  <span>
                    {lang === 'bn'
                      ? siteConfig.chamber.phones[0].displayBn
                      : siteConfig.chamber.phones[0].display}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0B2D5C]/10 aspect-[16/10] sm:aspect-[4/3] bg-[#F6F8FB]">
                <ResponsiveImage
                  imageKey={treatment.imageKey}
                  alt={`${t(treatment.title)} — ${t(siteConfig.chamber.name)}`}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured 6-Part Clinical Guide */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
          {/* 1. What is the condition? */}
          <div className="rounded-2xl border border-[#0B2D5C]/10 bg-[#F6F8FB] p-4 sm:p-8">
            <h2 className="text-base sm:text-xl font-bold text-[#0B2D5C]">
              {t(translations.treatments.sections.whatIsIt)}
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/85 leading-relaxed">
              {tn(treatment.whatIsIt)}
            </p>
          </div>

          {/* 2 & 3. Symptoms and Possible Causes */}
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-7">
              <h2 className="text-base sm:text-lg font-bold text-[#0B2D5C]">
                {t(translations.treatments.sections.symptoms)}
              </h2>
              <ul className="mt-2.5 sm:mt-4 space-y-2 sm:space-y-3">
                {tList(treatment.commonSymptoms).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-base text-[#172B4D]/85">
                    <CheckCircle2 className="mt-0.5 sm:mt-1 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#1769D2]" />
                    <span>{formatNum(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-7">
              <h2 className="text-base sm:text-lg font-bold text-[#0B2D5C]">
                {t(translations.treatments.sections.causes)}
              </h2>
              <ul className="mt-2.5 sm:mt-4 space-y-2 sm:space-y-3">
                {tList(treatment.possibleCauses).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-base text-[#172B4D]/85">
                    <CheckCircle2 className="mt-0.5 sm:mt-1 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#1769D2]" />
                    <span>{formatNum(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4. How is it diagnosed? */}
          <div className="rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-8">
            <h2 className="text-base sm:text-xl font-bold text-[#0B2D5C]">
              {t(translations.treatments.sections.diagnosis)}
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/85 leading-relaxed">
              {tn(treatment.diagnosis)}
            </p>
          </div>

          {/* 5 & 6. Treatment Approaches and When to Consult */}
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#0B2D5C]/10 bg-[#F6F8FB] p-4 sm:p-7">
              <h2 className="text-base sm:text-lg font-bold text-[#0B2D5C]">
                {t(translations.treatments.sections.approaches)}
              </h2>
              <ul className="mt-2.5 sm:mt-4 space-y-2 sm:space-y-3">
                {tList(treatment.treatmentApproaches).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-base text-[#172B4D]/85">
                    <CheckCircle2 className="mt-0.5 sm:mt-1 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#1769D2]" />
                    <span>{formatNum(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1769D2]/25 bg-[#EAF4FF]/55 p-4 sm:p-7">
              <h2 className="text-base sm:text-lg font-bold text-[#0B2D5C]">
                {t(translations.treatments.sections.whenToConsult)}
              </h2>
              <ul className="mt-2.5 sm:mt-4 space-y-2 sm:space-y-3">
                {tList(treatment.whenToConsult).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-base text-[#0B2D5C]">
                    <CheckCircle2 className="mt-0.5 sm:mt-1 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#1769D2]" />
                    <span>{formatNum(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Medical Responsibility Disclaimer */}
          <div className="rounded-2xl border border-[#0B2D5C]/12 bg-[#F6F8FB] p-4 sm:p-6">
            <p className="text-[11px] sm:text-sm text-[#172B4D]/80 leading-relaxed">
              {t(translations.treatments.medicalNotice)}
            </p>
          </div>

          {/* Next Treatment Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0B2D5C]/10 pt-5 sm:pt-6">
            <Link
              to="/treatments"
              className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#0B2D5C] hover:text-[#1769D2]"
            >
              <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>{t(translations.treatments.backToDirectory)}</span>
            </Link>

            <Link
              to={`/treatments/${nextTreatment.slug}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
            >
              <span>{t(nextTreatment.title)}</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}
