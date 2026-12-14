import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { treatmentsData } from '../data/treatments';
import { siteConfig } from '../config/siteConfig';
import { translations } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import type { TreatmentGroupId } from '../types/content';
import { pageSeo } from '../data/seoMetadata';
import { SeoHead, type BreadcrumbItem } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { AppointmentBanner } from '../components/AppointmentBanner';

type FilterId = 'all' | TreatmentGroupId;

export function TreatmentsPage() {
  const { lang, t, tn, tList } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<FilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const arthroscopyTrainings = siteConfig.doctor.professionalTraining.filter(
    (item) =>
      item.id === 'nitor-arthroscopy-training' || item.id === 'ao-trauma-basic'
  );
  const arthroscopyRelatedTreatments = treatmentsData.filter((item) =>
    ['acl-injury', 'meniscus-injury', 'rotator-cuff-injuries', 'shoulder-pain'].includes(
      item.slug
    )
  );

  const filterTabs: Array<{ id: FilterId; label: { bn: string; en: string } }> = [
    { id: 'all', label: translations.treatments.groups.all },
    { id: 'knee', label: translations.treatments.groups.knee },
    { id: 'shoulder', label: translations.treatments.groups.shoulder },
    { id: 'spine', label: translations.treatments.groups.spine },
    { id: 'general', label: translations.treatments.groups.general },
  ];

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return treatmentsData.filter((item) => {
      const matchesGroup = activeGroup === 'all' || item.group === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        item.title.en.toLowerCase().includes(q) ||
        item.title.bn.toLowerCase().includes(q) ||
        item.shortSummary.en.toLowerCase().includes(q) ||
        item.shortSummary.bn.toLowerCase().includes(q)
      );
    });
  }, [activeGroup, searchQuery]);

  const breadcrumbs: BreadcrumbItem[] = [
    { name: t(translations.nav.home), path: '/' },
    { name: t(translations.nav.treatments), path: '/treatments' },
  ];

  return (
    <>
      <SeoHead
        title={t(pageSeo.treatments.title)}
        description={t(pageSeo.treatments.description)}
        keywords={t(pageSeo.treatments.keywords)}
        path="/treatments"
        breadcrumbs={breadcrumbs}
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#EAF4FF]/70 to-white py-8 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />
          <div className="max-w-3xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {t(translations.treatments.kicker)}
            </p>
            <h1 className="mt-1.5 sm:mt-2 text-2xl sm:text-4xl font-bold text-[#0B2D5C] leading-tight">
              {t(translations.treatments.heading)}
            </h1>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
              {t(translations.treatments.subheading)}
            </p>
          </div>

          {/* Search and Category Filter Controls */}
          <div className="mt-5 sm:mt-8 flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 rounded-xl bg-[#F6F8FB] p-1 sm:p-1.5 border border-[#0B2D5C]/10">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGroup(tab.id)}
                  className={`min-h-[32px] sm:min-h-[38px] rounded-lg px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeGroup === tab.id
                      ? 'bg-[#0B2D5C] text-white'
                      : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-white'
                  }`}
                >
                  {tn(tab.label)}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#172B4D]/45" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(translations.treatments.searchPlaceholder)}
                className="min-h-[38px] sm:min-h-[44px] w-full rounded-xl border border-[#0B2D5C]/15 bg-white pl-9 sm:pl-10 pr-3.5 sm:pr-4 text-xs sm:text-sm text-[#172B4D] placeholder:text-[#172B4D]/45 focus:border-[#1769D2] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Directory List */}
      <section className="pb-10 sm:pb-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3.5 sm:gap-5 md:grid-cols-2">
            {filteredTreatments.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-6 transition-colors hover:border-[#1769D2]/35"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
                        <TreatmentIcon name={item.iconName} className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-semibold text-[#0B2D5C]/45 tabular-nums">
                        {lang === 'bn'
                          ? item.orderNumber.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])
                          : item.orderNumber}
                      </span>
                    </div>

                    <h2 className="mt-3 sm:mt-4 text-base sm:text-xl font-bold text-[#0B2D5C]">
                      <Link
                        to={`/treatments/${item.slug}`}
                        className="hover:text-[#1769D2] transition-colors"
                      >
                        {t(item.title)}
                      </Link>
                    </h2>

                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                      {t(item.shortSummary)}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 border-t border-[#0B2D5C]/10 pt-3 sm:pt-4 text-xs sm:text-sm text-[#172B4D]/85">
                            <div>
                              <p className="font-semibold text-[#0B2D5C]">
                                {t(translations.treatments.sections.whatIsIt)}
                              </p>
                              <p className="mt-1 leading-relaxed">
                                {t(item.whatIsIt)}
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold text-[#0B2D5C]">
                                {t(translations.treatments.sections.symptoms)}
                              </p>
                              <ul className="mt-1 list-disc space-y-1 pl-5">
                                {tList(item.commonSymptoms).map((sym, i) => (
                                  <li key={i}>{sym}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-t border-[#0B2D5C]/8 pt-3 sm:pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : item.id)
                      }
                      className="inline-flex min-h-[34px] sm:min-h-[40px] items-center gap-1.5 rounded-lg bg-[#F6F8FB] px-3 py-1 text-[11px] sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? t(translations.treatments.collapseSummary)
                          : t(translations.treatments.expandSummary)}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      )}
                    </button>

                    <Link
                      to={`/treatments/${item.slug}`}
                      className="inline-flex min-h-[34px] sm:min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
                    >
                      <span>{t(translations.treatments.openDetailPage)}</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Medical Responsibility Notice */}
          <div className="mt-7 sm:mt-10 rounded-2xl border border-[#0B2D5C]/12 bg-[#F6F8FB] p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
              {t(translations.treatments.medicalNotice)}
            </p>
          </div>
        </div>
      </section>

      {/* Dedicated Arthroscopy Surgery – Knee & Shoulder Section */}
      <section className="py-9 sm:py-16 bg-[#F6F8FB] border-y border-[#0B2D5C]/8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.treatments.arthroscopySection.kicker)}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C] leading-snug">
                {t(translations.treatments.arthroscopySection.heading)}
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-[#172B4D]/85 leading-relaxed">
                {tn(translations.treatments.arthroscopySection.description)}
              </p>
              <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.treatments.arthroscopySection.conservativeNote)}
              </p>

              <div className="mt-4 sm:mt-6">
                <p className="text-[11px] sm:text-xs font-semibold text-[#172B4D]/65">
                  {t(translations.treatments.arthroscopySection.relatedLinksLabel)}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                  {arthroscopyRelatedTreatments.map((related) => (
                    <Link
                      key={related.id}
                      to={`/treatments/${related.slug}`}
                      className="inline-flex min-h-[32px] sm:min-h-[38px] items-center gap-1.5 rounded-xl border border-[#0B2D5C]/15 bg-white px-3 py-1 text-[11px] sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#1769D2] hover:text-white hover:border-[#1769D2]"
                    >
                      <span>{t(related.title)}</span>
                      <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3 sm:space-y-4">
              {arthroscopyTrainings.map((training) => (
                <div
                  key={training.id}
                  className="rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-6"
                >
                  <p className="text-[11px] sm:text-xs font-medium text-[#1769D2]">
                    {t(training.category)}
                    {training.year && (
                      <>
                        <span
                          className="mx-1.5 text-[#172B4D]/35"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span className="text-[#172B4D]/70 tabular-nums">
                          {tn(training.year)}
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1 sm:mt-1.5 text-sm sm:text-lg font-bold text-[#0B2D5C] leading-snug">
                    {tn(training.title)}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                    {tn(training.detail)}
                  </p>
                </div>
              ))}

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex min-h-[36px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
                >
                  <span>
                    {t(translations.treatments.arthroscopySection.viewTrainingLink)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}
