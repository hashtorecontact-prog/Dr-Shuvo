import type { TreatmentItem } from '../types/content';

export const treatmentsKneeShoulder: TreatmentItem[] = [
  {
    id: '1',
    slug: 'knee-pain-joint-problems',
    orderNumber: '01',
    group: 'knee',
    iconName: 'Activity',
    imageKey: 'kneeAnatomy',
    title: {
      bn: 'হাঁটুর ব্যথা ও জয়েন্টের সমস্যা',
      en: 'Knee Pain & Knee Joint Conditions',
    },
    shortSummary: {
      bn: 'সিঁড়ি ভাঙতে বা বসতে হাঁটুতে ব্যথা, ফোলা ও শক্ত ভাবের কারণ নির্ণয় করে আমি রোগীর অবস্থা অনুযায়ী চিকিৎসা পরামর্শ প্রদান করি।',
      en: 'I evaluate stair-climbing pain, knee swelling, and stiffness to identify the underlying cause and recommend tailored care.',
    },
    whatIsIt: {
      bn: 'হাঁটু শরীরের অন্যতম প্রধান ওজন বহনকারী জয়েন্ট। হাড়, তরুণাস্থি (কার্টিলেজ), মেনিস্কাস, লিগামেন্ট ও টেন্ডনের সমন্বয়ে এই জয়েন্ট গঠিত। বয়সজনিত ক্ষয়, প্রদাহ বা আঘাতের কারণে এর যেকোনো অংশে সমস্যা হলে ব্যথা ও হাঁটাচলায় অসুবিধা দেখা দিতে পারে।',
      en: 'The knee is one of the body’s largest weight-bearing joints, relying on smooth coordination between bone, articular cartilage, menisci, ligaments, and tendons. Strain, wear, or injury to any of these structures can cause pain and restrict everyday movement.',
    },
    commonSymptoms: {
      bn: [
        'হাঁটা, সিঁড়ি ওঠানামা কিংবা নিচে বসতে বা নামাজে বসতে ব্যথা বেড়ে যাওয়া',
        'হাঁটুর চারপাশে ফোলা বা হালকা গরম অনুভূত হওয়া',
        'সকালে ঘুম থেকে ওঠার পর বা দীর্ঘক্ষণ বসে থাকার পর জয়েন্ট শক্ত হয়ে থাকা',
        'হাঁটু ভাঁজ বা সোজা করার সময় খটখট শব্দ কিংবা আটকে যাওয়ার অনুভূতি',
      ],
      en: [
        'Pain aggravated by walking, climbing stairs, or squatting',
        'Noticeable swelling or warmth around the knee joint',
        'Stiffness after waking up or sitting for prolonged periods',
        'Clicking, catching, or restricted knee flexion and extension',
      ],
    },
    possibleCauses: {
      bn: [
        'বয়সজনিত বা অতিরিক্ত ব্যবহারের কারণে কার্টিলেজ ক্ষয় (অস্টিওআর্থ্রাইটিস)',
        'খেলাধুলা বা পড়ে যাওয়ার ফলে লিগামেন্ট কিংবা মেনিস্কাসে আঘাত',
        'প্যাটেলা (হাঁটুর মালাইচাকি) ঘিরে ব্যথা বা টেন্ডনের প্রদাহ',
        'অতিরিক্ত ওজন, প্রদাহজনিত বাত বা পুরোনো আঘাত সঠিকভাবে চিকিৎসা না হওয়া',
      ],
      en: [
        'Cartilage wear (osteoarthritis) or repetitive mechanical load',
        'Sports or fall-related ligament, cartilage, or meniscal injury',
        'Patellofemoral tracking discomfort or patellar tendinopathy',
        'Excessive joint load, inflammatory arthritis, or prior unaddressed trauma',
      ],
    },
    diagnosis: {
      bn: 'রোগীর ব্যথার ধরন ও ইতিহাস শোনার পর আমি হাঁটুর স্থিতিশীলতা, ফোলা ও নড়াচড়ার পরিসর সরাসরি পরীক্ষা করি। প্রয়োজন মনে করলে দাঁড়ানো অবস্থায় এক্স-রে বা নরম টিস্যু মূল্যায়নের জন্য এমআরআই (MRI) করার পরামর্শ দিই।',
      en: 'After listening to your symptom history, I examine the knee’s alignment, stability, swelling, and range of motion. When clinically needed, I recommend standing X-rays or an MRI to assess cartilage and soft tissues.',
    },
    treatmentApproaches: {
      bn: [
        'ব্যথা ও প্রদাহের ধরন অনুযায়ী আমি প্রয়োজন হলে নিরাপদ ওষুধ নির্ধারণ করি।',
        'উরু ও নিতম্বের পেশী শক্তিশালী করতে আমি নির্দিষ্ট ফিজিওথেরাপি ও ব্যায়ামের নির্দেশনা দিই।',
        'প্রয়োজন অনুযায়ী সাপোর্ট ব্রেস ব্যবহার এবং দৈনন্দিন বসা-হাঁটার ভঙ্গি সংশোধনের পরামর্শ প্রদান করি।',
        'ওষুধ ও ফিজিওথেরাপিতে আশানুরূপ উন্নতি না হলে ইনজেকশন বা আর্থ্রোস্কোপিক চিকিৎসা নিয়ে খোলামেলা আলোচনা করি।',
      ],
      en: [
        'When appropriate, I prescribe targeted medication to help settle pain and joint inflammation.',
        'I guide patients through structured physiotherapy focused on quadriceps, hamstring, and hip strength.',
        'To reduce daily strain, I advise on ergonomic posture changes, weight pacing, and selective bracing.',
        'If conservative care proves insufficient, I discuss targeted injections or surgical options openly.',
      ],
    },
    whenToConsult: {
      bn: [
        'কয়েক দিন বিশ্রাম নেওয়ার পরও ব্যথা বা ফোলা না কমলে',
        'পায়ে ভর দিতে না পারলে বা হাঁটু হঠাৎ আটকে (লক হয়ে) গেলে',
        'হাঁটু লাল হয়ে গরম অনুভূত হলে, জ্বর এলে বা জয়েন্ট নড়বড়ে মনে হলে',
      ],
      en: [
        'Pain or swelling persists despite short-term rest',
        'Inability to bear weight comfortably or sudden joint locking',
        'Visible redness, warmth, fever, or recurring instability',
      ],
    },
  },
  {
    id: '2',
    slug: 'acl-injury',
    orderNumber: '02',
    group: 'knee',
    iconName: 'ShieldCheck',
    imageKey: 'sportsKnee',
    title: {
      bn: 'এসিএল (ACL) ইনজুরি',
      en: 'ACL Injury',
    },
    shortSummary: {
      bn: 'খেলাধুলা বা হঠাৎ পা মোচড় খাওয়ার ফলে হওয়া ACL ইনজুরির ধরন ও তীব্রতা মূল্যায়ন করে আমি প্রয়োজন অনুযায়ী চিকিৎসা ও পুনর্বাসনের পরামর্শ দিই।',
      en: 'I assess ACL sprains and tears based on injury severity and stability demands to recommend appropriate treatment and rehabilitation.',
    },
    whatIsIt: {
      bn: 'অ্যান্টেরিয়র ক্রুশিয়েট লিগামেন্ট (ACL) হলো হাঁটুর ভেতরের একটি অত্যন্ত গুরুত্বপূর্ণ লিগামেন্ট, যা উরু ও পায়ের নিচের হাড়ের মধ্যে স্থিতিশীলতা বজায় রাখে। দৌড়ানোর সময় হঠাৎ থামা, দিক পরিবর্তন করা কিংবা লাফিয়ে মাটিতে নামার সময় হাঁটু ঘুরে গেলে ACL ছিঁড়ে যেতে পারে।',
      en: 'The anterior cruciate ligament (ACL) is a central stabilizing band inside the knee that controls forward and rotational motion of the shinbone. Sudden pivoting, awkward landing, or direct impact can stretch or tear this ligament.',
    },
    commonSymptoms: {
      bn: [
        'আঘাতের মুহূর্তে হাঁটুর ভেতর “পপ” শব্দ বা ছিঁড়ে যাওয়ার মতো অনুভূতি',
        'আঘাতের কয়েক ঘণ্টার মধ্যেই হাঁটু দ্রুত ফুলে ওঠা',
        'হাঁটা বা ঘোরার সময় হাঁটু সরে যাচ্ছে বা ভর ধরে রাখতে পারছে না এমন অনুভূতি',
        'হাঁটু পুরোপুরি সোজা করতে বা ভাঁজ করতে ব্যথা ও অসুবিধা',
      ],
      en: [
        'A noticeable “pop” inside the knee at the moment of injury',
        'Rapid swelling developing within the first several hours',
        'A feeling that the knee buckles or gives way during pivoting',
        'Loss of full knee extension and pain with weight-bearing',
      ],
    },
    possibleCauses: {
      bn: [
        'ফুটবল, ক্রিকেট, ব্যাডমিন্টন বা বাস্কেটবল খেলার সময় হঠাৎ থামা ও দিক পরিবর্তন',
        'লাফ দেওয়ার পর ভারসাম্যহীনভাবে মাটিতে অবতরণ',
        'হাঁটুতে পাশ থেকে ধাক্কা লাগা বা সড়ক দুর্ঘটনা',
      ],
      en: [
        'Sudden deceleration or cutting maneuvers in football, cricket, or court sports',
        'Awkward landing from a jump with rotational knee stress',
        'Direct lateral impact to the knee or road traffic trauma',
      ],
    },
    diagnosis: {
      bn: 'পরীক্ষার সময় আমি ল্যাকম্যান টেস্টসহ হাঁটুর স্থিতিশীলতা যাচাই করি। লিগামেন্টের ক্ষতি নিশ্চিত হতে এবং মেনিস্কাস বা পাশের অন্য কোনো লিগামেন্ট ক্ষতিগ্রস্ত হয়েছে কিনা দেখতে এমআরআই (MRI) করার পরামর্শ দিই।',
      en: 'During examination, I perform specific stability tests—including the Lachman test—to assess ligament integrity. I also recommend MRI imaging when needed to confirm the tear and check nearby menisci or cartilage.',
    },
    treatmentApproaches: {
      bn: [
        'প্রাথমিক পর্যায়ে ফোলা কমানো, সাপোর্ট ব্রেস ব্যবহার এবং হাঁটুর স্বাভাবিক নড়াচড়া ফিরিয়ে আনতে আমি নির্দেশনা প্রদান করি।',
        'রোগীর বয়স, দৈনন্দিন কাজের ধরন ও খেলাধুলায় ফেরার লক্ষ্য অনুযায়ী আমি অস্ত্রোপচারবিহীন ফিজিওথেরাপি অথবা আর্থ্রোস্কোপিক ACL রিকনস্ট্রাকশন সার্জারির (যেমন প্রয়োজনভেদে BPTB গ্রাফট, Quadriceps Tendon গ্রাফট বা Lateral Extra-articular Tenodesis—LET) বিষয়ে পরামর্শ দিই।',
        'মেনিস্কাস বা অন্যান্য লিগামেন্টে সাথে আঘাত থাকলে আমি সমন্বিত চিকিৎসা পরিকল্পনা সাজিয়ে দিই।',
      ],
      en: [
        'Early in recovery, I guide swelling control, protective bracing, and exercises to restore full knee motion.',
        'Based on your knee stability, age, and functional goals, I counsel you on structured non-surgical rehabilitation versus arthroscopic ACL reconstruction—selecting graft and stabilization options such as Bone–Patellar Tendon–Bone (BPTB) graft, Quadriceps Tendon graft, or Lateral Extra-articular Tenodesis (LET) according to clinical findings.',
        'When meniscal or collateral ligament injuries are also present, I coordinate an integrated care plan.',
      ],
    },
    whenToConsult: {
      bn: [
        'হাঁটু মোচড় খাওয়ার পরপরই দ্রুত ফুলে গেলে বা পায়ে ভর দিতে না পারলে',
        'দৈনন্দিন হাঁটাচলায় বারবার হাঁটু অস্থির মনে হলে বা ঘুরে গেলে',
      ],
      en: [
        'Rapid swelling or inability to walk steadily following a twisting injury',
        'Recurrent episodes of the knee giving way during walking or stairs',
      ],
    },
  },
  {
    id: '3',
    slug: 'meniscus-injury',
    orderNumber: '03',
    group: 'knee',
    iconName: 'Compass',
    imageKey: 'kneeAnatomy',
    title: {
      bn: 'মেনিস্কাস ইনজুরি',
      en: 'Meniscus Injury',
    },
    shortSummary: {
      bn: 'মেনিস্কাস ইনজুরির ধরন ও তীব্রতা মূল্যায়ন করে আমি হাঁটু আটকে যাওয়া ও ব্যথা উপশমে উপযুক্ত চিকিৎসা এবং পুনর্বাসনের পরামর্শ দিই।',
      en: 'I assess the pattern and severity of meniscal tears to recommend appropriate non-surgical rehabilitation or arthroscopic care.',
    },
    whatIsIt: {
      bn: 'প্রতিটি হাঁটুতে C-আকৃতির দুটি শক্তিশালী তরুণাস্থি প্যাড থাকে, যেগুলোকে মেনিস্কাস বলা হয়। এগুলো হাঁটুর হাড়ের মধ্যকার ঘর্ষণ কমায় ও শরীরের ওজন সামঞ্জস্যপূর্ণভাবে বহন করে। পা স্থির রেখে হঠাৎ শরীর ঘুরলে কিংবা বয়সজনিত ক্ষয়ের কারণে মেনিস্কাস ছিঁড়ে যেতে পারে।',
      en: 'Each knee contains two C-shaped fibrocartilage cushions—the medial and lateral menisci—that absorb shock and distribute weight across the joint. Forceful twisting or gradual tissue thinning can lead to a tear.',
    },
    commonSymptoms: {
      bn: [
        'হাঁটুর ভেতরের বা বাইরের প্রান্ত বরাবর নির্দিষ্ট স্থানে ব্যথা',
        'হাঁটু ভাঁজ বা সোজা করার সময় আটকে যাওয়া বা “লক” হয়ে যাওয়ার অনুভূতি',
        'নিচে বসতে, হাঁটু মুড়ে বসতে বা বসা থেকে উঠতে কষ্ট হওয়া',
        'হাঁটাচলা বা কাজ শেষে হাঁটু ফুলে ওঠা',
      ],
      en: [
        'Localized tenderness along the inner or outer knee joint line',
        'Catching, clicking, or mechanical locking when bending or straightening',
        'Discomfort with deep squatting, kneeling, or rising from low seats',
        'Delayed or activity-related knee swelling',
      ],
    },
    possibleCauses: {
      bn: [
        'খেলাধুলা বা ভারী কাজের সময় পা মাটিতে স্থির রেখে হঠাৎ হাঁটু ঘোরানো',
        'গভীর স্কোয়াট করা বা অতিরিক্ত ওজন তোলার সময় চাপ পড়া',
        'মধ্যবয়স বা প্রবীণদের ক্ষেত্রে বয়সজনিত ক্ষয় থেকে হওয়া টিয়ার',
      ],
      en: [
        'Forceful twisting of the knee while the foot remains planted',
        'Deep squatting or heavy lifting under load',
        'Degenerative meniscal wear developing gradually with age',
      ],
    },
    diagnosis: {
      bn: 'আমি হাঁটুর জয়েন্ট-লাইন পরীক্ষা ও বিশেষ ক্লিনিক্যাল টেস্টের মাধ্যমে মেনিস্কাসের অবস্থা যাচাই করি এবং টিয়ারের ধরন ও অবস্থান নিশ্চিত করতে প্রয়োজন অনুযায়ী এমআরআই (MRI) করার পরামর্শ দিই।',
      en: 'I evaluate joint-line tenderness using specific clinical maneuvers and recommend an MRI when needed to clarify the tear pattern and healing potential.',
    },
    treatmentApproaches: {
      bn: [
        'স্থিতিশীল বা ক্ষয়জনিত টিয়ারে আমি বিশ্রাম, ব্যথা কমানোর ওষুধ ও পেশী শক্তিশালী করার ফিজিওথেরাপির পরামর্শ দিই।',
        'হাঁটু বারবার আটকে গেলে কিংবা মেরামতযোগ্য মেনিস্কাস টিয়ার বা Meniscus Root Injury থাকলে আমি আর্থ্রোস্কোপিক মেনিস্কাস রিপেয়ার (প্রয়োজন অনুযায়ী Inside-out, Outside-in বা All-inside কৌশল) নিয়ে আলোচনা করি।',
        'ভবিষ্যতে হাঁটুর তরুণাস্থি সুরক্ষিত রাখতে আমি ওজন নিয়ন্ত্রণ ও নিরাপদ ব্যায়ামের নির্দেশনা প্রদান করি।',
      ],
      en: [
        'For stable or degenerative tears, I guide non-surgical rehabilitation, load pacing, and targeted muscle strengthening.',
        'If mechanical locking persists or a repairable tear or meniscus root injury is present, I discuss arthroscopic meniscus repair or meniscus root repair using inside-out, outside-in, or all-inside techniques as clinically appropriate.',
        'I also provide practical advice on long-term joint protection and safe everyday movement.',
      ],
    },
    whenToConsult: {
      bn: [
        'হাঁটু পুরোপুরি সোজা করতে না পারলে বা বারবার আটকে গেলে',
        'দৈনন্দিন হাঁটাচলায় জয়েন্ট লাইনে নিয়মিত ব্যথা ও ফোলা থাকলে',
      ],
      en: [
        'Inability to fully straighten the knee or repeated locking episodes',
        'Persistent joint-line pain and swelling affecting daily walking',
      ],
    },
  },
  {
    id: '4',
    slug: 'ligament-injuries',
    orderNumber: '04',
    group: 'knee',
    iconName: 'Move',
    imageKey: 'sportsKnee',
    title: {
      bn: 'লিগামেন্ট ইনজুরি',
      en: 'Ligament Injuries',
    },
    shortSummary: {
      bn: 'MCL, LCL, PCLসহ হাঁটু, গোড়ালি ও অন্যান্য জয়েন্টের লিগামেন্ট টান খাওয়া বা ছিঁড়ে যাওয়ার মাত্রা পরীক্ষা করে আমি চিকিৎসা প্রদান করি।',
      en: 'I grade collateral, cruciate, and peripheral joint ligament sprains and guide tailored stabilization and recovery.',
    },
    whatIsIt: {
      bn: 'লিগামেন্ট হলো শক্ত তন্তুময় টিস্যু যা দুটি হাড়কে পরস্পরের সাথে যুক্ত করে জয়েন্টকে স্থির রাখে। পড়ে যাওয়া, খেলাধুলা বা হঠাৎ ধাক্কায় লিগামেন্ট হালকা টান খাওয়া (গ্রেড ১) থেকে শুরু করে সম্পূর্ণ ছিঁড়ে যাওয়া (গ্রেড ৩) পর্যন্ত হতে পারে।',
      en: 'Ligaments are strong fibrous bands connecting bone to bone to stabilize a joint. Sudden trauma or overstretching can cause injuries ranging from mild sprains (Grade I) to complete tears (Grade III).',
    },
    commonSymptoms: {
      bn: [
        'আঘাতপ্রাপ্ত জয়েন্টের পাশে ব্যথা, ফোলা এবং কালশিটে দাগ পড়া',
        'চলাফেরার সময় জয়েন্ট ঢিলেঢালা বা নড়বড়ে মনে হওয়া',
        'আক্রান্ত হাতে বা পায়ে ভর দিতে কিংবা স্বাভাবিকভাবে নাড়াতে কষ্ট হওয়া',
      ],
      en: [
        'Localized pain, swelling, and bruising around the injured joint',
        'Sensation of joint looseness or instability during movement',
        'Difficulty bearing weight or moving the limb smoothly',
      ],
    },
    possibleCauses: {
      bn: [
        'হাঁটুতে পাশ থেকে ধাক্কা লাগা (MCL বা LCL ইনজুরি)',
        'সড়ক দুর্ঘটনায় হাঁটুতে সামনের দিক থেকে আঘাত লাগা (PCL ইনজুরি)',
        'অসমতল রাস্তায় পা মচকে যাওয়া বা হাতে ভর দিয়ে পড়ে যাওয়া',
      ],
      en: [
        'Lateral impact or valgus/varus stress on the knee (MCL/LCL)',
        'Dashboard or hyperflexion impact to the knee (PCL)',
        'Missteps on uneven surfaces or falls onto an outstretched hand',
      ],
    },
    diagnosis: {
      bn: 'আমি প্রতিটি লিগামেন্টের স্থিতিশীলতা আলাদাভাবে পরীক্ষা করে আঘাতের গ্রেড নির্ধারণ করি। হাড়ের চিড় বাদ দিতে এক্স-রে এবং নরম টিস্যু দেখতে প্রয়োজনে এমআরআই বা আল্ট্রাসাউন্ড করার পরামর্শ দিই।',
      en: 'I test each ligament individually to grade stability, ordering X-rays to rule out small bone avulsions and MRI or ultrasound when deeper tissue detail is needed.',
    },
    treatmentApproaches: {
      bn: [
        'আঘাতের মাত্রা অনুযায়ী জয়েন্ট সুরক্ষিত রাখতে আমি সাপোর্ট ব্রেস বা স্প্লিন্ট ব্যবহারের নির্দেশনা দিই।',
        'ব্যথা ও ফোলা নিয়ন্ত্রণের পর ধাপে ধাপে পেশী শক্তিশালী করতে আমি কাঠামোবদ্ধ ফিজিওথেরাপির পরিকল্পনা তৈরি করি।',
        'একসাথে একাধিক লিগামেন্ট ছিঁড়ে গেলে বা জয়েন্ট গুরুতর অস্থির থাকলে আমি সার্জিক্যাল চিকিৎসার বিষয়ে পরামর্শ প্রদান করি।',
      ],
      en: [
        'Depending on the injury grade, I protect the healing ligament with hinged bracing or supportive taping.',
        'I guide structured physiotherapy to restore joint proprioception and surrounding muscle strength.',
        'For severe instability or multi-ligament trauma, I discuss surgical stabilization options clearly.',
      ],
    },
    whenToConsult: {
      bn: [
        'আঘাতের পর জয়েন্ট অস্বাভাবিকভাবে নড়বড়ে বা অস্থির মনে হলে',
        '৪৮–৭২ ঘণ্টা পরও ফোলা ও ব্যথা কমার বদলে বাড়তে থাকলে',
      ],
      en: [
        'Noticeable joint laxity or feeling that the joint slips out of place',
        'Severe swelling or inability to move the joint comfortably within 48–72 hours',
      ],
    },
  },
  {
    id: '5',
    slug: 'sports-injuries',
    orderNumber: '05',
    group: 'knee',
    iconName: 'Zap',
    imageKey: 'sportsKnee',
    title: {
      bn: 'স্পোর্টস ইনজুরি',
      en: 'Sports Injuries',
    },
    shortSummary: {
      bn: 'খেলোয়াড় ও নিয়মিত ব্যায়ামকারীদের মাসল পুল, টেন্ডন প্রদাহ ও জয়েন্ট আঘাত মূল্যায়ন করে আমি নিরাপদ পুনর্বাসন পরামর্শ দিই।',
      en: 'I evaluate acute and overuse athletic injuries and guide structured recovery toward a safe return to sport.',
    },
    whatIsIt: {
      bn: 'খেলাধুলা, দৌড়ানো কিংবা জিমে অনুশীলনের সময় হঠাৎ আঘাত অথবা অতিরিক্ত অনুশীলনের চাপ থেকে পেশী, টেন্ডন, লিগামেন্ট ও হাড় ক্ষতিগ্রস্ত হতে পারে। সঠিক সময়ে চিকিৎসা নিলে দীর্ঘদিনের ব্যথা এড়ানো সম্ভব হয়।',
      en: 'Sports injuries encompass both sudden traumatic events during play and gradual overuse stress affecting muscles, tendons, ligaments, and bones in athletes and active individuals.',
    },
    commonSymptoms: {
      bn: [
        'খেলা বা ব্যায়ামের সময় হঠাৎ তীক্ষ্ণ ব্যথা কিংবা পেশীতে টান ধরা',
        'জয়েন্ট বা টেন্ডনে চাপ দিলে ব্যথা ও শক্ত ভাব অনুভব হওয়া',
        'অনুশীলন বা দৌড়ানোর পর আক্রান্ত স্থান ফুলে ওঠা ও কর্মক্ষমতা কমে যাওয়া',
      ],
      en: [
        'Sharp pain during activity or sudden localized muscle strain',
        'Tenderness and stiffness over tendons or joints during movement',
        'Post-exercise swelling or reduced athletic stability',
      ],
    },
    possibleCauses: {
      bn: [
        'পর্যাপ্ত ওয়ার্ম-আপ ছাড়া হঠাৎ ভারী অনুশীলন শুরু করা',
        'খেলার ভুল কৌশল বা অনুপযুক্ত জুতা ব্যবহার',
        'পেশীর ক্লান্তি ও অনুশীলনের মাঝে পর্যাপ্ত বিশ্রামের ঘাটতি',
      ],
      en: [
        'Inadequate warm-up or sudden spikes in training intensity',
        'Faulty biomechanics, technique errors, or unsuitable footwear',
        'Muscle fatigue and insufficient recovery between sessions',
      ],
    },
    diagnosis: {
      bn: 'আঘাত কীভাবে লেগেছে তা শোনার পর আমি জয়েন্ট ও পেশীর ভারসাম্য পরীক্ষা করি এবং প্রয়োজনে আল্ট্রাসাউন্ড, এক্স-রে বা এমআরআই করার পরামর্শ দিই।',
      en: 'After reviewing the mechanics of injury, I examine joint alignment and neuromuscular control, using ultrasound, X-ray, or MRI when indicated.',
    },
    treatmentApproaches: {
      bn: [
        'দীর্ঘদিন পুরোপুরি নিষ্ক্রিয় থাকার বদলে আঘাতের মাত্রা অনুযায়ী আমি নিরাপদ লোড ম্যানেজমেন্ট ও পুনর্বাসনের পরামর্শ দিই।',
        'টেন্ডন ও পেশীর শক্তি, নমনীয়তা এবং ভারসাম্য ফিরিয়ে আনতে আমি নির্দিষ্ট ব্যায়ামের নির্দেশনা প্রদান করি।',
        'নিরাপদে আবার খেলায় ফেরার ধাপ এবং পুনরায় আঘাত প্রতিরোধের কৌশল নিয়ে আমি রোগীদের পরামর্শ দিই।',
      ],
      en: [
        'Rather than prolonged unstructured rest, I advise progressive load management matched to healing.',
        'I recommend targeted rehabilitation to rebuild muscle strength, flexibility, and joint control.',
        'I guide patients on readiness milestones and practical steps to help prevent repeat injury.',
      ],
    },
    whenToConsult: {
      bn: [
        'আঘাতের পর স্বাভাবিকভাবে হাঁটতে বা অঙ্গ ব্যবহার করতে না পারলে',
        'অনুশীলনে নামলেই একই ব্যথা বারবার ফিরে এলে',
      ],
      en: [
        'Pain preventing normal walking or athletic mechanics',
        'Recurring tendon or joint discomfort during every training session',
      ],
    },
  },
  {
    id: '6',
    slug: 'shoulder-pain',
    orderNumber: '06',
    group: 'shoulder',
    iconName: 'HeartPulse',
    imageKey: 'shoulderRehab',
    title: {
      bn: 'কাঁধের ব্যথা',
      en: 'Shoulder Pain',
    },
    shortSummary: {
      bn: 'কাঁধের ব্যথা, হাত তুলতে কষ্ট ও রাতে ঘুম ভেঙে যাওয়ার সম্ভাব্য কারণ পরীক্ষা করে আমি রোগীর প্রয়োজন অনুযায়ী চিকিৎসা পরামর্শ দিই।',
      en: 'I evaluate shoulder conditions, identify their possible causes, and recommend appropriate treatment based on each patient’s needs.',
    },
    whatIsIt: {
      bn: 'কাঁধ শরীরের সবচেয়ে নমনীয় জয়েন্ট, যা চারদিকে হাত ঘোরাতে সাহায্য করে। এই গঠনের কারণে টেন্ডন চাপ খাওয়া (ইম্পিঞ্জমেন্ট), বার্সাইটিস, ফ্রোজেন শোল্ডার, রোটেটর কাফ সমস্যা কিংবা ঘাড় থেকে আসা ব্যথা সহজেই দৈনন্দিন কাজে বাধা সৃষ্টি করে।',
      en: 'The shoulder is the body’s most mobile joint, making it vulnerable to tendon impingement, bursitis, rotator cuff irritation, adhesive capsulitis, joint arthritis, or referred pain from the neck.',
    },
    commonSymptoms: {
      bn: [
        'মাথার ওপর হাত তোলা, পোশাক পরা বা পিঠের দিকে হাত নিতে ব্যথা',
        'আক্রান্ত কাঁধের দিকে কাত হয়ে ঘুমাতে গেলে রাতে ব্যথা বেড়ে যাওয়া',
        'হাত দিয়ে কোনো জিনিস তুলতে দুর্বলতা বা ঘাড়-কাঁধ জুড়ে টান অনুভব',
      ],
      en: [
        'Pain when reaching overhead, dressing, or reaching behind the back',
        'Nighttime aching, especially when lying on the affected side',
        'Reduced lifting strength or discomfort radiating down the upper arm',
      ],
    },
    possibleCauses: {
      bn: [
        'রোটেটর কাফ টেন্ডনের প্রদাহ বা সাবঅ্যাক্রোমিয়াল ইম্পিঞ্জমেন্ট',
        'ফ্রোজেন শোল্ডার (অ্যাডহেসিভ ক্যাপসুলাইটিস)',
        'কাঁধের জয়েন্টের অস্থিরতা, পড়ে আঘাত বা ঘাড়ের স্নায়ু থেকে আসা ব্যথা',
      ],
      en: [
        'Rotator cuff tendinopathy or subacromial impingement',
        'Adhesive capsulitis (frozen shoulder)',
        'Joint instability, AC joint strain, or referred cervical spine pain',
      ],
    },
    diagnosis: {
      bn: 'পরীক্ষার সময় রোগী নিজে কতটুকু হাত তুলতে পারেন এবং আমার সাহায্যে কতটুকু নড়ে তা যাচাই করে আমি ঘাড়ের ব্যথা থেকে কাঁধের সমস্যা আলাদা করি; প্রয়োজন অনুযায়ী এক্স-রে, আল্ট্রাসাউন্ড বা এমআরআই করার পরামর্শ দিই।',
      en: 'I compare active and assisted shoulder movement, check scapular control, and screen the neck to pinpoint the pain source—recommending imaging only when clinically helpful.',
    },
    treatmentApproaches: {
      bn: [
        'ব্যথার মূল কারণ শনাক্ত করে আমি প্রয়োজন অনুযায়ী ওষুধ ও কাঁধের পেশী শক্তিশালী করার ফিজিওথেরাপির পরামর্শ দিই।',
        'ডেস্কের কাজ বা ভারী কাজের সময় সঠিক ভঙ্গি বজায় রাখতে আমি বাস্তবসম্মত নির্দেশনা প্রদান করি।',
        'ওষুধ ও ব্যায়ামে উপশম না হলে প্রয়োজনে আল্ট্রাসাউন্ড-নির্দেশিত ইনজেকশন বা আর্থ্রোস্কোপিক চিকিৎসা নিয়ে আলোচনা করি।',
      ],
      en: [
        'I pair cause-specific medication with progressive rotator cuff and scapular physiotherapy.',
        'For desk or overhead workers, I recommend practical postural and ergonomic adjustments.',
        'When indicated, I discuss targeted ultrasound-guided injections or surgical options transparently.',
      ],
    },
    whenToConsult: {
      bn: [
        'রাতের ব্যথায় ঘুম ভেঙে গেলে বা হাতের নড়াচড়া ক্রমশ কমে এলে',
        'পড়ে যাওয়ার পর কাঁধে তীব্র ব্যথা শুরু হলে বা হাত তুলতে না পারলে',
      ],
      en: [
        'Night pain disrupting sleep or progressive loss of shoulder motion',
        'Sudden weakness or severe pain following a fall or lifting injury',
      ],
    },
  },
  {
    id: '7',
    slug: 'frozen-shoulder',
    orderNumber: '07',
    group: 'shoulder',
    iconName: 'ShieldCheck',
    imageKey: 'shoulderRehab',
    title: {
      bn: 'ফ্রোজেন শোল্ডার',
      en: 'Frozen Shoulder',
    },
    shortSummary: {
      bn: 'আমি কাঁধের ব্যথা ও Frozen Shoulder-এর কারণ ও পর্যায় মূল্যায়ন করে রোগীর প্রয়োজন অনুযায়ী চিকিৎসা প্রদান করি।',
      en: 'I assess the cause and stage of frozen shoulder and provide pain management and guided mobilization tailored to your phase.',
    },
    whatIsIt: {
      bn: 'ফ্রোজেন শোল্ডার বা অ্যাডহেসিভ ক্যাপসুলাইটিস হলো এমন একটি অবস্থা যেখানে কাঁধের জয়েন্টের চারপাশের আবরণ (ক্যাপসুল) মোটা ও শক্ত হয়ে যায়। এতে কাঁধে ব্যথা শুরু হয় এবং নিজে থেকে কিংবা অন্যের সাহায্যেও হাত তোলা বা ঘোরানো কঠিন হয়ে পড়ে।',
      en: 'Frozen shoulder (adhesive capsulitis) occurs when the connective tissue capsule surrounding the shoulder joint thickens and contracts, leading to pain and progressive stiffness in both active and passive motion.',
    },
    commonSymptoms: {
      bn: [
        'প্রথম ধাপে (Freezing) ধীরে ধীরে বাড়া ব্যথা, যা বিশেষ করে রাতে বেশি ভোগায়',
        'দ্বিতীয় ধাপে (Frozen) কাঁধ শক্ত হয়ে যাওয়া—হাত তোলা বা পিঠে নেওয়া কঠিন হওয়া',
        'ডায়াবেটিস বা থাইরয়েড সমস্যায় আক্রান্তদের মধ্যে তুলনামূলক বেশি দেখা যায়',
      ],
      en: [
        'Gradual onset of deep, aching shoulder pain that often worsens at night',
        'Progressive stiffness limiting overhead elevation and rotation',
        'Difficulty with everyday tasks such as combing hair or fastening clothing',
      ],
    },
    possibleCauses: {
      bn: [
        'ডায়াবেটিস বা থাইরয়েড হরমোনের সমস্যা',
        'আঘাত বা অপারেশনের পর দীর্ঘদিন হাত না নাড়িয়ে স্লিংয়ে আটকে রাখা',
        'অনেক ক্ষেত্রে কোনো পূর্ববর্তী আঘাত ছাড়াই এটি শুরু হতে পারে',
      ],
      en: [
        'Metabolic conditions such as diabetes or thyroid disorders',
        'Prolonged shoulder immobilization after trauma or surgery',
        'Idiopathic capsule inflammation developing without an obvious trigger',
      ],
    },
    diagnosis: {
      bn: 'নিজে থেকে হাত নাড়াতে না পারার পাশাপাশি আমার সাহায্যেও কাঁধ বাইরের দিকে ঘোরানো সীমিত থাকা ফ্রোজেন শোল্ডারের প্রধান লক্ষণ। হাড়ের আর্থ্রাইটিস বাদ দিতে আমি প্রয়োজনে এক্স-রে করার পরামর্শ দিই।',
      en: 'On examination, I look for loss of both active and assisted passive shoulder rotation—particularly external rotation—and order X-rays when needed to exclude underlying arthritis.',
    },
    treatmentApproaches: {
      bn: [
        'ব্যথার তীব্রতা বেশি থাকলে আমি প্রদাহ নিয়ন্ত্রণ ও জোর না করে হালকা পেন্ডুলাম ব্যায়ামের পরামর্শ দিই।',
        'তীব্র প্রদাহ কমার পর ধাপে ধাপে নিয়ন্ত্রিত স্ট্রেচিং ও ফিজিওথেরাপির মাধ্যমে নমনীয়তা ফিরিয়ে আনার নির্দেশনা দিই।',
        'ব্যথায় ঘুম বা ফিজিওথেরাপি ব্যাহত হলে আমি প্রয়োজন অনুযায়ী আল্ট্রাসাউন্ড-গাইডেড Shoulder Joint Hydrodilatation বা উপযুক্ত ব্যথা নিয়ন্ত্রণের পদ্ধতি নিয়ে রোগীর সাথে আলোচনা করি।',
      ],
      en: [
        'During the painful freezing phase, I focus on settling inflammation and teaching gentle, non-forcing range-of-motion exercises.',
        'As acute pain eases, I guide progressive, supervised stretching to help restore shoulder mobility.',
        'If severe pain disrupts sleep or limits physiotherapy, I discuss targeted medical options such as ultrasound-guided shoulder joint hydrodilatation when clinically appropriate.',
      ],
    },
    whenToConsult: {
      bn: [
        'কয়েক সপ্তাহ ধরে কাঁধ শক্ত হয়ে এলে এবং রাতের ব্যথা বাড়তে থাকলে',
        'ডায়াবেটিস থাকলে এবং কাঁধে প্রাথমিক টান ও অস্বস্তি অনুভব করলে',
      ],
      en: [
        'Progressive shoulder stiffness and sleep-disrupting pain lasting several weeks',
        'Early shoulder tightness, particularly in individuals with diabetes',
      ],
    },
  },
];
