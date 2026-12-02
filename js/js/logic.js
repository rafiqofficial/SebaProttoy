/**
 * SebaProttoy — Round 1 Static UI Mockup Helpers
 * Client-side preset filtering & UI preview state only (no backend, database, or real AI engine).
 */

((ns) => {
  const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBanglaDigits(value) {
  return String(value ?? '').replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)]);
}

function normalizeSearchText(text) {
  return String(text || '').trim().toLowerCase();
}

function filterHealthcareItems(query, items) {
  const normalized = normalizeSearchText(query);
  if (!normalized) {
    return [];
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    const haystack = [
      item.title,
      item.category,
      item.summary,
      ...(Array.isArray(item.keywords) ? item.keywords : []),
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(normalized)) {
      return true;
    }

    return tokens.length > 1 && tokens.every((token) => haystack.includes(token));
  });
}

function filterCostEntries(entries, district, serviceId) {
  return entries.filter((entry) => {
    const districtMatch = !district || district === 'all' || entry.district === district;
    const serviceMatch = !serviceId || serviceId === 'all' || entry.serviceId === serviceId;
    return districtMatch && serviceMatch;
  });
}

function analyzeBillItems(billItems) {
  let calculatedTotal = 0;
  const analyzedRows = billItems.map((row) => {
    const expectedLineTotal = row.quantity * row.unitPrice;
    const hasMismatch = expectedLineTotal !== row.billedTotal;
    calculatedTotal += expectedLineTotal;

    return {
      ...row,
      expectedLineTotal,
      hasMismatch,
      difference: row.billedTotal - expectedLineTotal,
    };
  });

  const billedGrandTotal = billItems.reduce((sum, row) => sum + row.billedTotal, 0);
  const discrepancyCount = analyzedRows.filter((row) => row.hasMismatch).length;

  return {
    rows: analyzedRows,
    calculatedTotal,
    billedGrandTotal,
    totalDifference: billedGrandTotal - calculatedTotal,
    discrepancyCount,
  };
}

function buildVisitPreparation(selectedSymptomIds, customNote, symptomLibrary) {
  const matched = symptomLibrary.filter((item) => selectedSymptomIds.includes(item.id));
  const noteTrimmed = String(customNote || '').trim();

  if (matched.length === 0 && !noteTrimmed) {
    return {
      ok: false,
      error: 'অনুগ্রহ করে অন্তত একটি উপসর্গ নির্বাচন করুন অথবা লিখে বা মুখে বলে আপনার সমস্যা জানান।',
      summaryPoints: [],
      questions: [],
    };
  }

  const summaryPoints = matched.map((item) => item.summaryLine);
  if (noteTrimmed) {
    summaryPoints.push(`রোগীর নিজস্ব বর্ণনা: ${noteTrimmed}`);
  }

  const questionSet = [];
  matched.forEach((item) => {
    item.questions.forEach((q) => {
      if (!questionSet.includes(q)) {
        questionSet.push(q);
      }
    });
  });

  if (questionSet.length === 0) {
    questionSet.push('এই সমস্যার জন্য কোনো নির্দিষ্ট পরীক্ষা বা জীবনযাত্রার পরিবর্তন প্রয়োজন কি?');
    questionSet.push('কতদিন পর পরবর্তী ফলো-আপ দেখানো উচিত?');
    questionSet.push('কোনো সতর্কতামূলক লক্ষণ দেখা দিলে দ্রুত যোগাযোগ করতে হবে?');
  }

  return {
    ok: true,
    error: '',
    summaryPoints,
    questions: questionSet,
  };
}

function buildAfterVisitSummary(noteText) {
  const trimmed = String(noteText || '').trim();
  if (!trimmed) {
    return {
      ok: false,
      error: 'অনুগ্রহ করে ডাক্তারের নির্দেশনা লিখুন, ভয়েস নোট বলুন অথবা নমুনা নোট ব্যবহার করুন।',
      medicines: [],
      tests: [],
      followUp: '',
      nextQuestions: [],
    };
  }

  return {
    ok: true,
    error: '',
    sourceNote: trimmed,
    medicines: [
      'চিকিৎসকের প্রেসক্রিপশন অনুযায়ী নির্ধারিত সময় ও খাবার পর ওষুধ গ্রহণ (নমুনা)',
      'অ্যান্টিবায়োটিক বা কোর্স-ভিত্তিক ওষুধ থাকলে সম্পূর্ণ কোর্স শেষ করা',
    ],
    tests: [
      'প্রস্তাবিত রক্ত পরীক্ষা (সিবিসি / প্রয়োজনীয় প্যানেল) — সকালে খালি পেটে যাচাই করুন (নমুনা)',
    ],
    followUp: '৭ দিন পর পরীক্ষার রিপোর্টসহ পুনরায় পরামর্শ (নমুনা সময়সূচি)',
    nextQuestions: [
      'কোনো ওষুধে পার্শ্বপ্রতিক্রিয়া বা অস্বস্তি হলে বিকল্প কী নেওয়া যাবে?',
      'রিপোর্ট পাওয়ার পর ফলো-আপের আগে বিশেষ কোনো খাবার এড়িয়ে চলতে হবে কি?',
    ],
  };
}

