/**
 * SebaProttoy — Sample/Demo Data & Unified Controller
 * Pure client-side interactive prototype (no backend, database, or external API calls).
 */

((ns) => {
  const {
    toBanglaDigits,
    filterHealthcareItems,
    filterCostEntries,
    analyzeBillItems,
    buildVisitPreparation,
    buildAfterVisitSummary,
    toggleInterestState,
    toggleThemeMode,
    generateBondhuReply,
    filterFollowUps,
    toggleFollowUpById,
    getPendingFollowUpCount,
    addDemoFollowUp,
    filterRecordsByCategory,
    addDemoMedicalRecord,
    getBanglaTodayLabel,
    validateSignUpInput,
    authenticateDemoUser,
    filterEmergencyHospitals,
    getUnreadCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    upsertAiChatSession,
  } = ns.logic;

  const {
    renderSearchResultsHtml,
    renderCostComparisonHtml,
    renderBillAnalysisHtml,
    renderVisitPrepOutputHtml,
    renderAfterVisitOutputHtml,
    renderBondhuThreadHtml,
    renderBondhuHistoryHtml,
    renderFollowUpListHtml,
    renderRecordsListHtml,
    renderLockerCardsHtml,
    renderEmergencyHospitalsHtml,
    renderNotificationsHtml,
    renderFeatureModalBodyHtml,
    renderAddReminderModalBodyHtml,
    renderAddRecordModalBodyHtml,
    renderLoginModalBodyHtml,
    renderSignUpModalBodyHtml,
    escapeHtml,
    formatBrandText,
  } = ns.components;

const VIEW_META = {
  dashboard: {
    breadcrumb: 'SebaProttoy · মূল ড্যাশবোর্ড',
    title: 'স্বাস্থ্যসেবা ড্যাশবোর্ড',
  },
  bondhu: {
    breadcrumb: 'স্মার্ট টুলস · SebaProttoy Ai',
    title: 'SebaProttoy Ai সহকারী',
  },
  cost: {
    breadcrumb: 'ওয়ার্কস্পেস · খরচ তুলনা',
    title: 'চিকিৎসার খরচ খুঁজুন',
  },
  bill: {
    breadcrumb: 'ওয়ার্কস্পেস · বিল পরীক্ষা',
    title: 'হাসপাতালের বিল পরীক্ষা',
  },
  visit: {
    breadcrumb: 'ওয়ার্কস্পেস · ভিজিট সহকারী',
    title: 'ডাক্তার ভিজিট সহকারী',
  },
  files: {
    breadcrumb: 'ওয়ার্কস্পেস · মেডিকেল লকার',
    title: 'আমার মেডিকেল ফাইল',
  },
  followup: {
    breadcrumb: 'ওয়ার্কস্পেস · সময়সূচি',
    title: 'ফলো-আপ ও রিমাইন্ডার',
  },
  emergency: {
    breadcrumb: 'ওয়ার্কস্পেস · জরুরি সেবা',
    title: 'জরুরি হাসপাতাল সহায়তা',
  },
  network: {
    breadcrumb: 'ভবিষ্যৎ সেবা',
    title: 'বিশেষজ্ঞ ডাক্তার নেটওয়ার্ক ও পরামর্শ',
  },
};

const BONDHU_KNOWLEDGE = [
  {
    topic: 'report',
    title: 'সংরক্ষিত মেডিকেল রিপোর্ট বিশ্লেষণ',
    keywords: ['হিমোগ্লোবিন', 'রিপোর্ট', 'সিবিসি', 'রক্ত', 'report', 'hemoglobin'],
    answer:
      'আপনার সংরক্ষিত “সিবিসি (CBC) রক্ত পরীক্ষার রিপোর্ট (নমুনা)” অনুযায়ী হিমোগ্লোবিনের মান ছিল ১৩.৮ g/dL। রিপোর্টে উল্লিখিত তথ্যের বাইরে বাড়তি কোনো অনুমান যোগ করা হয়নি।',
    bullets: [
      'তারিখ: ১৮ নভেম্বর ২০২৬ (নমুনা রিপোর্ট)',
      'ব্যক্তিগত অ্যালার্জি নোট: পেনিসিলিন গ্রুপের ওষুধে অ্যালার্জি',
    ],
    sourceLabel: 'সোর্স: আমার মেডিকেল ফাইল · ১৮ নভেম্বর ২০২৬ (নমুনা)',
    actionView: 'files',
    actionLabel: 'মেডিকেল ফাইল খুলুন',
  },
  {
    topic: 'bill',
    title: 'হাসপাতালের বিল ও চার্জ পর্যালোচনা',
    keywords: ['বিল', 'টাকা', 'চার্জ', 'হিসাব', 'bill', 'overcharge'],
    answer:
      'নমুনা হাসপাতাল বিল #১ পর্যালোচনায় দেখা গেছে, ২টি সিবিসি পরীক্ষার একক মূল্য ৳ ৪৫০ হিসেবে মোট ৳ ৯০০ হওয়ার কথা থাকলেও বিলে ৳ ১,২০০ ধরা হয়েছে (+৳ ৩০০ পার্থক্য)।',
    bullets: [
      'বিলে উল্লিখিত মোট: ৳ ২,১৫০ · পুনঃহিসাবকৃত মোট: ৳ ১,৮৫০',
      'নিজে বিল আপলোড বা ক্যামেরায় ছবি তুলে পরীক্ষা করতে পারেন।',
    ],
    sourceLabel: 'সোর্স: বিল পরীক্ষা মডিউল (নমুনা হিসাব)',
    actionView: 'bill',
    actionLabel: 'বিল পরীক্ষা পৃষ্ঠায় যান',
  },
  {
    topic: 'visit',
    title: 'ডাক্তার ভিজিট প্রস্তুতি ও প্রশ্নাবলি',
    keywords: ['ডাক্তার', 'ভিজিট', 'জ্বর', 'কাশি', 'মাথাব্যথা', 'প্রশ্ন', 'doctor', 'visit'],
    answer:
      'ডাক্তার দেখানোর আগে আপনার লক্ষণগুলো (কতদিন ধরে, কখন বাড়ে, চলমান ওষুধ ও অ্যালার্জি) সংক্ষেপে সাজিয়ে নিন। নিচে ডাক্তারকে করার জন্য তিনটি জরুরি প্রশ্ন দেওয়া হলো:',
    bullets: [
      'এই উপসর্গের কারণ বুঝতে কোনো রক্ত বা ইমেজিং পরীক্ষা প্রয়োজন কি?',
      'ওষুধ খাওয়ার কতদিন পর উন্নতি না হলে আবার দেখাবো?',
      'কোন সতর্কতামূলক লক্ষণ দেখা দিলে দ্রুত জরুরি বিভাগে যেতে হবে?',
    ],
    sourceLabel: 'সোর্স: ডাক্তার ভিজিট সহকারী (প্রস্তুতি নির্দেশিকা)',
    actionView: 'visit',
    actionLabel: 'ভিজিট সহকারী ব্যবহার করুন',
  },
  {
    topic: 'cost',
    title: 'পরীক্ষা ও চিকিৎসার আনুমানিক খরচ',
    keywords: ['খরচ', 'দাম', 'কত', 'সার্জারি', 'এক্স-রে', 'cost', 'price'],
    answer:
      'ঢাকায় নমুনা জরিপ অনুযায়ী সিবিসি রক্ত পরীক্ষার আনুমানিক খরচ ৳ ৪৫০ – ৳ ৫৫০ এবং বুক এক্স-রে প্রায় ৳ ৬০০ (নমুনা)। সার্জারির ক্ষেত্রে নির্দিষ্ট মূল্যের বদলে সম্ভাব্য পরিসীমা দেখানো হয়।',
    bullets: [
      'খরচের সাথে অন্তর্ভুক্ত ও বাদ পড়া সেবা আগে থেকেই দেখে নেওয়া যায়।',
      'জেলা অনুযায়ী বিভিন্ন কেন্দ্রের তালিকা তুলনা করতে পারবেন।',
    ],
    sourceLabel: 'সোর্স: চিকিৎসার খরচ খুঁজুন (নমুনা জরিপ)',
    actionView: 'cost',
    actionLabel: 'খরচ তুলনা দেখুন',
  },
  {
    topic: 'general',
    title: 'স্বাস্থ্যসেবা নির্দেশনা ও ফলো-আপ সহায়তা',
    keywords: ['প্রেসক্রিপশন', 'ওষুধ', 'ফলো', 'জরুরি', 'অ্যালার্জি', 'prescription'],
    answer:
      'আপনার সর্বশেষ নমুনা প্রেসক্রিপশনে (১২ নভেম্বর ২০২৬) বিশ্রাম, পর্যাপ্ত পানি পান এবং ৭ দিন পর প্রয়োজনে ফলো-আপের নির্দেশনা রয়েছে। Bondhu সরাসরি কোনো রোগ নির্ণয় বা ওষুধ নির্ধারণ করে না—চিকিৎসকের পরামর্শই চূড়ান্ত।',
    bullets: [
      'জরুরি প্রয়োজনে জাতীয় হেল্পলাইন: ৯৯৯ · স্বাস্থ্য বাতায়ন: ১৬২৬৩',
      'ফলো-আপ ভুলে না যেতে রিমাইন্ডার চালু রাখতে পারেন।',
    ],
    sourceLabel: 'সোর্স: ব্যক্তিগত স্বাস্থ্য রেকর্ড ও নির্দেশিকা',
    actionView: 'followup',
    actionLabel: 'ফলো-আপ সময়সূচি দেখুন',
  },
];

const INITIAL_BONDHU_MESSAGES = [
  {
    id: 'b-init-1',
    sender: 'assistant',
    title: 'স্বাগতম রাহুল ভাই! আমি SebaProttoy Ai',
    body: 'আপনার মেডিকেল রিপোর্ট ব্যাখ্যা, হাসপাতালের বিল যাচাই, ডাক্তার ভিজিটের প্রশ্ন সাজানো এবং পরীক্ষার খরচ সম্পর্কে বাংলায় জানতে নিচের কুইক বাটন চাপুন অথবা লিখে/মাইক্রোফোনে বলুন।',
    bullets: [
      'কোনো রোগ নির্ণয় বা প্রেসক্রিপশন তৈরি করা হয় না; কেবল তথ্য বুঝতে সহায়তা করা হয়।',
    ],
    sourceLabel: 'SebaProttoy Ai · নমুনা তথ্যভিত্তিক',
  },
];

const DEMO_SEARCH_ITEMS = [
  {
    id: 'search-thyroid',
    targetView: 'cost',
    serviceId: 'thyroid',
    title: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4) — সরকারি ও বেসরকারি খরচ',
    category: 'রক্ত ও ল্যাব পরীক্ষা (নমুনা)',
    summary: 'সরকারি ও বেসরকারি হাসপাতালের থাইরয়েড হরমোন পরীক্ষার তুলনা',
    demoEstimate: '৳ ৬০০ – ৳ ৪,৪০০ (নমুনা)',
    keywords: ['থাইরয়েড', 'thyroid', 'tsh', 'ft3', 'ft4', 'হরমোন', 'রক্ত', 'রক্ত পরীক্ষা'],
  },
  {
    id: 'search-cbc',
    targetView: 'cost',
    serviceId: 'cbc',
    title: 'সিবিসি (CBC) রক্ত পরীক্ষা — খরচ তুলনা',
    category: 'ডায়াগনস্টিক পরীক্ষা (নমুনা)',
    summary: 'রক্ত কণিকা পরীক্ষার নমুনা খরচের পরিসীমা দেখুন',
    demoEstimate: '৳ ১০০ – ৳ ৫৫০ (নমুনা)',
    keywords: ['রক্ত', 'রক্ত পরীক্ষা', 'cbc', 'blood', 'সিবিসি', 'খরচ'],
  },
  {
    id: 'search-lipid',
    targetView: 'cost',
    serviceId: 'lipid',
    title: 'লিপিড প্রোফাইল পরীক্ষা — খরচ তুলনা',
    category: 'ডায়াগনস্টিক পরীক্ষা (নমুনা)',
    summary: 'কোলেস্টেরল যাচাই পরীক্ষার নমুনা খরচ',
    demoEstimate: '৳ ৩৫০ – ৳ ১,৪০০ (নমুনা)',
    keywords: ['লিপিড', 'কোলেস্টেরল', 'lipid', 'cholesterol', 'রক্ত', 'রক্ত পরীক্ষা', 'খরচ'],
  },
  {
    id: 'search-xray',
    targetView: 'cost',
    serviceId: 'xray',
    title: 'বুক এক্স-রে (Chest X-Ray) — খরচ তুলনা',
    category: 'ইমেজিং (নমুনা)',
    summary: 'ডিজিটাল এক্স-রে পরীক্ষার নমুনা কাঠামো',
    demoEstimate: '৳ ১৫০ – ৳ ৮৫০ (নমুনা)',
    keywords: ['এক্স-রে', 'x-ray', 'xray', 'বুক', 'chest'],
  },
  {
    id: 'search-surgery',
    targetView: 'cost',
    serviceId: 'appendectomy',
    title: 'অ্যাপেনডিক্টমি সার্জারি — সম্ভাব্য পরিসীমা',
    category: 'সার্জারি (সম্ভাব্য পরিসীমা)',
    summary: 'সার্জারির ক্ষেত্রে গ্যারান্টি নয়, সম্ভাব্য পরিসীমা দেখুন',
    demoEstimate: '৳ ২২,০০০ – ৳ ৪৫,০০০ (নমুনা)',
    keywords: ['সার্জারি', 'অপারেশন', 'surgery', 'appendectomy', 'অ্যাপেনডিক্স'],
  },
  {
    id: 'search-bill',
    targetView: 'bill',
    title: 'হাসপাতালের বিল ও হিসাব পরীক্ষা',
    category: 'বিল পরীক্ষা',
    summary: 'ছবি/ফাইল আপলোড বা নমুনা বিলের হিসাব যাচাই',
    demoEstimate: 'বিল বিশ্লেষণ',
    keywords: ['বিল', 'বিল পরীক্ষা', 'bill', 'খরচ হিসাব', 'চার্জ'],
  },
  {
    id: 'search-bondhu',
    targetView: 'bondhu',
    title: 'SebaProttoy Ai — রিপোর্ট ও স্বাস্থ্য সহায়তা',
    category: 'স্মার্ট টুলস',
    summary: 'রিপোর্ট, বিল, খরচ বা ভিজিট প্রস্তুতি নিয়ে বাংলায় সহায়তা',
    demoEstimate: 'AI সহকারী',
    keywords: ['sebaprottoy', 'sebaprottoy ai', 'ai', 'bondhu', 'প্রশ্ন', 'রিপোর্ট', 'ডাক্তার'],
  },
  {
    id: 'search-emergency',
    targetView: 'emergency',
    title: 'জরুরি হাসপাতাল ডিরেক্টরি ও হেল্পলাইন (৯৯৯)',
    category: 'জরুরি সেবা',
    summary: 'জেলা অনুযায়ী জরুরি যোগাযোগ ও ২৪/৭ সেবা তথ্য',
    demoEstimate: '৯৯৯ / ১৬২৬৩',
    keywords: ['জরুরি', 'হাসপাতাল', 'অ্যাম্বুলেন্স', 'emergency', 'hospital', '999'],
  },
];

const COST_SERVICE_META = {
  all: {
    title: 'সকল পরীক্ষা ও সার্জারি — সরকারি বনাম বেসরকারি তুলনা',
    categoryLabel: 'রক্ত, ইমেজিং ও সার্জারি (নমুনা)',
    included: 'নির্বাচিত পরীক্ষা/চিকিৎসার মূল রিপোর্ট ও স্ট্যান্ডার্ড প্রসেসিং',
    excluded: 'বহির্বিভাগ ডাক্তার ফি, হোম কালেকশন ও অতিরিক্ত কনসালটেশন',
  },
  thyroid: {
    title: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    categoryLabel: 'রক্ত ও ল্যাব পরীক্ষা',
    included: 'TSH, Free T3 ও Free T4 হরমোন বিশ্লেষণ',
    excluded: 'থাইরয়েড আল্ট্রাসাউন্ড ও ডাক্তার কনসালটেশন ফি',
  },
  cbc: {
    title: 'সিবিসি (CBC) রক্ত পরীক্ষা',
    categoryLabel: 'রক্ত ও ল্যাব পরীক্ষা',
    included: 'রক্ত সংগ্রহ, কম্পিউটারাইজড রিপোর্ট প্রিন্ট ও ডিজিটাল কপি',
    excluded: 'ডাক্তার কনসালটেশন ফি বা হোম কালেকশন চার্জ',
  },
  lipid: {
    title: 'লিপিড প্রোফাইল (Lipid Profile)',
    categoryLabel: 'রক্ত ও ল্যাব পরীক্ষা',
    included: 'কোলেস্টেরল, এইচডিএল, এলডিএল ও ট্রাইগ্লিসারাইড প্যানেল',
    excluded: 'ফাস্টিং গ্লুকোজ ও ডাক্তার ফি',
  },
  xray: {
    title: 'বুক এক্স-রে (Chest X-Ray ডিজিটাল)',
    categoryLabel: 'ইমেজিং পরীক্ষা',
    included: 'ডিজিটাল ফিল্ম ও রেডিওলজিস্ট রিপোর্ট',
    excluded: 'অতিরিক্ত ভিউ বা সিডি কপি',
  },
  appendectomy: {
    title: 'অ্যাপেনডিক্টমি সার্জারি (সম্ভাব্য পরিসীমা)',
    categoryLabel: 'সার্জারি (সম্ভাব্য পরিসীমা)',
    included: 'সার্জন ফি, অপারেশন থিয়েটার চার্জ ও ২ দিনের সাধারণ শয্যা',
    excluded: 'জটিলতা জনিত অতিরিক্ত আইসিইউ, ওষুধ বা বিশেষ পরীক্ষা',
  },
};

const COST_COMPARISON_ENTRIES = [
  // Thyroid Profile — Public (সরকারি)
  {
    id: 'cost-th-pub-1',
    sector: 'public',
    district: 'ঢাকা',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Dhaka Medical College Hospital (নমুনা)',
    address: 'বকশীবাজার, ঢাকা',
    priceDisplay: '৳ ৬০০ – ৳ ৯০০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '০২-৫৫১৬৫০০১',
  },
  {
    id: 'cost-th-pub-2',
    sector: 'public',
    district: 'ঢাকা',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Bangladesh Medical University / PG Hospital (নমুনা)',
    address: 'শাহবাগ, ঢাকা',
    priceDisplay: '৳ ৬৫০ – ৳ ১,০০০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '০২-৫৫১৬৫৭০৮',
  },
  {
    id: 'cost-th-pub-3',
    sector: 'public',
    district: 'ঢাকা',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Shaheed Suhrawardy Medical College Hospital (নমুনা)',
    address: 'শেরেবাংলা নগর, ঢাকা',
    priceDisplay: '৳ ৬০০ – ৳ ৯০০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '০১৭৮৩-০০৬০৬৬',
  },
  {
    id: 'cost-th-pub-4',
    sector: 'public',
    district: 'চট্টগ্রাম',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Chattogram Medical College Hospital (নমুনা)',
    address: 'পাঁচলাইশ, চট্টগ্রাম',
    priceDisplay: '৳ ৫৫০ – ৳ ৮৫০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '০৩১-৬১৯৫৯৭',
  },
  // Thyroid Profile — Private (বেসরকারি)
  {
    id: 'cost-th-prv-1',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Evercare Hospital Dhaka (নমুনা)',
    address: 'বসুন্ধরা আবাসিক এলাকা, ঢাকা',
    priceDisplay: '৳ ৩,১৫০ – ৳ ৪,৪০০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '১০৬৭৮',
  },
  {
    id: 'cost-th-prv-2',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Square Hospitals Ltd. (নমুনা)',
    address: 'পান্থপথ, ঢাকা',
    priceDisplay: '৳ ৩,১৫০ – ৳ ৪,৪০০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '১০৬১৬',
  },
  {
    id: 'cost-th-prv-3',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Popular Diagnostic Centre (নমুনা)',
    address: 'ধানমন্ডি, ঢাকা',
    priceDisplay: '৳ ১,৮০০ – ৳ ২,৬৫০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '১০৬৩৬',
  },
  {
    id: 'cost-th-prv-4',
    sector: 'private',
    district: 'চট্টগ্রাম',
    serviceId: 'thyroid',
    serviceName: 'থাইরয়েড প্রোফাইল (TSH, FT3, FT4)',
    hospitalName: 'Chevron Clinical Laboratory (নমুনা)',
    address: 'ও. আর. নিজাম রোড, চট্টগ্রাম',
    priceDisplay: '৳ ১,৬৫০ – ৳ ২,৪০০',
    priceTypeLabel: 'আনুমানিক মূল্য',
    contact: '০৩১-৬৫৯৩৫০',
  },
  // CBC — Public & Private
  {
    id: 'cost-cbc-pub-1',
    sector: 'public',
    district: 'ঢাকা',
    serviceId: 'cbc',
    serviceName: 'সিবিসি (CBC) রক্ত পরীক্ষা',
    hospitalName: 'ঢাকা মেডিকেল কলেজ হাসপাতাল ল্যাব (নমুনা)',
    address: 'বকশীবাজার, ঢাকা',
    priceDisplay: '৳ ১০০ – ৳ ১৫০',
    priceTypeLabel: 'সরকারি নির্ধারিত ফি',
    contact: '০২-৫৫১৬৫০০১',
  },
  {
    id: 'cost-cbc-pub-2',
    sector: 'public',
    district: 'চট্টগ্রাম',
    serviceId: 'cbc',
    serviceName: 'সিবিসি (CBC) রক্ত পরীক্ষা',
    hospitalName: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (নমুনা)',
    address: 'পাঁচলাইশ, চট্টগ্রাম',
    priceDisplay: '৳ ১০০ – ৳ ১৫০',
    priceTypeLabel: 'সরকারি নির্ধারিত ফি',
    contact: '০৩১-৬১৯৫৯৭',
  },
  {
    id: 'cost-1',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'cbc',
    serviceName: 'সিবিসি (CBC) রক্ত পরীক্ষা',
    hospitalName: 'নমুনা সিটি ডায়াগনস্টিক সেন্টার',
    address: 'ধানমন্ডি, ঢাকা (নমুনা)',
    priceDisplay: '৳ ৪৫০',
    priceTypeLabel: 'নমুনা আনুমানিক মূল্য',
    contact: '০১xxx-xxxxxx',
  },
  {
    id: 'cost-2',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'cbc',
    serviceName: 'সিবিসি (CBC) রক্ত পরীক্ষা',
    hospitalName: 'নমুনা গ্রিন মেডিকেল ল্যাব',
    address: 'উত্তরা, ঢাকা (নমুনা)',
    priceDisplay: '৳ ৫৫০',
    priceTypeLabel: 'নমুনা আনুমানিক মূল্য',
    contact: '০১xxx-xxxxxx',
  },
  {
    id: 'cost-3',
    sector: 'private',
    district: 'চট্টগ্রাম',
    serviceId: 'cbc',
    serviceName: 'সিবিসি (CBC) রক্ত পরীক্ষা',
    hospitalName: 'নমুনা বন্দর হেলথ ডায়াগনস্টিক',
    address: 'জিইসি মোড়, চট্টগ্রাম (নমুনা)',
    priceDisplay: '৳ ৪২০',
    priceTypeLabel: 'নমুনা আনুমানিক মূল্য',
    contact: '০১xxx-xxxxxx',
  },
  // Lipid Profile — Public & Private
  {
    id: 'cost-lip-pub-1',
    sector: 'public',
    district: 'ঢাকা',
    serviceId: 'lipid',
    serviceName: 'লিপিড প্রোফাইল (Lipid Profile)',
    hospitalName: 'জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল (নমুনা)',
    address: 'শেরেবাংলা নগর, ঢাকা',
    priceDisplay: '৳ ৩৫০ – ৳ ৫০০',
    priceTypeLabel: 'আনুমানিক সরকারি ফি',
    contact: '০২-৫৮১৫০৯৩৫',
  },
  {
    id: 'cost-4',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'lipid',
    serviceName: 'লিপিড প্রোফাইল (Lipid Profile)',
    hospitalName: 'নমুনা সিটি ডায়াগনস্টিক সেন্টার',
    address: 'ধানমন্ডি, ঢাকা (নমুনা)',
    priceDisplay: '৳ ১,০০০ – ৳ ১,৪০০',
    priceTypeLabel: 'নমুনা আনুমানিক মূল্য',
    contact: '০১xxx-xxxxxx',
  },
  // Chest X-Ray — Public & Private
  {
    id: 'cost-xray-pub-1',
    sector: 'public',
    district: 'সিলেট',
    serviceId: 'xray',
    serviceName: 'বুক এক্স-রে (Chest X-Ray ডিজিটাল)',
    hospitalName: 'সিলেট এম.এ.জি. ওসমানী মেডিকেল কলেজ হাসপাতাল (নমুনা)',
    address: 'কাজলশাহ, সিলেট',
    priceDisplay: '৳ ১৫০ – ৳ ২৫০',
    priceTypeLabel: 'আনুমানিক সরকারি ফি',
    contact: '০৮২১-৭১৩৬৬৭',
  },
  {
    id: 'cost-5',
    sector: 'private',
    district: 'সিলেট',
    serviceId: 'xray',
    serviceName: 'বুক এক্স-রে (Chest X-Ray ডিজিটাল)',
    hospitalName: 'নমুনা সুরমা মেডিকেল ইমেজিং',
    address: 'জিন্দাবাজার, সিলেট (নমুনা)',
    priceDisplay: '৳ ৬০০ – ৳ ৮৫০',
    priceTypeLabel: 'নমুনা আনুমানিক মূল্য',
    contact: '০১xxx-xxxxxx',
  },
  // Appendectomy Surgery — Public & Private
  {
    id: 'cost-surg-pub-1',
    sector: 'public',
    district: 'ঢাকা',
    serviceId: 'appendectomy',
    serviceName: 'অ্যাপেনডিক্টমি সার্জারি (সম্ভাব্য পরিসীমা)',
    hospitalName: 'শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ হাসপাতাল (নমুনা)',
    address: 'শেরেবাংলা নগর, ঢাকা',
    priceDisplay: '৳ ৪,০০০ – ৳ ৯,০০০',
    priceTypeLabel: 'সম্ভাব্য পরিসীমা (ওষুধ ছাড়া)',
    contact: '০১৭৮৩-০০৬০৬৬',
  },
  {
    id: 'cost-surg-pub-2',
    sector: 'public',
    district: 'রাজশাহী',
    serviceId: 'appendectomy',
    serviceName: 'অ্যাপেনডিক্টমি সার্জারি (সম্ভাব্য পরিসীমা)',
    hospitalName: 'রাজশাহী মেডিকেল কলেজ হাসপাতাল (নমুনা)',
    address: 'লক্ষ্মীপুর, রাজশাহী',
    priceDisplay: '৳ ৩,৫০০ – ৳ ৮,৫০০',
    priceTypeLabel: 'সম্ভাব্য পরিসীমা (ওষুধ ছাড়া)',
    contact: '০৭২১-৭৭৬০০১',
  },
  {
    id: 'cost-6',
    sector: 'private',
    district: 'ঢাকা',
    serviceId: 'appendectomy',
    serviceName: 'অ্যাপেনডিক্টমি সার্জারি (সম্ভাব্য পরিসীমা)',
    hospitalName: 'নমুনা জেনারেল হাসপাতাল',
    address: 'মিরপুর, ঢাকা (নমুনা)',
    priceDisplay: '৳ ২৫,০০০ – ৳ ৪২,০০০',
    priceTypeLabel: 'সম্ভাব্য পরিসীমা (গ্যারান্টি নয়)',
    contact: '০১xxx-xxxxxx',
  },
  {
    id: 'cost-7',
    sector: 'private',
    district: 'রাজশাহী',
    serviceId: 'appendectomy',
    serviceName: 'অ্যাপেনডিক্টমি সার্জারি (সম্ভাব্য পরিসীমা)',
    hospitalName: 'নমুনা পদ্মা ক্লিনিক্যাল সেন্টার',
    address: 'সাহেব বাজার, রাজশাহী (নমুনা)',
    priceDisplay: '৳ ২০,০০০ – ৳ ৩৪,০০০',
    priceTypeLabel: 'সম্ভাব্য পরিসীমা (গ্যারান্টি নয়)',
    contact: '০১xxx-xxxxxx',
  },
];

const BILL_PRESETS = {
  mismatch: {
    id: 'mismatch',
    label: 'নমুনা হাসপাতাল বিল #১ (হিসাব পার্থক্যসহ)',
    fileName: 'sample-hospital-bill-01.pdf (নমুনা)',
    referenceSummary:
      'সিবিসি পরীক্ষার নমুনা প্রকাশিত মূল্য ৳ ৪৫০; এখানে ২টির মোট ৳ ৯০০ হওয়ার কথা থাকলেও ৳ ১,২০০ ধরা হয়েছে',
    items: [
      {
        name: 'বিশেষজ্ঞ পরামর্শ ফি',
        explanation: 'আউটডোর ডাক্তার কনসালটেশন চার্জ',
        quantity: 1,
        unitPrice: 800,
        billedTotal: 800,
      },
      {
        name: 'সিবিসি (CBC) রক্ত পরীক্ষা',
        explanation: '২টি নমুনার জন্য একক মূল্য ৳ ৪৫০ হিসেবে সঠিক মোট ৳ ৯০০ হওয়ার কথা',
        quantity: 2,
        unitPrice: 450,
        billedTotal: 1200,
      },
      {
        name: 'স্যাম্পল কালেকশন ও প্রসেসিং চার্জ',
        explanation: 'রক্ত সংগ্রহের সাধারণ সার্ভিস ফি',
        quantity: 1,
        unitPrice: 150,
        billedTotal: 150,
      },
    ],
  },
  accurate: {
    id: 'accurate',
    label: 'নমুনা ডায়াগনস্টিক বিল #২ (হিসাব সঠিক)',
    fileName: 'sample-diagnostic-bill-02.jpg (নমুনা)',
    referenceSummary: 'সকল খাতের গুণফল ও মোট হিসাব সামঞ্জস্যপূর্ণ রয়েছে (নমুনা)',
    items: [
      {
        name: 'লিপিড প্রোফাইল প্যানেল',
        explanation: 'কোলেস্টেরল ও ট্রাইগ্লিসারাইড পরীক্ষা',
        quantity: 1,
        unitPrice: 1000,
        billedTotal: 1000,
      },
      {
        name: 'ইসিজি (ECG) পরীক্ষা',
        explanation: 'হৃদযন্ত্রের প্রাথমিক গ্রাফ পরীক্ষা',
        quantity: 1,
        unitPrice: 400,
        billedTotal: 400,
      },
    ],
  },
};

const VISIT_SYMPTOM_LIBRARY = [
  {
    id: 'fever',
    label: 'জ্বর ও কাঁপুনি',
    summaryLine: 'গত কয়েকদিন ধরে জ্বর ও শরীরে কাঁপুনি অনুভূত হচ্ছে।',
    questions: [
      'এই জ্বরের কারণ নির্ণয়ে কোনো রক্ত পরীক্ষা কি জরুরি?',
      'কতদিন পর জ্বর না কমলে পুনরায় যোগাযোগ করবো?',
    ],
  },
  {
    id: 'fatigue',
    label: 'তীব্র দুর্বলতা ও ক্লান্তি',
    summaryLine: 'শরীরে তীব্র দুর্বলতা ও অল্প কাজেই ক্লান্তি লাগছে।',
    questions: [
      'দুর্বলতার পেছনে রক্তস্বল্পতা বা ভিটামিনের ঘাটতি আছে কি না পরীক্ষা করা দরকার কি?',
    ],
  },
  {
    id: 'headache',
    label: 'মাথাব্যথা',
    summaryLine: 'মাঝে মাঝে তীব্র মাথাব্যথা হচ্ছে।',
    questions: [
      'মাথাব্যথার সাথে রক্তচাপ বা মাইগ্রেনের সম্পর্ক আছে কি?',
    ],
  },
  {
    id: 'dizziness',
    label: 'মাথা ঘোরা ও ভারসাম্যহীনতা',
    summaryLine: 'দাঁড়ালে বা চলাফেরা করলে মাথা ঘোরা ও ভারসাম্যহীনতা বোধ হচ্ছে।',
    questions: [
      'মাথা ঘোরার জন্য ব্লাড প্রেশার, রক্তে সুগার বা কানের কোনো পরীক্ষা প্রয়োজন কি?',
    ],
  },
  {
    id: 'cough',
    label: 'টানা কাশি (শুকনো বা কফসহ)',
    summaryLine: 'টানা শুকনো বা কফযুক্ত কাশি হচ্ছে।',
    questions: [
      'এটি অ্যালার্জিজনিত নাকি সংক্রমণজনিত তা কীভাবে নিশ্চিত হওয়া যাবে?',
    ],
  },
  {
    id: 'breathlessness',
    label: 'শ্বাসকষ্ট বা বুক আঁটসাঁট লাগা',
    summaryLine: 'শ্বাস নিতে কষ্ট বা বুক আঁটসাঁট লাগা অনুভূত হচ্ছে।',
    questions: [
      'বুক এক্স-রে বা ফুসফুসের কার্যকারিতা (স্পাইরোমেট্রি) পরীক্ষা কি প্রয়োজন?',
    ],
  },
  {
    id: 'sore_throat',
    label: 'গলা ব্যথা ও ঢোক গিলতে কষ্ট',
    summaryLine: 'গলা ব্যথা এবং খাবার বা পানি গিলতে কষ্ট হচ্ছে।',
    questions: [
      'গলা ব্যথার জন্য কোনো অ্যান্টিবায়োটিক প্রয়োজন আছে কি না, নাকি সাধারণ যত্নে সেরে যাবে?',
    ],
  },
  {
    id: 'chest_pain',
    label: 'বুক ব্যথা বা চাপ অনুভব',
    summaryLine: 'বুকের মাঝে ব্যথা বা ভারী চাপ অনুভব হচ্ছে।',
    questions: [
      'জরুরি ভিত্তিতে ইসিজি (ECG) বা হৃদযন্ত্রের কোনো পরীক্ষা করা কি উচিত?',
    ],
  },
  {
    id: 'palpitation',
    label: 'বুক ধড়ফড় বা অনিয়মিত হৃদস্পন্দন',
    summaryLine: 'মাঝে মাঝে বুক ধড়ফড় ও অনিয়মিত হৃদস্পন্দন অনুভূত হচ্ছে।',
    questions: [
      'হৃদস্পন্দনের এই পরিবর্তনের জন্য ইলেকট্রোলাইট বা থাইরয়েড পরীক্ষা দরকার কি?',
    ],
  },
  {
    id: 'stomach_pain',
    label: 'পেট ব্যথা',
    summaryLine: 'পেটের নির্দিষ্ট অংশে ব্যথা ও অস্বস্তি হচ্ছে।',
    questions: [
      'পেট ব্যথার কারণ বুঝতে আল্ট্রাসাউন্ড বা অন্য কোনো পরীক্ষা লাগবে কি?',
    ],
  },
  {
    id: 'acidity',
    label: 'বুক জ্বালাপোড়া ও গ্যাস্ট্রিক',
    summaryLine: 'খাবারের পর বুক জ্বালাপোড়া ও গ্যাস্ট্রিকের সমস্যা বাড়ছে।',
    questions: [
      'চলমান ওষুধের সাথে গ্যাস্ট্রিকের ওষুধ খাওয়ার সঠিক সময় কী?',
    ],
  },
  {
    id: 'nausea',
    label: 'বমি বা বমি বমি ভাব',
    summaryLine: 'বমি বমি ভাব বা বারবার বমি হচ্ছে।',
    questions: [
      'পানিশূন্যতা এড়াতে স্যালাইন বা কী ধরনের তরল খাবার গ্রহণ করা উচিত?',
    ],
  },
  {
    id: 'bowel',
    label: 'পাতলা পায়খানা বা কোষ্ঠকাঠিন্য',
    summaryLine: 'মলত্যাগে পরিবর্তন (পাতলা পায়খানা বা কোষ্ঠকাঠিন্য) দেখা দিচ্ছে।',
    questions: [
      'খাদ্যাভ্যাসে কী পরিবর্তন আনলে হজমের সমস্যা দ্রুত নিয়ন্ত্রণে আসবে?',
    ],
  },
  {
    id: 'body_pain',
    label: 'শরীর, কোমর বা জয়েন্ট ব্যথা',
    summaryLine: 'শরীর, কোমর বা অস্থিসন্ধিতে (জয়েন্ট) ব্যথা অনুভূত হচ্ছে।',
    questions: [
      'ব্যথানাশক ওষুধ দীর্ঘদিন না খেয়ে নিরাপদ বিকল্প বা ফিজিওথেরাপি কী হতে পারে?',
    ],
  },
  {
    id: 'skin_allergy',
    label: 'ত্বকে র‍্যাশ, চুলকানি বা অ্যালার্জি',
    summaryLine: 'ত্বকে র‍্যাশ, চুলকানি বা অ্যালার্জির লক্ষণ দেখা দিয়েছে।',
    questions: [
      'কোনো খাবার বা চলমান ওষুধ থেকে এই অ্যালার্জি হতে পারে কি?',
    ],
  },
  {
    id: 'eye_vision',
    label: 'চোখে ঝাপসা দেখা বা ব্যথা',
    summaryLine: 'চোখে ঝাপসা দেখা, জ্বালা বা ব্যথা অনুভূত হচ্ছে।',
    questions: [
      'চোখের পাওয়ার বা রেটিনা পরীক্ষার জন্য চক্ষু বিশেষজ্ঞ দেখানো প্রয়োজন কি?',
    ],
  },
  {
    id: 'sleep_issue',
    label: 'ঘুমের সমস্যা ও অস্থিরতা',
    summaryLine: 'রাতে নিয়মিত ঘুম হচ্ছে না ও অস্থিরতা অনুভূত হচ্ছে।',
    questions: [
      'ঘুমের মান উন্নত করতে ওষুধ ছাড়া দৈনন্দিন অভ্যাসে কী পরিবর্তন জরুরি?',
    ],
  },
  {
    id: 'appetite_loss',
    label: 'ক্ষুধামন্দা ও খাবারে অরুচি',
    summaryLine: 'খাবারে অরুচি ও ক্ষুধামন্দা দেখা দিচ্ছে।',
    questions: [
      'দীর্ঘস্থায়ী অরুচির পেছনে লিভার বা হজমজনিত কোনো কারণ আছে কি না?',
    ],
  },
  {
    id: 'urine_burn',
    label: 'প্রস্রাবে জ্বালাপোড়া বা ঘন ঘন প্রস্রাব',
    summaryLine: 'প্রস্রাবে জ্বালাপোড়া বা স্বাভাবিকের চেয়ে ঘন ঘন প্রস্রাব হচ্ছে।',
    questions: [
      'ইউরিন আর/ই (Urine R/E) বা কালচার পরীক্ষা করানো কি প্রয়োজন?',
    ],
  },
  {
    id: 'bp_fluctuation',
    label: 'রক্তচাপ ওঠানামা (উচ্চ বা নিম্ন)',
    summaryLine: 'সম্প্রতি রক্তচাপ স্বাভাবিকের তুলনায় ওঠানামা করছে।',
    questions: [
      'বাড়িতে রক্তচাপ মাপার সময় কী সতর্কতা মানবো এবং কোন রিডিং হলে দ্রুত দেখাবো?',
    ],
  },
];

const MEDICAL_QA_ANSWERS = {
  hemoglobin: {
    question: 'গতবার আমার হিমোগ্লোবিন কত ছিল?',
    answer:
      'আপনার সংরক্ষিত “সিবিসি (CBC) রক্ত পরীক্ষার রিপোর্ট (নমুনা)” অনুযায়ী হিমোগ্লোবিন মান ছিল ১৩.৮ g/dL। রিপোর্টে নেই এমন কোনো তথ্য এখানে যোগ করা হয়নি।',
    source: 'সোর্স: সিবিসি রক্ত পরীক্ষার রিপোর্ট · ১৮ নভেম্বর ২০২৬ (নমুনা)',
  },
  prescription: {
    question: 'আগের প্রেসক্রিপশনে কী কী নির্দেশনা ছিল?',
    answer:
      'আপনার “সাধারণ জ্বর ও কাশি সংক্রান্ত প্রেসক্রিপশন (নমুনা)” অনুযায়ী বিশ্রাম, পর্যাপ্ত পানি পান এবং ৭ দিন পর প্রয়োজনে ফলো-আপ পরামর্শ উল্লেখ ছিল।',
    source: 'সোর্স: সাধারণ জ্বর ও কাশি প্রেসক্রিপশন · ১২ নভেম্বর ২০২৬ (নমুনা)',
  },
  allergy: {
    question: 'আমার কোনো অ্যালার্জি নোট করা আছে কি?',
    answer:
      'ব্যক্তিগত অ্যালার্জি নোটে উল্লেখ আছে: পেনিসিলিন গ্রুপের ওষুধে অ্যালার্জি (নমুনা নোট)। ডাক্তার দেখানোর সময় এটি জানানো জরুরি।',
    source: 'সোর্স: ব্যক্তিগত অ্যালার্জি নোট (ব্যবহারকারী সংরক্ষিত)',
  },
};

const EMERGENCY_HOSPITALS = [
  {
    id: 'eh-1',
    name: 'নমুনা কেন্দ্রীয় মেডিকেল কলেজ হাসপাতাল',
    district: 'ঢাকা',
    address: 'বকশিবাজার, ঢাকা (নমুনা)',
    generalNumber: '০২-xxxxxxx (নমুনা)',
    emergencyNumber: '০১৭xx-xxxxxx (নমুনা)',
    is247: true,
    mapLabel: '২৩.৭২৬° উত্তর, ৯০.৩৯৭° পূর্ব',
    lastVerified: '২১ নভেম্বর ২০২৬',
  },
  {
    id: 'eh-2',
    name: 'নমুনা চট্টগ্রাম মেট্রোপলিটন জরুরি কেন্দ্র',
    district: 'চট্টগ্রাম',
    address: 'পাঁচলাইশ, চট্টগ্রাম (নমুনা)',
    generalNumber: '০৩১-xxxxxx (নমুনা)',
    emergencyNumber: '০১৮xx-xxxxxx (নমুনা)',
    is247: true,
    mapLabel: '২২.৩৫৯° উত্তর, ৯১.৮৩০° পূর্ব',
    lastVerified: '১৮ নভেম্বর ২০২৬',
  },
  {
    id: 'eh-3',
    name: 'নমুনা সিলেট আঞ্চলিক জেনারেল হাসপাতাল',
    district: 'সিলেট',
    address: 'কাজলশাহ, সিলেট (নমুনা)',
    generalNumber: '০৮২১-xxxxxx (নমুনা)',
    emergencyNumber: '০১৭xx-xxxxxx (নমুনা)',
    is247: true,
    mapLabel: '২৪.৮৯৬° উত্তর, ৯১.৮৬৮° পূর্ব',
    lastVerified: '১৫ নভেম্বর ২০২৬',
  },
  {
    id: 'eh-4',
    name: 'নমুনা খুলনা সিটি ক্লিনিক্যাল সেন্টার',
    district: 'খুলনা',
    address: 'বয়রা, খুলনা (নমুনা)',
    generalNumber: '০৪১-xxxxxx (নমুনা)',
    emergencyNumber: 'সকাল ৮টা – রাত ১০টা',
    is247: false,
    mapLabel: '২২.৮৩৫° উত্তর, ৮৯.৫৪৬° পূর্ব',
    lastVerified: '১২ নভেম্বর ২০২৬',
  },
  {
    id: 'eh-5',
    name: 'নমুনা রাজশাহী মেডিকেল সেবা কেন্দ্র',
    district: 'রাজশাহী',
    address: 'লক্ষ্মীপুর, রাজশাহী (নমুনা)',
    generalNumber: '০৭২১-xxxxxx (নমুনা)',
    emergencyNumber: '০১৭xx-xxxxxx (নমুনা)',
    is247: true,
    mapLabel: '২৪.৩৭৪° উত্তর, ৮৮.৫৯৬° পূর্ব',
    lastVerified: '১৭ নভেম্বর ২০২৬',
  },
];

const INITIAL_FOLLOW_UPS = [
  {
    id: 'f-1',
    title: 'মেডিসিন বিশেষজ্ঞ ফলো-আপ পরামর্শ (নমুনা)',
    dateLabel: '২৮ নভেম্বর ২০২৬ · বিকাল ৫:০০',
    typeLabel: 'ডাক্তার ফলো-আপ',
    locationLabel: 'নমুনা চেম্বার সূচি',
    completed: false,
  },
  {
    id: 'f-2',
    title: 'ফাস্টিং ব্লাড সুগার (FBS) পরীক্ষা (নমুনা)',
    dateLabel: '০২ ডিসেম্বর ২০২৬ · সকাল ৮:০০',
    typeLabel: 'ল্যাব পরীক্ষা',
    locationLabel: 'নমুনা ল্যাব রিমাইন্ডার',
    completed: false,
  },
  {
    id: 'f-3',
    title: 'রক্তচাপের নিয়মিত রিডিং নোট (নমুনা)',
    dateLabel: '২৫ নভেম্বর ২০২৬ · সকাল ৯:০০',
    typeLabel: 'ওষুধ ও স্বাস্থ্য নোট',
    locationLabel: 'ব্যক্তিগত লগ',
    completed: true,
  },
];

const INITIAL_RECORDS = [
  {
    id: 'rec-1',
    title: 'সিবিসি (CBC) রক্ত পরীক্ষা রিপোর্ট',
    categoryKey: 'lab',
    categoryLabel: 'ল্যাব রিপোর্ট',
    dateLabel: '১২ নভেম্বর ২০২৬',
    sourceLabel: 'ল্যাবএইড ডায়াগনস্টিক, ধানমন্ডি (নমুনা)',
    summaryText: 'হিমোগ্লোবিন ১৩.৮ g/dL (স্বাভাবিক), WBC ৭,২০০/cmm, প্লেটলেট ২,৪৫,০০০/cmm।',
    previewRows: [
      { label: 'নথির ধরন', value: 'ল্যাব রিপোর্ট (নমুনা)' },
      { label: 'তারিখ', value: '১২ নভেম্বর ২০২৬' },
      { label: 'হাসপাতাল / ল্যাব', value: 'ল্যাবএইড ডায়াগনস্টিক, ধানমন্ডি' },
      { label: 'হিমোগ্লোবিন', value: '১৩.৮ g/dL (নমুনা মান)' },
    ],
  },
  {
    id: 'rec-2',
    title: 'ডা. মাহবুবুর রহমানের প্রেসক্রিপশন',
    categoryKey: 'prescription',
    categoryLabel: 'প্রেসক্রিপশন',
    dateLabel: '০৫ নভেম্বর ২০২৬',
    sourceLabel: 'মেডিসিন বহির্বিভাগ, ঢাকা (নমুনা)',
    summaryText: '৭ দিনের জন্য জ্বর ও কাশির ওষুধ; পেনিসিলিন অ্যালার্জি থাকায় বিকল্প অ্যান্টিবায়োটিক।',
    previewRows: [
      { label: 'নথির ধরন', value: 'প্রেসক্রিপশন (নমুনা)' },
      { label: 'তারিখ', value: '০৫ নভেম্বর ২০২৬' },
      { label: 'বিভাগ', value: 'মেডিসিন বহির্বিভাগ, ঢাকা' },
      { label: 'পরবর্তী পরামর্শ', value: 'প্রয়োজনে ৭ দিন পর' },
    ],
  },
  {
    id: 'rec-3',
    title: 'ডিজিটাল বুক এক্স-রে (Chest X-Ray PA)',
    categoryKey: 'imaging',
    categoryLabel: 'ইমেজিং রিপোর্ট',
    dateLabel: '২৪ অক্টোবর ২০২৬',
    sourceLabel: 'ইবনে সিনা ইমেজিং সেন্টার (নমুনা)',
    summaryText: 'ফুসফুস ও হার্টের ছায়া পরিষ্কার (Normal Study), কোনো সংক্রমণের চিহ্ন নেই।',
    previewRows: [
      { label: 'নথির ধরন', value: 'ইমেজিং রিপোর্ট (নমুনা)' },
      { label: 'তারিখ', value: '২৪ অক্টোবর ২০২৬' },
      { label: 'কেন্দ্র', value: 'ইবনে সিনা ইমেজিং সেন্টার' },
    ],
  },
  {
    id: 'rec-4',
    title: 'লিপিড প্রোফাইল ও ফাস্টিং সুগার',
    categoryKey: 'lab',
    categoryLabel: 'ল্যাব রিপোর্ট',
    dateLabel: '১০ অক্টোবর ২০২৬',
    sourceLabel: 'পপুলার ডায়াগনস্টিক সেন্টার (নমুনা)',
    summaryText: 'ফাস্টিং গ্লুকোজ ৫.৩ mmol/L, এলডিএল কোলেস্টেরল সামান্য বেশি (১৩৮ mg/dL)।',
    previewRows: [
      { label: 'নথির ধরন', value: 'ল্যাব রিপোর্ট (নমুনা)' },
      { label: 'তারিখ', value: '১০ অক্টোবর ২০২৬' },
      { label: 'কেন্দ্র', value: 'পপুলার ডায়াগনস্টিক সেন্টার' },
    ],
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'welcome',
    title: 'SebaProttoy-এ আপনাকে স্বাগতম!',
    desc: 'রিপোর্ট ব্যাখ্যা, বিল যাচাই ও ভিজিট প্রস্তুতির জন্য SebaProttoy Ai এখন প্রস্তুত।',
    timeLabel: 'এইমাত্র',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'reminder',
    title: 'আসন্ন ফলো-আপ ভিজিট রিমাইন্ডার',
    desc: 'আগামী ২৮ নভেম্বর বিকাল ৫:০০-এ মেডিসিন বিশেষজ্ঞ ফলো-আপ সূচি রয়েছে (নমুনা)।',
    timeLabel: 'আজ সকাল ১০:৩০',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'security',
    title: 'ব্যক্তিগত স্বাস্থ্য তথ্য সুরক্ষিত',
    desc: 'আপনার মেডিকেল নথি ও সম্মতি-ভিত্তিক নিয়ন্ত্রণ ডিভাইসে নিরাপদে সংরক্ষিত আছে।',
    timeLabel: 'স্বয়ংক্রিয়',
    read: true,
  },
];

const BASE_INTEREST_COUNT = 142;

function readSavedInterest() {
  try {
    return window.localStorage.getItem('sebaprottoy_consult_interest') === '1';
  } catch {
    return false;
  }
}

function saveInterestFlag(flag) {
  try {
    window.localStorage.setItem('sebaprottoy_consult_interest', flag ? '1' : '0');
  } catch {
    // Ignore storage errors in restricted iframes
  }
}

function readSavedTheme() {
  try {
    return window.localStorage.getItem('sebaprottoy_theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function saveThemeFlag(theme) {
  try {
    window.localStorage.setItem('sebaprottoy_theme', theme);
  } catch {
    // Ignore storage errors
  }
}

const DEFAULT_SAMPLE_USER = {
  name: 'রাহুল আহমেদ',
  phone: '01711000000',
  password: '1234',
  district: 'ঢাকা',
  area: 'ধানমন্ডি, ঢাকা',
  bloodGroup: 'O+',
  allergy: 'পেনিসিলিন গ্রুপের ওষুধে অ্যালার্জি (ব্যবহারকারী সংরক্ষিত নমুনা)',
  loggedIn: true,
};

function readSavedUsersList() {
  try {
    const raw = window.localStorage.getItem('sebaprottoy_registered_users');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage parse error
  }
  return [{ ...DEFAULT_SAMPLE_USER }];
}

function saveUsersList(list) {
  try {
    window.localStorage.setItem('sebaprottoy_registered_users', JSON.stringify(list));
  } catch {
    // Ignore storage error
  }
}

function readSavedProfile() {
  try {
    const raw = window.localStorage.getItem('sebaprottoy_user_profile');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // Ignore storage error
  }
  return { ...DEFAULT_SAMPLE_USER };
}

function saveUserProfile(profile) {
  try {
    window.localStorage.setItem('sebaprottoy_user_profile', JSON.stringify(profile));
  } catch {
    // Ignore storage error
  }
}

function readSavedSound() {
  try {
    const val = window.localStorage.getItem('sebaprottoy_click_sound');
    return val === null ? true : val === '1';
  } catch {
    return true;
  }
}

function saveSoundFlag(enabled) {
  try {
    window.localStorage.setItem('sebaprottoy_click_sound', enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

function readSavedAiSessions() {
  try {
    const raw = window.localStorage.getItem('sebaprottoy_ai_sessions');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage parse error
  }
  return [];
}

function saveAiSessions(sessions) {
  try {
    window.localStorage.setItem('sebaprottoy_ai_sessions', JSON.stringify(sessions));
  } catch {
    // Ignore storage errors
  }
}

function createDashboardController() {
  const initialInterested = readSavedInterest();
  const initialInterestState = toggleInterestState(BASE_INTEREST_COUNT, !initialInterested);
  let audioCtx = null;

  const state = {
    theme: readSavedTheme(),
    soundEnabled: readSavedSound(),
    activeView: 'dashboard',
    registeredUsers: readSavedUsersList(),
    userProfile: readSavedProfile(),
    bondhuTopic: 'general',
    bondhuMessages: [...INITIAL_BONDHU_MESSAGES],
    aiSessions: readSavedAiSessions(),
    activeAiSessionId: null,
    voiceReadEnabled: false,
    costDistrict: 'all',
    costService: 'all',
    selectedBillPreset: 'mismatch',
    billAnalysisVisible: true,
    billPreviewUrl: '',
    visitSubTab: 'before',
    selectedSymptoms: ['fever'],
    visitCustomNote: '',
    afterVisitNote:
      'ডাক্তার বলেছেন ৩ দিন জ্বর পর্যবেক্ষণ করতে, সকালে খালি পেটে সিবিসি রক্ত পরীক্ষা করাতে এবং ৭ দিন পর রিপোর্টসহ ফলো-আপ করতে।',
    afterVisitReminderAdded: false,
    allergyNote: 'পেনিসিলিন গ্রুপের ওষুধে অ্যালার্জি (ব্যবহারকারী সংরক্ষিত নমুনা)',
    records: [...INITIAL_RECORDS],
    recordFilter: 'all',
    lockerRecordFilter: 'all',
    activeQaKey: 'hemoglobin',
    followUps: [...INITIAL_FOLLOW_UPS],
    followUpFilter: 'all',
    followUpViewFilter: 'all',
    emergencyDistrict: 'all',
    emergencyOnly247: false,
    notifications: [...INITIAL_NOTIFICATIONS],
    earlyAccessRequested: initialInterestState.interested,
    interestCount: initialInterestState.count,
    modalMode: null,
  };

  const els = {
    topbarBreadcrumb: document.getElementById('topbar-breadcrumb'),
    topbarTitle: document.getElementById('topbar-title'),
    bondhuThread: document.getElementById('bondhu-thread'),
    bondhuHistoryList: document.getElementById('bondhu-history-list'),
    bondhuHistoryCount: document.getElementById('bondhu-history-count'),
    bondhuInput: document.getElementById('bondhu-input'),
    bondhuVoiceStatus: document.getElementById('bondhu-voice-status'),
    bondhuSpeakBtn: document.getElementById('bondhu-speak-btn'),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    soundIconOn: document.getElementById('sound-icon-on'),
    soundIconOff: document.getElementById('sound-icon-off'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIconSun: document.getElementById('theme-icon-sun'),
    themeIconMoon: document.getElementById('theme-icon-moon'),
    followUpList: document.getElementById('followup-list'),
    followUpSummary: document.getElementById('followup-pending-summary'),
    followUpFullList: document.getElementById('followup-full-list'),
    followUpFullSummary: document.getElementById('followup-full-summary'),
    navFollowUpBadge: document.getElementById('nav-followup-badge'),
    recordsList: document.getElementById('records-list'),
    lockerRecordsList: document.getElementById('locker-records-list'),
    notificationList: document.getElementById('notification-list'),
    notificationCount: document.getElementById('notification-count'),
    notifNewPill: document.getElementById('notif-new-pill'),
    searchInput: document.getElementById('healthcare-search-input'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    searchDropdown: document.getElementById('search-results-dropdown'),
    searchResultsList: document.getElementById('search-results-list'),
    costResultsGrid: document.getElementById('cost-results-grid'),
    costDistrictSelect: document.getElementById('cost-district-select'),
    costServiceSelect: document.getElementById('cost-service-select'),
    billPresetSelect: document.getElementById('bill-preset-select'),
    billFileLabel: document.getElementById('bill-demo-filename'),
    billPreviewBox: document.getElementById('bill-preview-box'),
    billPreviewThumb: document.getElementById('bill-preview-thumb'),
    billPreviewCaption: document.getElementById('bill-preview-caption'),
    billAnalysisOutput: document.getElementById('bill-analysis-output'),
    visitBeforePanel: document.getElementById('visit-before-panel'),
    visitAfterPanel: document.getElementById('visit-after-panel'),
    visitNoteInput: document.getElementById('visit-custom-note'),
    visitBeforeVoiceStatus: document.getElementById('visit-before-voice-status'),
    visitPrepOutput: document.getElementById('visit-prep-output'),
    afterVisitInput: document.getElementById('after-visit-note-input'),
    afterVisitVoiceStatus: document.getElementById('after-visit-voice-status'),
    afterVisitOutput: document.getElementById('after-visit-output'),
    afterVisitFeedback: document.getElementById('after-visit-feedback'),
    allergyText: document.getElementById('allergy-note-text'),
    qaQuestionText: document.getElementById('qa-question-text'),
    qaAnswerText: document.getElementById('qa-answer-text'),
    qaSourceText: document.getElementById('qa-source-text'),
    emergencyDistrictSelect: document.getElementById('emergency-district-select'),
    emergency247Checkbox: document.getElementById('emergency-247-checkbox'),
    emergencyDirectoryGrid: document.getElementById('emergency-directory-grid'),
    modalOverlay: document.getElementById('dashboard-modal-overlay'),
    modalKicker: document.getElementById('modal-kicker'),
    modalTitle: document.getElementById('modal-title'),
    modalBody: document.getElementById('modal-body'),
    modalPrimaryBtn: document.getElementById('modal-primary-btn'),
    modalSecondaryBtn: document.getElementById('modal-secondary-btn'),
    earlyAccessBtn: document.getElementById('early-access-btn'),
    earlyAccessFeedback: document.getElementById('early-access-feedback'),
    earlyAccessCountEl: document.getElementById('early-access-count'),
    networkViewBtn: document.getElementById('network-view-early-btn'),
    networkViewFeedback: document.getElementById('network-view-feedback'),
    networkViewCountEl: document.getElementById('network-view-count'),
    sidebarProfileName: document.getElementById('sidebar-profile-name'),
    sidebarProfileSub: document.getElementById('sidebar-profile-sub'),
    topbarProfileName: document.getElementById('topbar-profile-name'),
    topbarProfileRole: document.getElementById('topbar-profile-role'),
    popoverProfileName: document.getElementById('popover-profile-name'),
    popoverProfileSub: document.getElementById('popover-profile-sub'),
    popoverProfileBlood: document.getElementById('popover-profile-blood'),
    popoverProfileRecords: document.getElementById('popover-profile-records'),
    profileAuthBadge: document.getElementById('profile-auth-badge'),
    profileLogoutBtn: document.getElementById('profile-logout-btn'),
    welcomeGreeting: document.getElementById('welcome-greeting'),
    visitSelectedCount: document.getElementById('visit-selected-count'),
    lockerTotalCount: document.getElementById('locker-total-count'),
    lockerTodayPill: document.getElementById('locker-today-pill'),
    lockerFileInput: document.getElementById('locker-file-input'),
    lockerFileLabel: document.getElementById('locker-file-label'),
    lockerUploadTitle: document.getElementById('locker-upload-title'),
    lockerUploadCategory: document.getElementById('locker-upload-category'),
    lockerUploadLab: document.getElementById('locker-upload-lab'),
    lockerUploadNote: document.getElementById('locker-upload-note'),
    lockerUploadError: document.getElementById('locker-upload-error'),
  };

  function switchView(viewId) {
    const resolvedView = VIEW_META[viewId] ? viewId : 'dashboard';
    state.activeView = resolvedView;

    document.querySelectorAll('[data-view-section]').forEach((section) => {
      section.hidden = section.dataset.viewSection !== resolvedView;
    });

    document.querySelectorAll('[data-nav-id]').forEach((btn) => {
      const isMatch = btn.dataset.navId === resolvedView;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    document.querySelectorAll('.mobile-bottom-nav [data-go-view]').forEach((btn) => {
      const isMatch = btn.dataset.goView === resolvedView;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    const meta = VIEW_META[resolvedView];
    if (els.topbarBreadcrumb) els.topbarBreadcrumb.innerHTML = formatBrandText(meta.breadcrumb);
    if (els.topbarTitle) els.topbarTitle.innerHTML = formatBrandText(meta.title);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applySoundState(enabled) {
    state.soundEnabled = Boolean(enabled);
    saveSoundFlag(state.soundEnabled);
    if (els.soundIconOn && els.soundIconOff) {
      els.soundIconOn.hidden = !state.soundEnabled;
      els.soundIconOff.hidden = state.soundEnabled;
    }
    if (els.soundToggleBtn) {
      els.soundToggleBtn.classList.toggle('is-sound-on', state.soundEnabled);
      els.soundToggleBtn.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
      els.soundToggleBtn.setAttribute(
        'aria-label',
        state.soundEnabled ? 'ক্লিক সাউন্ড বন্ধ করুন' : 'ক্লিক সাউন্ড চালু করুন'
      );
    }
  }

  function playClickSound() {
    if (!state.soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(360, now + 0.028);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    } catch {
      // Ignore Web Audio restriction errors cleanly
    }
  }

  function toggleSound() {
    applySoundState(!state.soundEnabled);
    if (state.soundEnabled) {
      playClickSound();
    }
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    saveThemeFlag(state.theme);
    if (els.themeIconSun && els.themeIconMoon) {
      els.themeIconSun.hidden = state.theme === 'light';
      els.themeIconMoon.hidden = state.theme === 'dark';
    }
    if (els.themeToggleBtn) {
      els.themeToggleBtn.setAttribute(
        'aria-label',
        state.theme === 'dark' ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'
      );
    }
  }

  function toggleTheme() {
    applyTheme(toggleThemeMode(state.theme));
  }

  function renderBondhuThread() {
    if (!els.bondhuThread) return;
    els.bondhuThread.innerHTML = renderBondhuThreadHtml(state.bondhuMessages);
    els.bondhuThread.scrollTop = els.bondhuThread.scrollHeight;
  }

  function renderBondhuHistory() {
    if (els.bondhuHistoryCount) {
      els.bondhuHistoryCount.textContent = `${toBanglaDigits(state.aiSessions.length)}টি`;
    }
    if (els.bondhuHistoryList) {
      els.bondhuHistoryList.innerHTML = renderBondhuHistoryHtml(
        state.aiSessions,
        state.activeAiSessionId
      );
    }
  }

  function speakBanglaText(text) {
    if (!state.voiceReadEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'bn-BD';
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore synthesis errors cleanly
    }
  }

  function toggleVoiceSpeaker() {
    state.voiceReadEnabled = !state.voiceReadEnabled;
    if (els.bondhuSpeakBtn) {
      els.bondhuSpeakBtn.textContent = state.voiceReadEnabled ? 'ভয়েস স্পিকার অন' : 'ভয়েস স্পিকার অফ';
      els.bondhuSpeakBtn.classList.toggle('is-active', state.voiceReadEnabled);
    }
    if (!state.voiceReadEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function resetBondhuChat() {
    state.activeAiSessionId = null;
    state.bondhuMessages = [...INITIAL_BONDHU_MESSAGES];
    state.bondhuTopic = 'general';
    syncFilterButtons('[data-bondhu-topic]', 'general', 'bondhuTopic');
    if (els.bondhuVoiceStatus) els.bondhuVoiceStatus.textContent = '';
    renderBondhuThread();
    renderBondhuHistory();
    if (els.bondhuInput) els.bondhuInput.focus();
  }

  function selectBondhuSession(sessionId) {
    const found = state.aiSessions.find((item) => item.id === sessionId);
    if (!found) return;
    state.activeAiSessionId = found.id;
    state.bondhuTopic = found.topic || 'general';
    state.bondhuMessages = Array.isArray(found.messages) && found.messages.length
      ? found.messages.map((m) => ({ ...m }))
      : [...INITIAL_BONDHU_MESSAGES];
    syncFilterButtons('[data-bondhu-topic]', state.bondhuTopic, 'bondhuTopic');
    renderBondhuThread();
    renderBondhuHistory();
    if (els.bondhuInput) els.bondhuInput.focus();
  }

  function deleteBondhuSession(sessionId) {
    state.aiSessions = state.aiSessions.filter((item) => item.id !== sessionId);
    saveAiSessions(state.aiSessions);
    if (state.activeAiSessionId === sessionId) {
      state.activeAiSessionId = null;
      state.bondhuMessages = [...INITIAL_BONDHU_MESSAGES];
      renderBondhuThread();
    }
    renderBondhuHistory();
  }

  function sendBondhuMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    state.bondhuMessages.push({
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    });

    const result = generateBondhuReply(text, state.bondhuTopic, BONDHU_KNOWLEDGE);
    if (result.ok && result.reply) {
      state.bondhuMessages.push({
        ...result.reply,
        sender: 'assistant',
      });
      speakBanglaText(result.reply.body);
    }

    const updated = upsertAiChatSession(
      state.aiSessions,
      state.activeAiSessionId,
      state.bondhuMessages,
      state.bondhuTopic,
      getBanglaTodayLabel()
    );
    state.activeAiSessionId = updated.sessionId;
    state.aiSessions = updated.sessions;
    saveAiSessions(state.aiSessions);

    if (els.bondhuInput) els.bondhuInput.value = '';
    renderBondhuThread();
    renderBondhuHistory();
  }

  function startBanglaVoiceDictation({ buttonEl, statusEl, targetInputEl, fallbackTranscript, onComplete }) {
    if (!buttonEl || !targetInputEl) return;

    buttonEl.classList.add('is-listening');
    if (statusEl) {
      statusEl.textContent = 'শুনছি (নমুনা ভয়েস প্রিভিউ)...';
    }

    window.setTimeout(() => {
      buttonEl.classList.remove('is-listening');
      const existing = targetInputEl.value.trim();
      targetInputEl.value = existing ? `${existing} ${fallbackTranscript}` : fallbackTranscript;
      if (statusEl) {
        statusEl.textContent = 'ভয়েস ইনপুট প্রোটোটাইপ: নমুনা বাংলা টেক্সট যুক্ত হয়েছে (প্রকৃত বাংলা ভয়েস AI Round 3-এ)।';
      }
      if (onComplete) onComplete(targetInputEl.value);
    }, 650);
  }

  function renderCostFinder() {
    if (!els.costResultsGrid) return;
    const matches = filterCostEntries(
      COST_COMPARISON_ENTRIES,
      state.costDistrict,
      state.costService
    );
    const serviceMeta = COST_SERVICE_META[state.costService] || COST_SERVICE_META.all;
    els.costResultsGrid.innerHTML = renderCostComparisonHtml(matches, {
      district: state.costDistrict,
      serviceId: state.costService,
      serviceTitle: serviceMeta.title,
      categoryLabel: serviceMeta.categoryLabel,
      included: serviceMeta.included,
      excluded: serviceMeta.excluded,
    });
  }

  function renderBillAnalyzer() {
    const preset = BILL_PRESETS[state.selectedBillPreset] || BILL_PRESETS.mismatch;
    if (els.billFileLabel && !state.customBillFileName) {
      els.billFileLabel.textContent = preset.fileName;
    }
    if (!els.billAnalysisOutput) return;

    if (!state.billAnalysisVisible) {
      els.billAnalysisOutput.innerHTML =
        '<div class="empty-state-box">হিসাব যাচাই দেখতে “বিল বিশ্লেষণ দেখুন” বাটনে ক্লিক করুন।</div>';
      return;
    }

    const analysis = analyzeBillItems(preset.items);
    els.billAnalysisOutput.innerHTML = renderBillAnalysisHtml(preset, analysis);
  }

  function handleBillFileSelection(file, sourceLabel) {
    if (!file) return;
    state.customBillFileName = `${file.name} (${sourceLabel})`;
    if (els.billFileLabel) {
      els.billFileLabel.textContent = state.customBillFileName;
    }

    if (els.billPreviewBox && els.billPreviewThumb && els.billPreviewCaption) {
      if (file.type && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          els.billPreviewThumb.src = String(reader.result || '');
          els.billPreviewThumb.hidden = false;
          els.billPreviewCaption.textContent = `${file.name} — ${sourceLabel} হিসেবে প্রস্তুত। এখন “বিল বিশ্লেষণ দেখুন” ক্লিক করুন।`;
          els.billPreviewBox.hidden = false;
        };
        reader.readAsDataURL(file);
      } else {
        els.billPreviewThumb.hidden = true;
        els.billPreviewCaption.textContent = `${file.name} — নথি নির্বাচিত হয়েছে। এখন “বিল বিশ্লেষণ দেখুন” ক্লিক করুন।`;
        els.billPreviewBox.hidden = false;
      }
    }
  }

  function triggerCameraScanPreview() {
    if (els.billFileLabel) {
      els.billFileLabel.textContent = 'camera-captured-bill.jpg (ক্যামেরা স্ক্যান প্রিভিউ)';
    }
    if (els.billPreviewBox && els.billPreviewThumb && els.billPreviewCaption) {
      const scanPreviewSvg =
        'data:image/svg+xml;utf8,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="136" height="104" viewBox="0 0 136 104">' +
            '<rect width="136" height="104" rx="8" fill="#E3F3F0"/>' +
            '<rect x="26" y="12" width="84" height="80" rx="6" fill="#FFFFFF" stroke="#0D8A7E" stroke-width="2"/>' +
            '<line x1="38" y1="28" x2="98" y2="28" stroke="#0B4A3D" stroke-width="4" stroke-linecap="round"/>' +
            '<line x1="38" y1="44" x2="88" y2="44" stroke="#BFDDD6" stroke-width="4" stroke-linecap="round"/>' +
            '<line x1="38" y1="58" x2="94" y2="58" stroke="#BFDDD6" stroke-width="4" stroke-linecap="round"/>' +
            '<line x1="38" y1="74" x2="74" y2="74" stroke="#0D8A7E" stroke-width="4" stroke-linecap="round"/>' +
          '</svg>'
        );
      els.billPreviewThumb.src = scanPreviewSvg;
      els.billPreviewThumb.hidden = false;
      els.billPreviewCaption.textContent =
        'ক্যামেরা স্ক্যান প্রিভিউ সম্পন্ন হয়েছে। নমুনা বিলের হিসাব নিচে বিশ্লেষণ করা হলো।';
      els.billPreviewBox.hidden = false;
    }
    state.billAnalysisVisible = true;
    renderBillAnalyzer();
  }

  function updateVisitSelectedCount() {
    if (els.visitSelectedCount) {
      els.visitSelectedCount.textContent = `${toBanglaDigits(state.selectedSymptoms.length)}টি নির্বাচিত`;
    }
  }

  function clearSelectedSymptoms() {
    state.selectedSymptoms = [];
    document.querySelectorAll('[data-symptom-id]').forEach((checkbox) => {
      checkbox.checked = false;
    });
    updateVisitSelectedCount();
    if (els.visitPrepOutput) {
      if (state.visitCustomNote.trim()) {
        renderVisitAssistant();
      } else {
        els.visitPrepOutput.innerHTML =
          '<div class="empty-state-box">উপসর্গ বাছাই করে বা লিখে “সাবমিট করুন — ডাক্তারকে বলার তালিকা দেখুন” চাপুন।</div>';
      }
    }
  }

  function renderVisitAssistant() {
    if (els.visitBeforePanel) els.visitBeforePanel.hidden = state.visitSubTab !== 'before';
    if (els.visitAfterPanel) els.visitAfterPanel.hidden = state.visitSubTab !== 'after';

    syncFilterButtons('[data-visit-tab]', state.visitSubTab, 'visitTab');
    updateVisitSelectedCount();

    if (els.visitPrepOutput) {
      const prep = buildVisitPreparation(
        state.selectedSymptoms,
        state.visitCustomNote,
        VISIT_SYMPTOM_LIBRARY
      );
      els.visitPrepOutput.innerHTML = renderVisitPrepOutputHtml(prep);
    }

    if (els.afterVisitOutput) {
      const afterRes = buildAfterVisitSummary(state.afterVisitNote);
      els.afterVisitOutput.innerHTML = renderAfterVisitOutputHtml(afterRes);
    }
  }

  function renderMedicalLocker() {
    if (els.allergyText) {
      els.allergyText.textContent = state.allergyNote;
    }

    const totalCountText = `${toBanglaDigits(state.records.length)}টি`;
    if (els.lockerTotalCount) {
      els.lockerTotalCount.textContent = totalCountText;
    }
    if (els.popoverProfileRecords) {
      els.popoverProfileRecords.textContent = totalCountText;
    }
    if (els.lockerTodayPill) {
      els.lockerTodayPill.textContent = getBanglaTodayLabel();
    }

    const dashboardVisible = filterRecordsByCategory(state.records, state.recordFilter);
    if (els.recordsList) {
      els.recordsList.innerHTML = renderRecordsListHtml(dashboardVisible);
    }

    const lockerVisible = filterRecordsByCategory(state.records, state.lockerRecordFilter);
    if (els.lockerRecordsList) {
      els.lockerRecordsList.innerHTML = renderLockerCardsHtml(lockerVisible);
    }

    const qa = MEDICAL_QA_ANSWERS[state.activeQaKey] || MEDICAL_QA_ANSWERS.hemoglobin;
    if (els.qaQuestionText) els.qaQuestionText.textContent = qa.question;
    if (els.qaAnswerText) els.qaAnswerText.textContent = qa.answer;
    if (els.qaSourceText) els.qaSourceText.textContent = qa.source;
  }

  function handleLockerUploadSubmit() {
    if (!els.lockerUploadTitle || !els.lockerUploadCategory) return;
    const errorEl = els.lockerUploadError;
    const titleVal = els.lockerUploadTitle.value;
    const categoryVal = els.lockerUploadCategory.value;
    const labVal = els.lockerUploadLab ? els.lockerUploadLab.value : '';
    const noteVal = els.lockerUploadNote ? els.lockerUploadNote.value : '';

    const result = addDemoMedicalRecord(
      state.records,
      titleVal,
      categoryVal,
      noteVal,
      labVal,
      getBanglaTodayLabel()
    );

    if (!result.ok) {
      if (errorEl) errorEl.textContent = result.error;
      els.lockerUploadTitle.focus();
      return;
    }

    if (errorEl) errorEl.textContent = '';
    state.records = result.items;
    state.recordFilter = 'all';
    state.lockerRecordFilter = 'all';
    syncFilterButtons('[data-record-filter]', 'all', 'recordFilter');
    syncFilterButtons('[data-locker-filter]', 'all', 'lockerFilter');

    els.lockerUploadTitle.value = '';
    if (els.lockerUploadLab) els.lockerUploadLab.value = '';
    if (els.lockerUploadNote) els.lockerUploadNote.value = '';
    if (els.lockerFileInput) els.lockerFileInput.value = '';
    if (els.lockerFileLabel) els.lockerFileLabel.textContent = 'রিপোর্টের ফাইল বেছে নিন';

    renderMedicalLocker();
    renderProfileSection();
  }

  function renderFollowUpsSection() {
    const pendingCount = getPendingFollowUpCount(state.followUps);
    const summaryText =
      pendingCount > 0
        ? `বাকি আছে: ${toBanglaDigits(pendingCount)}টি`
        : 'সবগুলো রিমাইন্ডার সম্পন্ন হয়েছে';

    if (els.navFollowUpBadge) {
      if (pendingCount > 0) {
        els.navFollowUpBadge.textContent = toBanglaDigits(pendingCount);
        els.navFollowUpBadge.hidden = false;
      } else {
        els.navFollowUpBadge.hidden = true;
      }
    }

    if (els.followUpList) {
      const visible = filterFollowUps(state.followUps, state.followUpFilter);
      els.followUpList.innerHTML = renderFollowUpListHtml(visible);
    }
    if (els.followUpSummary) els.followUpSummary.textContent = summaryText;

    if (els.followUpFullList) {
      const visibleFull = filterFollowUps(state.followUps, state.followUpViewFilter);
      els.followUpFullList.innerHTML = renderFollowUpListHtml(visibleFull);
    }
    if (els.followUpFullSummary) els.followUpFullSummary.textContent = summaryText;
  }

  function renderEmergencyDirectory() {
    if (!els.emergencyDirectoryGrid) return;
    const matches = filterEmergencyHospitals(
      EMERGENCY_HOSPITALS,
      state.emergencyDistrict,
      state.emergencyOnly247
    );
    els.emergencyDirectoryGrid.innerHTML = renderEmergencyHospitalsHtml(matches);
  }

  function renderNotificationsSection() {
    els.notificationList.innerHTML = renderNotificationsHtml(state.notifications);
    const unread = getUnreadCount(state.notifications);
    if (unread > 0) {
      els.notificationCount.textContent = toBanglaDigits(unread);
      els.notificationCount.hidden = false;
      if (els.notifNewPill) {
        els.notifNewPill.textContent = `${toBanglaDigits(unread)}টি নতুন`;
        els.notifNewPill.hidden = false;
      }
    } else {
      els.notificationCount.textContent = '০';
      els.notificationCount.hidden = true;
      if (els.notifNewPill) {
        els.notifNewPill.hidden = true;
      }
    }
  }

  function renderInterestSection() {
    const countText = `${toBanglaDigits(state.interestCount)} জন আগ্রহী`;
    const btnLabel = state.earlyAccessRequested
      ? 'আগ্রহ যুক্ত হয়েছে (বাতিল করতে ক্লিক)'
      : 'আমি আগ্রহী · তালিকায় যুক্ত হন';

    [els.earlyAccessCountEl, els.networkViewCountEl].forEach((el) => {
      if (el) el.textContent = countText;
    });

    [els.earlyAccessBtn, els.networkViewBtn].forEach((btn) => {
      if (!btn) return;
      btn.textContent = btnLabel;
      btn.classList.toggle('btn-primary', !state.earlyAccessRequested);
      btn.classList.toggle('btn-secondary', state.earlyAccessRequested);
    });

    [els.earlyAccessFeedback, els.networkViewFeedback].forEach((feedback) => {
      if (feedback) feedback.hidden = !state.earlyAccessRequested;
    });
  }

  function toggleEarlyAccess() {
    const next = toggleInterestState(BASE_INTEREST_COUNT, state.earlyAccessRequested);
    state.earlyAccessRequested = next.interested;
    state.interestCount = next.count;
    saveInterestFlag(next.interested);
    renderInterestSection();
  }

  function syncFilterButtons(selector, activeValue, dataKey) {
    document.querySelectorAll(selector).forEach((btn) => {
      const isMatch = btn.dataset[dataKey] === activeValue;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function openModal({ kicker, title, bodyHtml, primaryLabel, secondaryLabel = 'বন্ধ করুন', mode = 'info' }) {
    state.modalMode = mode;
    els.modalKicker.textContent = kicker;
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = bodyHtml;

    if (primaryLabel) {
      els.modalPrimaryBtn.textContent = primaryLabel;
      els.modalPrimaryBtn.hidden = false;
    } else {
      els.modalPrimaryBtn.hidden = true;
    }

    els.modalSecondaryBtn.textContent = secondaryLabel;
    els.modalOverlay.hidden = false;
    document.body.style.overflow = 'hidden';

    const focusTarget = els.modalBody.querySelector('input') || els.modalSecondaryBtn;
    focusTarget.focus();
  }

  function closeModal() {
    els.modalOverlay.hidden = true;
    els.modalBody.innerHTML = '';
    state.modalMode = null;
    document.body.style.overflow = '';
  }

  function openRecordModal(recordId) {
    const record = state.records.find((item) => item.id === recordId);
    if (!record) return;

    openModal({
      kicker: 'মেডিকেল ফাইল বিস্তারিত',
      title: record.title,
      bodyHtml: renderFeatureModalBodyHtml({
        fullDescription: `নথির উৎস: ${record.sourceLabel}। প্রয়োজনে এই নথি সম্পর্কে SebaProttoy Ai-তে প্রশ্ন করতে পারেন।`,
        previewRows: record.previewRows,
        demoDisclaimer: 'নমুনা তথ্য: আপনার ব্যক্তিগত তথ্য সম্মতি ছাড়া কখনোই কারো সাথে শেয়ার করা হয় না।',
      }),
      primaryLabel: null,
      secondaryLabel: 'বন্ধ করুন',
      mode: 'info',
    });
  }

  function openEmergencyCallPreview(hospitalId) {
    const hosp = EMERGENCY_HOSPITALS.find((item) => item.id === hospitalId);
    if (!hosp) return;

    openModal({
      kicker: 'জরুরি যোগাযোগ তথ্য',
      title: hosp.name,
      bodyHtml: renderFeatureModalBodyHtml({
        fullDescription: `${hosp.district} · ${hosp.address}`,
        previewRows: [
          { label: 'সাধারণ যোগাযোগ', value: hosp.generalNumber },
          { label: 'জরুরি বিভাগ', value: hosp.emergencyNumber },
          { label: 'জাতীয় জরুরি সেবা', value: '৯৯৯ (টোল ফ্রি)' },
        ],
        demoDisclaimer:
          'সতর্কতা: জরুরি অবস্থায় সরাসরি সরকারি জরুরি হেল্পলাইন ৯৯৯ অথবা ১৬২৬৩ নম্বরে কল করুন।',
      }),
      primaryLabel: null,
      secondaryLabel: 'ঠিক আছে',
      mode: 'info',
    });
  }

  function openAddReminderModal() {
    openModal({
      kicker: 'ফলো-আপ ও রিমাইন্ডার',
      title: 'নতুন রিমাইন্ডার যোগ করুন',
      bodyHtml: renderAddReminderModalBodyHtml(),
      primaryLabel: 'রিমাইন্ডার যুক্ত করুন',
      secondaryLabel: 'বাতিল করুন',
      mode: 'add-reminder',
    });
  }

  function openAddRecordModal() {
    openModal({
      kicker: 'আমার মেডিকেল ফাইল',
      title: 'নতুন মেডিকেল ফাইল যোগ করুন',
      bodyHtml: renderAddRecordModalBodyHtml(),
      primaryLabel: 'নথি যুক্ত করুন',
      secondaryLabel: 'বাতিল করুন',
      mode: 'add-record',
    });
  }

  function handleSaveReminder() {
    const titleInput = document.getElementById('reminder-title-input');
    const dateInput = document.getElementById('reminder-date-input');
    const typeSelect = document.getElementById('reminder-type-select');
    const errorEl = document.getElementById('reminder-form-error');

    if (!titleInput || !dateInput || !typeSelect) return;

    const result = addDemoFollowUp(
      state.followUps,
      titleInput.value,
      dateInput.value,
      typeSelect.value
    );

    if (!result.ok) {
      errorEl.textContent = result.error;
      titleInput.focus();
      return;
    }

    state.followUps = result.items;
    state.followUpFilter = 'all';
    state.followUpViewFilter = 'all';
    syncFilterButtons('[data-followup-filter]', 'all', 'followupFilter');
    syncFilterButtons('[data-followup-view-filter]', 'all', 'followupViewFilter');
    renderFollowUpsSection();
    closeModal();
  }

  function handleSaveRecord() {
    const titleInput = document.getElementById('record-title-input');
    const categorySelect = document.getElementById('record-category-select');
    const noteInput = document.getElementById('record-note-input');
    const errorEl = document.getElementById('record-form-error');

    if (!titleInput || !categorySelect || !noteInput) return;

    const result = addDemoMedicalRecord(
      state.records,
      titleInput.value,
      categorySelect.value,
      noteInput.value
    );

    if (!result.ok) {
      errorEl.textContent = result.error;
      titleInput.focus();
      return;
    }

    state.records = result.items;
    state.recordFilter = 'all';
    state.lockerRecordFilter = 'all';
    syncFilterButtons('[data-record-filter]', 'all', 'recordFilter');
    syncFilterButtons('[data-locker-filter]', 'all', 'lockerFilter');
    renderMedicalLocker();
    closeModal();
  }

  function handleSearchInput(query) {
    const trimmed = String(query || '').trim();
    els.searchClearBtn.hidden = trimmed.length === 0;

    if (!trimmed) {
      els.searchDropdown.hidden = true;
      els.searchResultsList.innerHTML = '';
      return;
    }

    const matches = filterHealthcareItems(trimmed, DEMO_SEARCH_ITEMS);
    els.searchResultsList.innerHTML = renderSearchResultsHtml(matches, trimmed);
    els.searchDropdown.hidden = false;
  }

  function handleSearchSelect(searchId) {
    const item = DEMO_SEARCH_ITEMS.find((entry) => entry.id === searchId);
    if (!item) return;

    if (item.targetView === 'cost' && item.serviceId) {
      state.costService = item.serviceId;
      if (els.costServiceSelect) els.costServiceSelect.value = item.serviceId;
      renderCostFinder();
    }
    switchView(item.targetView || 'cost');
  }

  function addAfterVisitFollowUp() {
    if (state.afterVisitReminderAdded) return;
    const result = addDemoFollowUp(
      state.followUps,
      'ডাক্তারের পরামর্শ অনুযায়ী ৭ দিন পর ফলো-আপ (ভিজিট সহকারী)',
      '০৫ ডিসেম্বর ২০২৬ · বিকাল ৫:০০',
      'ফলো-আপ ভিজিট'
    );
    if (result.ok) {
      state.followUps = result.items;
      state.afterVisitReminderAdded = true;
      renderFollowUpsSection();
      if (els.afterVisitFeedback) els.afterVisitFeedback.hidden = false;
    }
  }

  function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour >= 12 && hour < 17) return 'শুভ অপরাহ্ন';
    if (hour >= 17 && hour < 20) return 'শুভ সন্ধ্যা';
    if (hour >= 20 || hour < 5) return 'শুভ রাত্রি';
    return 'শুভ সকাল';
  }

  function renderProfileSection() {
    const user = state.userProfile || DEFAULT_SAMPLE_USER;
    const isLoggedIn = Boolean(user.loggedIn);
    const recordCountText = `${toBanglaDigits(state.records.length)}টি`;
    const timeGreeting = getTimeGreeting();

    if (isLoggedIn) {
      const phoneDisplay = toBanglaDigits(user.phone || '01711000000');
      const districtText = user.district || 'ঢাকা';
      const areaText = user.area || districtText;
      const bloodText = user.bloodGroup || 'O+';

      if (els.sidebarProfileName) els.sidebarProfileName.textContent = user.name;
      if (els.sidebarProfileSub) els.sidebarProfileSub.textContent = `${districtText} · রক্তের গ্রুপ ${bloodText}`;
      if (els.topbarProfileName) els.topbarProfileName.textContent = user.name;
      if (els.topbarProfileRole) els.topbarProfileRole.textContent = 'প্রোফাইল ও অ্যাকাউন্ট';
      if (els.popoverProfileName) els.popoverProfileName.textContent = user.name;
      if (els.popoverProfileSub) els.popoverProfileSub.textContent = `${areaText} · ${phoneDisplay}`;
      if (els.popoverProfileBlood) els.popoverProfileBlood.textContent = bloodText;
      if (els.popoverProfileRecords) els.popoverProfileRecords.textContent = recordCountText;
      if (els.profileAuthBadge) els.profileAuthBadge.textContent = 'সক্রিয় সেশন';
      if (els.profileLogoutBtn) els.profileLogoutBtn.hidden = false;
      if (els.welcomeGreeting) els.welcomeGreeting.textContent = `${timeGreeting}, ${user.name}`;
    } else {
      if (els.sidebarProfileName) els.sidebarProfileName.textContent = 'অতিথি ব্যবহারকারী';
      if (els.sidebarProfileSub) els.sidebarProfileSub.textContent = 'লগইন বা সাইন আপ করুন';
      if (els.topbarProfileName) els.topbarProfileName.textContent = 'অ্যাকাউন্ট';
      if (els.topbarProfileRole) els.topbarProfileRole.textContent = 'লগইন / সাইন আপ';
      if (els.popoverProfileName) els.popoverProfileName.textContent = 'অতিথি ব্যবহারকারী';
      if (els.popoverProfileSub) els.popoverProfileSub.textContent = 'ব্যক্তিগত প্রোফাইল দেখতে লগইন করুন';
      if (els.popoverProfileBlood) els.popoverProfileBlood.textContent = '—';
      if (els.popoverProfileRecords) els.popoverProfileRecords.textContent = recordCountText;
      if (els.profileAuthBadge) els.profileAuthBadge.textContent = 'লগআউট অবস্থায়';
      if (els.profileLogoutBtn) els.profileLogoutBtn.hidden = true;
      if (els.welcomeGreeting) {
        els.welcomeGreeting.innerHTML = formatBrandText(`${timeGreeting}, SebaProttoy-এ স্বাগতম`);
      }
    }
  }

  function openLoginModal() {
    openModal({
      kicker: 'ব্যবহারকারী অ্যাকাউন্ট',
      title: 'অ্যাকাউন্টে লগইন (Login)',
      bodyHtml: renderLoginModalBodyHtml(),
      primaryLabel: 'লগইন করুন',
      secondaryLabel: 'বাতিল',
      mode: 'login',
    });
  }

  function openSignUpModal() {
    openModal({
      kicker: 'নতুন ব্যবহারকারী নিবন্ধন',
      title: 'নতুন অ্যাকাউন্ট তৈরি (Sign Up)',
      bodyHtml: renderSignUpModalBodyHtml(),
      primaryLabel: 'সাইন আপ সম্পন্ন করুন',
      secondaryLabel: 'বাতিল',
      mode: 'signup',
    });
  }

  function handleLoginSubmit() {
    const phoneInput = document.getElementById('login-phone-input');
    const passInput = document.getElementById('login-password-input');
    const errorEl = document.getElementById('login-form-error');
    if (!phoneInput || !passInput) return;

    const result = authenticateDemoUser(
      state.registeredUsers,
      phoneInput.value,
      passInput.value
    );

    if (!result.ok) {
      if (errorEl) errorEl.textContent = result.error;
      phoneInput.focus();
      return;
    }

    state.userProfile = { ...result.profile, loggedIn: true };
    saveUserProfile(state.userProfile);
    renderProfileSection();
    closeModal();
  }

  function handleSignUpSubmit() {
    const nameInput = document.getElementById('signup-name-input');
    const phoneInput = document.getElementById('signup-phone-input');
    const districtSelect = document.getElementById('signup-district-select');
    const bloodSelect = document.getElementById('signup-blood-select');
    const passInput = document.getElementById('signup-password-input');
    const errorEl = document.getElementById('signup-form-error');
    if (!nameInput || !phoneInput || !districtSelect || !bloodSelect || !passInput) return;

    const result = validateSignUpInput({
      name: nameInput.value,
      phone: phoneInput.value,
      district: districtSelect.value,
      bloodGroup: bloodSelect.value,
      password: passInput.value,
    });

    if (!result.ok) {
      if (errorEl) errorEl.textContent = result.error;
      nameInput.focus();
      return;
    }

    const newAccount = {
      ...result.profile,
      password: passInput.value,
    };

    const existingIdx = state.registeredUsers.findIndex((u) => u.phone === newAccount.phone);
    if (existingIdx >= 0) {
      state.registeredUsers[existingIdx] = newAccount;
    } else {
      state.registeredUsers.push(newAccount);
    }
    saveUsersList(state.registeredUsers);

    state.userProfile = { ...result.profile, loggedIn: true };
    saveUserProfile(state.userProfile);
    renderProfileSection();
    closeModal();
  }

  function logoutUser() {
    state.userProfile = {
      ...(state.userProfile || DEFAULT_SAMPLE_USER),
      loggedIn: false,
    };
    saveUserProfile(state.userProfile);
    renderProfileSection();
  }

  function init() {
    applyTheme(state.theme);
    applySoundState(state.soundEnabled);
    renderProfileSection();
    renderBondhuThread();
    renderBondhuHistory();
    renderCostFinder();
    renderBillAnalyzer();
    renderVisitAssistant();
    renderMedicalLocker();
    renderFollowUpsSection();
    renderEmergencyDirectory();
    renderNotificationsSection();
    renderInterestSection();
    switchView('dashboard');

    if (els.afterVisitInput && !els.afterVisitInput.value) {
      els.afterVisitInput.value = state.afterVisitNote;
    }
  }

  return {
    state,
    els,
    init,
    toggleTheme,
    toggleSound,
    playClickSound,
    switchView,
    renderProfileSection,
    openLoginModal,
    openSignUpModal,
    handleLoginSubmit,
    handleSignUpSubmit,
    logoutUser,
    renderBondhuThread,
    renderBondhuHistory,
    selectBondhuSession,
    deleteBondhuSession,
    sendBondhuMessage,
    resetBondhuChat,
    toggleVoiceSpeaker,
    startBanglaVoiceDictation,
    renderCostFinder,
    renderBillAnalyzer,
    handleBillFileSelection,
    triggerCameraScanPreview,
    updateVisitSelectedCount,
    clearSelectedSymptoms,
    renderVisitAssistant,
    renderMedicalLocker,
    handleLockerUploadSubmit,
    renderFollowUpsSection,
    renderEmergencyDirectory,
    renderNotificationsSection,
    renderInterestSection,
    toggleEarlyAccess,
    syncFilterButtons,
    openRecordModal,
    openEmergencyCallPreview,
    openAddReminderModal,
    openAddRecordModal,
    handleSaveReminder,
    handleSaveRecord,
    closeModal,
    handleSearchInput,
    handleSearchSelect,
    addAfterVisitFollowUp,
    toggleFollowUp: (id) => {
      state.followUps = toggleFollowUpById(state.followUps, id);
      renderFollowUpsSection();
    },
    setFollowUpFilter: (filter) => {
      state.followUpFilter = filter;
      syncFilterButtons('[data-followup-filter]', filter, 'followupFilter');
      renderFollowUpsSection();
    },
    setFollowUpViewFilter: (filter) => {
      state.followUpViewFilter = filter;
      syncFilterButtons('[data-followup-view-filter]', filter, 'followupViewFilter');
      renderFollowUpsSection();
    },
    setRecordFilter: (category) => {
      state.recordFilter = category;
      syncFilterButtons('[data-record-filter]', category, 'recordFilter');
      renderMedicalLocker();
    },
    setLockerFilter: (category) => {
      state.lockerRecordFilter = category;
      syncFilterButtons('[data-locker-filter]', category, 'lockerFilter');
      renderMedicalLocker();
    },
    readNotification: (id) => {
      state.notifications = markNotificationAsRead(state.notifications, id);
      renderNotificationsSection();
    },
    readAllNotifications: () => {
      state.notifications = markAllNotificationsAsRead(state.notifications);
      renderNotificationsSection();
    },
  };
}

  ns.dashboard = {
    VIEW_META,
    createDashboardController,
  };
})((window.SebaProttoy = window.SebaProttoy || {}));
