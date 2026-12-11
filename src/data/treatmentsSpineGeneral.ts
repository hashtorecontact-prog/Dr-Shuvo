import type { TreatmentItem } from '../types/content';

export const treatmentsSpineGeneral: TreatmentItem[] = [
  {
    id: '8',
    slug: 'rotator-cuff-injuries',
    orderNumber: '08',
    group: 'shoulder',
    iconName: 'Activity',
    imageKey: 'shoulderRehab',
    title: {
      bn: 'রোটেটর কাফ ইনজুরি',
      en: 'Rotator Cuff Injuries',
    },
    shortSummary: {
      bn: 'কাঁধের পেশী ও টেন্ডনের প্রদাহ কিংবা টিয়ারের মাত্রা পরীক্ষা করে আমি রোগীর কর্মক্ষমতা ফিরিয়ে আনতে চিকিৎসা ও পুনর্বাসন পরামর্শ দিই।',
      en: 'I evaluate rotator cuff tendinopathy and tendon tears to guide recovery and restore comfortable arm strength.',
    },
    whatIsIt: {
      bn: 'রোটেটর কাফ হলো কাঁধের চারটি পেশী ও তাদের টেন্ডনের সমষ্টি, যা হাত তুলতে, ঘোরাতে এবং কাঁধের জয়েন্টকে স্থিতিশীল রাখতে সাহায্য করে। বারবার হাত ওপরে তোলার কাজ কিংবা হঠাৎ আঘাতে এই টেন্ডনগুলোতে প্রদাহ হতে পারে বা ছিঁড়ে যেতে পারে।',
      en: 'The rotator cuff consists of four muscles and tendons that stabilize the shoulder joint and power arm lifting and rotation. Repetitive overhead strain or sudden trauma can inflame or tear these tendons.',
    },
    commonSymptoms: {
      bn: [
        'বাহুর ওপরের বাইরের দিকে ব্যথা, যা হাত তুললে বেড়ে যায়',
        'কোনো জিনিস তুলতে বা হাত ওপরে ধরে রাখতে দুর্বলতা অনুভব করা',
        'হাত নাড়াতে খচখচ শব্দ এবং রাতে কাঁধের ওপর শুলে ব্যথা বাড়া',
      ],
      en: [
        'Deep ache along the outer upper arm worsened by lifting',
        'Weakness when raising the arm or holding objects overhead',
        'Painful arc of movement and night discomfort when lying on the shoulder',
      ],
    },
    possibleCauses: {
      bn: [
        'খেলাধুলা বা হাত ওপরে তুলে কাজ করার ফলে বারবার টেন্ডনে চাপ পড়া',
        'হঠাৎ ভারী জিনিস তোলা বা হাতের ওপর ভর দিয়ে পড়ে যাওয়া',
        'বয়স বাড়ার সাথে সাথে টেন্ডনের স্থিতিস্থাপকতা কমে যাওয়া',
      ],
      en: [
        'Repetitive overhead movement in sports or manual occupations',
        'Sudden heavy lifting or falling onto an outstretched arm',
        'Age-related tendon wear reducing tissue elasticity',
      ],
    },
    diagnosis: {
      bn: 'ক্লিনিক্যাল পরীক্ষার সময় আমি কাঁধের পেশীর শক্তি ও ইম্পিঞ্জমেন্ট পরীক্ষা করি এবং টেন্ডন কতটা ক্ষতিগ্রস্ত হয়েছে তা নিশ্চিত হতে মাস্কুলোস্কেলেটাল আল্ট্রাসাউন্ড বা এমআরআই (MRI) করার পরামর্শ দিই।',
      en: 'During examination, I perform focused strength and impingement tests, and recommend musculoskeletal ultrasound or MRI when detailed tendon evaluation is required.',
    },
    treatmentApproaches: {
      bn: [
        'প্রদাহ কমানোর ওষুধ ও ব্যথা সহনীয় রেখে আমি ফিজিওথেরাপির পরামর্শ প্রদান করি।',
        'স্ক্যাপুলা ও রোটেটর কাফের পেশী শক্তিশালী করার ব্যায়াম ও নিরাপদ কাজের ভঙ্গি আমি রোগীকে বুঝিয়ে দিই।',
        'টেন্ডন সম্পূর্ণ ছিঁড়ে গেলে বা ফিজিওথেরাপিতে উন্নতি না হলে আমি আর্থ্রোস্কোপিক রিপেয়ার নিয়ে বিস্তারিত আলোচনা করি।',
      ],
      en: [
        'I combine inflammation control with structured rotator cuff and scapular strengthening.',
        'To reduce ongoing impingement, I advise patients on practical activity pacing and posture.',
        'For acute full-thickness tears or persistent symptoms, I counsel patients on arthroscopic repair options.',
      ],
    },
    whenToConsult: {
      bn: [
        'আঘাতের পর হঠাৎ হাত তুলতে না পারলে বা হাত খুব দুর্বল হয়ে গেলে',
        'বিশ্রামেও কয়েক সপ্তাহ ধরে কাঁধের ব্যথা না কমলে',
      ],
      en: [
        'Sudden inability to raise the arm following an injury',
        'Persistent shoulder pain and weakness not settling over several weeks',
      ],
    },
  },
  {
    id: '9',
    slug: 'back-neck-pain',
    orderNumber: '09',
    group: 'spine',
    iconName: 'Stethoscope',
    imageKey: 'clinic',
    title: {
      bn: 'কোমর ব্যথা ও ঘাড় ব্যথা',
      en: 'Back Pain & Neck Pain',
    },
    shortSummary: {
      bn: 'ডিস্ক সমস্যা, পেশীর টান ও সায়াটিকাসহ কোমর-ঘাড় ব্যথার মূল কারণ পরীক্ষা করে আমি নিরাপদ ও বাস্তবসম্মত চিকিৎসা পরামর্শ দিই।',
      en: 'I evaluate back and neck pain, disc irritation, and nerve symptoms to guide safe, practical relief.',
    },
    whatIsIt: {
      bn: 'কোমর ও ঘাড়ের ব্যথা মেরুদণ্ডের হাড়, ইন্টারভার্টিব্রাল ডিস্ক, জয়েন্ট, লিগামেন্ট অথবা পাশের পেশী ও স্নায়ুর চাপ থেকে হতে পারে। দীর্ঘসময় ঝুঁকে কম্পিউটার বা মোবাইল ব্যবহার, ভুল ভঙ্গি কিংবা ডিস্ক প্রোল্যাপ্স এর অন্যতম কারণ।',
      en: 'Back and neck pain can originate from spinal muscles, ligaments, facet joints, intervertebral discs, or nerve root irritation. Prolonged desk posture, heavy lifting, and disc wear are frequent contributors.',
    },
    commonSymptoms: {
      bn: [
        'কোমর বা ঘাড়ে শক্ত ভাব এবং নড়াচড়ায় ব্যথা',
        'ব্যথা কোমর থেকে পায়ে (সায়াটিকা) কিংবা ঘাড় থেকে হাতে ছড়িয়ে পড়া',
        'হাত বা পায়ে ঝিনঝিন করা, অবশ ভাব বা দুর্বলতা অনুভব হওয়া',
      ],
      en: [
        'Localized stiffness or aching in the lower back or cervical spine',
        'Pain radiating into the buttock/leg (sciatica) or shoulder/arm',
        'Tingling, numbness, or muscle weakness in the arms or legs',
      ],
    },
    possibleCauses: {
      bn: [
        'দীর্ঘসময় ভুল ভঙ্গিতে বসে কাজ করা এবং পেশীর টান',
        'ডিস্ক প্রোল্যাপ্স (বাল্জ) বা বয়সজনিত স্পন্ডিলোসিস',
        'সঠিক নিয়ম না মেনে হঠাৎ ভারী জিনিস তোলা বা মোচড় খাওয়া',
      ],
      en: [
        'Prolonged static posture, ergonomic strain, or acute muscle spasm',
        'Disc bulge/herniation or degenerative spondylosis',
        'Sudden twisting or improper heavy lifting mechanics',
      ],
    },
    diagnosis: {
      bn: 'পরামর্শের সময় আমি হাত-পায়ের শক্তি, অনুভূতি ও রিফ্লেক্স পরীক্ষা করে স্নায়ুতে কোনো চাপ আছে কিনা যাচাই করি। কেবল বিশেষ লক্ষণ বা স্নায়ুর চাপ সন্দেহ হলেই আমি এক্স-রে বা এমআরআই (MRI) করার পরামর্শ দিই।',
      en: 'I examine limb strength, reflexes, and sensation alongside spinal movement to check for nerve involvement. X-rays or MRI are reserved for suspected nerve compression or warning signs.',
    },
    treatmentApproaches: {
      bn: [
        'সম্পূর্ণ শুয়ে না থেকে সক্রিয় থাকা, বসার ভঙ্গি ঠিক করা ও কোর-মাসল শক্তিশালী করতে আমি ফিজিওথেরাপির নির্দেশনা দিই।',
        'ব্যথার ধরন অনুযায়ী প্রয়োজন হলে আমি নিরাপদ ওষুধ ও ব্যথা নিয়ন্ত্রণের পরিকল্পনা প্রদান করি।',
        'স্নায়ুর চাপে জটিল লক্ষণ দেখা দিলে আমি বিশেষায়িত ইন্টারভেনশন বা সার্জারি নিয়ে পরামর্শ দিই।',
      ],
      en: [
        'I guide patients on posture ergonomics, staying appropriately active, and core stabilization physiotherapy.',
        'When needed, I prescribe targeted short-term medication to ease acute pain or nerve irritation.',
        'If progressive neurological weakness develops, I discuss timely specialist escalation clearly.',
      ],
    },
    whenToConsult: {
      bn: [
        'হাত বা পায়ে নতুন করে দুর্বলতা, অবশ ভাব বা হাঁটতে ভারসাম্যহীনতা দেখা দিলে',
        'প্রস্রাব-পায়খানার নিয়ন্ত্রণে সমস্যা, জ্বর বা রাতে তীব্র ব্যথা হলে জরুরি চিকিৎসকের শরণাপন্ন হোন',
      ],
      en: [
        'New limb weakness, persistent numbness, or unsteady walking',
        'Urgent medical evaluation if accompanied by bowel/bladder changes, fever, or unexplained weight loss',
      ],
    },
  },
  {
    id: '10',
    slug: 'osteoarthritis',
    orderNumber: '10',
    group: 'spine',
    iconName: 'Bone',
    imageKey: 'kneeAnatomy',
    title: {
      bn: 'অস্টিওআর্থ্রাইটিস (হাড় ক্ষয়)',
      en: 'Osteoarthritis',
    },
    shortSummary: {
      bn: 'জয়েন্টের তরুণাস্থি ক্ষয় রোধ, ব্যথা নিয়ন্ত্রণ ও স্বাভাবিক চলাফেরা ধরে রাখতে আমি রোগীভেদে দীর্ঘমেয়াদি চিকিৎসা পরিকল্পনা দিই।',
      en: 'I assess joint osteoarthritis and provide practical non-surgical and surgical counseling to help preserve everyday mobility.',
    },
    whatIsIt: {
      bn: 'অস্টিওআর্থ্রাইটিস হলো জয়েন্টের হাড়ের প্রান্তের মসৃণ তরুণাস্থি (কার্টিলেজ) ধীরে ধীরে ক্ষয়ে যাওয়া। এর ফলে সাধারণত হাঁটু, কোমর, নিতম্ব বা হাতের জয়েন্টে ব্যথা, ফোলা ও শক্ত ভাব দেখা দেয়।',
      en: 'Osteoarthritis is a progressive joint condition in which protective articular cartilage gradually wears down, leading to joint friction, pain, and stiffness—most commonly in the knees, hips, spine, and hands.',
    },
    commonSymptoms: {
      bn: [
        'হাঁটা বা ওজন বহন করলে জয়েন্টে ব্যথা বাড়া এবং বিশ্রামে কিছুটা কমা',
        'সকালে ঘুম থেকে ওঠার পর ২০–৩০ মিনিট জয়েন্ট শক্ত হয়ে থাকা',
        'জয়েন্ট ভাঁজ-সোজা করার সময় কড়মড় শব্দ ও নড়াচড়ার পরিসর কমে যাওয়া',
      ],
      en: [
        'Activity-related aching in weight-bearing joints that improves with rest',
        'Brief morning stiffness typically lasting under 30 minutes',
        'Grating sensation (crepitus) and gradual loss of full joint motion',
      ],
    },
    possibleCauses: {
      bn: [
        'বয়স বৃদ্ধি এবং দীর্ঘদিন ধরে জয়েন্টের ওপর পড়া চাপ',
        'অতিরিক্ত শারীরিক ওজন, যা হাঁটু ও নিতম্বের ওপর বাড়তি ভার সৃষ্টি করে',
        'আগে হওয়া লিগামেন্ট বা মেনিস্কাসের আঘাত এবং জয়েন্টের গঠনগত কারণ',
      ],
      en: [
        'Age-related cartilage changes combined with cumulative joint load',
        'Elevated body weight increasing mechanical stress on knees and hips',
        'Prior ligament/meniscal trauma or joint alignment factors',
      ],
    },
    diagnosis: {
      bn: 'সরাসরি শারীরিক পরীক্ষার পাশাপাশি আমি দাঁড়ানো অবস্থায় (weight-bearing) এক্স-রে করে জয়েন্টের ফাঁকা জায়গা ও হাড়ের অবস্থা নির্ণয় করি।',
      en: 'Along with a hands-on joint exam, I review standing weight-bearing X-rays to assess joint-space narrowing and bone changes.',
    },
    treatmentApproaches: {
      bn: [
        'জয়েন্টের ওপর চাপ কমাতে আমি ওজন নিয়ন্ত্রণ ও জয়েন্ট-বান্ধব ব্যায়ামের (সাঁতার, সাইক্লিং ও পেশী শক্তিশালী করা) পরামর্শ দিই।',
        'দৈনন্দিন ব্যথা সহনীয় রাখতে আমি প্রয়োজনীয় ওষুধ, মলম এবং আরামদায়ক জুতা বা সাপোর্ট ব্রেস ব্যবহারের নির্দেশনা দিই।',
        'অবস্থার তীব্রতা অনুযায়ী ইনজেকশন অথবা একদম শেষ পর্যায়ে জয়েন্ট রিপ্লেসমেন্ট নিয়ে আমি খোলামেলা আলোচনা করি।',
      ],
      en: [
        'I advise patients on weight pacing and low-impact strengthening exercises to offload the joint.',
        'To ease everyday discomfort, I recommend appropriate symptom relief alongside supportive footwear or bracing.',
        'In advanced stages, I discuss joint injections or replacement options openly so you can weigh every choice.',
      ],
    },
    whenToConsult: {
      bn: [
        'দৈনন্দিন হাঁটা, নামাজ পড়া বা সিঁড়ি ব্যবহার করা কষ্টকর হয়ে পড়লে',
        'বিশ্রামেও ব্যথা থাকলে বা জয়েন্টের আকৃতি বাঁকা হতে শুরু করলে',
      ],
      en: [
        'Joint pain significantly limiting walking distance or daily independence',
        'Pain at rest, persistent swelling, or visible joint alignment change',
      ],
    },
  },
  {
    id: '11',
    slug: 'fracture-management',
    orderNumber: '11',
    group: 'general',
    iconName: 'Bone',
    imageKey: 'clinic',
    title: {
      bn: 'হাড় ভাঙা (ফ্র্যাকচার) চিকিৎসা',
      en: 'Fracture Management',
    },
    shortSummary: {
      bn: 'হাড় ভাঙা বা চিড়, প্লাস্টার-পরবর্তী যত্ন এবং জয়েন্ট শক্ত হওয়া প্রতিরোধে আমি নিয়মিত ফলো-আপ ও পুনর্বাসন নির্দেশনা প্রদান করি।',
      en: 'I evaluate bone fractures, guide appropriate immobilization and union monitoring, and support post-cast rehabilitation.',
    },
    whatIsIt: {
      bn: 'পড়ে যাওয়া, সড়ক দুর্ঘটনা বা খেলার মাঠে আঘাতের ফলে হাড় সামান্য চিড় (হেয়ারলাইন ক্র্যাক) থেকে শুরু করে সম্পূর্ণ ভেঙে যেতে পারে। হাড় সঠিকভাবে জোড়া লাগানো এবং প্লাস্টার খোলার পর জয়েন্টের স্বাভাবিক নড়াচড়া ফিরিয়ে আনা অত্যন্ত জরুরি।',
      en: 'Fractures range from stable hairline cracks to displaced bone breaks resulting from falls, sports, or road accidents. Proper alignment, appropriate immobilization, and structured rehabilitation after healing help prevent lasting stiffness.',
    },
    commonSymptoms: {
      bn: [
        'আঘাতের সাথে সাথে তীব্র ব্যথা এবং হাত বা পা নাড়াতে বা ভর দিতে না পারা',
        'দ্রুত ফুলে ওঠা, রক্ত জমাট বাঁধা দাগ বা অঙ্গের স্বাভাবিক আকৃতি বেঁকে যাওয়া',
      ],
      en: [
        'Immediate localized pain and inability to bear weight or move the limb',
        'Rapid swelling, bruising, or visible limb deformity',
      ],
    },
    possibleCauses: {
      bn: [
        'হঠাৎ পড়ে যাওয়া, খেলাধুলা বা সড়ক দুর্ঘটনায় সরাসরি আঘাত',
        'হাড় ক্ষয় (অস্টিওপোরোসিস), যার কারণে সামান্য আঘাতেও হাড় ভাঙতে পারে',
        'অতিরিক্ত দৌড়ানো বা চাপ থেকে হওয়া স্ট্রেস ফ্র্যাকচার',
      ],
      en: [
        'Falls, sports collisions, or road traffic accidents',
        'Low bone density (osteoporosis) leading to fragility fractures',
        'Repetitive impact causing stress fractures',
      ],
    },
    diagnosis: {
      bn: 'একাধিক দিক থেকে এক্স-রে করে আমি হাড়ের অবস্থান ও ভাঙনের ধরন নির্ণয় করি; জয়েন্টের ভেতরের জটিল ভাঙন বুঝতে প্রয়োজনে সিটি স্ক্যান করার পরামর্শ দিই।',
      en: 'I review multi-view X-rays to assess fracture alignment and stability, advising a CT scan when complex joint-surface fractures require clearer mapping.',
    },
    treatmentApproaches: {
      bn: [
        'সরে না যাওয়া হাড় ভাঙায় আমি স্ল্যাব, প্লাস্টার কাস্ট বা ফাংশনাল ব্রেস ব্যবহারের নির্দেশনা দিই।',
        'হাড় সরে গেলে ক্লোজড রিডাকশন অথবা প্রয়োজন অনুযায়ী সার্জিক্যাল ফিক্সেশনের বিষয়ে আমি রোগী ও পরিবারকে পরামর্শ দিই।',
        'নির্দিষ্ট সময় পরপর এক্স-রে ফলো-আপ করি এবং প্লাস্টার খোলার পর জয়েন্ট সচল করতে ফিজিওথেরাপির নির্দেশনা দিই।',
      ],
      en: [
        'For stable, well-aligned fractures, I guide appropriate casting, splinting, or functional bracing.',
        'When alignment needs correction or stabilization, I discuss closed reduction or surgical fixation options clearly.',
        'I monitor healing with serial X-rays and guide physiotherapy once immobilization ends to prevent stiffness.',
      ],
    },
    whenToConsult: {
      bn: [
        'আঘাতের পর হাড় ভাঙার সন্দেহ হলে দেরি না করে দ্রুত পরীক্ষা করান',
        'প্লাস্টার করা হাত বা পা বেশি চেপে ধরা মনে হলে, আঙুল নীল হলে বা অবশ লাগলে জরুরি চিকিৎসক দেখান',
      ],
      en: [
        'Prompt evaluation immediately after any suspected fracture or deformity',
        'Urgent review if a cast feels overly tight or causes numbness, tingling, or color change in fingers or toes',
      ],
    },
  },
  {
    id: '12',
    slug: 'ankle-sprain-foot-injuries',
    orderNumber: '12',
    group: 'general',
    iconName: 'Move',
    imageKey: 'ankleCare',
    title: {
      bn: 'গোড়ালি মচকানো ও পায়ের আঘাত',
      en: 'Ankle Sprain & Foot Injuries',
    },
    shortSummary: {
      bn: 'গোড়ালি মচকানো, বারবার পা উল্টে যাওয়া ও পায়ের তলার ব্যথার কারণ পরীক্ষা করে আমি চিকিৎসা ও ভারসাম্য পুনর্বাসনের নির্দেশনা দিই।',
      en: 'I screen ankle and foot injuries for fractures or ligament tears and guide structured balance and strength recovery.',
    },
    whatIsIt: {
      bn: 'অসমতল রাস্তায় হাঁটা, সিঁড়ি থেকে পা ফসকে যাওয়া বা খেলার সময় গোড়ালি হঠাৎ ঘুরে গেলে এর লিগামেন্ট টান খায় বা ছিঁড়ে যায়। ঠিকমতো পুনর্বাসন না হলে গোড়ালি স্থায়ীভাবে দুর্বল হয়ে বারবার মচকে যেতে পারে।',
      en: 'Ankle sprains occur when the foot twists unexpectedly, stretching or tearing the stabilizing ligaments around the ankle. Without proper rehabilitation, chronic ankle instability or lingering pain may develop.',
    },
    commonSymptoms: {
      bn: [
        'পা মচকানোর পর গোড়ালির পাশে দ্রুত ফোলা, ব্যথা ও কালশিটে দাগ',
        'পায়ে ভর দিয়ে হাঁটতে কষ্ট হওয়া',
        'আগের মচকানোর পর থেকে বারবার গোড়ালি উল্টে যাওয়ার ভয় বা দুর্বলতা',
      ],
      en: [
        'Swelling, bruising, and tenderness along the outer or inner ankle',
        'Pain when bearing weight or walking on uneven surfaces',
        'Recurrent sensation of ankle instability after previous sprains',
      ],
    },
    possibleCauses: {
      bn: [
        'ভাঙা বা উঁচু-নিচু রাস্তায় পা পড়ে গোড়ালি মোচড় খাওয়া',
        'খেলাধুলায় লাফিয়ে নামার সময় ভুল পদক্ষেপ',
        'প্লান্টার ফ্যাসাইটিস (পায়ের তলার ব্যথা) বা একিলিস টেন্ডনের অতিরিক্ত চাপ',
      ],
      en: [
        'Stepping on uneven ground or missing a step',
        'Awkward landings during court or field sports',
        'Overuse foot conditions such as plantar fasciitis or Achilles tendinopathy',
      ],
    },
    diagnosis: {
      bn: 'শারীরিক পরীক্ষার (অটোয়া অ্যাঙ্কেল নিয়মসহ) মাধ্যমে আমি হাড় ভাঙার ঝুঁকি যাচাই করি এবং হাড়ের গাঁটে ব্যথা থাকলে এক্স-রে করার পরামর্শ দিই।',
      en: 'Using clinical checks including the Ottawa Ankle criteria, I distinguish sprains from fractures and order X-rays when bone tenderness is present.',
    },
    treatmentApproaches: {
      bn: [
        'প্রাথমিক পর্যায়ে ফোলা কমাতে আমি বিশ্রাম, বরফ সেঁক, হালকা ব্যান্ডেজ ও পা উঁচু রাখার সঠিক নিয়ম বুঝিয়ে দিই।',
        'ফোলা কমার পর গোড়ালির ভারসাম্য ও শক্তি ফিরিয়ে আনতে আমি নির্দিষ্ট পুনর্বাসন ব্যায়ামের নির্দেশনা দিই।',
        'পুনরায় পা মচকানো রোধে আমি প্রয়োজন অনুযায়ী অ্যাঙ্কেল ব্রেস ও আরামদায়ক জুতা নির্বাচনের পরামর্শ দিই।',
      ],
      en: [
        'Early on, I advise swelling control, relative rest, and safe progression back to weight-bearing.',
        'Once pain settles, I recommend targeted balance and ankle-strengthening exercises.',
        'I also advise on supportive bracing and footwear to help prevent repeat sprains.',
      ],
    },
    whenToConsult: {
      bn: [
        'আঘাতের পর চার কদমও পায়ে ভর দিয়ে হাঁটতে না পারলে',
        'কয়েক সপ্তাহ পরও গোড়ালি ফুলে থাকলে বা হাঁটার সময় পা উল্টে গেলে',
      ],
      en: [
        'Inability to take four steps comfortably immediately after the injury',
        'Persistent swelling, catching, or repeated giving way weeks later',
      ],
    },
  },
  {
    id: '13',
    slug: 'joint-pain-musculoskeletal',
    orderNumber: '13',
    group: 'spine',
    iconName: 'HeartPulse',
    imageKey: 'clinic',
    title: {
      bn: 'জয়েন্ট ও মাংসপেশী-হাড়ের ব্যথা',
      en: 'Joint Pain & Musculoskeletal Conditions',
    },
    shortSummary: {
      bn: 'কনুই, কব্জি, নিতম্ব ও পেশী-টেন্ডনের দীর্ঘমেয়াদি ব্যথার কারণ নির্ণয় করে আমি সমন্বিত ব্যথা ব্যবস্থাপনার পরামর্শ প্রদান করি।',
      en: 'I evaluate tendonitis, bursitis, repetitive strain, and peripheral joint pain to provide coordinated pain management.',
    },
    whatIsIt: {
      bn: 'শরীরের বিভিন্ন জয়েন্ট, টেন্ডন, বার্সা বা পেশীতে প্রদাহ কিংবা অতিরিক্ত ব্যবহারের কারণে ব্যথা হতে পারে—যেমন টেনিস এলবো, কব্জির টেন্ডন ব্যথা (ডি কোয়ারভেইন), হিপ বার্সাইটিস কিংবা গাউট (ইউরিক অ্যাসিডের ব্যথা)।',
      en: 'Musculoskeletal pain involves tendons, bursae, muscles, and peripheral joints—including conditions such as tennis elbow, wrist tendinitis, hip bursitis, and metabolic or inflammatory joint irritation.',
    },
    commonSymptoms: {
      bn: [
        'কনুই, কব্জি, আঙুল বা নিতম্বে ব্যথা ও চাপ দিলে সংবেদনশীলতা',
        'সকালে ঘুম থেকে ওঠার পর বা কাজ শেষে জয়েন্ট শক্ত হয়ে আসা',
        'জয়েন্টে হালকা ফোলা বা হাতের ধরার শক্তি কমে যাওয়া',
      ],
      en: [
        'Localized soreness in the elbow, wrist, hip, or peripheral joints',
        'Morning stiffness or aching after repetitive daily activities',
        'Reduced grip strength or mild localized swelling',
      ],
    },
    possibleCauses: {
      bn: [
        'গৃহস্থালি কাজ, টাইপিং বা পেশাগত কারণে একই ধরনের হাত-পায়ের কাজ বারবার করা',
        'প্রদাহজনিত বাত বা রক্তে ইউরিক অ্যাসিড বেড়ে যাওয়া',
        'পেশীর দুর্বলতা কিংবা ভিটামিন ডি ও পুষ্টিজনিত ঘাটতি',
      ],
      en: [
        'Repetitive manual tasks, typing, or occupational overuse',
        'Inflammatory or metabolic joint conditions',
        'Muscle deconditioning or nutritional deficiencies such as low vitamin D',
      ],
    },
    diagnosis: {
      bn: 'রোগের বিস্তারিত ইতিহাস ও জয়েন্ট পরীক্ষার মাধ্যমে আমি ব্যথার উৎস চিহ্নিত করি এবং প্রয়োজনে রক্ত পরীক্ষা, এক্স-রে অথবা মাস্কুলোস্কেলেটাল আল্ট্রাসাউন্ড করার পরামর্শ দিই।',
      en: 'Through a focused history and physical localization, I identify the affected tissue and supplement with blood tests, X-ray, or ultrasound only when warranted.',
    },
    treatmentApproaches: {
      bn: [
        'ব্যথার মূল কারণ শনাক্ত করে আমি নিরাপদ ওষুধ ও লক্ষ্যভিত্তিক ফিজিওথেরাপির নির্দেশনা দিই।',
        'পেশাগত চাপ কমাতে কাজের ভঙ্গি পরিবর্তন ও প্রয়োজনে সাপোর্টিভ স্প্লিন্ট ব্যবহারের পরামর্শ দিই।',
        'দীর্ঘমেয়াদি ব্যথা নিয়ন্ত্রণ করে দৈনন্দিন কর্মক্ষমতা বাড়াতে আমি বহুমাত্রিক পেইন ম্যানেজমেন্ট পরিকল্পনা সাজিয়ে দিই।',
      ],
      en: [
        'Once the underlying cause is clear, I combine appropriate medication with targeted physiotherapy.',
        'I suggest practical ergonomic adjustments, selective splinting, and guided stretching.',
        'For chronic symptoms, I focus on multimodal pain management aimed at restoring daily comfort.',
      ],
    },
    whenToConsult: {
      bn: [
        'একাধিক জয়েন্ট ফুলে গরম হয়ে উঠলে অথবা এক থেকে দুই সপ্তাহের বেশি ব্যথা থাকলে',
        'হাতের কাজে শক্তি কমে গেলে বা দৈনন্দিন কাজকর্ম ব্যাহত হলে',
      ],
      en: [
        'Warm, swollen joints or pain lasting longer than one to two weeks',
        'Noticeable loss of grip strength or restriction in daily tasks',
      ],
    },
  },
  {
    id: '14',
    slug: 'general-orthopedic-problems',
    orderNumber: '14',
    group: 'general',
    iconName: 'Stethoscope',
    imageKey: 'clinic',
    title: {
      bn: 'সাধারণ অর্থোপেডিক সমস্যা',
      en: 'General Orthopedic Conditions',
    },
    shortSummary: {
      bn: 'ট্রিগার ফিঙ্গার, গ্যাংলিয়ন সিস্ট, পায়ের তলার ব্যথা ও বয়সভিত্তিক হাড়ের স্বাস্থ্য পরীক্ষা করে আমি প্রয়োজনীয় চিকিৎসা পরামর্শ দিই।',
      en: 'I evaluate everyday orthopedic concerns—including trigger finger, heel pain, and bone health screening—and guide appropriate care.',
    },
    whatIsIt: {
      bn: 'দৈনন্দিন জীবনে হাড়, হাত-পা ও নরম টিস্যুর বেশ কিছু সাধারণ অর্থোপেডিক সমস্যা দেখা যায়—যেমন আঙুল আটকে যাওয়া (ট্রিগার ফিঙ্গার), কব্জিতে ফোলা (গ্যাংলিয়ন সিস্ট), গোড়ালি বা পায়ের তলার ব্যথা এবং বয়সজনিত হাড় ক্ষয় (অস্টিওপোরোসিস)।',
      en: 'General orthopedics addresses common everyday concerns affecting bones, hands, feet, and posture—including trigger finger, ganglion cysts, heel pain, and osteoporosis screening.',
    },
    commonSymptoms: {
      bn: [
        'আঙুল ভাঁজ করলে আটকে যাওয়া বা খোলার সময় শব্দ হওয়া',
        'কব্জি বা পায়ের পিঠের দিকে ছোট ব্যথাহীন বা হালকা ব্যথাসহ ফোলা',
        'শরীরে সাধারণ ব্যথা অথবা সামান্য আঘাতে হাড় ভেঙে যাওয়ার প্রবণতা',
      ],
      en: [
        'Catching or snapping of a finger when bending or straightening',
        'Small localized swelling near the wrist or dorsal foot tendons',
        'Generalized bone ache or fragility concerns in older adults',
      ],
    },
    possibleCauses: {
      bn: [
        'টেন্ডনের আবরণে প্রদাহ বা জয়েন্টের তরল জমে ছোট সিস্ট হওয়া',
        'বয়স ও হরমোনজনিত পরিবর্তনে হাড়ের ঘনত্ব কমে যাওয়া',
        'শক্ত মেঝেতে দীর্ঘক্ষণ দাঁড়ানো বা অনুপযুক্ত জুতার চাপ',
      ],
      en: [
        'Tendon sheath thickening or localized joint-fluid cysts',
        'Age- or hormone-related loss of bone mineral density',
        'Prolonged standing on hard surfaces or unsupportive footwear',
      ],
    },
    diagnosis: {
      bn: 'সরাসরি শারীরিক পরীক্ষার মাধ্যমে আমি সমস্যাটি যাচাই করি এবং প্রয়োজন অনুযায়ী এক্স-রে, বিএমডি/ডেক্সা (BMD / DEXA) স্ক্যান বা আল্ট্রাসাউন্ড করার পরামর্শ দিই।',
      en: 'I assess these concerns directly in clinic and recommend X-rays, bone mineral density (DEXA) scans, or ultrasound only when clinically helpful.',
    },
    treatmentApproaches: {
      bn: [
        'ক্ষতিকর নয় এমন সমস্যায় আমি রোগীকে আশ্বস্ত করি এবং জুতা বা কাজের ভঙ্গি সংশোধন ও হালকা স্ট্রেচিংয়ের পরামর্শ দিই।',
        'প্রয়োজন অনুযায়ী স্প্লিন্ট, হাড়ের ঘনত্ব বাড়ানোর চিকিৎসা ও পুষ্টি পরামর্শ প্রদান করি।',
        'উপসর্গ তীব্র হলে নিরাপদ আউটডোর প্রসিডিউর সম্পর্কে রোগীর সাথে বিস্তারিত আলোচনা করি।',
      ],
      en: [
        'For benign everyday findings, I provide clear reassurance alongside footwear, ergonomic, and stretching advice.',
        'When needed, I prescribe splinting, bone-health optimization, and targeted symptom relief.',
        'If symptoms remain troublesome, I discuss minor outpatient procedures openly.',
      ],
    },
    whenToConsult: {
      bn: [
        'হাত বা পায়ের কোনো ফোলা ক্রমশ বড় হতে থাকলে, ঝিনঝিন ভাব বা ব্যথা করলে',
        '৫০ বছর বা তার বেশি বয়সে হাড়ের স্বাস্থ্য পরীক্ষা ও ব্যথা মূল্যায়নের জন্য',
      ],
      en: [
        'Any soft-tissue lump that enlarges, causes tingling, or restricts motion',
        'Preventive bone health assessment or persistent aches in older adults',
      ],
    },
  },
];
