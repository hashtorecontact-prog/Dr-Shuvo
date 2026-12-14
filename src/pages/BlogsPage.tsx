import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  LayoutGrid,
  Lightbulb,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { blogsData } from '../data/blogs';
import {
  awarenessVideos,
  introVideo,
  promotionalVideo,
  testimonialVideos,
  type EmbeddedVideoItem,
} from '../data/videos';
import { translations } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import type { BlogCategoryId } from '../types/content';
import { pageSeo } from '../data/seoMetadata';
import { SeoHead, type BreadcrumbItem } from '../components/SeoHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { FacebookVideoEmbed } from '../components/FacebookVideoEmbed';
import { AppointmentBanner } from '../components/AppointmentBanner';

type VideoGalleryTab = 'all' | 'testimonial' | 'awareness' | 'overview';

export function BlogsPage() {
  const { lang, t, tn } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<BlogCategoryId>('all');
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const rawVtab = searchParams.get('vtab');
  const [videoTab, setVideoTab] = useState<VideoGalleryTab>(
    rawVtab === 'testimonial' || rawVtab === 'awareness' || rawVtab === 'overview'
      ? rawVtab
      : 'all'
  );
  const [testimonialLimit, setTestimonialLimit] = useState<number>(9);

  useEffect(() => {
    const nextVtab = searchParams.get('vtab');
    if (
      nextVtab === 'testimonial' ||
      nextVtab === 'awareness' ||
      nextVtab === 'overview'
    ) {
      setVideoTab(nextVtab);
    } else if (!nextVtab) {
      setVideoTab('all');
    }
  }, [searchParams]);

  const handleVideoTabChange = (nextTab: VideoGalleryTab) => {
    setVideoTab(nextTab);
    if (nextTab === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ vtab: nextTab }, { replace: true });
    }
  };

  const categories: Array<{ id: BlogCategoryId; label: { bn: string; en: string } }> = [
    { id: 'all', label: translations.blogs.categories.all },
    { id: 'shoulder', label: translations.blogs.categories.shoulder },
    { id: 'knee', label: translations.blogs.categories.knee },
    { id: 'sports', label: translations.blogs.categories.sports },
    { id: 'ankle', label: translations.blogs.categories.ankle },
  ];

  const filteredBlogs = useMemo(() => {
    if (category === 'all') return blogsData;
    return blogsData.filter((post) => post.category === category);
  }, [category]);

  const updateSliderButtons = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    const timer = window.setTimeout(updateSliderButtons, 60);
    return () => window.clearTimeout(timer);
  }, [category, filteredBlogs.length]);

  useEffect(() => {
    updateSliderButtons();
    window.addEventListener('resize', updateSliderButtons);
    return () => window.removeEventListener('resize', updateSliderButtons);
  }, []);

  const scrollSlider = (direction: 'prev' | 'next') => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 280);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { name: t(translations.nav.home), path: '/' },
    { name: t(translations.nav.blogs), path: '/blogs' },
  ];

  const featuredTestimonial = testimonialVideos[0];
  const reelTestimonials = testimonialVideos.slice(1);
  const visibleReels = reelTestimonials.slice(0, Math.max(0, testimonialLimit - 1));
  const hasMoreTestimonials = testimonialLimit < testimonialVideos.length;

  const bnNum = (n: number) =>
    n.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

  const watchLabel = lang === 'bn' ? 'ফেসবুকে দেখুন' : 'Watch on Facebook';
  const latestLabel = lang === 'bn' ? 'সর্বশেষ' : 'Latest';

  const renderVideoCard = (video: EmbeddedVideoItem, isReel = false) => (
    <article
      key={video.id}
      className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/10 bg-white p-3 sm:p-4 shadow-xs transition-shadow hover:shadow-md"
    >
      <div className="min-w-0">
        <div
          className={`mx-auto w-full overflow-hidden rounded-xl border border-[#0B2D5C]/10 ${
            isReel
              ? 'max-w-[185px] sm:max-w-[267px]'
              : 'max-w-[310px] sm:max-w-none'
          }`}
        >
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
          <h4 className="text-xs sm:text-sm font-bold text-[#0B2D5C] leading-snug">
            {t(video.title)}
          </h4>
        </div>
      </div>

      <div className="mt-2.5 border-t border-[#0B2D5C]/8 pt-2">
        <a
          href={video.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
        >
          <span>{watchLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );

  return (
    <>
      <SeoHead
        title={t(pageSeo.blogs.title)}
        description={t(pageSeo.blogs.description)}
        keywords={t(pageSeo.blogs.keywords)}
        path="/blogs"
        breadcrumbs={breadcrumbs}
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#EAF4FF]/70 to-white py-8 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />
          <div className="flex flex-col gap-3.5 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {t(translations.blogs.kicker)}
              </p>
              <h1 className="mt-1.5 sm:mt-2 text-2xl sm:text-4xl font-bold text-[#0B2D5C] leading-tight">
                {t(translations.blogs.heading)}
              </h1>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#172B4D]/80 leading-relaxed">
                {t(translations.blogs.subheading)}
              </p>
            </div>

            <a
              href="#written-content"
              className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-2 self-start rounded-xl border border-[#0B2D5C]/15 bg-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
              <span>
                {lang === 'bn' ? 'স্বাস্থ্য কনটেন্ট পড়ুন' : 'Read Health Articles'}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Priority Section 1: Complete Video Gallery */}
      <section
        id="video-gallery"
        className="scroll-mt-20 border-t border-[#0B2D5C]/10 bg-[#F6F8FB] py-9 sm:py-18"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {lang === 'bn' ? 'ভিডিও গ্যালারি' : 'Video Gallery'}
            </p>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C] leading-snug">
              {lang === 'bn'
                ? 'রোগীদের অভিজ্ঞতা, পরিচিতি ও সচেতনতামূলক ভিডিও'
                : 'Patient Testimonials, Practice Intro & Awareness Videos'}
            </h2>
            <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-[#172B4D]/80 leading-relaxed">
              {lang === 'bn'
                ? 'সকল রোগীর অভিজ্ঞতা ও স্বাস্থ্য সচেতনতামূলক ভিডিও সর্বশেষ থেকে ক্রমানুসারে এখানে সাজানো হয়েছে।'
                : 'Explore clinic highlights, patient recovery stories, and orthopedic awareness videos—ordered from newest to earlier.'}
            </p>
          </div>

          {/* Video Gallery Filter Tabs */}
          <div className="mt-5 sm:mt-7 flex flex-wrap sm:inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-white p-1 sm:p-1.5 border border-[#0B2D5C]/10">
            <button
              type="button"
              onClick={() => handleVideoTabChange('all')}
              className={`inline-flex min-h-[32px] sm:min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer ${
                videoTab === 'all'
                  ? 'bg-[#0B2D5C] text-white'
                  : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-[#F6F8FB]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>{lang === 'bn' ? 'সব ভিডিও' : 'All Videos'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleVideoTabChange('awareness')}
              className={`inline-flex min-h-[32px] sm:min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer ${
                videoTab === 'awareness'
                  ? 'bg-[#0B2D5C] text-white'
                  : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-[#F6F8FB]'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>
                {lang === 'bn'
                  ? `সচেতনতামূলক ভিডিও (${bnNum(awarenessVideos.length)})`
                  : `Awareness Videos (${awarenessVideos.length})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleVideoTabChange('testimonial')}
              className={`inline-flex min-h-[32px] sm:min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer ${
                videoTab === 'testimonial'
                  ? 'bg-[#0B2D5C] text-white'
                  : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-[#F6F8FB]'
              }`}
            >
              <HeartHandshake className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>
                {lang === 'bn'
                  ? `রোগীদের অভিজ্ঞতা (${bnNum(testimonialVideos.length)})`
                  : `Patient Testimonials (${testimonialVideos.length})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleVideoTabChange('overview')}
              className={`inline-flex min-h-[32px] sm:min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer ${
                videoTab === 'overview'
                  ? 'bg-[#0B2D5C] text-white'
                  : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-[#F6F8FB]'
              }`}
            >
              <PlayCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>
                {lang === 'bn' ? 'পরিচিতি ও ক্লিনিক' : 'Intro & Clinic'}
              </span>
            </button>
          </div>

          <div className="mt-6 sm:mt-10 space-y-9 sm:space-y-14">
            {/* Doctor Intro + Highlighted Promotional Spotlight */}
            {(videoTab === 'all' || videoTab === 'overview') && (
              <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
                <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-[#0B2D5C]/12 bg-white p-3.5 sm:p-7 shadow-xs lg:col-span-7">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF4FF] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-semibold text-[#1769D2]">
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'bn'
                          ? 'চিকিৎসকের পরিচিতি ভিডিও'
                          : 'Doctor Introduction'}
                      </span>
                    </span>
                    <h3 className="mt-2.5 sm:mt-3 text-base sm:text-2xl font-bold text-[#0B2D5C]">
                      {t(introVideo.title)}
                    </h3>
                    {introVideo.description && (
                      <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                        {t(introVideo.description)}
                      </p>
                    )}
                    <div className="mt-3 sm:mt-5 mx-auto w-full max-w-[310px] sm:max-w-none overflow-hidden rounded-xl border border-[#0B2D5C]/12 shadow-xs">
                      <FacebookVideoEmbed
                        embedUrl={introVideo.embedUrl}
                        width={introVideo.width}
                        height={introVideo.height}
                        title={t(introVideo.title)}
                      />
                    </div>
                  </div>
                  <div className="mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#0B2D5C]/10">
                    <a
                      href={introVideo.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
                    >
                      <span>{watchLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </a>
                  </div>
                </div>

                {/* Highlighted Promotional Reel */}
                <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0B2D5C] via-[#0F3D7A] to-[#1769D2] p-3.5 sm:p-7 text-white shadow-xl shadow-[#0B2D5C]/20 ring-2 ring-[#1769D2]/60 lg:col-span-5">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-bold text-[#0B2D5C]">
                      <Sparkles className="h-3.5 w-3.5 text-[#1769D2]" />
                      <span>
                        {lang === 'bn'
                          ? 'বিশেষ ক্লিনিক হাইলাইট'
                          : 'Featured Clinic Spotlight'}
                      </span>
                    </span>
                    <h3 className="mt-2.5 sm:mt-3 text-base sm:text-xl font-bold text-white">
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
                  <div className="mt-3.5 sm:mt-5 border-t border-white/15 pt-3 sm:pt-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[36px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-xl bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-[#0B2D5C] hover:bg-[#EAF4FF]"
                    >
                      <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
                      <span>
                        {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book Appointment'}
                      </span>
                    </Link>
                    <a
                      href={promotionalVideo.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#EAF4FF] hover:text-white"
                    >
                      <span>{watchLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Health Awareness Videos (Newest First) */}
            {(videoTab === 'all' || videoTab === 'awareness') && (
              <div className="space-y-4 sm:space-y-6">
                <div className="border-b border-[#0B2D5C]/10 pb-3 sm:pb-4">
                  <h3 className="text-lg sm:text-2xl font-bold text-[#0B2D5C]">
                    {lang === 'bn'
                      ? `স্বাস্থ্য সচেতনতামূলক ভিডিও (${bnNum(awarenessVideos.length)})`
                      : `Health Awareness Videos (${awarenessVideos.length})`}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#172B4D]/75">
                    {lang === 'bn'
                      ? 'সর্বশেষ থেকে ক্রমানুসারে সাজানো অর্থোপেডিক ও স্পোর্টস ইনজুরি সচেতনতা ভিডিও।'
                      : 'Orthopedic, joint pain, and injury awareness talks ordered newest first.'}
                  </p>
                </div>

                <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                  {awarenessVideos.map((video) => renderVideoCard(video, false))}
                </div>
              </div>
            )}

            {/* Patient Testimonials (Newest First) */}
            {(videoTab === 'all' || videoTab === 'testimonial') && (
              <div className="space-y-4 sm:space-y-6">
                <div className="border-b border-[#0B2D5C]/10 pb-3 sm:pb-4">
                  <h3 className="text-lg sm:text-2xl font-bold text-[#0B2D5C]">
                    {lang === 'bn'
                      ? `রোগীদের অভিজ্ঞতা (${bnNum(testimonialVideos.length)})`
                      : `Patient Testimonials (${testimonialVideos.length})`}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#172B4D]/75">
                    {lang === 'bn'
                      ? 'সর্বশেষ থেকে ক্রমানুসারে সাজানো সুস্থ হওয়া রোগীদের বাস্তব অভিজ্ঞতা।'
                      : 'Ordered newest first so recent recovery stories appear at the top.'}
                  </p>
                </div>

                {/* Newest Featured Landscape Testimonial */}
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
                        {latestLabel}
                      </span>
                      <h4 className="mt-2 sm:mt-3 text-base sm:text-xl font-bold text-[#0B2D5C]">
                        {t(featuredTestimonial.title)}
                      </h4>
                      <a
                        href={featuredTestimonial.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 sm:mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C]"
                      >
                        <span>{watchLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                  {visibleReels.map((video) => renderVideoCard(video, true))}
                </div>

                {hasMoreTestimonials && (
                  <div className="text-center pt-1 sm:pt-2">
                    <button
                      type="button"
                      onClick={() => setTestimonialLimit(testimonialVideos.length)}
                      className="inline-flex min-h-[38px] sm:min-h-[44px] items-center gap-2 rounded-xl bg-[#0B2D5C] px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1769D2] cursor-pointer"
                    >
                      <span>
                        {lang === 'bn'
                          ? `সবগুলো দেখুন (${bnNum(testimonialVideos.length)})`
                          : `Show All ${testimonialVideos.length} Testimonials`}
                      </span>
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Priority Section 2: Static Health Articles — 4-Card Single-Line Horizontal Slider */}
      <section
        id="written-content"
        className="scroll-mt-20 border-t border-[#0B2D5C]/10 bg-white py-9 sm:py-18"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
                {lang === 'bn' ? 'স্বাস্থ্য সচেতনতা কনটেন্ট' : 'Written Health Guides'}
              </p>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C] leading-snug">
                {lang === 'bn'
                  ? 'হাড় ও জয়েন্ট বিষয়ক লিখিত কনটেন্ট'
                  : 'Orthopedic & Sports Injury Health Articles'}
              </h2>
            </div>

            {/* Horizontal Slider Navigation Buttons */}
            <div className="flex items-center gap-2 self-start sm:self-end shrink-0">
              <button
                type="button"
                onClick={() => scrollSlider('prev')}
                disabled={!canScrollPrev}
                aria-label={lang === 'bn' ? 'আগের কনটেন্ট' : 'Previous articles'}
                className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#0B2D5C]/15 bg-[#F6F8FB] text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('next')}
                disabled={!canScrollNext}
                aria-label={lang === 'bn' ? 'পরবর্তী কনটেন্ট' : 'Next articles'}
                className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#0B2D5C]/15 bg-[#F6F8FB] text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>

          {/* Article Category Filter Bar */}
          <div className="mt-4 sm:mt-6 flex flex-wrap sm:inline-flex items-center gap-1 sm:gap-1.5 rounded-xl bg-[#F6F8FB] p-1 sm:p-1.5 border border-[#0B2D5C]/10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[32px] sm:min-h-[38px] rounded-lg px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat.id
                    ? 'bg-[#0B2D5C] text-white'
                    : 'text-[#172B4D]/75 hover:text-[#0B2D5C] hover:bg-white'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>

          {/* Single-Line 4-Per-View Horizontal Slider */}
          <div
            ref={sliderRef}
            onScroll={updateSliderButtons}
            className="mt-5 sm:mt-8 flex gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredBlogs.map((post) => (
              <article
                key={post.id}
                className="group flex w-[74%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#0B2D5C]/10 bg-white transition-transform duration-200 hover:-translate-y-0.5 shadow-xs"
              >
                <Link
                  to={`/blogs/${post.slug}`}
                  className="aspect-[4/3] overflow-hidden bg-[#EAF4FF]"
                >
                  <ResponsiveImage
                    imageKey={post.imageKey}
                    alt={t(post.imageAlt)}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] text-[#172B4D]/65">
                      <span className="font-semibold text-[#1769D2]">
                        {t(post.categoryLabel)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tn(post.readingTime)}</span>
                    </div>

                    <h3 className="mt-1.5 sm:mt-2 text-sm sm:text-base font-bold text-[#0B2D5C] leading-snug line-clamp-2 group-hover:text-[#1769D2] transition-colors">
                      <Link to={`/blogs/${post.slug}`}>{t(post.title)}</Link>
                    </h3>

                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {t(post.excerpt)}
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-4 border-t border-[#0B2D5C]/8 pt-2.5 sm:pt-3 flex items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-[11px] text-[#172B4D]/65 truncate">
                      {tn(post.publishedDateDisplay)}
                    </span>
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1769D2] hover:text-[#0B2D5C] whitespace-nowrap shrink-0"
                    >
                      <span>{t(translations.home.readMore)}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Educational Disclaimer */}
          <div className="mt-7 sm:mt-10 rounded-2xl border border-[#0B2D5C]/12 bg-[#F6F8FB] p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
              {t(translations.blogs.disclaimer)}
            </p>
          </div>
        </div>
      </section>

      <AppointmentBanner />
    </>
  );
}
