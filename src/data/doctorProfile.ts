import type { BilingualList, BilingualText } from '../types/content';

export interface BiographySectionBlock {
  id: string;
  heading: BilingualText;
  paragraphs: BilingualList;
}

export interface ProfessionalSkillItem {
  id: string;
  iconName: 'ShieldCheck' | 'Activity' | 'Stethoscope';
  title: BilingualText;
  description: BilingualText;
}

export interface SpecializationArea {
  id: string;
  code: string;
  codeBn: string;
  title: BilingualText;
  description: BilingualText;
  conditionsLabel?: BilingualText;
  conditions: BilingualList;
  techniquesLabel?: BilingualText;
  techniques?: BilingualList;
  clinicalNote?: BilingualText;
}

export const doctorProfileData = {
  biographyTitle: {
    bn: 'ডা. মোহাম্মদ আশিকুর রহমান শুভ',
    en: 'Dr. Md. Ashiqur Rahman Shuvo',
  } as BilingualText,

  biographyBlocks: [
    {
      id: 'early-education',
      heading: {
        bn: 'প্রাথমিক শিক্ষা ও চিকিৎসা জীবনের ভিত্তি',
        en: 'Academic Foundation & Early Medical Career',
      },
      paragraphs: {
        bn: [
          'ডা. মোহাম্মদ আশিকুর রহমান শুভ একজন অর্থোপেডিক সার্জন, যিনি আর্থ্রোস্কোপি, স্পোর্টস ইনজুরি এবং ট্রমা চিকিৎসায় বিশেষ আগ্রহ ও দক্ষতা নিয়ে কাজ করছেন।',
          'তিনি ২০০২ সালে ঢাকার ঐতিহ্যবাহী আইডিয়াল স্কুল অ্যান্ড কলেজ থেকে এসএসসি এবং ২০০৪ সালে ঢাকা সিটি কলেজ থেকে এইচএসসি পরীক্ষায় উত্তীর্ণ হন। পরবর্তীতে, ২০১০ সালে ঢাকা ন্যাশনাল মেডিকেল কলেজ থেকে এমবিবিএস ডিগ্রি অর্জন করেন এবং ২০১১ সালের ডিসেম্বর মাসে তাঁর ইন্টার্নশিপ সম্পন্ন করেন।',
          'চিকিৎসা পেশায় দক্ষতা অর্জনের লক্ষ্যে তিনি তৎকালীন বিএমইউ (বর্তমানে বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয়) থেকে ছয় মাসের সার্জারি প্রশিক্ষণ সম্পন্ন করেন। ২০১৩ সালের অক্টোবর মাসে তিনি মুন্সীগঞ্জের উপজেলা স্বাস্থ্য কমপ্লেক্সে মেডিকেল অফিসার হিসেবে কর্মজীবন শুরু করেন এবং সেখানে ২০১৬ সালের ফেব্রুয়ারি পর্যন্ত দায়িত্ব পালন করেন।',
        ],
        en: [
          'Dr. Md. Ashiqur Rahman Shuvo is an Orthopedic Surgeon with a focused clinical interest and hands-on training in arthroscopy, sports injuries, and orthopedic trauma management.',
          'He passed SSC in Science from Ideal School and College, Dhaka in 2002 and HSC in Science from Dhaka City College in 2004. He earned his MBBS degree from Dhaka National Medical College in 2010 and completed his internship in December 2011.',
          'To build a strong surgical foundation, he completed six months of general surgery training at the former BMU (now Bangladesh Medical University). In October 2013, he began his public health service as a Medical Officer at the Upazila Health Complex in Munshiganj, serving there until February 2016.',
        ],
      },
    },
    {
      id: 'nitor-residency-trauma',
      heading: {
        bn: 'নিটোর (NITOR)-এ রেসিডেন্সি ও ট্রমা চিকিৎসা',
        en: 'Orthopedic Residency & Emergency Trauma Service at NITOR',
      },
      paragraphs: {
        bn: [
          '২০১৬ সালের মার্চ মাসে তিনি জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর)-এ অর্থোপেডিক সার্জারির রেসিডেন্ট হিসেবে যোগদান করেন। এই সময়ে তিনি অর্থোপেডিক সার্জারির প্রয়োজনীয় একাডেমিক ও ক্লিনিক্যাল প্রশিক্ষণ সম্পন্ন করেন এবং ২০২২ সালে বাংলাদেশ মেডিকেল বিশ্ববিদ্যালয় (BSMMU), ঢাকা থেকে অর্থোপেডিক সার্জারিতে এমএস ডিগ্রি অর্জন করেন।',
          'পরবর্তীতে ২০২২ সালের এপ্রিল থেকে ২০২৪ সালের নভেম্বর পর্যন্ত তিনি নিটোরে Emergency Medical Officer হিসেবে দায়িত্ব পালন করেন। এ সময়ে ট্রমা টিমের সদস্য হিসেবে তিনি অসংখ্য Open ও Closed Fracture-এর রোগীর চিকিৎসা ব্যবস্থাপনায় অংশগ্রহণ করেন এবং Open Fracture ও Polytrauma রোগীদের সার্জিক্যাল চিকিৎসায় দায়িত্ব পালন করেন।',
        ],
        en: [
          'In March 2016, he joined the National Institute of Traumatology and Orthopaedic Rehabilitation (NITOR) as a Resident Student in Orthopedic Surgery, completing structured academic and clinical training before earning his MS in Orthopedic Surgery from Bangladesh Medical University (formerly BSMMU), Dhaka in 2022.',
          'From April 2022 to November 2024, he served as an Emergency Medical Officer at NITOR. Working within the trauma team, he managed numerous patients with open and closed fractures and actively participated in the surgical management of open fractures and polytrauma cases.',
        ],
      },
    },
    {
      id: 'registrar-and-focus',
      heading: {
        bn: 'বর্তমান দায়িত্ব, বিশেষায়িত প্রশিক্ষণ ও লক্ষ্য',
        en: 'Current Registrar Role, Specialized Training & Patient Goal',
      },
      paragraphs: {
        bn: [
          '২০২৪ সালের ডিসেম্বর মাস থেকে তিনি জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (নিটোর)-এ Registrar of Orthopaedic and Trauma হিসেবে কর্মরত রয়েছেন। তাঁর দায়িত্বের মধ্যে রয়েছে রোগীদের ক্লিনিক্যাল মূল্যায়ন, ওয়ার্ড রাউন্ড, চিকিৎসার অগ্রগতি পর্যবেক্ষণ, প্রয়োজনীয় চিকিৎসা পরিকল্পনা এবং বিভিন্ন ধরনের Orthopedic ও Trauma Surgery-তে অংশগ্রহণ। তিনি Lead Surgeon হিসেবে ছোট-বড় অর্থোপেডিক ও ট্রমা সার্জারি সম্পন্ন করার পাশাপাশি অসংখ্য সার্জারিতে সহকারী হিসেবেও কাজ করেছেন।',
          '২০২৪ সালে সিঙ্গাপুরে AO Trauma Basic Course সম্পন্ন করেন এবং একই বছরে ভারতে Musculoskeletal Ultrasonography in Pain Medicine বিষয়ে বিশেষ প্রশিক্ষণ গ্রহণ করেন। আর্থ্রোস্কোপিক সার্জারি ও স্পোর্টস ইনজুরি ম্যানেজমেন্টে নিজের দক্ষতা আরও বিকশিত করার লক্ষ্যে ২০২৫ সালে নিটোরে ছয় মাসের Hands-on Arthroscopic Training সম্পন্ন করেন।',
          'বর্তমানে তাঁর বিশেষ আগ্রহের ক্ষেত্রগুলোর মধ্যে রয়েছে হাঁটু ও কাঁধের Arthroscopic Surgery, Sports-related Injuries, Ligament Reconstruction, Meniscus Repair এবং Ultrasound-Guided Musculoskeletal Pain Management। রোগীর আঘাতের ধরন, শারীরিক অবস্থা এবং প্রয়োজন অনুযায়ী সঠিক রোগ নির্ণয়, উপযুক্ত চিকিৎসা ও পুনর্বাসনের মাধ্যমে স্বাভাবিক চলাফেরা এবং কর্মক্ষমতা ফিরিয়ে আনতে সহায়তা করাই তাঁর চিকিৎসাসেবার অন্যতম লক্ষ্য।',
        ],
        en: [
          'Since December 2024, he has been serving as Registrar of Orthopaedic and Trauma at NITOR, Dhaka. His clinical duties include conducting daily ward rounds, diagnosing orthopedic and trauma conditions, evaluating investigation results and progress, updating treatment plans, performing minor and major surgeries as Lead Surgeon, and assisting in hundreds of additional procedures.',
          'In 2024, he completed the AO Trauma Basic Course in Singapore and the Fellowship in Musculoskeletal USG in Pain Medicine in India. In 2025, he completed Six Months Hands-on Arthroscopic Training at NITOR to further strengthen his skills in arthroscopic surgery and sports injury management.',
          'His current areas of clinical focus include arthroscopic knee and shoulder surgery, sports-related injuries, ligament reconstruction, meniscus repair, and ultrasound-guided musculoskeletal pain management—aiming to help every patient regain comfortable mobility and daily function through accurate diagnosis, evidence-based care, and guided rehabilitation.',
        ],
      },
    },
  ] as BiographySectionBlock[],

  professionalObjective: {
    bn: 'আধুনিক অর্থোপেডিক চিকিৎসা, আর্থ্রোস্কোপি এবং স্পোর্টস ইনজুরি ম্যানেজমেন্টের মাধ্যমে রোগীদের ব্যথা কমানো, জয়েন্টের কার্যক্ষমতা উন্নত করা এবং স্বাভাবিক চলাফেরায় ফিরে আসতে সহায়তা করাই আমার চিকিৎসাসেবার অন্যতম লক্ষ্য। প্রতিটি রোগীর শারীরিক অবস্থা ও প্রয়োজন বিবেচনা করে উপযুক্ত চিকিৎসা পরিকল্পনা গ্রহণে আমি গুরুত্ব দিই।',
    en: 'My professional focus is on orthopedic care, arthroscopy, and sports injury management. I aim to help patients improve joint function, manage pain, and return to their daily activities through appropriate assessment, evidence-based treatment approaches, and rehabilitation guidance.',
  } as BilingualText,

  professionalSkills: [
    {
      id: 'trauma-care',
      iconName: 'ShieldCheck',
      title: {
        bn: 'ট্রমা রোগীদের প্রাথমিক ও চূড়ান্ত (Definitive) চিকিৎসা',
        en: 'Primary and Definitive Treatment of Trauma Patients',
      },
      description: {
        bn: 'নিটোরের জরুরি ও ওয়ার্ড সেবায় অভিজ্ঞতার আলোকে আমি Open ও Closed Fracture এবং বহুবিধ আঘাতের প্রাথমিক স্থিতিশীলতা থেকে শুরু করে চূড়ান্ত চিকিৎসা ব্যবস্থাপনা পরিচালনা করি।',
        en: 'Drawing on trauma team and ward experience at NITOR, I manage open and closed fractures and complex injuries from initial stabilization through definitive surgical or non-surgical care.',
      },
    },
    {
      id: 'arthroscopic-surgery',
      iconName: 'Activity',
      title: {
        bn: 'হাঁটু ও কাঁধের আর্থ্রোস্কোপিক সার্জারি',
        en: 'Arthroscopic Knee and Shoulder Surgery',
      },
      description: {
        bn: 'হাঁটু ও কাঁধের লিগামেন্ট, মেনিস্কাস, রোটেটর কাফ এবং জয়েন্টের অস্থিতিশীলতা নির্ণয়ে আমি ক্লিনিক্যাল মূল্যায়ন ও মিনিম্যালি ইনভেসিভ আর্থ্রোস্কোপিক চিকিৎসাপদ্ধতি প্রয়োগ করি।',
        en: 'I apply focused clinical evaluation and minimally invasive arthroscopic procedures for selected ligament, meniscal, rotator cuff, and shoulder instability conditions.',
      },
    },
    {
      id: 'usg-pain-care',
      iconName: 'Stethoscope',
      title: {
        bn: 'আল্ট্রাসাউন্ড-গাইডেড (USG-Guided) ব্যথা ব্যবস্থাপনা',
        en: 'USG-Guided Musculoskeletal Pain Management',
      },
      description: {
        bn: 'রোগীর উপসর্গ ও শারীরিক অবস্থা যাচাই করে প্রয়োজনে আল্ট্রাসাউন্ড নির্দেশনার মাধ্যমে নির্ধারিত জয়েন্ট, টেন্ডন ও স্নায়ুর ব্যথায় লক্ষ্যভিত্তিক চিকিৎসা প্রদান করি।',
        en: 'When clinically indicated after physical assessment, I perform ultrasound-guided procedures to accurately target selected joint, tendon, bursa, and nerve-related pain sources.',
      },
    },
  ] as ProfessionalSkillItem[],

  specializationAreas: [
    {
      id: 'knee-ligament',
      code: 'A',
      codeBn: 'ক',
      title: {
        bn: 'হাঁটুর লিগামেন্ট ইনজুরি (Knee Ligament Injuries)',
        en: 'Knee Ligament Injuries',
      },
      description: {
        bn: 'খেলাধুলা বা দুর্ঘটনাজনিত হাঁটুর লিগামেন্ট আঘাতের তীব্রতা ও জয়েন্টের স্থিতিশীলতা পরীক্ষা করে আমি উপযুক্ত চিকিৎসা পরিকল্পনা করি।',
        en: 'I evaluate knee ligament sprains and tears thoroughly to assess joint stability and guide conservative rehabilitation or arthroscopic reconstruction.',
      },
      conditionsLabel: {
        bn: 'আওতাভুক্ত সমস্যা ও চিকিৎসা:',
        en: 'Conditions & Procedures:',
      },
      conditions: {
        bn: [
          'ACL Injury (অ্যান্টেরিয়র ক্রুশিয়েট লিগামেন্ট ইনজুরি)',
          'PCL Injury (পোস্টেরিয়র ক্রুশিয়েট লিগামেন্ট ইনজুরি)',
          'MCL Injury (মিডিয়াল কোল্যাটারাল লিগামেন্ট ইনজুরি)',
          'LCL Injury (ল্যাটারাল কোল্যাটারাল লিগামেন্ট ইনজুরি)',
          'Arthroscopic Ligament Reconstruction',
        ],
        en: [
          'ACL Injury',
          'PCL Injury',
          'MCL Injury',
          'LCL Injury',
          'Arthroscopic Ligament Reconstruction',
        ],
      },
      techniquesLabel: {
        bn: 'প্রযোজ্য সার্জিক্যাল কৌশল ও গ্রাফট বিকল্প:',
        en: 'Surgical Techniques & Graft Options:',
      },
      techniques: {
        bn: [
          'Bone–Patellar Tendon–Bone (BPTB) Graft',
          'Quadriceps Tendon Graft',
          'Lateral Extra-articular Tenodesis (LET)',
        ],
        en: [
          'Bone–Patellar Tendon–Bone (BPTB) Graft',
          'Quadriceps Tendon Graft',
          'Lateral Extra-articular Tenodesis (LET)',
        ],
      },
      clinicalNote: {
        bn: 'চিকিৎসাপদ্ধতি ও গ্রাফট নির্বাচন রোগীর আঘাতের ধরন, দৈনন্দিন কাজের চাহিদা এবং সরাসরি ক্লিনিক্যাল মূল্যায়নের ওপর নির্ভর করে।',
        en: 'Treatment and graft selection depend on each patient’s injury pattern, functional requirements, and clinical assessment.',
      },
    },
    {
      id: 'meniscus-root',
      code: 'B',
      codeBn: 'খ',
      title: {
        bn: 'মেনিস্কাস ও মেনিস্কাস রুট ইনজুরি (Meniscus & Meniscus Root Injuries)',
        en: 'Meniscus & Meniscus Root Injuries',
      },
      description: {
        bn: 'হাঁটু আটকে যাওয়া বা ব্যথার ক্ষেত্রে আমি মেনিস্কাসের টিয়ারের ধরন পরীক্ষা করি এবং মেনিস্কাস সংরক্ষণ উপযোগী হলে আধুনিক রিপেয়ার পদ্ধতি বিবেচনা করি।',
        en: 'For meniscal tears and root detachments, I assess tear stability and tissue healing potential to preserve the meniscus whenever appropriate.',
      },
      conditionsLabel: {
        bn: 'সমস্যা ও সার্জিক্যাল সমাধান:',
        en: 'Conditions & Repair Procedures:',
      },
      conditions: {
        bn: [
          'Meniscus Tear (মেনিস্কাস ছিঁড়ে যাওয়া)',
          'Meniscus Root Injury',
          'Arthroscopic Meniscus Repair',
          'Meniscus Root Repair',
        ],
        en: [
          'Meniscus Tear',
          'Meniscus Root Injury',
          'Arthroscopic Meniscus Repair',
          'Meniscus Root Repair',
        ],
      },
      techniquesLabel: {
        bn: 'আর্থ্রোস্কোপিক রিপেয়ার টেকনিক:',
        en: 'Arthroscopic Repair Techniques:',
      },
      techniques: {
        bn: [
          'Inside-out Technique',
          'Outside-in Technique',
          'All-inside Technique',
        ],
        en: [
          'Inside-out Technique',
          'Outside-in Technique',
          'All-inside Technique',
        ],
      },
    },
    {
      id: 'knee-oa-alignment',
      code: 'C',
      codeBn: 'গ',
      title: {
        bn: 'হাঁটুর অস্টিওআর্থ্রাইটিস ও অ্যালাইনমেন্ট সমস্যা',
        en: 'Knee Osteoarthritis & Alignment Problems',
      },
      description: {
        bn: 'প্রাথমিক ও মধ্যবর্তী পর্যায়ের নির্বাচিত হাঁটু ক্ষয় এবং পায়ের বাঁকা (অ্যালাইনমেন্ট) সমস্যায় আমি জয়েন্ট-সংরক্ষণমূলক চিকিৎসা নিয়ে পরামর্শ দিই।',
        en: 'In selected cases of unicompartmental knee wear and limb malalignment, I evaluate joint-preserving mechanical correction options.',
      },
      conditionsLabel: {
        bn: 'চিকিৎসা ও মূল্যায়ন ক্ষেত্র:',
        en: 'Scope of Evaluation:',
      },
      conditions: {
        bn: [
          'Selected cases of Knee Osteoarthritis (নির্বাচিত হাঁটুর অস্টিওআর্থ্রাইটিস)',
          'Knee Alignment Problems (হাঁটুর অ্যালাইনমেন্ট বা বাঁকা সমস্যা)',
          'High Tibial Osteotomy (HTO)',
        ],
        en: [
          'Selected cases of Knee Osteoarthritis',
          'Knee Alignment Problems',
          'High Tibial Osteotomy (HTO)',
        ],
      },
      clinicalNote: {
        bn: 'বিস্তারিত ক্লিনিক্যাল পরীক্ষা ও রেডিওলজিক্যাল (X-ray) মূল্যায়নের পর কেবল উপযুক্ত রোগীদের ক্ষেত্রেই High Tibial Osteotomy (HTO) বিবেচনা করা হয়।',
        en: 'High Tibial Osteotomy (HTO) is considered only in appropriate patients after thorough clinical and radiological evaluation.',
      },
    },
    {
      id: 'knee-stiffness',
      code: 'D',
      codeBn: 'ঘ',
      title: {
        bn: 'হাঁটুর জয়েন্ট শক্ত হয়ে যাওয়া (Knee Joint Stiffness)',
        en: 'Knee Joint Stiffness',
      },
      description: {
        bn: 'সার্জারি বা দীর্ঘ প্লাস্টারের পর হাঁটু ভাঁজ-সোজা করতে বাধা সৃষ্টি হলে আমি ফিজিওথেরাপির অগ্রগতি পর্যালোচনা করে নির্বাচিত ক্ষেত্রে আর্থ্রোস্কোপিক চিকিৎসা আলোচনা করি।',
        en: 'When postoperative or post-injury scar tissue limits knee motion despite rehabilitation, I evaluate the role of targeted arthroscopic release.',
      },
      conditionsLabel: {
        bn: 'প্রধান চিকিৎসা ক্ষেত্র:',
        en: 'Conditions & Procedures:',
      },
      conditions: {
        bn: [
          'Postoperative Knee Stiffness (সার্জারি-পরবর্তী হাঁটু শক্ত হয়ে যাওয়া)',
          'Arthroscopic Knee Arthrolysis',
        ],
        en: [
          'Postoperative Knee Stiffness',
          'Arthroscopic Knee Arthrolysis',
        ],
      },
      clinicalNote: {
        bn: 'ফিজিওথেরাপিতে আশানুরূপ নড়াচড়া না ফিরলে নির্বাচিত রোগীদের ক্ষেত্রে Arthroscopic Knee Arthrolysis জয়েন্টের গতিশীলতা পুনরুদ্ধারে সহায়ক ভূমিকা রাখতে পারে।',
        en: 'In selected cases of persistent restricted knee movement, arthroscopic arthrolysis helps release intra-articular adhesions to support mobility recovery.',
      },
    },
    {
      id: 'shoulder-injuries',
      code: 'E',
      codeBn: 'ঙ',
      title: {
        bn: 'কাঁধের জয়েন্টের আঘাত (Shoulder Joint Injuries)',
        en: 'Shoulder Joint Injuries',
      },
      description: {
        bn: 'বারবার কাঁধ সরে যাওয়া এবং কাঁধের টেন্ডন ছিঁড়ে যাওয়ার সমস্যায় আমি শারীরিক পরীক্ষা ও ইমেজিং মূল্যায়নের মাধ্যমে উপযুক্ত চিকিৎসা নির্ধারণ করি।',
        en: 'For recurrent shoulder instability and tendon injuries, I combine clinical testing and imaging to determine targeted conservative or arthroscopic care.',
      },
      conditionsLabel: {
        bn: 'আওতাভুক্ত সমস্যা ও সার্জিক্যাল পদ্ধতি:',
        en: 'Conditions & Procedures:',
      },
      conditions: {
        bn: [
          'Recurrent Shoulder Dislocation (বারবার কাঁধ সরে যাওয়া)',
          'Rotator Cuff Tendon Injury (রোটেটর কাফ টেন্ডন ইনজুরি)',
          'Arthroscopic Bankart Repair',
          'Remplissage Procedure',
          'Arthroscopic Rotator Cuff Repair',
        ],
        en: [
          'Recurrent Shoulder Dislocation',
          'Rotator Cuff Tendon Injury',
          'Arthroscopic Bankart Repair',
          'Remplissage Procedure',
          'Arthroscopic Rotator Cuff Repair',
        ],
      },
    },
    {
      id: 'usg-pain-management',
      code: 'F',
      codeBn: 'চ',
      title: {
        bn: 'আল্ট্রাসাউন্ড-গাইডেড মাস্কুলোস্কেলেটাল পেইন ম্যানেজমেন্ট',
        en: 'Ultrasound-Guided Musculoskeletal Pain Management',
      },
      description: {
        bn: 'জয়েন্ট, টেন্ডন, বার্সা ও স্নায়ুর নির্দিষ্ট কিছু প্রদাহজনিত সমস্যায় আল্ট্রাসাউন্ড (USG) স্ক্রিনে সরাসরি দেখে লক্ষ্যভিত্তিক ইন্টারভেনশন প্রয়োগ করলে প্রদাহ ও ব্যথা নিয়ন্ত্রণে সহায়তা পাওয়া যায়। প্রতিটি রোগীর ক্ষেত্রে ইনজেকশন প্রয়োজন হয় কিনা তা আমি শারীরিক পরীক্ষা ও চিকিৎসার অগ্রগতি দেখে নির্ধারণ করি।',
        en: 'Real-time ultrasound guidance allows precise placement of medication into selected joints, tendon sheaths, bursae, or nerve tunnels when non-invasive measures need targeted support.',
      },
      conditionsLabel: {
        bn: 'আল্ট্রাসাউন্ড-গাইডেড ইন্টারভেনশনাল পদ্ধতিসমূহ:',
        en: 'Ultrasound-Guided Procedures:',
      },
      conditions: {
        bn: [
          'Shoulder Joint Hydrodilatation',
          'Subacromial Steroid Injection',
          'Tennis Elbow Injection',
          'Golfer’s Elbow Injection',
          'Carpal Tunnel Decompression Injection',
          'Trigger Finger Steroid Injection',
          'De Quervain’s Steroid Injection',
          'Knee Joint Hyaluronic Acid Injection',
          'Knee Joint Steroid Injection',
          'Knee Joint PRP Injection',
          'Pes Anserine Bursitis Steroid Injection',
        ],
        en: [
          'Shoulder Joint Hydrodilatation',
          'Subacromial Steroid Injection',
          'Tennis Elbow Injection',
          'Golfer’s Elbow Injection',
          'Carpal Tunnel Decompression Injection',
          'Trigger Finger Steroid Injection',
          'De Quervain’s Steroid Injection',
          'Knee Joint Hyaluronic Acid Injection',
          'Knee Joint Steroid Injection',
          'Knee Joint PRP Injection',
          'Pes Anserine Bursitis Steroid Injection',
        ],
      },
      clinicalNote: {
        bn: 'গুরুত্বপূর্ণ দ্রষ্টব্য: সব রোগীর জন্য ইনজেকশন প্রয়োজন হয় না এবং কোনো ইন্টারভেনশনই এককভাবে শতভাগ সুস্থতার নিশ্চয়তা দেয় না; উপসর্গ, রোগের পর্যায় ও ফিজিওথেরাপির সাথে সমন্বয় করে আমি কেবল প্রয়োজন হলেই এগুলো বিবেচনা করি।',
        en: 'Clinical Note: Not every patient requires an injection, and these procedures do not guarantee recovery. They are considered selectively alongside rehabilitation based on clinical findings.',
      },
    },
  ] as SpecializationArea[],
};