function toggleInterestState(baseCount, currentlyInterested) {
  const nextInterested = !currentlyInterested;
  const nextCount = nextInterested ? baseCount + 1 : baseCount;
  return {
    interested: nextInterested,
    count: nextCount,
  };
}

function toggleThemeMode(currentTheme) {
  return currentTheme === 'dark' ? 'light' : 'dark';
}

function generateBondhuReply(userMessage, activeTopic, knowledgeEntries) {
  const normalized = normalizeSearchText(userMessage);
  if (!normalized) {
    return {
      ok: false,
      error: 'অনুগ্রহ করে আপনার প্রশ্নটি লিখুন বা মাইক্রোফোন ব্যবহার করে বলুন।',
      reply: null,
    };
  }

  // Try keyword match first across all Bondhu knowledge topics
  const matchedEntry = knowledgeEntries.find((entry) =>
    entry.keywords.some((kw) => normalized.includes(kw.toLowerCase()))
  );

  const fallbackEntry =
    knowledgeEntries.find((entry) => entry.topic === activeTopic) || knowledgeEntries[0];

  const chosen = matchedEntry || fallbackEntry;

  return {
    ok: true,
    error: '',
    reply: {
      id: `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      topic: chosen.topic,
      title: chosen.title,
      body: chosen.answer,
      bullets: chosen.bullets || [],
      sourceLabel: chosen.sourceLabel,
      actionView: chosen.actionView || null,
      actionLabel: chosen.actionLabel || '',
    },
  };
}

function filterFollowUps(followUps, filterStatus) {
  if (filterStatus === 'pending') {
    return followUps.filter((item) => !item.completed);
  }
  if (filterStatus === 'completed') {
    return followUps.filter((item) => item.completed);
  }
  return followUps;
}

function toggleFollowUpById(followUps, id) {
  return followUps.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item
  );
}

function getPendingFollowUpCount(followUps) {
  return followUps.filter((item) => !item.completed).length;
}

function addDemoFollowUp(followUps, title, dateLabel, typeLabel) {
  const trimmedTitle = String(title || '').trim();
  const trimmedDate = String(dateLabel || '').trim();
  const trimmedType = String(typeLabel || '').trim() || 'নমুনা রিমাইন্ডার';

  if (!trimmedTitle || !trimmedDate) {
    return {
      ok: false,
      error: 'অনুগ্রহ করে রিমাইন্ডারের শিরোনাম ও সময় লিখুন।',
      items: followUps,
    };
  }

  const nextItem = {
    id: `followup-demo-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: trimmedTitle,
    dateLabel: trimmedDate,
    typeLabel: trimmedType,
    locationLabel: 'ব্যক্তিগত নোট (নমুনা)',
    completed: false,
  };

  return {
    ok: true,
    error: '',
    items: [nextItem, ...followUps],
  };
}

function filterRecordsByCategory(records, category) {
  if (!category || category === 'all') {
    return records;
  }
  return records.filter((record) => record.categoryKey === category);
}

function addDemoMedicalRecord(records, title, categoryKey, note, hospitalLab = '', customDateLabel = '') {
  const trimmedTitle = String(title || '').trim();
  if (!trimmedTitle) {
    return {
      ok: false,
      error: 'অনুগ্রহ করে মেডিকেল নথির নাম লিখুন।',
      items: records,
    };
  }

  const categoryLabels = {
    lab: 'ল্যাব রিপোর্ট',
    prescription: 'প্রেসক্রিপশন',
    imaging: 'ইমেজিং রিপোর্ট',
    surgery: 'সার্জারি ইতিহাস',
  };

  const resolvedDate = String(customDateLabel || '').trim() || getBanglaTodayLabel();
  const resolvedSource = String(hospitalLab || '').trim() || 'ব্যবহারকারী সংরক্ষিত ফাইল';
  const resolvedNote = String(note || '').trim() || 'ব্যক্তিগত মেডিকেল লকারে সংরক্ষিত নথি';

  const nextRecord = {
    id: `rec-demo-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: trimmedTitle,
    categoryKey: categoryKey || 'lab',
    categoryLabel: categoryLabels[categoryKey] || 'ল্যাব রিপোর্ট',
    dateLabel: resolvedDate,
    sourceLabel: resolvedSource,
    summaryText: resolvedNote,
    previewRows: [
      { label: 'নথির ধরন', value: categoryLabels[categoryKey] || 'ল্যাব রিপোর্ট' },
      { label: 'তারিখ', value: resolvedDate },
      { label: 'হাসপাতাল / ল্যাব', value: resolvedSource },
      { label: 'সংক্ষিপ্ত নোট', value: resolvedNote },
    ],
  };

  return {
    ok: true,
    error: '',
    items: [nextRecord, ...records],
  };
}

const BANGLA_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

function getBanglaTodayLabel(dateObj = new Date()) {
  const day = toBanglaDigits(String(dateObj.getDate()).padStart(2, '0'));
  const month = BANGLA_MONTHS[dateObj.getMonth()] || 'নভেম্বর';
  const year = toBanglaDigits(dateObj.getFullYear());
  return `${day} ${month} ${year}`;
}

function validateSignUpInput({ name, phone, district, bloodGroup, password }) {
  const cleanName = String(name || '').trim();
  const cleanPhone = String(phone || '').trim();
  const cleanDistrict = String(district || '').trim();
  const cleanBlood = String(bloodGroup || '').trim();
  const cleanPass = String(password || '');

  if (!cleanName) {
    return { ok: false, error: 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।' };
  }
  if (cleanPhone.length < 6) {
    return { ok: false, error: 'অনুগ্রহ করে সঠিক মোবাইল নম্বর লিখুন।' };
  }
  if (!cleanDistrict) {
    return { ok: false, error: 'অনুগ্রহ করে আপনার জেলা নির্বাচন করুন।' };
  }
  if (!cleanBlood) {
    return { ok: false, error: 'অনুগ্রহ করে আপনার রক্তের গ্রুপ নির্বাচন করুন।' };
  }
  if (cleanPass.length < 4) {
    return { ok: false, error: 'পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।' };
  }

  return {
    ok: true,
    error: '',
    profile: {
      name: cleanName,
      phone: cleanPhone,
      district: cleanDistrict,
      area: cleanDistrict,
      bloodGroup: cleanBlood,
      allergy: 'পেনিসিলিন গ্রুপের ওষুধে অ্যালার্জি (নমুনা)',
      loggedIn: true,
    },
  };
}

function authenticateDemoUser(usersList, phone, password) {
  const cleanPhone = String(phone || '').trim();
  const cleanPass = String(password || '');

  if (!cleanPhone || !cleanPass) {
    return { ok: false, error: 'মোবাইল নম্বর ও পাসওয়ার্ড লিখুন।' };
  }

  const found = (usersList || []).find(
    (u) => u.phone === cleanPhone && u.password === cleanPass
  );

  if (!found) {
    return { ok: false, error: 'মোবাইল নম্বর বা পাসওয়ার্ড সঠিক নয়। নতুন হলে সাইন আপ করুন।' };
  }

  return {
    ok: true,
    error: '',
    profile: {
      name: found.name,
      phone: found.phone,
      district: found.district,
      area: found.area || found.district,
      bloodGroup: found.bloodGroup,
      allergy: found.allergy || 'পেনিসিলিন গ্রুপের ওষুধে অ্যালার্জি (নমুনা)',
      loggedIn: true,
    },
  };
}

function filterEmergencyHospitals(hospitals, district, only247) {
  return hospitals.filter((hospital) => {
    const districtMatch = !district || district === 'all' || hospital.district === district;
    const serviceMatch = !only247 || hospital.is247 === true;
    return districtMatch && serviceMatch;
  });
}

function getUnreadCount(notifications) {
  return notifications.filter((item) => !item.read).length;
}

function markNotificationAsRead(notifications, id) {
  return notifications.map((item) =>
    item.id === id ? { ...item, read: true } : item
  );
}

function markAllNotificationsAsRead(notifications) {
  return notifications.map((item) => ({ ...item, read: true }));
}

function splitCostEntriesBySector(entries) {
  const list = Array.isArray(entries) ? entries : [];
  const publicHospitals = list.filter((entry) => entry.sector === 'public');
  const privateHospitals = list.filter((entry) => entry.sector !== 'public');
  return {
    publicHospitals,
    privateHospitals,
  };
}

function upsertAiChatSession(sessions, activeSessionId, messages, topic = 'general', updatedAtLabel = '') {
  const list = Array.isArray(sessions) ? [...sessions] : [];
  const safeMessages = Array.isArray(messages) ? [...messages] : [];
  const firstUserMsg = safeMessages.find((m) => m.sender === 'user');
  if (!firstUserMsg) {
    return {
      sessionId: activeSessionId || null,
      sessions: list,
    };
  }

  const rawTitle = String(firstUserMsg.text || '').trim();
  const title = rawTitle.length > 44 ? `${rawTitle.slice(0, 44)}...` : rawTitle;
  const resolvedId = activeSessionId || `chat-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const resolvedTime = updatedAtLabel || getBanglaTodayLabel();

  const nextSession = {
    id: resolvedId,
    title,
    topic: topic || 'general',
    updatedAtLabel: resolvedTime,
    messages: safeMessages,
  };

  const filtered = list.filter((item) => item.id !== resolvedId);
  return {
    sessionId: resolvedId,
    sessions: [nextSession, ...filtered].slice(0, 20),
  };
}

  ns.logic = {
    toBanglaDigits,
    normalizeSearchText,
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
    splitCostEntriesBySector,
    upsertAiChatSession,
  };
})((window.SebaProttoy = window.SebaProttoy || {}));
