import { useState } from 'react';
import { CalendarCheck, ClipboardCheck, ShieldCheck, Stethoscope } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const PATHWAY_STEPS = [
  {
    step: '01',
    stepBn: '০১',
    icon: CalendarCheck,
    title: {
      bn: 'সহজ অ্যাপয়েন্টমেন্ট ও প্রস্তুতি',
      en: 'Simple Booking & Intake',
    },
    summary: {
      bn: 'ফোনে বা অনলাইন অনুরোধের মাধ্যমে আপনি ওয়ারী চেম্বারে সন্ধ্যাবেলার সুবিধাজনক সময় নির্ধারণ করতে পারেন।',
      en: 'You can call our clinic desk or submit an inquiry to schedule an evening appointment in Wari.',
    },
    detail: {
      bn: 'আগে করা কোনো এক্স-রে, এমআরআই (MRI) রিপোর্ট বা চলমান ওষুধের প্রেসক্রিপশন থাকলে সাথে আনবেন; এতে আমি আপনার সম্পূর্ণ ইতিহাস দ্রুত ও নির্ভুলভাবে পর্যালোচনা করতে পারি।',
      en: 'Please bring any prior X-rays, MRI reports, or current medication lists so I can review your full medical history accurately.',
    },
  },
  {
    step: '02',
    stepBn: '০২',
    icon: Stethoscope,
    title: {
      bn: 'নিখুঁত শারীরিক পরীক্ষা',
      en: 'Focused Joint & Motion Exam',
    },
    summary: {
      bn: 'পরামর্শের সময় আমি জয়েন্টের নড়াচড়া, লিগামেন্টের স্থিতিশীলতা এবং ব্যথার মূল উৎস সরাসরি পরীক্ষা করি।',
      en: 'During your visit, I examine joint stability, range of motion, and muscle strength directly.',
    },
    detail: {
      bn: 'ব্যথাটি হাড়, তরুণাস্থি, লিগামেন্ট নাকি স্নায়ু থেকে আসছে তা আমি ক্লিনিক্যাল পরীক্ষার মাধ্যমে যাচাই করি এবং কেবল প্রয়োজন হলেই এক্স-রে বা এমআরআই করার পরামর্শ দিই।',
      en: 'Using structured orthopedic tests, I distinguish bone, cartilage, ligament, or nerve sources—recommending imaging only when clinically warranted.',
    },
  },
  {
    step: '03',
    stepBn: '০৩',
    icon: ClipboardCheck,
    title: {
      bn: 'ব্যক্তিগত ও স্বচ্ছ চিকিৎসা পরিকল্পনা',
      en: 'Individualized Care Plan',
    },
    summary: {
      bn: 'রোগীর বয়স, পেশা ও আঘাতের মাত্রা বিবেচনা করে আমি অপ্রয়োজনীয় চিকিৎসা এড়িয়ে বাস্তবসম্মত পরিকল্পনা সাজাই।',
      en: 'Considering your age, profession, and daily demands, I recommend a clear plan tailored to your needs.',
    },
    detail: {
      bn: 'সব রোগীর ক্ষেত্রে সার্জারি বা একই ওষুধের প্রয়োজন হয় না; তাই ফিজিওথেরাপি, ব্রেস, ওষুধ কিংবা প্রয়োজনে সার্জিক্যাল চিকিৎসার প্রতিটি দিক আমি সহজ ভাষায় বুঝিয়ে বলি।',
      en: 'Not every condition requires medication or surgery, so I explain the benefits and limits of physiotherapy, bracing, medication, or procedural care clearly before we decide.',
    },
  },
  {
    step: '04',
    stepBn: '০৪',
    icon: ShieldCheck,
    title: {
      bn: 'ধাপে ধাপে পুনর্বাসন ও ফলো-আপ',
      en: 'Guided Recovery & Prevention',
    },
    summary: {
      bn: 'ব্যথা নিয়ন্ত্রণের পাশাপাশি আমি দৈনন্দিন ভঙ্গি সংশোধন, নিরাপদ ব্যায়াম এবং পুনরায় আঘাত প্রতিরোধের নির্দেশনা দিই।',
      en: 'I outline clear milestones so you can return safely to daily tasks, prayer and mobility, work, or sport.',
    },
    detail: {
      bn: 'নিয়মিত ফলো-আপ ও ধাপে ধাপে পুনর্বাসন ব্যায়াম অনুসরণ করলে জয়েন্টের শক্তি ও ভারসাম্য ফিরে আসে এবং ভবিষ্যতে বারবার ব্যথা বা মচকানোর ঝুঁকি কমে যায়।',
      en: 'Consistent follow-up and progressive balance and strength exercises help protect your joint and reduce the risk of repeat injury.',
    },
  },
];

