import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Award,
  BriefcaseMedical,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Target,
} from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { doctorProfileData } from '../data/doctorProfile';
import { pageSeo } from '../data/seoMetadata';
import { SeoHead, type BreadcrumbItem } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { DoctorPortrait } from '../components/DoctorPortrait';
import { ConferenceGallery } from '../components/ConferenceGallery';
import { AppointmentBanner } from '../components/AppointmentBanner';

type SpecializationFilter = 'all' | 'knee' | 'shoulder' | 'pain';

export function AboutPage() {
  const { lang, t, tn, formatNum, tList } = useLanguage();
  const [specFilter, setSpecFilter] = useState<SpecializationFilter>('all');

  const breadcrumbs: BreadcrumbItem[] = [
    { name: t(translations.nav.home), path: '/' },
    { name: t(translations.nav.about), path: '/about' },
  ];

  const skillIconMap = {
    ShieldCheck,
    Activity,
    Stethoscope,
  };

  const filteredSpecializations = doctorProfileData.specializationAreas.filter(
    (area) => {
      if (specFilter === 'all') return true;
      if (specFilter === 'knee') {
        return ['knee-ligament', 'meniscus-root', 'knee-oa-alignment', 'knee-stiffness'].includes(
          area.id
        );
      }
      if (specFilter === 'shoulder') {
        return area.id === 'shoulder-injuries';
      }
      return area.id === 'usg-pain-management';
    }
  );

  const filterOptions: Array<{ id: SpecializationFilter; label: { bn: string; en: string } }> = [
    { id: 'all', label: { bn: 'সকল ক্ষেত্র', en: 'All Specializations' } },
    { id: 'knee', label: { bn: 'হাঁটু ও লিগামেন্ট', en: 'Knee & Ligaments' } },
    { id: 'shoulder', label: { bn: 'কাঁধের জয়েন্ট', en: 'Shoulder Joint' } },
    { id: 'pain', label: { bn: 'USG ব্যথা ব্যবস্থাপনা', en: 'USG Pain Care' } },
  ];

  return (
    <>
      <SeoHead
        title={t(pageSeo.about.title)}
        description={t(pageSeo.about.description)}
        keywords={t(pageSeo.about.keywords)}
        path="/about"
        includeClinicSchema
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Doctor Introduction */}
      <section className="bg-gradient-to-b from-[#EAF4FF]/70 to-white py-8 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />
          <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:items-start">
            {/* Profile Badge Image Column (With Name & Designation) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-5"
            >
              <DoctorPortrait
                variant="profile-badge"
                priority
                aspectClass="aspect-square max-w-[240px] sm:max-w-[440px] mx-auto w-full"
              />
            </motion.div>

            {/* Introduction Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.about.kicker)}
              </p>
              <h1 className="mt-1.5 sm:mt-2 text-2xl sm:text-4xl font-bold text-[#0B2D5C] leading-tight">
                {t(siteConfig.doctor.name)}
              </h1>
              <p className="mt-1.5 sm:mt-2 text-sm sm:text-lg font-medium text-[#1769D2]">
                {t(siteConfig.doctor.specialization)}
              </p>

              {/* Current Hospital Designation Card */}
              <div className="mt-3 sm:mt-4 flex items-start gap-2.5 sm:gap-3 rounded-xl border border-[#1769D2]/20 bg-white/90 px-3.5 py-2.5 sm:px-4 sm:py-3.5">
                <Building2 className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#1769D2]" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#0B2D5C]">
                    {t(siteConfig.doctor.currentDesignation)}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-sm text-[#172B4D]/80">
                    {t(siteConfig.doctor.currentInstitution)}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 sm:mt-5 text-xs sm:text-base text-[#172B4D]/90 leading-relaxed">
                {t(translations.about.bioLead)}
              </p>
              <p className="mt-2.5 sm:mt-3.5 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.about.bioBody)}
              </p>

              {/* Private Clinic & Chamber Snapshot Card */}
              <div className="mt-5 sm:mt-7 rounded-2xl border border-[#0B2D5C]/12 bg-[#F6F8FB] p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h2 className="text-sm sm:text-base font-bold text-[#0B2D5C]">
                  {t(siteConfig.chamber.name)}
                </h2>

                <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 text-xs sm:text-sm text-[#172B4D]/85">
                  <div className="flex items-start gap-2 sm:gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1769D2]" />
                    <div>
                      <p>{tn(siteConfig.chamber.addressLine1)}</p>
                      <p className="text-[11px] sm:text-xs text-[#172B4D]/65 mt-0.5">
                        {t(siteConfig.chamber.addressLandmark)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 sm:gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1769D2]" />
                    <div>
                      <p>{t(siteConfig.chamber.visitingDays)}</p>
                      <p className="font-semibold text-[#0B2D5C] tabular-nums mt-0.5">
                        {t(siteConfig.chamber.visitingHours)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2 border-t border-[#0B2D5C]/10">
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Educational Qualifications & Professional Experience Timeline */}
      <section className="py-9 sm:py-16 bg-[#F6F8FB] border-y border-[#0B2D5C]/8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-start">
            {/* Professional Experience Career Timeline */}
            <div className="lg:col-span-7 rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-8">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
                  <BriefcaseMedical className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-semibold text-[#1769D2]">
                    {t(translations.about.experienceKicker)}
                  </p>
                  <h2 className="text-lg sm:text-2xl font-bold text-[#0B2D5C]">
                    {t(translations.about.experienceTimelineHeading)}
                  </h2>
                </div>
              </div>

              <ol className="relative mt-5 sm:mt-7 space-y-3.5 sm:space-y-5 before:absolute before:left-[13px] sm:before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-[#0B2D5C]/15">
                {siteConfig.doctor.experienceTimeline.map((exp, idx) => {
                  const stepLabel =
                    lang === 'bn'
                      ? ['০১', '০২', '০৩', '০৪'][idx] || String(idx + 1)
                      : `0${idx + 1}`;
                  return (
                    <motion.li
                      key={exp.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className="relative pl-9 sm:pl-11"
                    >
                      <span
                        aria-hidden="true"
                        className="font-num absolute left-0 top-3.5 sm:top-4 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#1769D2]/30 bg-[#EAF4FF] text-[11px] sm:text-xs font-bold text-[#0B2D5C]"
                      >
                        {formatNum(stepLabel)}
                      </span>

                      <div className="rounded-xl border border-[#0B2D5C]/10 bg-[#F6F8FB] p-3.5 sm:p-5 transition-colors hover:border-[#1769D2]/30">
                        <p className="text-[11px] sm:text-xs font-semibold text-[#1769D2] tabular-nums">
                          {tn(exp.period)}
                        </p>
                        <h3 className="mt-1 text-sm sm:text-lg font-bold text-[#0B2D5C] leading-snug">
                          {t(exp.role)}
                        </h3>
                        <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-medium text-[#172B4D]/80 leading-relaxed">
                          {t(exp.institution)}
                        </p>

                        {exp.responsibilities && (
                          <div className="mt-2.5 sm:mt-3 border-t border-[#0B2D5C]/8 pt-2.5 sm:pt-3">
                            <p className="text-[11px] sm:text-xs font-semibold text-[#0B2D5C]/75">
                              {t(translations.about.responsibilitiesLabel)}
                            </p>
                            <ul className="mt-1.5 sm:mt-2 space-y-1 sm:space-y-1.5">
                              {tList(exp.responsibilities).map((item, rIdx) => (
                                <li
                                  key={rIdx}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1769D2]" />
                                  <span>{formatNum(item)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>

            {/* Educational Qualifications */}
            <div className="lg:col-span-5 rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-8">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-semibold text-[#1769D2]">
                    {t(translations.about.educationKicker)}
                  </p>
                  <h2 className="text-lg sm:text-2xl font-bold text-[#0B2D5C]">
                    {t(translations.about.educationSubsectionHeading)}
                  </h2>
                </div>
              </div>

              <ol className="relative mt-5 sm:mt-7 space-y-3 sm:space-y-4 before:absolute before:left-[13px] sm:before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-[#0B2D5C]/15">
                {siteConfig.doctor.qualifications.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.25, delay: idx * 0.05 }}
                    className="relative pl-9 sm:pl-11"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-3.5 sm:top-4 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#0B2D5C]/20 bg-white"
                    >
                      <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#1769D2]" />
                    </span>

                    <div className="rounded-xl border border-[#0B2D5C]/10 bg-[#F6F8FB] p-3.5 sm:p-4 transition-colors hover:border-[#1769D2]/30">
                      <p className="text-[11px] sm:text-xs font-bold text-[#1769D2] tabular-nums">
                        {tn(item.year)}
                      </p>
                      <h3 className="mt-0.5 sm:mt-1 text-sm sm:text-base font-bold text-[#0B2D5C] leading-snug">
                        {tn(item.degree)}
                      </h3>
                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                        {tn(item.institution)}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Professional Biography */}
      <section className="py-9 sm:py-16 bg-white border-b border-[#0B2D5C]/8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {t(translations.about.biographyKicker)}
            </p>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
              {t(translations.about.biographyHeading)}
            </h2>
          </div>

          <div className="mt-5 sm:mt-8 grid gap-4 sm:gap-6 lg:grid-cols-3">
            {doctorProfileData.biographyBlocks.map((block, idx) => (
              <motion.article
                key={block.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="rounded-2xl border border-[#0B2D5C]/10 bg-[#F6F8FB] p-4 sm:p-7 flex flex-col gap-2.5 sm:gap-3.5"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#0B2D5C] leading-snug">
                  {t(block.heading)}
                </h3>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-[15px] text-[#172B4D]/85 leading-relaxed">
                  {tList(block.paragraphs).map((para, pIdx) => (
                    <p key={pIdx}>{formatNum(para)}</p>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Certifications & Training */}
      <section className="py-9 sm:py-16 bg-[#EAF4FF]/45 border-b border-[#0B2D5C]/8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {t(translations.about.credentialsKicker)}
            </p>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
              {t(translations.about.trainingSubsectionHeading)}
            </h2>
          </div>

          <div className="mt-5 sm:mt-8 grid gap-3.5 sm:gap-5 md:grid-cols-3">
            {siteConfig.doctor.professionalTraining.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
                      <Award className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-[#1769D2] tabular-nums">
                      {tn(item.year)}
                    </span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-[11px] sm:text-xs font-medium text-[#1769D2]">
                    {t(item.category)}
                  </p>
                  <h3 className="mt-1 text-sm sm:text-lg font-bold text-[#0B2D5C] leading-snug">
                    {tn(item.title)}
                  </h3>
                </div>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed border-t border-[#0B2D5C]/8 pt-2.5 sm:pt-3">
                  {tn(item.detail)}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 sm:mt-5 rounded-xl border border-[#0B2D5C]/10 bg-white/80 px-4 py-3 sm:px-5 sm:py-3.5 text-[11px] sm:text-sm text-[#172B4D]/80 leading-relaxed">
            {t(siteConfig.doctor.foundationalTrainingNote)}
          </div>
        </div>
      </section>

      {/* 6. Professional Skills */}
      <section className="py-9 sm:py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {t(translations.about.skillsKicker)}
            </p>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
              {t(translations.about.skillsHeading)}
            </h2>
          </div>

          <div className="mt-5 sm:mt-8 grid gap-3.5 sm:gap-5 md:grid-cols-3">
            {doctorProfileData.professionalSkills.map((skill, idx) => {
              const Icon = skillIconMap[skill.iconName];
              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="rounded-2xl border border-[#0B2D5C]/10 bg-[#F6F8FB] p-4 sm:p-6"
                >
                  <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white border border-[#0B2D5C]/10 text-[#1769D2]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h3 className="mt-3 sm:mt-4 text-sm sm:text-lg font-bold text-[#0B2D5C] leading-snug">
                    {t(skill.title)}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                    {t(skill.description)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Areas of Specialization */}
      <section className="py-9 sm:py-16 bg-[#F6F8FB] border-y border-[#0B2D5C]/8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.about.interestsKicker)}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
                {t(translations.about.interestsHeading)}
              </h2>
            </div>

            <div className="flex flex-wrap sm:inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-white p-1 sm:p-1.5 border border-[#0B2D5C]/10 self-start">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSpecFilter(opt.id)}
                  className={`min-h-[32px] sm:min-h-[36px] rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    specFilter === opt.id
                      ? 'bg-[#0B2D5C] text-white'
                      : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-[#EAF4FF]/60'
                  }`}
                >
                  {t(opt.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 sm:mt-8 grid gap-4 sm:gap-6 md:grid-cols-2">
            {filteredSpecializations.map((area) => {
              const isUsgSpotlight = area.id === 'usg-pain-management';
              return (
                <article
                  key={area.id}
                  className={`rounded-2xl border border-[#0B2D5C]/10 bg-white p-4 sm:p-7 flex flex-col justify-between ${
                    isUsgSpotlight ? 'md:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <span className="font-num flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FF] text-[11px] sm:text-xs font-bold text-[#1769D2]">
                        {lang === 'bn' ? area.codeBn : area.code}
                      </span>
                      <h3 className="text-base sm:text-xl font-bold text-[#0B2D5C] leading-snug">
                        {t(area.title)}
                      </h3>
                    </div>

                    <p className="mt-2.5 sm:mt-3 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                      {t(area.description)}
                    </p>

                    {area.conditionsLabel && (
                      <p className="mt-3 sm:mt-4 text-[11px] sm:text-xs font-semibold text-[#1769D2]">
                        {t(area.conditionsLabel)}
                      </p>
                    )}

                    <ul
                      className={`mt-2 gap-x-6 gap-y-1.5 sm:gap-y-2 ${
                        isUsgSpotlight
                          ? 'grid sm:grid-cols-2 lg:grid-cols-3'
                          : 'space-y-1.5 sm:space-y-2'
                      }`}
                    >
                      {tList(area.conditions).map((cond, cIdx) => (
                        <li
                          key={cIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#0B2D5C] font-medium leading-snug"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#1769D2]" />
                          <span>{cond}</span>
                        </li>
                      ))}
                    </ul>

                    {area.techniques && area.techniquesLabel && (
                      <div className="mt-4 sm:mt-5 rounded-xl bg-[#F6F8FB] p-3 sm:p-4 border border-[#0B2D5C]/8">
                        <p className="text-[11px] sm:text-xs font-semibold text-[#0B2D5C]">
                          {t(area.techniquesLabel)}
                        </p>
                        <ul className="mt-1.5 sm:mt-2 space-y-1 sm:space-y-1.5">
                          {tList(area.techniques).map((tech, tIdx) => (
                            <li
                              key={tIdx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#172B4D]/85"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1769D2]"
                              />
                              <span>{tech}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {area.clinicalNote && (
                    <p className="mt-3 sm:mt-4 border-t border-[#0B2D5C]/8 pt-3 text-[11px] sm:text-sm text-[#172B4D]/75 leading-relaxed">
                      {t(area.clinicalNote)}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Doctor's Professional Objective */}
      <section className="pt-9 sm:pt-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#1769D2]/20 bg-[#EAF4FF]/55 p-4 sm:p-9">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1769D2] border border-[#1769D2]/15">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                  {t(translations.about.objectiveKicker)}
                </p>
                <h2 className="mt-1 text-lg sm:text-2xl font-bold text-[#0B2D5C]">
                  {t(translations.about.objectiveHeading)}
                </h2>
                <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#172B4D]/90 leading-relaxed max-w-4xl">
                  {t(doctorProfileData.professionalObjective)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Conference & Medical Event Photos */}
      <ConferenceGallery />

      {/* 9. Clinic & Appointment Information */}
      <AppointmentBanner />
    </>
  );
}
