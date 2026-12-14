import type { BilingualText } from '../types/content';

export type VideoCategory = 'intro' | 'promotional' | 'testimonial' | 'awareness';

export interface EmbeddedVideoItem {
  id: string;
  category: VideoCategory;
  embedUrl: string;
  facebookUrl: string;
  width: number;
  height: number;
  title: BilingualText;
  description?: BilingualText;
  isFeatured?: boolean;
  isLatest?: boolean;
}

export const introVideo: EmbeddedVideoItem = {
  id: 'intro-dr-ashiqur-shuvo',
  category: 'intro',
  embedUrl:
    'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F1786656652111288%2F&show_text=false&width=560&t=0',
  facebookUrl:
    'https://www.facebook.com/dr.ashiqur.shuvo/videos/1786656652111288/',
  width: 560,
  height: 314,
  isFeatured: true,
  title: {
    bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ — পরিচিতি ও চিকিৎসাসেবা',
    en: 'Meet Dr. Md. Ashiqur Rahman Shuvo — Practice Introduction',
  },
  description: {
    bn: 'আমার অর্থোপেডিক, আর্থ্রোস্কোপি, স্পোর্টস ইনজুরি এবং ব্যথা ব্যবস্থাপনা সেবার লক্ষ্য ও রোগীবান্ধব চিকিৎসা দৃষ্টিভঙ্গি সম্পর্কে জানুন।',
    en: 'Hear directly from me about my orthopedic, arthroscopy, sports injury, and patient-focused pain management practice in Dhaka.',
  },
};

export const promotionalVideo: EmbeddedVideoItem = {
  id: 'promo-clinic-highlight',
  category: 'promotional',
  embedUrl:
    'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1142525248554099%2F&show_text=false&width=267&t=0',
  facebookUrl: 'https://www.facebook.com/reel/1142525248554099/',
  width: 267,
  height: 476,
  isFeatured: true,
  title: {
    bn: 'আশিক অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ক্লিনিক — বিশেষ পরিচিতি',
    en: 'Ashik Orthopedic, Sports Injury & Pain Clinic — Featured Highlight',
  },
  description: {
    bn: 'ওয়ারী চেম্বারে আধুনিক অর্থোপেডিক পরামর্শ, স্পোর্টস ইনজুরি চিকিৎসা ও ব্যথা ব্যবস্থাপনা সেবার সংক্ষিপ্ত ঝলক দেখুন।',
    en: 'Watch this featured clinic spotlight showcasing our orthopedic consultation, sports injury care, and Wari chamber experience.',
  },
};

/**
 * Testimonial videos ordered NEWEST FIRST (reversed from original chronological submission).
 */
export const testimonialVideos: EmbeddedVideoItem[] = [
  {
    id: 'testimonial-19',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1413953410418455%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1413953410418455/',
    width: 560,
    height: 314,
    isLatest: true,
    title: {
      bn: 'সর্বশেষ রোগীর অভিজ্ঞতা ও সুস্থতার গল্প',
      en: 'Latest Patient Recovery Story',
    },
  },
  {
    id: 'testimonial-18',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F821452790603916%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/821452790603916/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর চিকিৎসা অভিজ্ঞতা ও মতামত',
      en: 'Patient Recovery & Care Feedback',
    },
  },
  {
    id: 'testimonial-17',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F26543329911999516%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/26543329911999516/',
    width: 267,
    height: 476,
    title: {
      bn: 'চিকিৎসা পরবর্তী সুস্থতার অভিজ্ঞতা',
      en: 'Post-Treatment Patient Experience',
    },
  },
  {
    id: 'testimonial-16',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2579562282500309%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/2579562282500309/',
    width: 267,
    height: 476,
    title: {
      bn: 'অর্থোপেডিক চিকিৎসায় রোগীর অভিজ্ঞতা',
      en: 'Orthopedic Care Patient Testimonial',
    },
  },
  {
    id: 'testimonial-15',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1525890932293536%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1525890932293536/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর সুস্থতা ও পরামর্শ অভিজ্ঞতা',
      en: 'Patient Recovery & Consultation Feedback',
    },
  },
  {
    id: 'testimonial-14',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1524317692549279%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1524317692549279/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর চিকিৎসা ও পুনর্বাসন অভিজ্ঞতা',
      en: 'Patient Treatment & Rehabilitation Story',
    },
  },
  {
    id: 'testimonial-13',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1901945047389489%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1901945047389489/',
    width: 267,
    height: 476,
    title: {
      bn: 'চিকিৎসাসেবা সম্পর্কে রোগীর অনুভূতি',
      en: 'Patient Care Reflection',
    },
  },
  {
    id: 'testimonial-12',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F680484487732247%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/680484487732247/',
    width: 267,
    height: 476,
    title: {
      bn: 'ব্যথা উপশম ও চলাফেরায় উন্নতির গল্প',
      en: 'Pain Relief & Mobility Progress Story',
    },
  },
  {
    id: 'testimonial-11',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F767103909022494%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/767103909022494/',
    width: 267,
    height: 476,
    title: {
      bn: 'ক্লিনিক্যাল চিকিৎসা অভিজ্ঞতা',
      en: 'Patient Clinical Care Experience',
    },
  },
  {
    id: 'testimonial-10',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F759199623526205%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/759199623526205/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর সুস্থতা ও মতামত',
      en: 'Patient Recovery Testimonial',
    },
  },
  {
    id: 'testimonial-9',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3166213230227076%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/3166213230227076/',
    width: 267,
    height: 476,
    title: {
      bn: 'অর্থোপেডিক চিকিৎসায় রোগীর অভিজ্ঞতা',
      en: 'Patient Orthopedic Journey',
    },
  },
  {
    id: 'testimonial-8',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1094283672572630%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1094283672572630/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর চিকিৎসা ও সেবা অভিজ্ঞতা',
      en: 'Patient Treatment Feedback',
    },
  },
  {
    id: 'testimonial-7',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1090670326291381%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1090670326291381/',
    width: 267,
    height: 476,
    title: {
      bn: 'চিকিৎসা শেষে রোগীর অভিজ্ঞতা',
      en: 'Post-Care Patient Review',
    },
  },
  {
    id: 'testimonial-6',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2083450872137551%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/2083450872137551/',
    width: 267,
    height: 476,
    title: {
      bn: 'সুস্থ হয়ে ওঠা রোগীর কথা',
      en: 'Patient Recovery Words',
    },
  },
  {
    id: 'testimonial-5',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1890740288363423%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1890740288363423/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর পরামর্শ ও চিকিৎসার অভিজ্ঞতা',
      en: 'Patient Consultation Experience',
    },
  },
  {
    id: 'testimonial-4',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1664454147483333%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1664454147483333/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর সুস্থতা ও মতামত',
      en: 'Patient Satisfaction Story',
    },
  },
  {
    id: 'testimonial-3',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1150429243252717%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1150429243252717/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর অভিজ্ঞতা ও পুনর্বাসন',
      en: 'Patient Care & Recovery Testimonial',
    },
  },
  {
    id: 'testimonial-2',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1392209738427473%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1392209738427473/',
    width: 267,
    height: 476,
    title: {
      bn: 'চিকিৎসাসেবা বিষয়ে রোগীর অভিজ্ঞতা',
      en: 'Patient Testimonial',
    },
  },
  {
    id: 'testimonial-1',
    category: 'testimonial',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1158868955742018%2F&show_text=false&width=267&t=0',
    facebookUrl: 'https://www.facebook.com/reel/1158868955742018/',
    width: 267,
    height: 476,
    title: {
      bn: 'রোগীর অভিজ্ঞতা ও মতামত',
      en: 'Patient Experience Video',
    },
  },
];

