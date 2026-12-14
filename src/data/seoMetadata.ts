import type {
  BilingualText,
  BlogArticle,
  Language,
  TreatmentItem,
} from '../types/content';

export interface PageSeoEntry {
  title: BilingualText;
  description: BilingualText;
  keywords: BilingualText;
}

export const pageSeo: Record<
  'home' | 'about' | 'treatments' | 'journals' | 'blogs' | 'contact' | 'notFound',
  PageSeoEntry
> = {
  home: {
    title: {
      en: 'Dr. Md. Ashiqur Rahman Shuvo | Orthopedic Surgeon & Sports Injury Specialist in Dhaka',
      bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ | অর্থোপেডিক সার্জন ও স্পোর্টস ইনজুরি বিশেষজ্ঞ, ঢাকা',
    },
    description: {
      en: 'Looking for an orthopedic surgeon or sports injury specialist in Wari, Dhaka? Consult Dr. Md. Ashiqur Rahman Shuvo (Registrar, NITOR) for ACL, knee, shoulder & trauma care.',
      bn: 'ঢাকার ওয়ারীতে অর্থোপেডিক সার্জন ও স্পোর্টস ইনজুরি বিশেষজ্ঞ খুঁজছেন? ACL, হাঁটু, কাঁধ ও ট্রমা চিকিৎসায় ডা. মোহাম্মদ আশিকুর রহমান শুভ (রেজিস্ট্রার, নিটোর)।',
    },
    keywords: {
      en: 'Orthopedic Surgeon in Dhaka, Orthopedic Specialist in Dhaka, Sports Injury Specialist in Dhaka, Arthroscopy Specialist in Dhaka, Knee Injury Specialist in Dhaka, ACL Injury Specialist in Dhaka, Shoulder Injury Specialist in Dhaka, Orthopedic Doctor in Wari, Sports Injury Treatment in Dhaka, Orthopedic and Trauma Specialist in Dhaka, Dr. Md. Ashiqur Rahman Shuvo',
      bn: 'অর্থোপেডিক সার্জন ঢাকা, অর্থোপেডিক বিশেষজ্ঞ ঢাকা, ওয়ারী অর্থোপেডিক ডাক্তার, স্পোর্টস ইনজুরি বিশেষজ্ঞ ঢাকা, আর্থ্রোস্কোপি বিশেষজ্ঞ, হাঁটুর ব্যথার ডাক্তার, এসিএল ইনজুরি চিকিৎসা, ডা. মোহাম্মদ আশিকুর রহমান শুভ',
    },
  },
  about: {
    title: {
      en: 'About Dr. Md. Ashiqur Rahman Shuvo | Registrar of Orthopaedic and Trauma, NITOR',
      bn: 'পরিচিতি | ডা. মোহাম্মদ আশিকুর রহমান শুভ — রেজিস্ট্রার, নিটোর',
    },
    description: {
      en: 'Explore the CV, education (MS Ortho BMU/BSMMU, MBBS DNMC, Dhaka City College), NITOR Registrar experience, AO Trauma & arthroscopy training of Dr. Md. Ashiqur Rahman Shuvo.',
      bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভর (MS Ortho BSMMU, MBBS DNMC, ঢাকা সিটি কলেজ) নিটোর কর্মজীবন, AO Trauma, USG ফেলোশিপ ও আর্থ্রোস্কোপিক প্রশিক্ষণের বিস্তারিত জানুন।',
    },
    keywords: {
      en: 'Dr. Md. Ashiqur Rahman Shuvo, Registrar of Orthopaedic and Trauma NITOR, Orthopedic Surgeon in Dhaka, Orthopedic and Trauma Specialist in Dhaka, Arthroscopy Specialist in Dhaka, AO Trauma Bangladesh',
      bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ, রেজিস্ট্রার অর্থোপেডিক নিটোর, অর্থোপেডিক সার্জন ঢাকা, আর্থ্রোস্কোপিক প্রশিক্ষণ',
    },
  },
  treatments: {
    title: {
      en: 'Arthroscopy, ACL, Knee & Shoulder Injury Treatments in Dhaka | Dr. Ashiqur Shuvo',
      bn: 'আধুনিক আর্থ্রোস্কোপিক ও স্পোর্টস ইনজুরি চিকিৎসাসেবা | ওয়ারী, ঢাকা',
    },
    description: {
      en: 'Evidence-based guides on ACL & meniscus repair, rotator cuff, recurrent shoulder dislocation, knee osteoarthritis, fractures, and USG-guided musculoskeletal pain care in Dhaka.',
      bn: 'ACL ও মেনিস্কাস রিপেয়ার, রোটেটর কাফ, ফ্রোজেন শোল্ডার, হাড় ভাঙা ও আল্ট্রাসাউন্ড-গাইডেড ব্যথা ব্যবস্থাপনার বিজ্ঞানসম্মত পরামর্শ ও চিকিৎসাসেবা।',
    },
    keywords: {
      en: 'Sports Injury Treatment in Dhaka, ACL Injury Specialist in Dhaka, Knee Injury Specialist in Dhaka, Shoulder Injury Specialist in Dhaka, Arthroscopy Specialist in Dhaka, Orthopedic Doctor in Wari, Meniscus Repair Dhaka',
      bn: 'স্পোর্টস ইনজুরি চিকিৎসা ঢাকা, এসিএল রিকনস্ট্রাকশন, মেনিস্কাস রিপেয়ার, কাঁধের ব্যথা চিকিৎসা, হাঁটুর আর্থ্রোস্কোপি ওয়ারী',
    },
  },
  journals: {
    title: {
      en: 'Research & Events | Dr. Md. Ashiqur Rahman Shuvo — Orthopedic Surgeon Dhaka',
      bn: 'গবেষণা ও সম্মেলন | ডা. মোহাম্মদ আশিকুর রহমান শুভ',
    },
    description: {
      en: 'Verified academic publications, orthopedic conferences, and symposium participation by Dr. Md. Ashiqur Rahman Shuvo in arthroscopy, sports injury, and trauma care.',
      bn: 'অর্থোপেডিক, আর্থ্রোস্কোপি, স্পোর্টস ইনজুরি ও ট্রমা বিষয়ে ডা. মোহাম্মদ আশিকুর রহমান শুভর কনফারেন্স ও যাচাইকৃত একাডেমিক কার্যক্রম দেখুন।',
    },
    keywords: {
      en: 'Orthopedic Research Bangladesh, Arthroscopy Symposium Dhaka, Sports Injury Conferences Dhaka, Dr. Md. Ashiqur Rahman Shuvo',
      bn: 'অর্থোপেডিক গবেষণা বাংলাদেশ, আর্থ্রোস্কোপি কনফারেন্স ঢাকা, ডা. মোহাম্মদ আশিকুর রহমান শুভ',
    },
  },
  blogs: {
    title: {
      en: 'Orthopedic & Sports Injury Health Blog | Wari, Dhaka Clinic',
      bn: 'হাড়, জয়েন্ট ও স্পোর্টস ইনজুরি স্বাস্থ্য ব্লগ | ডা. আশিকুর রহমান শুভ',
    },
    description: {
      en: 'Patient-friendly orthopedic guides, recovery testimonials, and awareness videos by Dr. Md. Ashiqur Rahman Shuvo covering frozen shoulder, ACL tears, meniscus, and knee pain.',
      bn: 'ফ্রোজেন শোল্ডার, ACL ও মেনিস্কাস ইনজুরি, হাঁটুর ব্যথা নিয়ে ডা. মোহাম্মদ আশিকুর রহমান শুভর সহজবোধ্য পরামর্শ এবং রোগীদের অভিজ্ঞতা ও সচেতনতামূলক ভিডিও দেখুন।',
    },
    keywords: {
      en: 'Orthopedic Health Blog Dhaka, ACL Injury Advice Dhaka, Frozen Shoulder Guide, Knee Pain Care, Patient Testimonials Orthopedic Videos Dhaka',
      bn: 'হাঁটুর ব্যথা পরামর্শ, ফ্রোজেন শোল্ডার চিকিৎসা, এসিএল ইনজুরি সচেতনতা, অর্থোপেডিক রোগীদের অভিজ্ঞতা ও ভিডিও গ্যালারি',
    },
  },
  contact: {
    title: {
      en: 'Book Orthopedic Appointment in Wari, Dhaka | Ashik Clinic',
      bn: 'যোগাযোগ ও অ্যাপয়েন্টমেন্ট | আশিক অর্থোপেডিক ক্লিনিক, ওয়ারী, ঢাকা',
    },
    description: {
      en: 'Visit Ashik Orthopedic, Sports Injury & Pain Clinic at 19/1 Rankin Street, Wari, Dhaka-1203 (Sat, Mon, Wed, Thu 6–10 PM). Call +880 1671 751612 for appointments.',
      bn: '১৯/১, র‍্যাংকিন স্ট্রিট, ওয়ারী, ঢাকা-১২০৩ (শনি, সোম, বুধ ও বৃহঃ সন্ধ্যা ৬টা–রাত ১০টা)। সিরিয়ালের জন্য কল করুন ০১৬৭১-৭৫১৬১২ অথবা ০১৮৩৭-২৮৪৯২৬ নম্বরে।',
    },
    keywords: {
      en: 'Orthopedic Doctor in Wari, Ashik Orthopedic Clinic Dhaka, Wari Rankin Street Orthopedic Chamber, Orthopedic Appointment Dhaka 1203',
      bn: 'ওয়ারী অর্থোপেডিক চেম্বার, আশিক অর্থোপেডিক ক্লিনিক ঠিকানা, র‍্যাংকিন স্ট্রিট ডাক্তার, অর্থোপেডিক সিরিয়াল ঢাকা',
    },
  },
  notFound: {
    title: {
      en: 'Page Not Found | Ashik Orthopedic, Sports Injury & Pain Clinic',
      bn: 'পৃষ্ঠাটি পাওয়া যায়নি | আশিক অর্থোপেডিক ক্লিনিক',
    },
    description: {
      en: 'The page you requested could not be found. Browse orthopedic treatments, doctor biography, health articles, or appointment details in Wari, Dhaka.',
      bn: 'আপনার অনুরোধকৃত পৃষ্ঠাটি খুঁজে পাওয়া যায়নি। চিকিৎসাসেবা, চিকিৎসক পরিচিতি, স্বাস্থ্য ব্লগ বা ওয়ারী চেম্বারের তথ্য দেখুন।',
    },
    keywords: {
      en: 'Ashik Orthopedic Clinic, Dr. Md. Ashiqur Rahman Shuvo, Wari Dhaka',
      bn: 'আশিক অর্থোপেডিক ক্লিনিক, ডা. মোহাম্মদ আশিকুর রহমান শুভ',
    },
  },
};

