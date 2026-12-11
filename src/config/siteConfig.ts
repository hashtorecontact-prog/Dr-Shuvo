import type { BilingualText } from '../types/content';
import { mediaAssets } from '../data/media';

export interface PhoneContact {
  display: string;
  displayBn: string;
  tel: string;
}

export interface SiteConfig {
  siteUrl: string;
  doctorPortraitUrl: string;
  doctorProfileImageUrl: string;
  contactEndpoint: string;
  doctor: {
    name: BilingualText;
    shortBrand: BilingualText;
    specialization: BilingualText;
    qualifications: Array<{
      degree: BilingualText;
      institution: BilingualText;
      year?: BilingualText;
      isPlaceholder?: boolean;
    }>;
    professionalTraining: Array<{
      id: string;
      title: BilingualText;
      detail: BilingualText;
      year?: BilingualText;
      category: BilingualText;
    }>;
    fellowshipHeroHighlight: {
      title: BilingualText;
      mentor: BilingualText;
    };
    experiencePlaceholder: BilingualText;
    affiliationsPlaceholder: BilingualText;
  };
  chamber: {
    name: BilingualText;
    addressLine1: BilingualText;
    addressLandmark: BilingualText;
    visitingDays: BilingualText;
    visitingHours: BilingualText;
    phones: PhoneContact[];
    googleMapsQuery: string;
    googleMapsDirectionsUrl: string;
    googleMapsEmbedUrl: string;
  };
  socialLinks: {
    facebook: string;
    googleBusinessProfile?: string;
  };
  seo: {
    googleSiteVerification: string;
    gaMeasurementId: string;
  };
}