/**
 * Awareness videos ordered NEWEST FIRST (reversed from original chronological submission).
 */
export const awarenessVideos: EmbeddedVideoItem[] = [
  {
    id: 'awareness-8',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F765755816011454%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/765755816011454/',
    width: 560,
    height: 314,
    isLatest: true,
    title: {
      bn: 'সর্বশেষ স্বাস্থ্য সচেতনতামূলক ভিডিও',
      en: 'Latest Orthopedic Awareness Video',
    },
  },
  {
    id: 'awareness-7',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F754811160836307%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/754811160836307/',
    width: 560,
    height: 314,
    title: {
      bn: 'হাড় ও জয়েন্ট সুরক্ষা বিষয়ক পরামর্শ',
      en: 'Bone & Joint Care Guidance',
    },
  },
  {
    id: 'awareness-6',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F1101203038632363%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/1101203038632363/',
    width: 560,
    height: 314,
    title: {
      bn: 'স্পোর্টস ইনজুরি ও ব্যথা সচেতনতা',
      en: 'Sports Injury & Pain Awareness',
    },
  },
  {
    id: 'awareness-5',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F720324000617947%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/720324000617947/',
    width: 560,
    height: 314,
    title: {
      bn: 'জয়েন্ট ও লিগামেন্টের যত্ন বিষয়ক আলোচনা',
      en: 'Joint & Ligament Care Discussion',
    },
  },
  {
    id: 'awareness-4',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=317&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F1143384393946642%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/1143384393946642/',
    width: 560,
    height: 317,
    title: {
      bn: 'দৈনন্দিন অর্থোপেডিক স্বাস্থ্য পরামর্শ',
      en: 'Everyday Orthopedic Health Tips',
    },
  },
  {
    id: 'awareness-3',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=317&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F3942623192677854%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/3942623192677854/',
    width: 560,
    height: 317,
    title: {
      bn: 'চলাফেরা ও ব্যথা প্রতিরোধ সচেতনতা',
      en: 'Mobility & Pain Prevention Awareness',
    },
  },
  {
    id: 'awareness-2',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F632769379139948%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/632769379139948/',
    width: 560,
    height: 314,
    title: {
      bn: 'অর্থোপেডিক সমস্যা ও সঠিক চিকিৎসা পরামর্শ',
      en: 'Understanding Orthopedic Care Options',
    },
  },
  {
    id: 'awareness-1',
    category: 'awareness',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=317&href=https%3A%2F%2Fwww.facebook.com%2Fdr.ashiqur.shuvo%2Fvideos%2F472281879263955%2F&show_text=false&width=560&t=0',
    facebookUrl: 'https://www.facebook.com/dr.ashiqur.shuvo/videos/472281879263955/',
    width: 560,
    height: 317,
    title: {
      bn: 'হাড় ও জয়েন্টের প্রাথমিক সচেতনতা',
      en: 'Foundational Bone & Joint Awareness',
    },
  },
];
