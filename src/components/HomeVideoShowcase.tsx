import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  ExternalLink,
  HeartHandshake,
  Lightbulb,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  awarenessVideos,
  introVideo,
  promotionalVideo,
  testimonialVideos,
  type EmbeddedVideoItem,
} from '../data/videos';
import { useLanguage } from '../context/LanguageContext';
import { FacebookVideoEmbed } from './FacebookVideoEmbed';

type ShowcaseTab = 'testimonial' | 'awareness';

function AwarenessPreviewCard({
  video,
  latestLabel,
  watchOnFbLabel,
}: {
  video: EmbeddedVideoItem;
  latestLabel: string;
  watchOnFbLabel: string;
}) {
  const { t } = useLanguage();

  return (
    <article className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/10 bg-white p-3.5 sm:p-4 shadow-xs transition-shadow hover:shadow-md">
      <div className="min-w-0">
        <div className="mx-auto w-full max-w-[310px] sm:max-w-none overflow-hidden rounded-xl border border-[#0B2D5C]/10">
          <FacebookVideoEmbed
            embedUrl={video.embedUrl}
            width={video.width}
            height={video.height}
            title={t(video.title)}
          />
        </div>

        <div className="mt-2.5 sm:mt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
          {video.isLatest && (
            <span className="inline-flex items-center rounded-md bg-[#EAF4FF] px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#1769D2]">
              {latestLabel}
            </span>
          )}
          <h4 className="text-xs sm:text-base font-bold text-[#0B2D5C] leading-snug">
            {t(video.title)}
          </h4>
        </div>
      </div>

      <div className="mt-2.5 border-t border-[#0B2D5C]/8 pt-2">
        <a
          href={video.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#1769D2] hover:text-[#0B2D5C] transition-colors"
        >
          <span>{watchOnFbLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
}

export function HomeVideoShowcase() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('testimonial');

  const featuredTestimonial = testimonialVideos[0]; // Newest landscape testimonial
  const latestAwarenessPreview = awarenessVideos.slice(0, 2); // Newest 2 awareness videos

  const bnNum = (n: number) =>
    n.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

  const copy = {
    sectionKicker: {
      bn: 'ভিডিও পরিচিতি ও রোগীর অভিজ্ঞতা',
      en: 'Video Introduction & Patient Stories',
    },
    sectionHeading: {
      bn: 'চিকিৎসকের কথা, রোগীদের অভিজ্ঞতা ও স্বাস্থ্য সচেতনতা',
      en: 'Doctor Introduction, Patient Recovery & Awareness Videos',
    },
    sectionSub: {
      bn: 'সরাসরি আমার চিকিৎসাসেবার লক্ষ্য, ক্লিনিকের পরিবেশ, সুস্থ হয়ে ওঠা রোগীদের অভিজ্ঞতা এবং হাড়-জয়েন্ট সুরক্ষা বিষয়ক ভিডিওগুলো দেখুন।',
      en: 'Watch my practice introduction, highlighted clinic overview, patient recovery stories, and orthopedic health awareness videos.',
    },
    introBadge: {
      bn: 'চিকিৎসকের পরিচিতি ভিডিও',
      en: 'Doctor Introduction',
    },
    introProfileCta: {
      bn: 'বিস্তারিত পরিচিতি দেখুন',
      en: 'View Full Profile',
    },
    promoBadge: {
      bn: 'বিশেষ ক্লিনিক হাইলাইট',
      en: 'Featured Clinic Spotlight',
    },
    promoBookCta: {
      bn: 'অ্যাপয়েন্টমেন্ট নিন',
      en: 'Book Appointment',
    },
    watchOnFb: {
      bn: 'ফেসবুকে দেখুন',
      en: 'Watch on Facebook',
    },
    latestLabel: {
      bn: 'সর্বশেষ',
      en: 'Latest',
    },
    tabTestimonials: {
      bn: `রোগীদের অভিজ্ঞতা (${bnNum(testimonialVideos.length)})`,
      en: `Patient Testimonials (${testimonialVideos.length})`,
    },
    tabAwareness: {
      bn: `সচেতনতামূলক ভিডিও (${bnNum(awarenessVideos.length)})`,
      en: `Awareness Videos (${awarenessVideos.length})`,
    },
    tabSubTestimonials: {
      bn: 'সুস্থ হওয়া রোগীদের সাম্প্রতিক অভিজ্ঞতা ও সব ভিডিও দেখুন স্বাস্থ্য ব্লগের ভিডিও গ্যালারিতে।',
      en: 'Watch our latest patient story below or browse the complete video gallery inside Health Blog.',
    },
    tabSubAwareness: {
      bn: 'সর্বশেষ থেকে ক্রমানুসারে সাজানো হাড়, জয়েন্ট ও স্পোর্টস ইনজুরি সচেতনতামূলক ভিডিও।',
      en: 'Patient-friendly orthopedic and sports injury awareness videos ordered newest first.',
    },
    viewAllVideosBtn: {
      bn: 'সব ভিডিও দেখুন',
      en: 'Watch All Videos',
    },
    viewAllAwarenessBtn: {
      bn: 'সব সচেতনতামূলক ভিডিও দেখুন',
      en: 'Watch All Awareness Videos',
    },
  };

  return (
    <section
      id="doctor-videos"
      className="py-9 sm:py-20 bg-[#F6F8FB] border-y border-[#0B2D5C]/8"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
            {t(copy.sectionKicker)}
          </p>
          <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C] leading-snug">
            {t(copy.sectionHeading)}
          </h2>
          <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
            {t(copy.sectionSub)}
          </p>
        </div>

        {/* Featured Row: Doctor Intro Video + Visually Highlighted Promotional Video */}
        <div className="mt-6 sm:mt-10 grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Doctor Introduction Video (Landscape 560x314) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/12 bg-white p-3.5 sm:p-7 shadow-xs lg:col-span-7"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF4FF] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-semibold text-[#1769D2]">
                  <PlayCircle className="h-3.5 w-3.5" />
                  <span>{t(copy.introBadge)}</span>
                </span>
                <a
                  href={introVideo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
                >
                  <span>{t(copy.watchOnFb)}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-2.5 sm:mt-4 text-base sm:text-2xl font-bold text-[#0B2D5C] leading-snug">
                {t(introVideo.title)}
              </h3>

              {introVideo.description && (
                <p className="mt-1 sm:mt-2 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
                  {t(introVideo.description)}
                </p>
              )}

              <div className="mt-3 sm:mt-5 mx-auto w-full max-w-[310px] sm:max-w-none overflow-hidden rounded-xl border border-[#0B2D5C]/12 shadow-sm">
                <FacebookVideoEmbed
                  embedUrl={introVideo.embedUrl}
                  width={introVideo.width}
                  height={introVideo.height}
                  title={t(introVideo.title)}
                />
              </div>
            </div>

            <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-t border-[#0B2D5C]/10 pt-3 sm:pt-4">
              <p className="text-[11px] sm:text-sm font-medium text-[#172B4D]/75">
                {lang === 'bn'
                  ? 'আর্থ্রোস্কোপি, স্পোর্টস ইনজুরি ও অর্থোপেডিক ট্রমা পরামর্শ'
                  : 'Arthroscopy, Sports Injury & Orthopedic Trauma Care'}
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
              >
                <span>{t(copy.introProfileCta)}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Visually Highlighted Clinic Promotional Video */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B2D5C] via-[#0F3D7A] to-[#1769D2] p-3.5 sm:p-7 text-white shadow-xl shadow-[#0B2D5C]/20 ring-2 ring-[#1769D2]/60 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/10 blur-2xl"
            />

            <div className="relative z-10 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-bold text-[#0B2D5C] shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#1769D2]" />
                  <span>{t(copy.promoBadge)}</span>
                </span>
                <a
                  href={promotionalVideo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#EAF4FF] hover:text-white"
                >
                  <span>{t(copy.watchOnFb)}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-2.5 sm:mt-4 text-base sm:text-xl font-bold text-white leading-snug">
                {t(promotionalVideo.title)}
              </h3>

              {promotionalVideo.description && (
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#EAF4FF]/85 leading-relaxed">
                  {t(promotionalVideo.description)}
                </p>
              )}

              <div className="mt-3 sm:mt-5 mx-auto w-full max-w-[185px] sm:max-w-[267px] overflow-hidden rounded-xl border border-white/25 bg-[#071E3E] shadow-2xl">
                <FacebookVideoEmbed
                  embedUrl={promotionalVideo.embedUrl}
                  width={promotionalVideo.width}
                  height={promotionalVideo.height}
                  title={t(promotionalVideo.title)}
                />
              </div>
            </div>

            <div className="relative z-10 mt-3.5 sm:mt-5 border-t border-white/15 pt-3 sm:pt-4">
              <Link
                to="/contact"
                className="inline-flex min-h-[38px] sm:min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF]"
              >
                <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
                <span>{t(copy.promoBookCta)}</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Patient Testimonials (Single Featured Video + View All Button) & Awareness Preview */}
        <div className="mt-8 sm:mt-14">
          <div className="flex flex-col gap-2.5 sm:gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#0B2D5C]/12 pb-3.5 sm:pb-5">
            <div
              role="tablist"
              aria-label="Video categories"
              className="inline-flex flex-wrap items-center gap-1 sm:gap-2 rounded-xl bg-white p-1 sm:p-1.5 border border-[#0B2D5C]/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'testimonial'}
                onClick={() => setActiveTab('testimonial')}
                className={`inline-flex min-h-[34px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-4 py-1 sm:py-2 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'testimonial'
                    ? 'bg-[#0B2D5C] text-white'
                    : 'text-[#172B4D]/80 hover:bg-[#EAF4FF]/60 hover:text-[#0B2D5C]'
                }`}
              >
                <HeartHandshake className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{t(copy.tabTestimonials)}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'awareness'}
                onClick={() => setActiveTab('awareness')}
                className={`inline-flex min-h-[34px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-4 py-1 sm:py-2 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'awareness'
                    ? 'bg-[#0B2D5C] text-white'
                    : 'text-[#172B4D]/80 hover:bg-[#EAF4FF]/60 hover:text-[#0B2D5C]'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{t(copy.tabAwareness)}</span>
              </button>
            </div>

            <p className="text-[11px] sm:text-sm text-[#172B4D]/75">
              {activeTab === 'testimonial'
                ? t(copy.tabSubTestimonials)
                : t(copy.tabSubAwareness)}
            </p>
          </div>

          {activeTab === 'testimonial' ? (
            <div className="mt-5 sm:mt-8 space-y-4 sm:space-y-6">
              {/* Single Featured Testimonial Video on Homepage */}
              <div className="rounded-2xl border border-[#1769D2]/20 bg-white p-3.5 sm:p-6 shadow-xs">
                <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="min-w-0 lg:col-span-7 mx-auto w-full max-w-[310px] sm:max-w-none overflow-hidden rounded-xl border border-[#0B2D5C]/10">
                    <FacebookVideoEmbed
                      embedUrl={featuredTestimonial.embedUrl}
                      width={featuredTestimonial.width}
                      height={featuredTestimonial.height}
                      title={t(featuredTestimonial.title)}
                    />
                  </div>
                  <div className="min-w-0 lg:col-span-5">
                    <span className="inline-flex items-center rounded-md bg-[#EAF4FF] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-semibold text-[#1769D2]">
                      {t(copy.latestLabel)}
                    </span>
                    <h3 className="mt-2 sm:mt-3 text-base sm:text-xl font-bold text-[#0B2D5C] leading-snug">
                      {t(featuredTestimonial.title)}
                    </h3>
                    <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                      {lang === 'bn'
                        ? 'চিকিৎসা ও পুনর্বাসনের পর রোগীর সুস্থতা ও স্বাভাবিক জীবনে ফিরে আসার বাস্তব অভিজ্ঞতা।'
                        : 'A recent patient sharing their recovery progress and treatment experience.'}
                    </p>
                    <a
                      href={featuredTestimonial.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 sm:mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
                    >
                      <span>{t(copy.watchOnFb)}</span>
                      <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Single Button Below Testimonial to Open All Videos inside Health Blog */}
              <div className="flex justify-center">
                <Link
                  to="/blogs?vtab=testimonial#video-gallery"
                  className="inline-flex min-h-[40px] sm:min-h-[46px] items-center gap-2 rounded-xl bg-[#0B2D5C] px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1769D2] shadow-xs"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>{t(copy.viewAllVideosBtn)}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-5 sm:mt-8 space-y-4 sm:space-y-6">
              <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                {latestAwarenessPreview.map((video) => (
                  <AwarenessPreviewCard
                    key={video.id}
                    video={video}
                    latestLabel={t(copy.latestLabel)}
                    watchOnFbLabel={t(copy.watchOnFb)}
                  />
                ))}
              </div>

              <div className="flex justify-center">
                <Link
                  to="/blogs?vtab=awareness#video-gallery"
                  className="inline-flex min-h-[40px] sm:min-h-[46px] items-center gap-2 rounded-xl bg-[#0B2D5C] px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1769D2] shadow-xs"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>{t(copy.viewAllAwarenessBtn)}</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