export function CarePathway() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PATHWAY_STEPS[activeIndex];
  const CurrentIcon = current.icon;

  return (
    <section className="py-10 sm:py-20 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] sm:text-sm font-semibold text-[#1769D2]">
            {t(translations.carePathway.kicker)}
          </p>
          <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-bold text-[#0B2D5C]">
            {t(translations.carePathway.heading)}
          </h2>
        </div>

        <div className="mt-5 sm:mt-9 grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Step Selector */}
          <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
            {PATHWAY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl border p-3 sm:p-5 transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#1769D2] bg-[#EAF4FF]/70 shadow-sm'
                      : 'border-[#0B2D5C]/10 bg-[#F6F8FB] hover:bg-white hover:border-[#0B2D5C]/25'
                  }`}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div
                      className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? 'bg-[#1769D2] text-white'
                          : 'bg-white text-[#0B2D5C] border border-[#0B2D5C]/10'
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-[#0B2D5C]">
                          {t(item.title)}
                        </h3>
                        <span className="text-[11px] sm:text-xs font-bold text-[#1769D2] tabular-nums">
                          {lang === 'bn' ? item.stepBn : item.step}
                        </span>
                      </div>
                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#172B4D]/80 leading-relaxed">
                        {t(item.summary)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Step Spotlight Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-2xl bg-[#0B2D5C] p-4 sm:p-10 text-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-white/12 text-[#EAF4FF]">
                      <CurrentIcon className="h-5 w-5 sm:h-7 sm:w-7" />
                    </div>
                    <span className="text-2xl sm:text-3xl font-bold text-white/25 tabular-nums">
                      {lang === 'bn' ? current.stepBn : current.step}
                    </span>
                  </div>

                  <h3 className="mt-4 sm:mt-7 text-lg sm:text-3xl font-bold text-white leading-snug">
                    {t(current.title)}
                  </h3>

                  <p className="mt-2 sm:mt-4 text-xs sm:text-base text-[#EAF4FF]/90 leading-relaxed">
                    {t(current.summary)}
                  </p>

                  <p className="mt-3 sm:mt-4 text-xs sm:text-base text-white/80 leading-relaxed border-t border-white/15 pt-3 sm:pt-4">
                    {t(current.detail)}
                  </p>
                </div>

                {/* Progress dots (functional step navigation) */}
                <div className="mt-5 sm:mt-8 flex items-center justify-between border-t border-white/15 pt-3.5 sm:pt-5">
                  <div className="flex items-center gap-2">
                    {PATHWAY_STEPS.map((s, idx) => (
                      <button
                        key={s.step}
                        type="button"
                        aria-label={`${t(translations.carePathway.stepLabel)} ${
                          lang === 'bn' ? s.stepBn : s.step
                        }`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 sm:h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex
                            ? 'w-7 sm:w-8 bg-white'
                            : 'w-2 sm:w-2.5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % PATHWAY_STEPS.length)
                    }
                    className="text-xs sm:text-sm font-semibold text-[#EAF4FF] hover:text-white cursor-pointer"
                  >
                    {t(translations.carePathway.nextStep)}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
