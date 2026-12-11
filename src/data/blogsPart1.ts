import type { BlogArticle } from '../types/content';

export const blogsPart1: BlogArticle[] = [
  {
    id: '1',
    slug: 'frozen-shoulder-symptoms-causes-treatment',
    category: 'shoulder',
    categoryLabel: { bn: 'কাঁধের যত্ন', en: 'Shoulder Care' },
    imageKey: 'blogClient1',
    imageAlt: {
      bn: 'কাঁধের গতিশীলতা ও পুনর্বাসন ব্যায়াম',
      en: 'Therapeutic shoulder mobility assessment in clinic',
    },
    publishedDate: '2026-10-18',
    publishedDateDisplay: { bn: '১৮ অক্টোবর ২০২৬', en: 'Oct 18, 2026' },
    readingTime: { bn: '৫ মিনিট পাঠ', en: '5 min read' },
    title: {
      bn: 'ফ্রোজেন শোল্ডার: লক্ষণ, কারণ এবং চিকিৎসাপদ্ধতি',
      en: 'Frozen Shoulder: Symptoms, Causes, and Treatment',
    },
    excerpt: {
      bn: 'কাঁধ জমে যাওয়া বা অ্যাডহেসিভ ক্যাপসুলাইটিস কেন হয়, এর তিনটি পর্যায় কীভাবে প্রকাশ পায় এবং নিরাপদ ফিজিওথেরাপি ও চিকিৎসার ভূমিকা আমি এখানে সহজভাবে ব্যাখ্যা করেছি।',
      en: 'In this guide, I explain why adhesive capsulitis causes progressive shoulder stiffness, how its three phases unfold, and what guided recovery involves.',
    },
    sections: [
      {
        heading: {
          bn: 'ফ্রোজেন শোল্ডার কী এবং কেন হয়?',
          en: 'What Is Frozen Shoulder?',
        },
        paragraphs: {
          bn: [
            'ফ্রোজেন শোল্ডার—চিকিৎসাবিজ্ঞানের ভাষায় যা অ্যাডহেসিভ ক্যাপসুলাইটিস নামে পরিচিত—হলো কাঁধের জয়েন্টের চারপাশের পাতলা আবরণ বা ক্যাপসুল প্রদাহযুক্ত, মোটা ও শক্ত হয়ে যাওয়ার একটি সমস্যা। আবরণটি সংকুচিত হয়ে পড়ায় স্বাভাবিকভাবে হাত তোলা বা ঘোরানো ক্রমেই কষ্টকর হয়ে ওঠে।',
            'অনেক সময় কোনো স্পষ্ট আঘাত ছাড়াই এটি শুরু হতে পারে। তবে ডায়াবেটিস, থাইরয়েড সমস্যা, কিংবা কোনো আঘাত বা অস্ত্রোপচারের পর দীর্ঘদিন হাত না নাড়িয়ে রাখলে এই সমস্যার ঝুঁকি তুলনামূলক বেশি থাকে।',
          ],
          en: [
            'Frozen shoulder—medically known as adhesive capsulitis—develops when the connective tissue capsule surrounding the shoulder joint becomes inflamed, thickened, and tight. As the capsule contracts, raising or rotating the arm becomes progressively more difficult.',
            'While it can arise without an obvious trigger, it occurs more frequently in people living with diabetes or thyroid conditions, or after prolonged shoulder immobilization following an injury or surgery.',
          ],
        },
      },
      {
        heading: {
          bn: 'প্রধান লক্ষণ ও ধাপসমূহ',
          en: 'Recognizing the Symptoms and Stages',
        },
        paragraphs: {
          bn: [
            'সাধারণত ফ্রোজেন শোল্ডার তিনটি ধাপে ধীরে ধীরে অগ্রসর হয়, এবং প্রতিটি ধাপে চিকিৎসার ধরনও কিছুটা ভিন্ন হয়ে থাকে:',
          ],
          en: [
            'Frozen shoulder typically progresses gradually through three overlapping stages:',
          ],
        },
        bullets: {
          bn: [
            'ফ্রিজিং পর্যায় (ব্যথা বৃদ্ধি): কাঁধে চাপা ব্যথা শুরু হয়ে ধীরে ধীরে বাড়ে। বিশেষ করে রাতে আক্রান্ত কাঁধের দিকে কাত হয়ে শুলে ব্যথায় ঘুম ভেঙে যায়।',
            'ফ্রোজেন পর্যায় (কাঁধ শক্ত হয়ে যাওয়া): তীব্র ব্যথা কিছুটা কমলেও কাঁধ অনেকটা জমে যায়—চুল আঁচড়ানো, পোশাক পরা বা পিঠের দিকে হাত নেওয়া বেশ কঠিন হয়ে পড়ে।',
            'থয়িং পর্যায় (ধীরে ধীরে নমনীয়তা ফেরা): সঠিক চিকিৎসা ও নির্দেশিত ব্যায়ামের মাধ্যমে হাত নাড়ানোর পরিসর ধীরে ধীরে স্বাভাবিক হতে শুরু করে।',
          ],
          en: [
            'Freezing stage: Gradual onset of shoulder aching, often worse at night, accompanied by emerging stiffness.',
            'Frozen stage: Sharp pain may settle slightly, yet stiffness becomes pronounced, restricting overhead reaching and behind-the-back movement.',
            'Thawing stage: Range of motion slowly recovers with appropriate medical care and steady rehabilitation.',
          ],
        },
      },
      {
        heading: {
          bn: 'নিরাপদ চিকিৎসা ও বিশেষজ্ঞ পরামর্শের গুরুত্ব',
          en: 'Treatment Approaches and Clinical Guidance',
        },
        paragraphs: {
          bn: [
            'শুরুতেই সঠিক রোগ নির্ণয় খুব জরুরি, কারণ কাঁধের সব ব্যথাই ফ্রোজেন শোল্ডার নয়। ক্লিনিক্যাল পরীক্ষার মাধ্যমে আমি রোটেটর কাফ টিয়ার বা হাড়ের আর্থ্রাইটিস থেকে ফ্রোজেন শোল্ডার আলাদাভাবে শনাক্ত করি।',
            'চিকিৎসায় আমি সাধারণত পর্যায় অনুযায়ী ব্যথা ও প্রদাহ কমানোর ওষুধ, হালকা ও নির্দেশিত স্ট্রেচিং ফিজিওথেরাপি এবং প্রয়োজনে নির্দিষ্ট মেডিকেল পদ্ধতি নিয়ে রোগীর সাথে আলোচনা করি। প্রদাহের সময় জোর করে বা অতিরিক্ত ব্যথা সহ্য করে হাত টানাটানি করলে সমস্যা আরও বাড়তে পারে; তাই আমি সবসময় ধাপে ধাপে ও নিরাপদ নিয়মে ব্যায়াম করার পরামর্শ দিই।',
          ],
          en: [
            'Accurate clinical examination is essential because rotator cuff tears or shoulder arthritis can feel similar early on. When examining patients, I check both active and assisted passive rotation to confirm the diagnosis.',
            'I match treatment to the current stage—settling inflammatory pain first, then introducing gentle, supervised stretching. Because forcing aggressive stretches during an inflamed phase can worsen pain, I advise gradual, guided pacing.',
          ],
        },
      },
    ],
    keyTakeaway: {
      bn: 'রাতের ব্যথা ও হাত নাড়ানোর পরিসর কমতে থাকলে জোর করে টানাটানি না করে অর্থোপেডিক বিশেষজ্ঞের পরামর্শে সঠিক ধাপ অনুযায়ী চিকিৎসা নিন।',
      en: 'If nighttime shoulder pain and stiffness begin limiting daily tasks, consult an orthopedic specialist for stage-appropriate care rather than forcing painful stretches.',
    },
  },
  {
    id: '2',
    slug: 'understanding-acl-injuries-in-sports',
    category: 'sports',
    categoryLabel: { bn: 'স্পোর্টস ইনজুরি', en: 'Sports Injury' },
    imageKey: 'sportsKnee',
    imageAlt: {
      bn: 'খেলাধুলার মাঠে হাঁটুর সাপোর্ট ও স্পোর্টস ইনজুরি সচেতনতা',
      en: 'Athlete wearing a dark compression knee sleeve on a track',
    },
    publishedDate: '2026-10-25',
    publishedDateDisplay: { bn: '২৫ অক্টোবর ২০২৬', en: 'Oct 25, 2026' },
    readingTime: { bn: '৬ মিনিট পাঠ', en: '6 min read' },
    title: {
      bn: 'খেলাধুলায় এসিএল (ACL) ইনজুরি: কারণ, লক্ষণ ও করণীয়',
      en: 'Understanding ACL Injuries in Sports',
    },
    excerpt: {
      bn: 'ফুটবল, ক্রিকেট বা ব্যাডমিন্টনে হঠাৎ মোচড় লাগলে কেন ACL লিগামেন্ট ক্ষতিগ্রস্ত হয় এবং চিকিৎসার পর কীভাবে নিরাপদে খেলায় ফেরা যায়, তা আমি এখানে তুলে ধরেছি।',
      en: 'Here, I explain how anterior cruciate ligament injuries occur during pivoting sports, what warning signs to watch for, and how recovery is structured.',
    },
    sections: [
      {
        heading: {
          bn: 'এসিএল (ACL) লিগামেন্ট কী কাজ করে?',
          en: 'The Role of the ACL in Knee Stability',
        },
        paragraphs: {
          bn: [
            'হাঁটুর জয়েন্টের ভেতরে থাকা অ্যান্টেরিয়র ক্রুশিয়েট লিগামেন্ট (ACL) উরুর হাড় ও পায়ের নিচের হাড়ের মধ্যে সামনে-পেছনে এবং ঘূর্ণনের সময় ভারসাম্য ও স্থিতিশীলতা বজায় রাখে।',
            'দ্রুত দৌড়ে হঠাৎ থামা, দিক পরিবর্তন করা অথবা লাফিয়ে মাটিতে নামার সময় হাঁটুতে অতিরিক্ত মোচড় লাগলে এই লিগামেন্ট টান খেতে বা ছিঁড়ে যেতে পারে।',
          ],
          en: [
            'The anterior cruciate ligament (ACL) sits deep inside the knee joint, preventing excessive forward shift of the shinbone and stabilizing rotational movement during sport.',
            'In sports such as football, cricket, basketball, and badminton, sudden deceleration, sharp cutting maneuvers, or awkward landings place substantial rotational force across the ACL.',
          ],
        },
      },
      {
        heading: {
          bn: 'আঘাতের পর সতর্কতামূলক লক্ষণ',
          en: 'Immediate Signs After a Knee Twist',
        },
        paragraphs: {
          bn: [
            'অনেক খেলোয়াড় আঘাতের মুহূর্তে হাঁটুর ভেতরে “পপ” বা ছিঁড়ে যাওয়ার মতো অনুভূতি টের পান। এরপর সাধারণত নিচের লক্ষণগুলো দেখা দেয়:',
          ],
          en: [
            'Many athletes notice a distinct “pop” inside the knee at the moment of injury, typically followed by:',
          ],
        },
        bullets: {
          bn: [
            'আঘাতের প্রথম কয়েক ঘণ্টার মধ্যেই হাঁটু উল্লেখযোগ্যভাবে ফুলে ওঠা',
            'পায়ে পুরো ভর দিতে না পারা এবং হাঁটু পুরোপুরি ভাঁজ বা সোজা করতে অসুবিধা হওয়া',
            'হাঁটার বা দিক পরিবর্তনের সময় হাঁটু হঠাৎ সরে যাচ্ছে বা ভর ধরে রাখতে পারছে না এমন মনে হওয়া',
          ],
          en: [
            'Rapid joint swelling within the first few hours',
            'Pain and difficulty bearing full weight or straightening the knee completely',
            'A feeling of instability or the knee “giving way” during turns or side-steps',
          ],
        },
      },
      {
        heading: {
          bn: 'সবার জন্য চিকিৎসা পরিকল্পনা এক নয়',
          en: 'Individualized Treatment and Rehabilitation',
        },
        paragraphs: {
          bn: [
            'আঘাতের পরপরই হাঁটু সুরক্ষিত রাখা, ফোলা কমানো এবং অর্থোপেডিক ও স্পোর্টস ইনজুরি বিশেষজ্ঞের মাধ্যমে পরীক্ষা করানো জরুরি। ক্লিনিক্যাল পরীক্ষা ও এমআরআই (MRI)-এর মাধ্যমে আমি শুধু ACL নয়, মেনিস্কাস বা অন্য লিগামেন্টের ক্ষতি হয়েছে কিনা তাও মূল্যায়ন করি।',
            'সব রোগীর ক্ষেত্রে সার্জারির প্রয়োজন হয় না—রোগীর দৈনন্দিন কাজের ধরন, হাঁটু কতটা অস্থির এবং পুনরায় দ্রুত দিক পরিবর্তনের খেলায় ফেরার লক্ষ্য অনুযায়ী আমি কাঠামোবদ্ধ ফিজিওথেরাপি অথবা ACL রিকনস্ট্রাকশন সার্জারির পরামর্শ দিই। যে পথই বেছে নেওয়া হোক না কেন, ধাপে ধাপে সঠিক পুনর্বাসন সম্পন্ন করার ওপর আমি বিশেষ জোর দিই।',
          ],
          en: [
            'Prompt specialist assessment evaluates both the ACL and any associated meniscal or collateral ligament injuries. During my evaluation, I use physical stability tests alongside MRI when indicated to see the full picture.',
            'Because not every injury requires surgery, I tailor my recommendations to your knee stability, daily demands, and athletic goals—guiding you through neuromuscular physiotherapy or counseling you on ACL reconstruction when needed. Whichever path we take, completing milestone-based rehabilitation is vital before returning to pivoting sports.',
          ],
        },
      },
    ],
    keyTakeaway: {
      bn: 'খেলার মাঠে হাঁটু মোচড় খেয়ে দ্রুত ফুলে গেলে খেলা চালিয়ে যাবেন না—সঠিক নির্ণয় ও স্থিতিশীলতা পরীক্ষার জন্য বিশেষজ্ঞের পরামর্শ নিন।',
      en: 'Avoid playing through a swollen, unstable knee after a twisting injury; early orthopedic evaluation guides safe protection and recovery.',
    },
  },
  {
    id: '3',
    slug: 'knee-pain-causes-when-to-seek-advice',
    category: 'knee',
    categoryLabel: { bn: 'হাঁটুর স্বাস্থ্য', en: 'Knee Health' },
    imageKey: 'blogClient2',
    imageAlt: {
      bn: 'হাঁটুর জয়েন্টের হাড়, তরুণাস্থি ও লিগামেন্টের গঠন',
      en: 'Anatomical illustration of knee joint cartilage and ligaments',
    },
    publishedDate: '2026-11-02',
    publishedDateDisplay: { bn: '২ নভেম্বর ২০২৬', en: 'Nov 2, 2026' },
    readingTime: { bn: '৫ মিনিট পাঠ', en: '5 min read' },
    title: {
      bn: 'হাঁটুর ব্যথা: সাধারণ কারণ ও কখন চিকিৎসকের পরামর্শ নেবেন',
      en: 'Knee Pain: Common Causes and When to Seek Medical Advice',
    },
    excerpt: {
      bn: 'সিঁড়ি ভাঙতে বা নামাজে বসতে হাঁটুতে ব্যথা কেন হয়, কখন বিশ্রাম যথেষ্ট আর কোন লক্ষণ দেখলে দ্রুত পরামর্শ নেওয়া উচিত—এসব বিষয়েই আমি এখানে আলোচনা করেছি।',
      en: 'In this article, I outline common causes of everyday knee discomfort along with warning signs that call for an orthopedic evaluation.',
    },
    sections: [
      {
        heading: {
          bn: 'হাঁটুর ব্যথার সাধারণ কারণসমূহ',
          en: 'Common Sources of Knee Discomfort',
        },
        paragraphs: {
          bn: [
            'হাঁটু প্রতিদিন আমাদের শরীরের সম্পূর্ণ ওজন বহন করে এবং হাঁটাচলা, বসা ও সিঁড়ি ভাঙার সময় নিরন্তর কাজ করে। বয়স, কাজের ধরন ও শারীরিক চাপ অনুযায়ী হাঁটুর ব্যথার কারণ ভিন্ন হতে পারে:',
          ],
          en: [
            'Because the knee absorbs considerable load during walking, stairs, and squatting, discomfort can originate from several distinct structures:',
          ],
        },
        bullets: {
          bn: [
            'অস্টিওআর্থ্রাইটিস: বয়স ও দীর্ঘদিনের চাপে জয়েন্টের মসৃণ তরুণাস্থি পাতলা হয়ে যাওয়া।',
            'হাঁটুর সামনের অংশের (প্যাটেলোফেমোরাল) ব্যথা: সিঁড়ি নামা বা দীর্ঘক্ষণ হাঁটু ভাঁজ করে বসলে মালাইচাকির নিচে ব্যথা।',
            'মেনিস্কাস বা লিগামেন্টের আঘাত: হঠাৎ মোচড় বা ভারী কাজের পর জয়েন্ট লাইনে ব্যথা ও অস্থিরতা।',
            'টেন্ডোনাইটিস বা বার্সাইটিস: অতিরিক্ত দৌড়ানো বা হাঁটু গেড়ে কাজ করার ফলে টেন্ডন বা তরল থলিতে প্রদাহ।',
          ],
          en: [
            'Osteoarthritis: Gradual thinning of protective joint cartilage causing stiffness and weight-bearing ache.',
            'Patellofemoral strain: Pain around the kneecap noticed on stairs, slopes, or after prolonged sitting.',
            'Meniscal or ligament injury: Joint-line pain, catching, or instability following a twist or awkward step.',
            'Tendinopathy or bursitis: Overuse inflammation around the kneecap tendon or surrounding bursae.',
          ],
        },
      },
      {
        heading: {
          bn: 'কখন চিকিৎসকের পরামর্শ নেওয়া জরুরি?',
          en: 'When Should You Consult a Specialist?',
        },
        paragraphs: {
          bn: [
            'হালকা পরিশ্রমজনিত ক্লান্তি অনেক সময় বিশ্রামে সেরে যায়, কিন্তু নিচের যেকোনো লক্ষণ দেখা দিলে নিজে থেকে ব্যথার ওষুধ না খেয়ে চিকিৎসকের পরামর্শ নেওয়া উচিত:',
          ],
          en: [
            'While mild muscle soreness after unfamiliar activity may settle with brief rest, clinical evaluation is advisable if you notice any of the following:',
          ],
        },
        bullets: {
          bn: [
            'দুই-তিন দিন বিশ্রামের পরও হাঁটুর ব্যথা বা ফোলা না কমলে',
            'হাঁটু পুরোপুরি সোজা করতে না পারলে অথবা ভাঁজ করলে আটকে (লক) গেলে',
            'হাঁটার সময় হাঁটু বেঁকে যাচ্ছে বা ভর ধরে রাখতে পারছে না এমন মনে হলে',
            'হাঁটু লাল হয়ে গরম হয়ে উঠলে কিংবা সাথে জ্বর থাকলে',
          ],
          en: [
            'Swelling or pain that fails to settle after a few days of reduced load',
            'Inability to fully straighten or bend the knee, or joint locking',
            'Buckling or instability when standing or turning',
            'Visible redness, marked warmth over the joint, or accompanying fever',
          ],
        },
      },
      {
        heading: {
          bn: 'নিজে থেকে দীর্ঘদিন ব্যথার ওষুধ খাওয়ার ঝুঁকি',
          en: 'Why Self-Medication Should Be Avoided',
        },
        paragraphs: {
          bn: [
            'চিকিৎসকের পরামর্শ ছাড়া নিয়মিত ব্যথানাশক ওষুধ খেলে পাকস্থলী, কিডনি ও রক্তচাপের ওপর ক্ষতিকর প্রভাব পড়তে পারে এবং এতে মূল সমস্যাটি আড়ালে থেকে যায়। তাই আমি রোগীদের পরামর্শ দিই—সঠিক রোগ নির্ণয়ের পর পেশী শক্তিশালী করার ব্যায়াম ও উপযুক্ত নির্দেশনা অনুসরণ করতে, যা দীর্ঘমেয়াদে হাঁটু সুস্থ রাখতে সহায়তা করে।',
          ],
          en: [
            'Relying continuously on painkillers without a proper diagnosis can mask progressive joint problems while carrying stomach and kidney risks. In my clinic, I focus on identifying the underlying cause so targeted strengthening and guided care can protect the knee safely.',
          ],
        },
      },
    ],
    keyTakeaway: {
      bn: 'হাঁটু ফোলা, লক হয়ে যাওয়া বা সপ্তাহের পর সপ্তাহ ধরে ব্যথা থাকলে সঠিক কারণ নির্ণয়ের জন্য অর্থোপেডিক বিশেষজ্ঞের পরামর্শ নিন।',
      en: 'Persistent swelling, locking, or recurring weight-bearing knee pain warrants an accurate orthopedic evaluation rather than long-term painkiller use.',
    },
  },
];