export const siteConfig: SiteConfig = {
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://drashikortho.com',
  doctorPortraitUrl:
    import.meta.env.VITE_DOCTOR_PORTRAIT_URL || mediaAssets.doctorHeroPortrait,
  doctorProfileImageUrl: mediaAssets.doctorProfileBadge,
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  doctor: {
    name: {
      bn: 'ডাঃ মোঃ আশিকুর রহমান শুভ',
      en: 'Dr. Md. Ashikur Rahman Shuvo',
    },
    shortBrand: {
      bn: 'ডাঃ আশিকুর রহমান শুভ',
      en: 'Dr. Ashikur Rahman Shuvo',
    },
    specialization: {
      bn: 'অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ম্যানেজমেন্ট বিশেষজ্ঞ',
      en: 'Orthopedic, Sports Injury & Pain Management Specialist',
    },
    fellowshipHeroHighlight: {
      title: {
        bn: 'আর্থ্রোস্কোপি সার্জারিতে ফেলোশিপ',
        en: 'Fellowship in Arthroscopy Surgery',
      },
      mentor: {
        bn: 'বিশিষ্ট আর্থ্রোস্কোপি সার্জন অধ্যাপক ডাঃ অমিত যোশীর তত্ত্বাবধানে',
        en: 'Under the guidance of Professor Dr. Amit Joshi',
      },
    },
    professionalTraining: [
      {
        id: 'arthroscopy-fellowship',
        title: {
          bn: 'আর্থ্রোস্কোপি সার্জারিতে ফেলোশিপ',
          en: 'Fellowship in Arthroscopy Surgery',
        },
        detail: {
          bn: 'বিশিষ্ট আর্থ্রোস্কোপি সার্জন অধ্যাপক ডাঃ অমিত যোশীর তত্ত্বাবধানে।',
          en: 'Under the guidance of Professor Dr. Amit Joshi, Renowned Arthroscopy Surgeon.',
        },
        category: {
          bn: 'ফেলোশিপ',
          en: 'Fellowship',
        },
      },
      {
        id: 'nitor-arthroscopy-training',
        title: {
          bn: '৬ মাসব্যাপী হাতে-কলমে আর্থ্রোস্কোপিক প্রশিক্ষণ',
          en: '6 Months Hands-on Arthroscopic Training',
        },
        detail: {
          bn: 'এনআইটিওআর (NITOR), ২০২৫।',
          en: 'NITOR, 2025.',
        },
        year: {
          bn: '২০২৫',
          en: '2025',
        },
        category: {
          bn: 'হাতে-কলমে প্রশিক্ষণ',
          en: 'Hands-on Training',
        },
      },
      {
        id: 'msk-usg-fellowship',
        title: {
          bn: 'পেইন মেডিসিনে মাস্কুলোস্কেলেটাল ইউএসজি (USG) ফেলোশিপ',
          en: 'Fellowship in Musculoskeletal USG in Pain Medicine',
        },
        detail: {
          bn: 'ভারত, ২০২৪।',
          en: 'India, 2024.',
        },
        year: {
          bn: '২০২৪',
          en: '2024',
        },
        category: {
          bn: 'ফেলোশিপ',
          en: 'Fellowship',
        },
      },
      {
        id: 'ao-trauma-basic',
        title: {
          bn: 'এও ট্রমা বেসিক কোর্স (AO Trauma Basic Course)',
          en: 'AO Trauma Basic Course',
        },
        detail: {
          bn: 'সিঙ্গাপুর, ২০২৪।',
          en: 'Singapore, 2024.',
        },
        year: {
          bn: '২০২৪',
          en: '2024',
        },
        category: {
          bn: 'আন্তর্জাতিক প্রশিক্ষণ',
          en: 'International Course',
        },
      },
    ],
    qualifications: [
      {
        degree: {
          bn: 'এমএস (অর্থোপেডিক সার্জারি)',
          en: 'MS in Orthopedic Surgery',
        },
        institution: {
          bn: 'বিএসএমএমইউ (BSMMU), ঢাকা, ২০২২।',
          en: 'BSMMU, Dhaka, 2022.',
        },
        year: {
          bn: '২০২২',
          en: '2022',
        },
      },
      {
        degree: {
          bn: 'এমবিবিএস (MBBS)',
          en: 'MBBS',
        },
        institution: {
          bn: 'ঢাকা ন্যাশনাল মেডিকেল কলেজ, ২০১০।',
          en: 'Dhaka National Medical College, 2010.',
        },
        year: {
          bn: '২০১০',
          en: '2010',
        },
      },
    ],
    experiencePlaceholder: {
      bn: 'বর্তমানে আমি ঢাকার ওয়ারীতে অবস্থিত আশিক অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ক্লিনিকে নিয়মিত রোগী দেখি এবং অর্থোপেডিক, স্পোর্টস ইনজুরি ও ব্যথা ব্যবস্থাপনা বিষয়ে বিশেষজ্ঞ পরামর্শ প্রদান করি।',
      en: 'I currently consult regularly with patients at Ashik Orthopedic, Sports Injury & Pain Clinic in Wari, Dhaka, providing specialist evaluation and care.',
    },
    affiliationsPlaceholder: {
      bn: 'আমার হাসপাতাল সংযুক্তি ও অন্যান্য পেশাগত সদস্যপদের তথ্য যাচাই সাপেক্ষে এখানে যুক্ত করা হবে।',
      en: 'My verified hospital affiliations and professional memberships will be updated here once confirmed.',
    },
  },
  chamber: {
    name: {
      bn: 'আশিক অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ক্লিনিক',
      en: 'Ashik Orthopedic, Sports Injury & Pain Clinic',
    },
    addressLine1: {
      bn: '১৯/১, র‍্যাংকিন স্ট্রিট, ওয়ারী, ঢাকা-১২০৩',
      en: '19/1, Rankin Street, Wari, Dhaka-1203',
    },
    addressLandmark: {
      bn: '(ওয়ারী পোস্ট অফিসের উত্তর পাশে)',
      en: '(North side of Wari Post Office)',
    },
    visitingDays: {
      bn: 'শনিবার, সোমবার, বুধবার ও বৃহস্পতিবার',
      en: 'Saturday, Monday, Wednesday & Thursday',
    },
    visitingHours: {
      bn: 'সন্ধ্যা ৬টা – রাত ১০টা',
      en: '6:00 PM – 10:00 PM',
    },
    phones: [
      {
        display: '01671-751612',
        displayBn: '০১৬৭১-৭৫১৬১২',
        tel: 'tel:+8801671751612',
      },
      {
        display: '01837-284926',
        displayBn: '০১৮৩৭-২৮৪৯২৬',
        tel: 'tel:+8801837284926',
      },
    ],
    googleMapsQuery: '19/1 Rankin Street, Wari, Dhaka 1203, Bangladesh',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=19%2F1+Rankin+Street+Wari+Dhaka+1203+Bangladesh',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=19%2F1%20Rankin%20Street%2C%20Wari%2C%20Dhaka%201203%2C%20Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  socialLinks: {
    facebook: 'https://www.facebook.com/dr.ashiqur.shuvo',
    googleBusinessProfile: import.meta.env.VITE_GOOGLE_BUSINESS_PROFILE_URL || '',
  },
  seo: {
    googleSiteVerification: import.meta.env.VITE_GSC_VERIFICATION || '',
    gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
  },
};
