import { useState } from 'react';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  mediaAssets,
  mediaDimensions,
  mediaWebpAssets,
  type MediaAssetKey,
} from '../data/media';
import { translations } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import type { BilingualText } from '../types/content';

interface GalleryItem {
  id: string;
  imageKey: MediaAssetKey;
  title: BilingualText;
  caption: BilingualText;
}

const CONFERENCE_ITEMS: GalleryItem[] = [
  {
    id: 'event-1',
    imageKey: 'event1',
    title: {
      bn: 'ক্লিনিক্যাল ও একাডেমিক কনফারেন্স',
      en: 'Medical Conference & Academic Participation',
    },
    caption: {
      bn: 'অর্থোপেডিক ও স্পোর্টস মেডিসিন বিষয়ক বৈজ্ঞানিক সেমিনারে আমি সহকর্মী বিশেষজ্ঞদের সাথে জ্ঞান ও অভিজ্ঞতা বিনিময় করি।',
      en: 'I participate in orthopedic and sports medicine seminars to exchange clinical insights with specialist colleagues.',
    },
  },
  {
    id: 'event-2',
    imageKey: 'event2',
    title: {
      bn: 'অর্থোপেডিক সিম্পোজিয়াম ও কর্মশালা',
      en: 'Orthopedic Symposium & Workshop',
    },
    caption: {
      bn: 'আধুনিক জয়েন্ট ও ট্রমা চিকিৎসাবিষয়ক একাডেমিক সেশন এবং কর্মশালায় আমি নিয়মিত অংশগ্রহণ করি।',
      en: 'I attend collaborative workshops and symposia focused on modern joint and trauma care.',
    },
  },
  {
    id: 'event-3',
    imageKey: 'event3',
    title: {
      bn: 'মেডিকেল ইভেন্ট ও পেশাগত কার্যক্রম',
      en: 'Clinical Event & Specialist Engagement',
    },
    caption: {
      bn: 'চিকিৎসাবিজ্ঞানের সাম্প্রতিক অগ্রগতির সাথে যুক্ত থাকতে আমি নিয়মিত একাডেমিক ফোরাম ও মেডিকেল ইভেন্টে অংশ নিই।',
      en: 'I stay active in continuing orthopedic education so I can apply up-to-date medical evidence in daily practice.',
    },
  },
];

export function ConferenceGallery() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section className="py-10 sm:py-20 bg-[#F6F8FB]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
              {t(translations.conferenceGallery.kicker)}
            </p>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
              {t(translations.conferenceGallery.heading)}
            </h2>
          </div>

          {siteConfig.socialLinks.facebook && (
            <a
              href={siteConfig.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] sm:min-h-[42px] items-center gap-2 self-start rounded-xl border border-[#0B2D5C]/15 bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#0B2D5C] transition-colors hover:bg-[#EAF4FF] whitespace-nowrap"
            >
              <span>{t(translations.conferenceGallery.facebookCta)}</span>
              <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1769D2]" />
            </a>
          )}
        </div>

        {/* Asymmetric 3-Photo Bento Showcase */}
        <div className="mt-5 sm:mt-8 grid gap-3.5 sm:gap-5 md:grid-cols-12">
          {CONFERENCE_ITEMS.map((item, index) => {
            const isFeature = index === 0;
            const dims = mediaDimensions[item.imageKey];
            const webpSrc = mediaWebpAssets[item.imageKey];
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border border-[#0B2D5C]/12 bg-[#0B2D5C] text-left cursor-pointer ${
                  isFeature
                    ? 'md:col-span-6 aspect-[16/10] md:aspect-[4/3]'
                    : 'md:col-span-3 aspect-[16/10] md:aspect-auto md:min-h-[320px]'
                }`}
              >
                <picture className="block h-full w-full">
                  <source type="image/webp" srcSet={webpSrc} />
                  <img
                    src={mediaAssets[item.imageKey]}
                    alt={`${t(item.title)} — ${t(siteConfig.doctor.shortBrand)}`}
                    width={dims.width}
                    height={dims.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2D5C]/90 via-[#0B2D5C]/30 to-transparent"
                />
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm opacity-90 group-hover:bg-[#1769D2] transition-colors">
                  <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 text-white">
                  <p className="text-xs sm:text-base font-bold leading-snug">
                    {t(item.title)}
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-[#EAF4FF]/85 line-clamp-2">
                    {t(item.caption)}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2D5C]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t(translations.conferenceGallery.closeAria)}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2D5C]/80 text-white hover:bg-[#0B2D5C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-h-[75vh] overflow-hidden bg-[#0B2D5C]/5">
                <picture className="block w-full">
                  <source type="image/webp" srcSet={mediaWebpAssets[selected.imageKey]} />
                  <img
                    src={mediaAssets[selected.imageKey]}
                    alt={`${t(selected.title)} — ${t(siteConfig.doctor.shortBrand)}`}
                    width={mediaDimensions[selected.imageKey].width}
                    height={mediaDimensions[selected.imageKey].height}
                    className="max-h-[70vh] w-full object-contain bg-[#0B2D5C]"
                  />
                </picture>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-[#0B2D5C]">
                  {t(selected.title)}
                </h3>
                <p className="mt-1 text-sm text-[#172B4D]/80">
                  {t(selected.caption)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
