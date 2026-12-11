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
      en: 'Dr. Md. Ashikur Rahman Shuvo | Orthopedic & Sports Injury Specialist in Dhaka',
      bn: 'ডাঃ মোঃ আশিকুর রহমান শুভ | অর্থোপেডিক ও স্পোর্টস ইনজুরি বিশেষজ্ঞ, ওয়ারী, ঢাকা',
    },
    description: {
      en: 'Looking for an orthopedic or sports injury specialist in Wari, Dhaka? Consult Dr. Md. Ashikur Rahman Shuvo for knee pain, ACL & meniscus tears, arthroscopy, and pain care.',
      bn: 'ঢাকার ওয়ারীতে অর্থোপেডিক ও স্পোর্টস ইনজুরি বিশেষজ্ঞ খুঁজছেন? হাঁটু ও কাঁধের ব্যথা, ACL, মেনিস্কাস ও লিগামেন্ট ইনজুরির পরামর্শে ডাঃ মোঃ আশিকুর রহমান শুভর চেম্বার।',
    },
    keywords: {
      en: 'Orthopedic Specialist in Dhaka, Orthopedic Specialist in Bangladesh, Orthopedic Doctor in Wari, Sports Injury Specialist in Dhaka, Sports Injury Surgeon in Dhaka, Orthopedic & Trauma Surgeon in Dhaka, ACL Injury Specialist in Dhaka, Knee Injury Specialist in Dhaka, Arthroscopy Specialist in Dhaka, Ashik Orthopedic Clinic',
      bn: 'অর্থোপেডিক বিশেষজ্ঞ ঢাকা, বাংলাদেশের অর্থোপেডিক বিশেষজ্ঞ, ওয়ারী অর্থোপেডিক ডাক্তার, স্পোর্টস ইনজুরি বিশেষজ্ঞ ঢাকা, হাঁটুর ব্যথার ডাক্তার, এসিএল ইনজুরি চিকিৎসা, আর্থ্রোস্কোপি বিশেষজ্ঞ ঢাকা',
    },
  },
  about: {
    title: {
      en: 'About Dr. Md. Ashikur Rahman Shuvo | Orthopedic & Arthroscopy Training',
      bn: 'পরিচিতি | ডাঃ মোঃ আশিকুর রহমান শুভ — অর্থোপেডিক ও স্পোর্টস ইনজুরি বিশেষজ্ঞ',
    },
    description: {
      en: 'Learn about Dr. Md. Ashikur Rahman Shuvo (MS Ortho, BSMMU), his Fellowship in Arthroscopy Surgery, NITOR arthroscopic training, and consultation schedule in Wari, Dhaka.',
      bn: 'ডাঃ মোঃ আশিকুর রহমান শুভর (এমএস অর্থোপেডিক সার্জারি, বিএসএমএমইউ) আর্থ্রোস্কোপি ফেলোশিপ, এনআইটিওআর প্রশিক্ষণ ও ওয়ারী চেম্বারের সময়সূচি জানুন।',
    },
    keywords: {
      en: 'Dr. Md. Ashikur Rahman Shuvo, Dr. Md. Ashiqur Rahman Shuvo, Orthopedic Surgeon in Wari, Sports Injury Surgeon in Dhaka, Orthopedic & Trauma Surgeon in Dhaka, Arthroscopy Fellowship Dhaka, Orthopedic Specialist in Bangladesh, MS Orthopedic BSMMU',
      bn: 'ডাঃ মোঃ আশিকুর রহমান শুভ, অর্থোপেডিক সার্জন ওয়ারী, আর্থ্রোস্কোপি ফেলোশিপ, স্পোর্টস ইনজুরি চিকিৎসক ঢাকা, বিএসএমএমইউ অর্থোপেডিক',
    },
  },
  treatments: {
    title: {
      en: 'Orthopedic, ACL, Knee & Shoulder Treatments in Wari, Dhaka',
      bn: 'অর্থোপেডিক, স্পোর্টস ইনজুরি ও জয়েন্ট ব্যথার চিকিৎসাসেবা | ওয়ারী, ঢাকা',
    },
    description: {
      en: 'Explore evidence-based guides on knee pain, ACL & meniscus injuries, frozen shoulder, rotator cuff tears, spine pain, fractures, and arthroscopy care in Wari, Dhaka.',
      bn: 'হাঁটু ও কাঁধের ব্যথা, ACL ও মেনিস্কাস ইনজুরি, ফ্রোজেন শোল্ডার, কোমর-ঘাড় ব্যথা, হাড় ভাঙা ও আর্থ্রোস্কোপিক চিকিৎসা পরামর্শ সম্পর্কে বিস্তারিত জানুন।',
    },
    keywords: {
      en: 'ACL Injury Specialist in Dhaka, Meniscus Injury Treatment in Dhaka, Knee Injury Specialist in Dhaka, Shoulder Pain Specialist in Dhaka, Arthroscopy Specialist in Dhaka, Orthopedic Surgeon in Wari, Fracture Management Wari',
      bn: 'এসিএল ইনজুরি চিকিৎসা ঢাকা, মেনিস্কাস টিয়ার চিকিৎসা, ফ্রোজেন শোল্ডার চিকিৎসা, হাঁটুর ব্যথা, হাড় ভাঙা চিকিৎসা ওয়ারী',
    },
  },
  journals: {
    title: {
      en: 'Research & Events | Dr. Md. Ashikur Rahman Shuvo — Orthopedics Dhaka',
      bn: 'গবেষণা ও সম্মেলন | ডাঃ মোঃ আশিকুর রহমান শুভ — অর্থোপেডিক ও স্পোর্টস ইনজুরি',
    },
    description: {
      en: 'Verified academic publications, orthopedic conferences, and symposium participation by Dr. Md. Ashikur Rahman Shuvo in sports injury, knee arthroscopy, and pain care.',
      bn: 'অর্থোপেডিক, স্পোর্টস ইনজুরি ও ব্যথা ব্যবস্থাপনা বিষয়ে ডাঃ মোঃ আশিকুর রহমান শুভর কনফারেন্স, সেমিনার ও যাচাইকৃত গবেষণা কার্যক্রম দেখুন।',
    },
    keywords: {
      en: 'Orthopedic Research Bangladesh, Sports Medicine Conferences Dhaka, Arthroscopy Symposium, Dr. Md. Ashikur Rahman Shuvo Publications',
      bn: 'অর্থোপেডিক গবেষণা বাংলাদেশ, মেডিকেল কনফারেন্স ঢাকা, স্পোর্টস ইনজুরি সেমিনার, ডাঃ আশিকুর রহমান শুভ',
    },
  },
  blogs: {
    title: {
      en: 'Orthopedic & Sports Injury Health Blog | Wari, Dhaka Clinic',
      bn: 'হাড়, জয়েন্ট ও স্পোর্টস ইনজুরি স্বাস্থ্য ব্লগ | ডাঃ আশিকুর রহমান শুভ',
    },
    description: {
      en: 'Patient-friendly orthopedic guides by Dr. Md. Ashikur Rahman Shuvo covering frozen shoulder, ACL tears, meniscus injuries, knee pain, and ankle sprain first aid.',
      bn: 'ফ্রোজেন শোল্ডার, ACL ইনজুরি, মেনিস্কাস টিয়ার, হাঁটুর ব্যথা ও গোড়ালি মচকানো নিয়ে ডাঃ মোঃ আশিকুর রহমান শুভর সহজবোধ্য ও বিজ্ঞানসম্মত পরামর্শ পড়ুন।',
    },
    keywords: {
      en: 'Orthopedic Health Blog Bangladesh, ACL Recovery Guide Dhaka, Frozen Shoulder Advice, Knee Pain Care, Ankle Sprain First Aid',
      bn: 'হাঁটুর ব্যথা পরামর্শ, ফ্রোজেন শোল্ডার ব্যায়াম, এসিএল ইনজুরি সচেতনতা, গোড়ালি মচকানো প্রাথমিক চিকিৎসা',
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
      en: 'Orthopedic Doctor in Wari Dhaka, Ashik Orthopedic Clinic Address, Wari Rankin Street Orthopedic Chamber, Orthopedic Appointment Dhaka 1203',
      bn: 'ওয়ারী অর্থোপেডিক চেম্বার, আশিক অর্থোপেডিক ক্লিনিক ঠিকানা, র‍্যাংকিন স্ট্রিট ডাক্তার, অর্থোপেডিক সিরিয়াল নম্বর ঢাকা',
    },
  },
  notFound: {
    title: {
      en: 'Page Not Found | Ashik Orthopedic, Sports Injury & Pain Clinic',
      bn: 'পৃষ্ঠাটি পাওয়া যায়নি | আশিক অর্থোপেডিক ক্লিনিক',
    },
    description: {
      en: 'The page you requested could not be found. Browse orthopedic treatments, doctor profile, health articles, or appointment information in Wari, Dhaka.',
      bn: 'আপনার অনুরোধকৃত পৃষ্ঠাটি খুঁজে পাওয়া যায়নি। চিকিৎসাসেবা, চিকিৎসক পরিচিতি, স্বাস্থ্য ব্লগ বা ওয়ারী চেম্বারের তথ্য দেখুন।',
    },
    keywords: {
      en: 'Ashik Orthopedic Clinic, Dr. Md. Ashikur Rahman Shuvo, Wari Dhaka',
      bn: 'আশিক অর্থোপেডিক ক্লিনিক, ডাঃ মোঃ আশিকুর রহমান শুভ',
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
      description: `${item.shortSummary.bn} ওয়ারী, ঢাকায় আশিক অর্থোপেডিক ক্লিনিকে ডাঃ মোঃ আশিকুর রহমান শুভর চেম্বার।`,
      keywords: `${item.title.bn}, অর্থোপেডিক বিশেষজ্ঞ ঢাকা, ওয়ারী অর্থোপেডিক ডাক্তার, স্পোর্টস ইনজুরি চিকিৎসা, ${item.title.en}`,
    };
  }

  return {
    title: `${item.title.en} Care in Dhaka | Dr. Ashikur Rahman Shuvo`,
    description: `${item.shortSummary.en} Orthopedic consultation in Wari, Dhaka.`,
    keywords: `${item.title.en}, ${item.title.en} Dhaka, Orthopedic Specialist in Wari, Sports Injury Specialist in Dhaka, Ashik Orthopedic Clinic`,
  };
}

export function getBlogSeo(post: BlogArticle, lang: Language): {
  title: string;
  description: string;
  keywords: string;
} {
  if (lang === 'bn') {
    return {
      title: `${post.title.bn} | ডাঃ মোঃ আশিকুর রহমান শুভ`,
      description: post.excerpt.bn,
      keywords: `${post.categoryLabel.bn}, ${post.title.bn}, অর্থোপেডিক স্বাস্থ্য পরামর্শ, ঢাকা`,
    };
  }

  return {
    title: `${post.title.en} | Dr. Md. Ashikur Rahman Shuvo`,
    description: post.excerpt.en,
    keywords: `${post.categoryLabel.en}, ${post.title.en}, Orthopedic Doctor Dhaka, Sports Injury Education Bangladesh`,
  };
}
