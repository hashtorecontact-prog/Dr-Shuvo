import type { BilingualList, BilingualText } from '../types/content';
import { mediaAssets } from '../data/media';

export interface PhoneContact {
  display: string;
  displayBn: string;
  tel: string;
}

export interface ExperienceTimelineEntry {
  id: string;
  period: BilingualText;
  role: BilingualText;
  institution: BilingualText;
  responsibilities?: BilingualList;
}

export interface QualificationEntry {
  degree: BilingualText;
  institution: BilingualText;
  year: BilingualText;
}

export interface TrainingCertificationEntry {
  id: string;
  title: BilingualText;
  detail: BilingualText;
  year: BilingualText;
  category: BilingualText;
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
    currentDesignation: BilingualText;
    currentInstitution: BilingualText;
    qualifications: QualificationEntry[];
    experienceTimeline: ExperienceTimelineEntry[];
    professionalTraining: TrainingCertificationEntry[];
    foundationalTrainingNote: BilingualText;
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
  developerCredit: {
    name: string;
    url: string;
  };
}

export const siteConfig: SiteConfig = {
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://drashikortho.com',
  doctorPortraitUrl:
    import.meta.env.VITE_DOCTOR_PORTRAIT_URL || mediaAssets.doctorHeroPortrait,
  doctorProfileImageUrl: mediaAssets.doctorProfileBadge,
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '/api/appointments',
  doctor: {
    name: {
      bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ',
      en: 'Dr. Md. Ashiqur Rahman Shuvo',
    },
    shortBrand: {
      bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ',
      en: 'Dr. Md. Ashiqur Rahman Shuvo',
    },
    specialization: {
      bn: 'অর্থোপেডিক সার্জন | আর্থ্রোস্কোপি ও স্পোর্টস ইনজুরি বিশেষজ্ঞ',
      en: 'Orthopedic Surgeon | Arthroscopy & Sports Injury Specialist',
    },
    currentDesignation: {
      bn: 'রেজিস্ট্রার, অর্থোপেডিক ও ট্রমা (Registrar of Orthopaedic and Trauma)',
      en: 'Registrar of Orthopaedic and Trauma',
    },
    currentInstitution: {
      bn: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর), ঢাকা, বাংলাদেশ',
      en: 'National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR), Dhaka, Bangladesh',
    },
    professionalTraining: [
      {
        id: 'nitor-arthroscopy-training',
        title: {
          bn: '৬ মাসব্যাপী হাতে-কলমে আর্থ্রোস্কোপিক প্রশিক্ষণ (Six Months Hands-on Arthroscopic Training)',
          en: 'Six Months Hands-on Arthroscopic Training at NITOR',
        },
        detail: {
          bn: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর), ঢাকা, ২০২৫।',
          en: 'National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR), Dhaka, 2025.',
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
          bn: 'ফেলোশিপ ইন মাস্কুলোস্কেলেটাল ইউএসজি ইন পেইন মেডিসিন (Musculoskeletal USG)',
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
          bn: 'আন্তর্জাতিক কোর্স',
          en: 'International Course',
        },
      },
    ],
    foundationalTrainingNote: {
      bn: 'এছাড়াও প্রারম্ভিক ক্লিনিক্যাল দক্ষতা অর্জনের অংশ হিসেবে তিনি পূর্বতন বিএমইউ (বর্তমানে বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয়) থেকে ছয় মাসের সার্জারি প্রশিক্ষণ সম্পন্ন করেছেন।',
      en: 'Earlier in his clinical training, he also completed six months of general surgery training at the former BMU (now Bangladesh Medical University).',
    },
    qualifications: [
      {
        degree: {
          bn: 'এমএস (অর্থোপেডিক সার্জারি)',
          en: 'MS in Orthopedic Surgery',
        },
        institution: {
          bn: 'বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয় (পূর্বতন BSMMU), ঢাকা, বাংলাদেশ।',
          en: 'Bangladesh Medical University (formerly BSMMU), Dhaka, Bangladesh.',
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
          bn: 'ঢাকা ন্যাশনাল মেডিকেল কলেজ, ঢাকা, বাংলাদেশ।',
          en: 'Dhaka National Medical College, Dhaka, Bangladesh.',
        },
        year: {
          bn: '২০১০',
          en: '2010',
        },
      },
      {
        degree: {
          bn: 'এইচএসসি – বিজ্ঞান (HSC – Science)',
          en: 'HSC – Science',
        },
        institution: {
          bn: 'ঢাকা সিটি কলেজ, ঢাকা, বাংলাদেশ।',
          en: 'Dhaka City College, Dhaka, Bangladesh.',
        },
        year: {
          bn: '২০০৪',
          en: '2004',
        },
      },
      {
        degree: {
          bn: 'এসএসসি – বিজ্ঞান (SSC – Science)',
          en: 'SSC – Science',
        },
        institution: {
          bn: 'আইডিয়াল স্কুল অ্যান্ড কলেজ, ঢাকা, বাংলাদেশ।',
          en: 'Ideal School and College, Dhaka, Bangladesh.',
        },
        year: {
          bn: '২০০২',
          en: '2002',
        },
      },
    ],
    experienceTimeline: [
      {
        id: 'nitor-registrar',
        period: {
          bn: 'ডিসেম্বর ২০২৪ – বর্তমান',
          en: 'December 2024 – Present',
        },
        role: {
          bn: 'রেজিস্ট্রার, অর্থোপেডিক ও ট্রমা (Registrar of Orthopaedic and Trauma)',
          en: 'Registrar of Orthopaedic and Trauma',
        },
        institution: {
          bn: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর), ঢাকা, বাংলাদেশ।',
          en: 'National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR), Dhaka, Bangladesh.',
        },
        responsibilities: {
          bn: [
            'প্রতিদিন নিয়মিত ওয়ার্ড রাউন্ড পরিচালনা করা',
            'অর্থোপেডিক ও ট্রমা-সম্পর্কিত রোগ ও আঘাত নির্ণয় করা',
            'রোগীদের পরীক্ষা-নিরীক্ষার ফলাফল ও চিকিৎসার অগ্রগতি মূল্যায়ন করা',
            'রোগীর ক্লিনিক্যাল প্রয়োজন অনুযায়ী চিকিৎসা পরিকল্পনা হালনাগাদ করা',
            'Lead Surgeon হিসেবে ছোট ও বড় অর্থোপেডিক এবং ট্রমা সার্জারি সম্পন্ন করা',
            'শত শত অতিরিক্ত অর্থোপেডিক ও ট্রমা সার্জারিতে সহকারী সার্জন হিসেবে অংশগ্রহণ করা',
          ],
          en: [
            'Conducting daily ward rounds.',
            'Diagnosing orthopedic and trauma-related conditions.',
            'Assessing investigation results and patient progress.',
            'Updating treatment plans according to clinical requirements.',
            'Performing minor and major orthopedic and trauma surgeries as Lead Surgeon.',
            'Assisting in hundreds of additional surgeries.',
          ],
        },
      },
      {
        id: 'nitor-emo',
        period: {
          bn: 'এপ্রিল ২০২২ – নভেম্বর ২০২৪',
          en: 'April 2022 – November 2024',
        },
        role: {
          bn: 'ইমার্জেন্সি মেডিকেল অফিসার (Emergency Medical Officer)',
          en: 'Emergency Medical Officer',
        },
        institution: {
          bn: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর), ঢাকা, বাংলাদেশ।',
          en: 'National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR), Dhaka, Bangladesh.',
        },
        responsibilities: {
          bn: [
            'ট্রমা টিমের সদস্য হিসেবে Open এবং Closed Fracture-এর রোগীদের চিকিৎসা ব্যবস্থাপনা',
            'Open Fracture রোগীদের জরুরি ও প্রয়োজনীয় সার্জিক্যাল ব্যবস্থাপনায় অংশগ্রহণ',
            'বহুবিধ আঘাতপ্রাপ্ত Polytrauma রোগীদের চিকিৎসা ও জরুরি ব্যবস্থাপনা',
          ],
          en: [
            'Managing open and closed fracture patients as part of the trauma team.',
            'Participating in the surgical management of open fractures.',
            'Managing polytrauma patients.',
          ],
        },
      },
      {
        id: 'nitor-resident',
        period: {
          bn: 'মার্চ ২০১৬ – মার্চ ২০২২',
          en: 'March 2016 – March 2022',
        },
        role: {
          bn: 'রেসিডেন্ট স্টুডেন্ট – অর্থোপেডিক সার্জারি (Resident Student – Orthopedic Surgery)',
          en: 'Resident Student – Orthopedic Surgery',
        },
        institution: {
          bn: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর), ঢাকা, বাংলাদেশ।',
          en: 'National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR), Dhaka, Bangladesh.',
        },
        responsibilities: {
          bn: [
            'অর্থোপেডিক সার্জারির নির্ধারিত একাডেমিক ও ক্লিনিক্যাল প্রশিক্ষণ কার্যক্রম সম্পন্ন করা',
          ],
          en: [
            'Completing required academic and clinical activities in orthopedic surgery.',
          ],
        },
      },
      {
        id: 'munshiganj-mo',
        period: {
          bn: 'অক্টোবর ২০১৩ – ফেব্রুয়ারি ২০১৬',
          en: 'October 2013 – February 2016',
        },
        role: {
          bn: 'মেডিকেল অফিসার (Medical Officer)',
          en: 'Medical Officer',
        },
        institution: {
          bn: 'উপজেলা স্বাস্থ্য কমপ্লেক্স, মুন্সীগঞ্জ, বাংলাদেশ।',
          en: 'Upazila Health Complex, Munshiganj, Bangladesh.',
        },
      },
    ],
    experiencePlaceholder: {
      bn: 'জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠানে (নিটোর) Registrar of Orthopaedic and Trauma হিসেবে দায়িত্ব পালনের পাশাপাশি আমি ঢাকার ওয়ারীতে অবস্থিত আশিক অর্থোপেডিক, স্পোর্টস ইনজুরি ও পেইন ক্লিনিকে নিয়মিত রোগী দেখি।',
      en: 'Alongside serving as Registrar of Orthopaedic and Trauma at NITOR, Dhaka, I consult regularly at Ashik Orthopedic, Sports Injury & Pain Clinic in Wari, Dhaka.',
    },
    affiliationsPlaceholder: {
      bn: 'কর্মস্থল: জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর), ঢাকা এবং ব্যক্তিগত চেম্বার: ১৯/১, র‍্যাংকিন স্ট্রিট, ওয়ারী, ঢাকা-১২০৩।',
      en: 'Hospital Appointment: NITOR, Dhaka, Bangladesh · Private Chamber: 19/1, Rankin Street, Wari, Dhaka-1203.',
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
    googleMapsQuery: 'Ashik Orthopaedic Trauma Care, 19/1 Rankin Street, Wari, Dhaka 1203, Bangladesh',
    googleMapsDirectionsUrl: 'https://maps.app.goo.gl/dakzQcB9whWzXoCf6',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=23.7210647,90.4165192+(Ashik%20Orthopaedic%20Trauma%20Care)&hl=en&z=17&output=embed',
  },
  socialLinks: {
    facebook: 'https://www.facebook.com/dr.ashiqur.shuvo',
    googleBusinessProfile: import.meta.env.VITE_GOOGLE_BUSINESS_PROFILE_URL || '',
  },
  seo: {
    googleSiteVerification: import.meta.env.VITE_GSC_VERIFICATION || '',
    gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
  },
  developerCredit: {
    name: 'Hashtore',
    url: import.meta.env.VITE_DEVELOPER_URL || 'https://hashtore.com',
  },
};