export function getTreatmentSeo(item: TreatmentItem, lang: Language): {
  title: string;
  description: string;
  keywords: string;
} {
  if (lang === 'bn') {
    return {
      title: `${item.title.bn} | চিকিৎসা ও পরামর্শ — ওয়ারী, ঢাকা`,
      description: `${item.shortSummary.bn} ওয়ারী, ঢাকায় আশিক অর্থোপেডিক ক্লিনিকে ডা. মোহাম্মদ আশিকুর রহমান শুভর চেম্বার।`,
      keywords: `${item.title.bn}, অর্থোপেডিক সার্জন ঢাকা, ওয়ারী অর্থোপেডিক ডাক্তার, স্পোর্টস ইনজুরি চিকিৎসা, ${item.title.en}`,
    };
  }

  return {
    title: `${item.title.en} Treatment in Dhaka | Dr. Md. Ashiqur Rahman Shuvo`,
    description: `${item.shortSummary.en} Orthopedic consultation in Wari, Dhaka.`,
    keywords: `${item.title.en}, ${item.title.en} Dhaka, Orthopedic Surgeon in Dhaka, Orthopedic Doctor in Wari, Sports Injury Specialist in Dhaka, Ashik Orthopedic Clinic`,
  };
}

export function getBlogSeo(post: BlogArticle, lang: Language): {
  title: string;
  description: string;
  keywords: string;
} {
  if (lang === 'bn') {
    return {
      title: `${post.title.bn} | ডা. মোহাম্মদ আশিকুর রহমান শুভ`,
      description: post.excerpt.bn,
      keywords: `${post.categoryLabel.bn}, ${post.title.bn}, অর্থোপেডিক স্বাস্থ্য পরামর্শ, ঢাকা`,
    };
  }

  return {
    title: `${post.title.en} | Dr. Md. Ashiqur Rahman Shuvo`,
    description: post.excerpt.en,
    keywords: `${post.categoryLabel.en}, ${post.title.en}, Orthopedic Surgeon in Dhaka, Sports Injury Treatment in Dhaka`,
  };
}
