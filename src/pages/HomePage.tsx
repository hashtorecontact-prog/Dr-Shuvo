import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { treatmentsData } from '../data/treatments';
import { blogsData } from '../data/blogs';
import { pageSeo } from '../data/seoMetadata';
import { SeoHead } from '../components/SeoHead';
import { DoctorPortrait } from '../components/DoctorPortrait';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TreatmentIcon } from '../components/TreatmentIcon';
import { JointExplorer } from '../components/JointExplorer';
import { CarePathway } from '../components/CarePathway';
import { ConferenceGallery } from '../components/ConferenceGallery';
import { HomeVideoShowcase } from '../components/HomeVideoShowcase';
import { AppointmentBanner } from '../components/AppointmentBanner';

const FEATURED_TREATMENT_SLUGS = [
  'knee-pain-joint-problems',
  'acl-injury',
  'meniscus-injury',
  'frozen-shoulder',
  'rotator-cuff-injuries',
  'back-neck-pain',
];

export function HomePage() {
  const { lang, t, tn } = useLanguage();

  const featuredTreatments = treatmentsData.filter((item) =>
    FEATURED_TREATMENT_SLUGS.includes(item.slug)
  );
  const latestBlogs = blogsData.slice(0, 3);

  return (
    <>
      <SeoHead
        title={t(pageSeo.home.title)}
        description={t(pageSeo.home.description)}
        keywords={t(pageSeo.home.keywords)}
        path="/"
        includeClinicSchema
      />

      {/* Deep Navy Architectural Orthopedic Hero */}
      <section className="relative overflow-hidden bg-[#0B2D5C] text-white pt-6 pb-8 sm:pt-14 sm:pb-20">
        {/* Subtle Clinical Geometric Arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="980"
            cy="120"
            r="340"
            fill="none"
            stroke="#EAF4FF"
            strokeWidth="1"
          />
          <circle
            cx="980"
            cy="120"
            r="230"
            fill="none"
            stroke="#1769D2"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="140"
            cy="520"
            r="260"
            fill="none"
            stroke="#EAF4FF"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-5">
            {/* Block 1: Eyebrow & Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end"
            >
              <p className="text-[11px] sm:text-sm font-semibold text-[#EAF4FF]/90">
                {t(translations.home.heroEyebrow)}
              </p>

              <h1 className="mt-2 sm:mt-3 text-[1.45rem] sm:text-4xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.2] lg:leading-[1.16]">
                {t(translations.home.heroHeadline)}
              </h1>
            </motion.div>

            {/* Block 2: Clean Doctor Portrait (Appears immediately after h1 on mobile, right column on desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center"
            >
              <DoctorPortrait
                variant="hero"
                priority
                aspectClass="aspect-square max-w-[210px] sm:max-w-[380px] lg:max-w-[440px] mx-auto w-full"
              />
            </motion.div>

            {/* Block 3: Supporting Copy, Doctor Credentials & Aligned Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start"
            >
              <p className="max-w-2xl text-[13px] sm:text-lg text-[#EAF4FF]/85 leading-relaxed">
                {t(translations.home.heroSubheading)}
              </p>

              <div className="mt-3.5 sm:mt-5 border-t border-white/15 pt-3 sm:pt-4">
                <p className="text-base sm:text-lg font-bold text-white">
                  {t(siteConfig.doctor.name)}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#EAF4FF]/90">
                  {t(siteConfig.doctor.specialization)}
                </p>
                <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-[#EAF4FF]/75">
                  {t(siteConfig.doctor.currentDesignation)} ·{' '}
                  {lang === 'bn' ? 'নিটোর (NITOR), ঢাকা' : 'NITOR, Dhaka'}
                </p>
              </div>

              {/* Action Buttons (Compact grid on mobile, aligned row on sm+) */}
              <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  to="/contact"
                  className="col-span-2 sm:col-span-1 inline-flex min-h-[40px] sm:min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#1769D2] px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-[#0B2D5C] whitespace-nowrap shadow-lg shadow-black/15"
                >
                  <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>{t(translations.home.primaryCta)}</span>
                </Link>

                <a
                  href="#joint-explorer"
                  className="inline-flex min-h-[38px] sm:min-h-[48px] w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-white/25 bg-white/10 px-3 sm:px-5 py-2 sm:py-3 text-[11px] sm:text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <span className="truncate">{t(translations.home.exploreJointCta)}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                </a>

                <a
                  href={siteConfig.chamber.phones[0].tel}
                  className="inline-flex min-h-[38px] sm:min-h-[48px] w-full sm:w-auto items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-white px-3 sm:px-5 py-2 sm:py-3 text-[11px] sm:text-sm font-bold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? siteConfig.chamber.phones[0].displayBn
                      : siteConfig.chamber.phones[0].display}
                  </span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Chamber Quick Info Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 rounded-2xl bg-white p-3.5 sm:p-6 text-[#172B4D] shadow-xl shadow-black/15 lg:grid-cols-4"
          >
            <div className="flex items-start gap-2 sm:gap-3">
              <MapPin className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#1769D2]" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-[#172B4D]/65">
                  {t(translations.home.addressLabel)}
                </p>
                <a
                  href={siteConfig.chamber.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 sm:mt-1 block text-xs sm:text-sm font-semibold text-[#0B2D5C] hover:text-[#1769D2] transition-colors leading-snug"
                >
                  {tn(siteConfig.chamber.addressLine1)}
                </a>
                <p className="text-[10px] sm:text-xs text-[#172B4D]/70 leading-snug">
                  {t(siteConfig.chamber.addressLandmark)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 sm:gap-3">
              <CalendarCheck className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#1769D2]" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-[#172B4D]/65">
                  {t(translations.home.visitingDaysLabel)}
                </p>
                <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#0B2D5C] leading-snug">
                  {t(siteConfig.chamber.visitingDays)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 sm:gap-3">
              <Clock className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#1769D2]" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-[#172B4D]/65">
                  {t(translations.home.visitingHoursLabel)}
                </p>
                <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#0B2D5C] tabular-nums leading-snug">
                  {t(siteConfig.chamber.visitingHours)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 sm:gap-3">
              <Phone className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#1769D2]" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-[#172B4D]/65">
                  {t(translations.home.appointmentLabel)}
                </p>
                <div className="mt-0.5 sm:mt-1 flex flex-col gap-0.5 text-xs sm:text-sm font-bold text-[#0B2D5C] tabular-nums">
                  {siteConfig.chamber.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={phone.tel}
                      className="hover:text-[#1769D2] transition-colors"
                    >
                      {lang === 'bn' ? phone.displayBn : phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Orthopedic Joint & Pain Explorer */}
      <JointExplorer />

      {/* Doctor Introduction Section (Profile Image with Name & Designation) */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <DoctorPortrait
                variant="profile-badge"
                aspectClass="aspect-square max-w-[240px] sm:max-w-[420px] mx-auto w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.home.introSectionKicker)}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C] leading-snug">
                {t(translations.home.introHeadline)}
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-[#172B4D]/85 leading-relaxed">
                {t(translations.home.introBody1)}
              </p>
              <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.home.introBody2)}
              </p>

              <div className="mt-4 sm:mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-2 rounded-xl bg-[#0B2D5C] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1769D2]"
                >
                  <span>{t(translations.home.readFullProfile)}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctor Introduction Video, Highlighted Promotional Reel & Newest-First Patient/Awareness Videos */}
      <HomeVideoShowcase />

      {/* Specialized Training & Fellowships Highlight */}
      <section className="py-9 sm:py-16 bg-[#EAF4FF]/45 border-y border-[#0B2D5C]/8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.home.trainingSectionKicker)}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
                {t(translations.home.trainingSectionHeading)}
              </h2>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.home.trainingSectionSub)}
              </p>
            </div>

            <Link
              to="/about"
              className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-2 self-start rounded-xl bg-white border border-[#0B2D5C]/15 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] whitespace-nowrap shrink-0"
            >
              <span>{t(translations.home.trainingAboutLink)}</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
            </Link>
          </div>

          <div className="mt-5 sm:mt-8 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.doctor.professionalTraining.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="rounded-2xl border border-[#0B2D5C]/10 bg-white p-3.5 sm:p-6 transition-shadow hover:shadow-sm"
              >
                <p className="text-[11px] sm:text-xs font-medium text-[#1769D2]">
                  {t(item.category)}
                  {item.year && (
                    <>
                      <span className="mx-1.5 text-[#172B4D]/35" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#172B4D]/70 tabular-nums">
                        {tn(item.year)}
                      </span>
                    </>
                  )}
                </p>
                <h3 className="mt-1 sm:mt-1.5 text-sm sm:text-lg font-bold text-[#0B2D5C] leading-snug">
                  {tn(item.title)}
                </h3>
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                  {tn(item.detail)}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-4 sm:mt-5 text-[11px] sm:text-sm text-[#172B4D]/75 leading-relaxed">
            {t(siteConfig.doctor.foundationalTrainingNote)}
          </p>
        </div>
      </section>

      {/* Featured Orthopedic Treatments Grid */}
      <section className="py-10 sm:py-20 bg-[#F6F8FB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.home.treatmentsSectionKicker)}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
                {t(translations.home.treatmentsSectionHeading)}
              </h2>
              <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.home.treatmentsSectionSub)}
              </p>
            </div>

            <Link
              to="/treatments"
              className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-2 self-start rounded-xl bg-white border border-[#0B2D5C]/15 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] whitespace-nowrap shrink-0"
            >
              <span>{tn(translations.home.viewAllTreatments)}</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-10 grid gap-3.5 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTreatments.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] transition-colors group-hover:bg-[#1769D2] group-hover:text-white">
                      <TreatmentIcon name={item.iconName} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#0B2D5C]/45 tabular-nums">
                      {lang === 'bn'
                        ? item.orderNumber.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])
                        : item.orderNumber}
                    </span>
                  </div>

                  <h3 className="mt-3 sm:mt-5 text-base sm:text-lg font-bold text-[#0B2D5C] group-hover:text-[#1769D2] transition-colors">
                    <Link to={`/treatments/${item.slug}`}>{t(item.title)}</Link>
                  </h3>

                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                    {t(item.shortSummary)}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-5 border-t border-[#0B2D5C]/8 pt-3 sm:pt-4">
                  <Link
                    to={`/treatments/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
                  >
                    <span>{t(translations.home.learnMore)}</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Patient Care Pathway */}
      <CarePathway />

      {/* Why Consult an Orthopedic Specialist */}
      <section className="py-10 sm:py-20 bg-[#EAF4FF]/55">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {t(translations.home.whySectionKicker)}
            </p>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
              {t(translations.home.whyHeadline)}
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
              {t(translations.home.whySubheading)}
            </p>
          </div>

          <div className="mt-6 sm:mt-10 grid gap-3.5 sm:gap-6 sm:grid-cols-2">
            {translations.home.whyPillars.map((pillar, index) => (
              <motion.div
                key={pillar.numberEn}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-7"
              >
                <p className="text-xs sm:text-sm font-bold text-[#1769D2] tabular-nums">
                  {lang === 'bn' ? pillar.number : pillar.numberEn}
                </p>
                <h3 className="mt-1.5 sm:mt-2 text-base sm:text-lg font-bold text-[#0B2D5C]">
                  {t(pillar.title)}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                  {t(pillar.description)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Events & Medical Conferences Gallery */}
      <ConferenceGallery />

      {/* Featured Educational Blogs Section */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.home.blogsSectionKicker)}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
                {t(translations.home.blogsSectionHeading)}
              </h2>
              <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.home.blogsSectionSub)}
              </p>
            </div>

            <Link
              to="/blogs"
              className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-2 self-start rounded-xl bg-[#F6F8FB] border border-[#0B2D5C]/15 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] whitespace-nowrap shrink-0"
            >
              <span>{t(translations.home.viewAllBlogs)}</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-10 grid gap-4 sm:gap-6 md:grid-cols-3">
            {latestBlogs.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B2D5C]/10 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <Link
                  to={`/blogs/${post.slug}`}
                  className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-[#EAF4FF]"
                >
                  <ResponsiveImage
                    imageKey={post.imageKey}
                    alt={t(post.imageAlt)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#172B4D]/65">
                      <span className="font-semibold text-[#1769D2]">
                        {t(post.categoryLabel)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tn(post.publishedDateDisplay)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tn(post.readingTime)}</span>
                    </div>

                    <h3 className="mt-1.5 sm:mt-2.5 text-base sm:text-lg font-bold text-[#0B2D5C] leading-snug group-hover:text-[#1769D2] transition-colors">
                      <Link to={`/blogs/${post.slug}`}>{t(post.title)}</Link>
                    </h3>

                    <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {t(post.excerpt)}
                    </p>
                  </div>

                  <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-[#0B2D5C]/8">
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
                    >
                      <span>{t(translations.home.readMore)}</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}
