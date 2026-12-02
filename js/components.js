/**
 * SebaProttoy — Safe HTML Template & Component Renderers
 * Every dynamic value passes through escapeHtml() before DOM insertion.
 */

((ns) => {
  const { toBanglaDigits, splitCostEntriesBySector } = ns.logic;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBrandText(value) {
  return escapeHtml(value).replace(/SebaProttoy/g, '<span class="brand-wordmark">SebaProttoy</span>');
}

function formatBdt(amount) {
  return `৳ ${toBanglaDigits(Number(amount || 0).toLocaleString('en-US'))}`;
}

function renderSearchResultsHtml(results, query) {
  if (!results.length) {
    return `
      <div class="search-empty-state">
        “${escapeHtml(query)}” সংক্রান্ত কোনো নমুনা ফলাফল পাওয়া যায়নি। যেমন: “রক্ত”, “সার্জারি”, “বিল” বা “জরুরি” লিখে চেষ্টা করুন।
      </div>
    `;
  }

  return results
    .map(
      (item) => `
      <button type="button" class="search-result-btn" data-search-id="${escapeHtml(item.id)}">
        <div>
          <div class="search-result-title">${escapeHtml(item.title)}</div>
          <div class="search-result-meta">${escapeHtml(item.category)} · ${escapeHtml(item.summary)}</div>
        </div>
        <span class="search-result-estimate tabular-nums">${escapeHtml(item.demoEstimate)}</span>
      </button>
    `
    )
    .join('');
}

function renderCostHospitalRowsHtml(items, showServiceTag) {
  if (!items.length) {
    return `
      <div class="empty-state-box">
        নির্বাচিত ফিল্টারে এই তালিকায় কোনো নমুনা হাসপাতাল পাওয়া যায়নি।
      </div>
    `;
  }

  return items
    .map((item, idx) => {
      const rawPriceLabel = String(item.priceTypeLabel || 'আনুমানিক মূল্য').replace(/^নমুনা\s*/, '');
      return `
      <article class="cost-hospital-row">
        <span class="cost-row-num tabular-nums">${toBanglaDigits(idx + 1)}</span>
        <div class="cost-row-info">
          <h4 class="cost-row-name">${escapeHtml(item.hospitalName)}</h4>
          <div class="cost-row-meta tabular-nums">
            <span>${escapeHtml(item.address)}</span>
            <span>·</span>
            <span>${escapeHtml(item.contact)}</span>
          </div>
          ${
            showServiceTag
              ? `<div class="cost-row-service-tag">${escapeHtml(item.serviceName)}</div>`
              : ''
          }
        </div>
        <div class="cost-row-price-box">
          <div class="cost-row-price-label">নমুনা বিল · ${escapeHtml(rawPriceLabel)}</div>
          <div class="cost-row-price-val tabular-nums">${escapeHtml(item.priceDisplay)}</div>
        </div>
      </article>
    `;
    })
    .join('');
}

function renderCostComparisonHtml(entries, meta = {}) {
  const list = Array.isArray(entries) ? entries : [];
  if (!list.length) {
    return `
      <div class="empty-state-box">
        নির্বাচিত জেলা ও পরীক্ষার জন্য আপাতত কোনো নমুনা তুলনা পাওয়া যায়নি। “সব জেলা” নির্বাচন করে দেখুন।
      </div>
    `;
  }

  const { publicHospitals, privateHospitals } = splitCostEntriesBySector(list);
  const districtShort = !meta.district || meta.district === 'all' ? 'সব জেলা' : meta.district;
  const districtLabel = !meta.district || meta.district === 'all' ? 'সব জেলা (নমুনা)' : `${meta.district} জেলা`;
  const showServiceTag = !meta.serviceId || meta.serviceId === 'all';
  const serviceTitle = meta.serviceTitle || 'সকল পরীক্ষা ও সার্জারি (নমুনা তালিকা)';
  const categoryLabel = meta.categoryLabel || 'সরকারি ও বেসরকারি তুলনা';
  const includedText =
    meta.included || list[0]?.included || 'নির্বাচিত পরীক্ষার মূল ল্যাব রিপোর্ট ও প্রাথমিক প্রসেসিং';
  const excludedText =
    meta.excluded || list[0]?.excluded || 'ডাক্তার কনসালটেশন, জরুরি হোম কালেকশন বা অতিরিক্ত টেস্ট';

  return `
    <div class="cost-overview-banner">
      <div class="cost-overview-main">
        <div class="cost-overview-kicker-row">
          <div class="cost-overview-kicker">${escapeHtml(districtLabel)} · ${escapeHtml(categoryLabel)}</div>
          <span class="cost-sample-bill-badge">নমুনা বিল</span>
        </div>
        <h2 class="cost-overview-title">${escapeHtml(serviceTitle)}</h2>
        <div class="cost-inc-exc-grid">
          <div class="cost-inc-box">
            <div class="cost-inc-label is-included">অন্তর্ভুক্ত থাকে</div>
            <div class="cost-inc-text">${escapeHtml(includedText)}</div>
          </div>
          <div class="cost-inc-box">
            <div class="cost-inc-label is-excluded">আলাদা হতে পারে</div>
            <div class="cost-inc-text">${escapeHtml(excludedText)}</div>
          </div>
        </div>
      </div>

      <div class="cost-sector-counts">
        <div class="cost-count-badge is-public">
          <span class="cost-count-label">সরকারি হাসপাতাল</span>
          <span class="cost-count-num tabular-nums">${toBanglaDigits(publicHospitals.length)}টি</span>
        </div>
        <div class="cost-count-badge is-private">
          <span class="cost-count-label">বেসরকারি হাসপাতাল</span>
          <span class="cost-count-num tabular-nums">${toBanglaDigits(privateHospitals.length)}টি</span>
        </div>
      </div>
    </div>

    <div class="cost-split-columns">
      <section class="cost-sector-panel is-public" aria-label="সরকারি হাসপাতালসমূহ">
        <header class="cost-sector-header is-public">
          <div class="cost-sector-title-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 21h18"></path>
              <path d="M5 21V7l8-4v18"></path>
              <path d="M19 21V11l-6-4"></path>
              <path d="M9 9v.01"></path>
              <path d="M9 12v.01"></path>
              <path d="M9 15v.01"></path>
              <path d="M9 18v.01"></path>
            </svg>
            <h3 class="cost-sector-title">সরকারি হাসপাতালসমূহ (${escapeHtml(districtShort)})</h3>
          </div>
          <span class="cost-sector-pill tabular-nums">${toBanglaDigits(publicHospitals.length)}টি</span>
        </header>
        <div class="cost-sector-list">
          ${renderCostHospitalRowsHtml(publicHospitals, showServiceTag)}
        </div>
      </section>

      <section class="cost-sector-panel is-private" aria-label="বেসরকারি হাসপাতালসমূহ">
        <header class="cost-sector-header is-private">
          <div class="cost-sector-title-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="4" y="3" width="16" height="18" rx="2"></rect>
              <path d="M12 8v6"></path>
              <path d="M9 11h6"></path>
            </svg>
            <h3 class="cost-sector-title">বেসরকারি হাসপাতালসমূহ (${escapeHtml(districtShort)})</h3>
          </div>
          <span class="cost-sector-pill tabular-nums">${toBanglaDigits(privateHospitals.length)}টি</span>
        </header>
        <div class="cost-sector-list">
          ${renderCostHospitalRowsHtml(privateHospitals, showServiceTag)}
        </div>
      </section>
    </div>
  `;
}

function renderBillAnalysisHtml(billPreset, analysis) {
  const rowsHtml = analysis.rows
    .map(
      (row) => `
      <tr class="${row.hasMismatch ? 'is-mismatch' : ''}">
        <td>
          <div><strong>${escapeHtml(row.name)}</strong></div>
          <div class="comparison-meta">${escapeHtml(row.explanation)}</div>
        </td>
        <td class="is-num tabular-nums">${toBanglaDigits(row.quantity)}</td>
        <td class="is-num tabular-nums">${formatBdt(row.unitPrice)}</td>
        <td class="is-num tabular-nums">${formatBdt(row.billedTotal)}</td>
        <td class="is-num tabular-nums">${formatBdt(row.expectedLineTotal)}</td>
        <td>
          ${
            row.hasMismatch
              ? `<span class="mismatch-label">পার্থক্য (+${formatBdt(row.difference)})</span>`
              : '<span class="match-label">হিসাব সঠিক</span>'
          }
        </td>
      </tr>
    `
    )
    .join('');

  return `
    <div class="bill-summary-grid">
      <div class="summary-metric">
        <div class="summary-metric-label">বিলে উল্লিখিত মোট</div>
        <div class="summary-metric-value tabular-nums">${formatBdt(analysis.billedGrandTotal)}</div>
      </div>
      <div class="summary-metric">
        <div class="summary-metric-label">পুনঃহিসাবকৃত মোট</div>
        <div class="summary-metric-value tabular-nums">${formatBdt(analysis.calculatedTotal)}</div>
      </div>
      <div class="summary-metric">
        <div class="summary-metric-label">হিসাব পর্যালোচনা</div>
        <div class="summary-metric-value tabular-nums ${analysis.discrepancyCount > 0 ? 'is-warning' : ''}">
          ${
            analysis.discrepancyCount > 0
              ? `${toBanglaDigits(analysis.discrepancyCount)}টি খাতে পার্থক্য`
              : 'সব হিসাব সামঞ্জস্যপূর্ণ'
          }
        </div>
      </div>
    </div>

    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>বিলের খাত ও সহজ বাংলা ব্যাখ্যা</th>
            <th class="is-num">সংখ্যা</th>
            <th class="is-num">একক মূল্য</th>
            <th class="is-num">বিলে ধরা মূল্য</th>
            <th class="is-num">সঠিক হিসাব</th>
            <th>পর্যালোচনা</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>

    <div class="view-notice-banner">
      <strong>রেফারেন্স ও ব্যাখ্যা:</strong> ${escapeHtml(billPreset.referenceSummary)}।
      কোনো হিসাব বুঝতে অসুবিধা হলে হাসপাতালের বিলিং ডেস্কে বিনীতভাবে খাতটি যাচাই করে নিতে পারেন।
    </div>
  `;
}

function renderVisitPrepOutputHtml(prepResult) {
  if (!prepResult.ok) {
    return `<div class="form-error">${escapeHtml(prepResult.error)}</div>`;
  }

  const summaryHtml = prepResult.summaryPoints
    .map((point) => `<li><span>•</span><span>${escapeHtml(point)}</span></li>`)
    .join('');

  const questionsHtml = prepResult.questions
    .map(
      (q, index) => `
      <li>
        <input id="visit-q-${index}" type="checkbox" />
        <label for="visit-q-${index}">${escapeHtml(q)}</label>
      </li>
    `
    )
    .join('');

  return `
    <div class="visit-output-grid">
      <div class="panel-card">
        <h3 class="panel-title">ডাক্তারকে যা বলবেন (ভিজিট সামারি)</h3>
        <p class="panel-subtitle">আপনার লক্ষণগুলোর গুছানো সারসংক্ষেপ</p>
        <ul class="visit-checklist" style="margin-top: 12px;">${summaryHtml}</ul>
      </div>
      <div class="panel-card">
        <h3 class="panel-title">ডাক্তারকে করার প্রশ্নাবলি</h3>
        <p class="panel-subtitle">চেম্বারে যে বিষয়গুলো জেনে নেওয়া ভালো</p>
        <ul class="visit-checklist" style="margin-top: 12px;">${questionsHtml}</ul>
      </div>
    </div>
  `;
}

function renderAfterVisitOutputHtml(afterResult) {
  if (!afterResult.ok) {
    return `<div class="form-error">${escapeHtml(afterResult.error)}</div>`;
  }

  const medHtml = afterResult.medicines
    .map((m) => `<div>• ${escapeHtml(m)}</div>`)
    .join('');

  const testHtml = afterResult.tests
    .map((t) => `<div>• ${escapeHtml(t)}</div>`)
    .join('');

  const quesHtml = afterResult.nextQuestions
    .map(
      (q, index) => `
      <li>
        <input id="after-q-${index}" type="checkbox" />
        <label for="after-q-${index}">${escapeHtml(q)}</label>
      </li>
    `
    )
    .join('');

  return `
    <div class="visit-output-grid">
      <div class="panel-card">
        <h3 class="panel-title">সহজ বাংলায় নির্দেশনা সারসংক্ষেপ</h3>
        <p class="panel-subtitle">আপনার দেওয়া নোট বা ভয়েস থেকে সাজানো</p>
        <div class="modal-detail-list" style="margin-top: 10px;">
          <div class="modal-detail-row">
            <span class="modal-detail-label">ওষুধের নিয়ম</span>
            <div class="modal-detail-value">${medHtml}</div>
          </div>
          <div class="modal-detail-row">
            <span class="modal-detail-label">প্রস্তাবিত পরীক্ষা</span>
            <div class="modal-detail-value">${testHtml}</div>
          </div>
          <div class="modal-detail-row">
            <span class="modal-detail-label">ফলো-আপ সময়</span>
            <span class="modal-detail-value">${escapeHtml(afterResult.followUp)}</span>
          </div>
        </div>
      </div>

      <div class="panel-card">
        <h3 class="panel-title">পরবর্তী ফলো-আপে যা জিজ্ঞাসা করবেন</h3>
        <p class="panel-subtitle">কোনো বিষয় অস্পষ্ট থাকলে নোট করে রাখুন</p>
        <ul class="visit-checklist" style="margin-top: 12px;">${quesHtml}</ul>
      </div>
    </div>
  `;
}

function renderBondhuThreadHtml(messages) {
  return messages
    .map((msg) => {
      if (msg.sender === 'user') {
        return `
          <div class="bondhu-msg-row is-user">
            <div class="bondhu-msg is-user">
              <div>${escapeHtml(msg.text)}</div>
            </div>
          </div>
        `;
      }

      const bulletsHtml = (msg.bullets || [])
        .map((b) => `<li>• ${escapeHtml(b)}</li>`)
        .join('');

      return `
        <div class="bondhu-msg-row">
          <span class="ai-avatar-badge" aria-hidden="true">AI</span>
          <div class="bondhu-msg is-assistant">
            ${msg.title ? `<div class="bondhu-msg-title">${formatBrandText(msg.title)}</div>` : ''}
            <div>${formatBrandText(msg.body)}</div>
            ${bulletsHtml ? `<ul class="bondhu-msg-bullets">${bulletsHtml}</ul>` : ''}
            <div class="bondhu-msg-foot">
              <span>${formatBrandText(msg.sourceLabel || 'SebaProttoy Ai সহায়তা')}</span>
              ${
                msg.actionView
                  ? `<button type="button" class="popover-action-link" data-go-view="${escapeHtml(msg.actionView)}">${escapeHtml(msg.actionLabel)} →</button>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderBondhuHistoryHtml(sessions, activeSessionId) {
  const list = Array.isArray(sessions) ? sessions : [];
  if (!list.length) {
    return `
      <div class="bondhu-history-empty">
        এখনো কোনো পূর্বের চ্যাট সংরক্ষিত নেই। প্রশ্ন করলে এখানে হিস্ট্রি যুক্ত হবে।
      </div>
    `;
  }

  return list
    .map((session) => {
      const isActive = session.id === activeSessionId;
      const userTurns = (session.messages || []).filter((m) => m.sender === 'user').length;
      return `
        <div class="bondhu-history-item-wrap ${isActive ? 'is-active' : ''}">
          <button
            type="button"
            class="bondhu-history-item"
            data-history-session-id="${escapeHtml(session.id)}"
            aria-pressed="${isActive ? 'true' : 'false'}"
          >
            <span class="bondhu-history-title">${escapeHtml(session.title)}</span>
            <span class="bondhu-history-meta tabular-nums">
              ${toBanglaDigits(userTurns)}টি প্রশ্ন · ${escapeHtml(session.updatedAtLabel || 'আজ')}
            </span>
          </button>
          <button
            type="button"
            class="bondhu-history-del-btn"
            data-delete-history-id="${escapeHtml(session.id)}"
            aria-label="এই চ্যাট মুছুন"
            title="মুছুন"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      `;
    })
    .join('');
}

function renderFollowUpListHtml(items) {
  if (!items.length) {
    return `
      <div class="empty-state-box">
        এই বিভাগে আপাতত কোনো রিমাইন্ডার নেই। নতুন রিমাইন্ডার যোগ করতে নিচের বাটন ব্যবহার করুন।
      </div>
    `;
  }

  return items
    .map((item) => {
      const statusClass = item.completed ? 'is-done' : 'is-pending';
      const statusText = item.completed ? 'সম্পন্ন' : 'বাকি আছে';
      const rowClass = item.completed ? 'followup-row is-completed' : 'followup-row';

      return `
        <div class="${rowClass}">
          <button
            type="button"
            class="followup-check-btn"
            data-followup-toggle="${escapeHtml(item.id)}"
            aria-pressed="${item.completed ? 'true' : 'false'}"
          >
            <span class="followup-checkbox" aria-hidden="true">
              ${
                item.completed
                  ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                  : ''
              }
            </span>
            <span>
              <span class="followup-title">${escapeHtml(item.title)}</span>
              <div class="followup-meta tabular-nums">
                ${escapeHtml(item.dateLabel)} · ${escapeHtml(item.typeLabel)} · ${escapeHtml(item.locationLabel)}
              </div>
            </span>
          </button>
          <span class="followup-status-text ${statusClass}">${statusText}</span>
        </div>
      `;
    })
    .join('');
}

function renderRecordsListHtml(records) {
  if (!records.length) {
    return `
      <div class="empty-state-box">
        নির্বাচিত ক্যাটাগরিতে কোনো নমুনা মেডিকেল নথি নেই।
      </div>
    `;
  }

  return records
    .map(
      (record) => `
      <div class="record-row">
        <div class="record-info">
          <div class="record-title">${escapeHtml(record.title)}</div>
          <div class="record-meta tabular-nums">
            ${escapeHtml(record.categoryLabel)} · ${escapeHtml(record.dateLabel)} · ${escapeHtml(record.sourceLabel)}
          </div>
        </div>
        <button
          type="button"
          class="record-view-btn"
          data-record-id="${escapeHtml(record.id)}"
        >
          বিস্তারিত দেখুন
        </button>
      </div>
    `
    )
    .join('');
}

function renderEmergencyHospitalsHtml(hospitals) {
  if (!hospitals.length) {
    return `
      <div class="empty-state-box">
        নির্বাচিত ফিল্টারে কোনো নমুনা হাসপাতাল তালিকাভুক্ত নেই। “সব জেলা” নির্বাচন করে দেখুন।
      </div>
    `;
  }

  return hospitals
    .map(
      (hosp) => `
      <article class="comparison-card">
        <div class="comparison-head">
          <div>
            <h3 class="comparison-hospital">${escapeHtml(hosp.name)}</h3>
            <div class="comparison-meta">${escapeHtml(hosp.district)} · ${escapeHtml(hosp.address)}</div>
          </div>
          <div class="comparison-price-block">
            <div class="comparison-price">${hosp.is247 ? '২৪/৭ জরুরি সেবা' : 'নির্ধারিত সময়'}</div>
            <div class="comparison-price-note">নমুনা তথ্য</div>
          </div>
        </div>

        <div class="comparison-details tabular-nums">
          <div>
            <div class="comparison-detail-heading">সাধারণ যোগাযোগ</div>
            <div class="comparison-detail-text">${escapeHtml(hosp.generalNumber)}</div>
          </div>
          <div>
            <div class="comparison-detail-heading">জরুরি বিভাগ</div>
            <div class="comparison-detail-text">${escapeHtml(hosp.emergencyNumber)}</div>
          </div>
        </div>

        <div class="comparison-foot">
          <span class="tabular-nums">অবস্থান: ${escapeHtml(hosp.mapLabel)}</span>
          <div class="bill-upload-actions">
            <a href="tel:999" class="emergency-call-link">কল ৯৯৯</a>
            <button
              type="button"
              class="btn btn-danger-outline"
              data-emergency-call-id="${escapeHtml(hosp.id)}"
            >
              নম্বর দেখুন
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function renderNotificationsHtml(notifications) {
  return notifications
    .map(
      (item) => `
      <button
        type="button"
        class="notification-card-item ${item.read ? '' : 'is-unread'}"
        data-notification-id="${escapeHtml(item.id)}"
      >
        <span class="notification-card-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${
              item.type === 'security'
                ? '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>'
                : item.type === 'reminder'
                ? '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line>'
                : '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"></path>'
            }
          </svg>
        </span>
        <span class="notification-card-body">
          <span class="notification-item-title">${escapeHtml(item.title)}</span>
          ${item.desc ? `<span class="notification-item-desc">${escapeHtml(item.desc)}</span>` : ''}
          <span class="notification-item-meta">${escapeHtml(item.timeLabel)} · ${item.read ? 'পঠিত' : 'সক্রিয়'}</span>
        </span>
      </button>
    `
    )
    .join('');
}

function renderFeatureModalBodyHtml(feature) {
  const detailRows = (feature.previewRows || [])
    .map(
      (row) => `
      <div class="modal-detail-row">
        <span class="modal-detail-label">${escapeHtml(row.label)}</span>
        <span class="modal-detail-value tabular-nums">${escapeHtml(row.value)}</span>
      </div>
    `
    )
    .join('');

  return `
    <p>${escapeHtml(feature.fullDescription)}</p>
    <div class="modal-detail-list">
      ${detailRows}
    </div>
    ${
      feature.demoDisclaimer
        ? `<div class="modal-demo-notice">${escapeHtml(feature.demoDisclaimer)}</div>`
        : ''
    }
  `;
}

function renderAddReminderModalBodyHtml() {
  return `
    <form id="demo-reminder-form" class="demo-form" novalidate>
      <div class="form-field">
        <label class="form-label" for="reminder-title-input">রিমাইন্ডারের শিরোনাম</label>
        <input
          id="reminder-title-input"
          class="form-input"
          type="text"
          placeholder="যেমন: রক্তচাপ পরীক্ষা"
          required
        />
      </div>
      <div class="form-field">
        <label class="form-label" for="reminder-date-input">সময় ও তারিখ</label>
        <input
          id="reminder-date-input"
          class="form-input"
          type="text"
          placeholder="যেমন: আগামীকাল, সকাল ১০:৩০"
          required
        />
      </div>
      <div class="form-field">
        <label class="form-label" for="reminder-type-select">ধরন</label>
        <select id="reminder-type-select" class="form-select">
          <option value="ডাক্তার অ্যাপয়েন্টমেন্ট">ডাক্তার অ্যাপয়েন্টমেন্ট</option>
          <option value="ফলো-আপ ভিজিট">ফলো-আপ ভিজিট</option>
          <option value="মেডিকেল টেস্ট">মেডিকেল টেস্ট</option>
          <option value="ওষুধের সময়সূচি">ওষুধের সময়সূচি</option>
        </select>
      </div>
      <div id="reminder-form-error" class="form-error" role="alert"></div>
    </form>
  `;
}

function renderAddRecordModalBodyHtml() {
  return `
    <form id="demo-record-form" class="demo-form" novalidate>
      <div class="form-field">
        <label class="form-label" for="record-title-input">মেডিকেল নথির নাম</label>
        <input
          id="record-title-input"
          class="form-input"
          type="text"
          placeholder="যেমন: আল্ট্রাসাউন্ড রিপোর্ট"
          required
        />
      </div>
      <div class="form-field">
        <label class="form-label" for="record-category-select">ক্যাটাগরি</label>
        <select id="record-category-select" class="form-select">
          <option value="lab">ল্যাব রিপোর্ট (রক্ত / পরীক্ষা)</option>
          <option value="prescription">প্রেসক্রিপশন</option>
          <option value="imaging">ইমেজিং রিপোর্ট (এক্স-রে / এমআরআই)</option>
          <option value="surgery">সার্জারি ইতিহাস</option>
        </select>
      </div>
      <div class="form-field">
        <label class="form-label" for="record-note-input">সংক্ষিপ্ত নোট (ঐচ্ছিক)</label>
        <input
          id="record-note-input"
          class="form-input"
          type="text"
          placeholder="যেমন: নিয়মিত চেকআপের অংশ"
        />
      </div>
      <div id="record-form-error" class="form-error" role="alert"></div>
    </form>
  `;
}

function renderLockerCardsHtml(records) {
  if (!records.length) {
    return `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        নির্বাচিত ক্যাটাগরিতে কোনো মেডিকেল রিপোর্ট নেই। বাম পাশের ফর্ম থেকে নতুন রিপোর্ট আপলোড করুন।
      </div>
    `;
  }

  return records
    .map((record) => {
      const catKey = record.categoryKey || 'lab';
      const badgeClass =
        catKey === 'prescription' ? 'is-rx' : catKey === 'imaging' ? 'is-imaging' : 'is-lab';
      const iconSvg =
        catKey === 'prescription'
          ? '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>'
          : catKey === 'imaging'
          ? '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>'
          : '<path d="M9 3h6"></path><path d="M10 3v5l-4.5 7.5A2 2 0 0 0 7.2 18.5h9.6a2 2 0 0 0 1.7-3L14 8V3"></path>';

      return `
        <button type="button" class="locker-report-card" data-record-id="${escapeHtml(record.id)}">
          <div class="locker-card-top">
            <span class="locker-card-date tabular-nums">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>${escapeHtml(record.dateLabel)}</span>
            </span>
            <span class="locker-cat-badge ${badgeClass}">${escapeHtml(record.categoryLabel)}</span>
          </div>

          <div class="locker-card-main">
            <span class="locker-card-icon ${badgeClass}" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                ${iconSvg}
              </svg>
            </span>
            <div class="locker-card-heading">
              <div class="locker-card-title">${escapeHtml(record.title)}</div>
              <div class="locker-card-lab">${escapeHtml(record.sourceLabel)}</div>
            </div>
          </div>

          <p class="locker-card-summary">${escapeHtml(record.summaryText || record.sourceLabel)}</p>
        </button>
      `;
    })
    .join('');
}

function renderLoginModalBodyHtml() {
  return `
    <form id="demo-login-form" class="demo-form" novalidate>
      <div class="form-field">
        <label class="form-label" for="login-phone-input">মোবাইল নম্বর</label>
        <input
          id="login-phone-input"
          class="form-input"
          type="tel"
          placeholder="যেমন: 01711223344"
          required
        />
      </div>
      <div class="form-field">
        <label class="form-label" for="login-password-input">পাসওয়ার্ড</label>
        <input
          id="login-password-input"
          class="form-input"
          type="password"
          placeholder="আপনার পাসওয়ার্ড লিখুন"
          required
        />
      </div>
      <div class="modal-demo-notice">
        নমুনা লগইন: মোবাইল <strong>01711000000</strong> ও পাসওয়ার্ড <strong>1234</strong>। অনুগ্রহ করে কোনো আসল পাসওয়ার্ড ব্যবহার করবেন না।
      </div>
      <div id="login-form-error" class="form-error" role="alert"></div>
      <div class="auth-switch-row">
        <span>নতুন ব্যবহারকারী?</span>
        <button id="switch-to-signup-btn" type="button" class="popover-action-link">সাইন আপ (Sign Up) করুন</button>
      </div>
    </form>
  `;
}

function renderSignUpModalBodyHtml() {
  return `
    <form id="demo-signup-form" class="demo-form" novalidate>
      <div class="form-field">
        <label class="form-label" for="signup-name-input">পুরো নাম</label>
        <input
          id="signup-name-input"
          class="form-input"
          type="text"
          placeholder="যেমন: তানভীর আহমেদ"
          required
        />
      </div>
      <div class="auth-form-two-col">
        <div class="form-field">
          <label class="form-label" for="signup-phone-input">মোবাইল নম্বর</label>
          <input
            id="signup-phone-input"
            class="form-input"
            type="tel"
            placeholder="017xxxxxxxx"
            required
          />
        </div>
        <div class="form-field">
          <label class="form-label" for="signup-blood-select">রক্তের গ্রুপ</label>
          <select id="signup-blood-select" class="form-select">
            <option value="">বাছাই করুন</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
        </div>
      </div>
      <div class="auth-form-two-col">
        <div class="form-field">
          <label class="form-label" for="signup-district-select">জেলা</label>
          <select id="signup-district-select" class="form-select">
            <option value="ঢাকা">ঢাকা</option>
            <option value="চট্টগ্রাম">চট্টগ্রাম</option>
            <option value="সিলেট">সিলেট</option>
            <option value="রাজশাহী">রাজশাহী</option>
            <option value="খুলনা">খুলনা</option>
            <option value="বরিশাল">বরিশাল</option>
            <option value="রংপুর">রংপুর</option>
            <option value="ময়মনসিংহ">ময়মনসিংহ</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="signup-password-input">পাসওয়ার্ড</label>
          <input
            id="signup-password-input"
            class="form-input"
            type="password"
            placeholder="কমপক্ষে ৪ অক্ষর"
            required
          />
        </div>
      </div>
      <div class="modal-demo-notice">
        ডেমো প্রোটোটাইপ: এটি শুধুমাত্র Round 1 UI মকআপ। অনুগ্রহ করে এখানে কোনো আসল বা ইমেইল/ব্যাংক পাসওয়ার্ড দেবেন না—যেকোনো নমুনা পাসওয়ার্ড ব্যবহার করুন।
      </div>
      <div id="signup-form-error" class="form-error" role="alert"></div>
      <div class="auth-switch-row">
        <span>আগে থেকেই অ্যাকাউন্ট আছে?</span>
        <button id="switch-to-login-btn" type="button" class="popover-action-link">লগইন (Login) করুন</button>
      </div>
    </form>
  `;
}

  ns.components = {
    escapeHtml,
    formatBrandText,
    formatBdt,
    renderSearchResultsHtml,
    renderCostComparisonHtml,
    renderBillAnalysisHtml,
    renderVisitPrepOutputHtml,
    renderAfterVisitOutputHtml,
    renderBondhuThreadHtml,
    renderBondhuHistoryHtml,
    renderFollowUpListHtml,
    renderRecordsListHtml,
    renderEmergencyHospitalsHtml,
    renderNotificationsHtml,
    renderFeatureModalBodyHtml,
    renderAddReminderModalBodyHtml,
    renderAddRecordModalBodyHtml,
    renderLockerCardsHtml,
    renderLoginModalBodyHtml,
    renderSignUpModalBodyHtml,
  };
})((window.SebaProttoy = window.SebaProttoy || {}));
