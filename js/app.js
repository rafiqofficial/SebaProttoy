/**
 * SebaProttoy — Application Entry & Event Bindings
 * Pure Vanilla JavaScript (Static Script)
 */

(() => {
  const { createDashboardController } = window.SebaProttoy.dashboard;

  document.addEventListener('DOMContentLoaded', () => {
  const controller = createDashboardController();
  controller.init();

  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');

  const searchInput = document.getElementById('healthcare-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchDropdown = document.getElementById('search-results-dropdown');
  const searchWrap = document.getElementById('topbar-search-wrap');

  const notificationBtn = document.getElementById('notification-btn');
  const notificationPopover = document.getElementById('notification-popover');
  const markAllReadBtn = document.getElementById('mark-all-read-btn');

  const profileBtn = document.getElementById('profile-btn');
  const profilePopover = document.getElementById('profile-popover');

  const modalOverlay = document.getElementById('dashboard-modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalSecondaryBtn = document.getElementById('modal-secondary-btn');
  const modalPrimaryBtn = document.getElementById('modal-primary-btn');

  function openMobileSidebar() {
    sidebar.classList.add('is-open');
    sidebarBackdrop.classList.add('is-visible');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('is-open');
    sidebarBackdrop.classList.remove('is-visible');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function closeAllPopovers() {
    notificationPopover.hidden = true;
    notificationBtn.setAttribute('aria-expanded', 'false');
    profilePopover.hidden = true;
    profileBtn.setAttribute('aria-expanded', 'false');
  }

  // Mobile navigation drawer
  mobileMenuBtn?.addEventListener('click', openMobileSidebar);
  document.getElementById('mobile-bottom-menu-btn')?.addEventListener('click', openMobileSidebar);
  sidebarCloseBtn?.addEventListener('click', closeMobileSidebar);
  sidebarBackdrop?.addEventListener('click', closeMobileSidebar);

  // Sidebar navigation & view-switch links
  document.querySelectorAll('[data-nav-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.switchView(btn.dataset.navId);
      closeMobileSidebar();
    });
  });

  // Delegated [data-go-view] (covers dynamic SebaProttoy Ai action links too)
  document.addEventListener('click', (event) => {
    const viewBtn = event.target.closest('[data-go-view]');
    if (!viewBtn) return;
    controller.switchView(viewBtn.dataset.goView);
    closeMobileSidebar();
  });

  // Click Sound Toggle (On / Off)
  document.getElementById('sound-toggle-btn')?.addEventListener('click', () => {
    controller.toggleSound();
  });

  // Global subtle click sound for interactive UI elements (respects On/Off toggle)
  document.addEventListener('click', (event) => {
    if (event.target.closest('#sound-toggle-btn')) return;
    const interactiveEl = event.target.closest(
      'button, a, label, .feature-card, .locker-report-card'
    );
    if (interactiveEl) {
      controller.playClickSound();
    }
  });

  // Theme Toggle (Light / Dark)
  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    controller.toggleTheme();
  });

  // SebaProttoy Ai Hub events
  document.querySelectorAll('[data-bondhu-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.state.bondhuTopic = btn.dataset.bondhuTopic;
      controller.syncFilterButtons('[data-bondhu-topic]', btn.dataset.bondhuTopic, 'bondhuTopic');
    });
  });

  document.querySelectorAll('[data-bondhu-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.sendBondhuMessage(btn.dataset.bondhuPrompt);
    });
  });

  document.getElementById('bondhu-new-chat-btn')?.addEventListener('click', () => {
    controller.resetBondhuChat();
  });

  document.getElementById('bondhu-history-list')?.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('[data-delete-history-id]');
    if (deleteBtn) {
      event.stopPropagation();
      controller.deleteBondhuSession(deleteBtn.dataset.deleteHistoryId);
      return;
    }
    const selectBtn = event.target.closest('[data-history-session-id]');
    if (selectBtn) {
      controller.selectBondhuSession(selectBtn.dataset.historySessionId);
    }
  });

  document.getElementById('bondhu-speak-btn')?.addEventListener('click', () => {
    controller.toggleVoiceSpeaker();
  });

  document.getElementById('bondhu-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    controller.sendBondhuMessage(controller.els.bondhuInput?.value || '');
  });

  document.getElementById('bondhu-mic-btn')?.addEventListener('click', (event) => {
    controller.startBanglaVoiceDictation({
      buttonEl: event.currentTarget,
      statusEl: controller.els.bondhuVoiceStatus,
      targetInputEl: controller.els.bondhuInput,
      fallbackTranscript: 'আমার আগের সিবিসি রক্ত পরীক্ষার রিপোর্টে হিমোগ্লোবিন কত ছিল?',
    });
  });

  // Search bar demo interaction
  searchInput?.addEventListener('input', (event) => {
    controller.handleSearchInput(event.target.value);
  });

  searchInput?.addEventListener('focus', () => {
    if (searchInput.value.trim() && searchDropdown?.hidden) {
      controller.handleSearchInput(searchInput.value);
    }
  });

  searchClearBtn?.addEventListener('click', () => {
    searchInput.value = '';
    controller.handleSearchInput('');
    searchInput.focus();
  });

  document.querySelectorAll('[data-quick-query]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const query = btn.dataset.quickQuery || btn.textContent.trim() || '';
      searchInput.value = query;
      controller.handleSearchInput(query);
      searchInput.focus();
    });
  });

  searchDropdown?.addEventListener('click', (event) => {
    const resultBtn = event.target.closest('[data-search-id]');
    if (!resultBtn) return;
    controller.handleSearchSelect(resultBtn.dataset.searchId);
    searchDropdown.hidden = true;
  });

  // Cost Finder filters
  document.getElementById('cost-district-select')?.addEventListener('change', (event) => {
    controller.state.costDistrict = event.target.value;
    controller.renderCostFinder();
  });

  document.getElementById('cost-service-select')?.addEventListener('change', (event) => {
    controller.state.costService = event.target.value;
    controller.renderCostFinder();
  });

  // Bill Analyzer upload, camera & analyze controls
  document.getElementById('bill-preset-select')?.addEventListener('change', (event) => {
    controller.state.selectedBillPreset = event.target.value;
    controller.state.customBillFileName = '';
    if (controller.els.billPreviewBox) controller.els.billPreviewBox.hidden = true;
    controller.state.billAnalysisVisible = false;
    controller.renderBillAnalyzer();
  });

  document.getElementById('bill-analyze-btn')?.addEventListener('click', () => {
    controller.state.billAnalysisVisible = true;
    controller.renderBillAnalyzer();
  });

  document.getElementById('bill-demo-file-input')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    controller.handleBillFileSelection(file, 'আপলোডকৃত ফাইল');
  });

  document.getElementById('bill-camera-file-input')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    controller.handleBillFileSelection(file, 'ক্যামেরায় তোলা ছবি');
  });

  document.getElementById('bill-camera-scan-btn')?.addEventListener('click', () => {
    controller.triggerCameraScanPreview();
  });

  // Doctor Visit Assistant controls (Before & After + Bangla Mic)
  document.querySelectorAll('[data-visit-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.state.visitSubTab = btn.dataset.visitTab;
      controller.renderVisitAssistant();
    });
  });

  document.querySelectorAll('[data-symptom-id]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const id = checkbox.dataset.symptomId;
      if (checkbox.checked) {
        if (!controller.state.selectedSymptoms.includes(id)) {
          controller.state.selectedSymptoms.push(id);
        }
      } else {
        controller.state.selectedSymptoms = controller.state.selectedSymptoms.filter((s) => s !== id);
      }
      controller.updateVisitSelectedCount();
    });
  });

  document.getElementById('visit-clear-symptoms-btn')?.addEventListener('click', () => {
    controller.clearSelectedSymptoms();
  });

  document.getElementById('visit-before-mic-btn')?.addEventListener('click', (event) => {
    controller.startBanglaVoiceDictation({
      buttonEl: event.currentTarget,
      statusEl: controller.els.visitBeforeVoiceStatus,
      targetInputEl: controller.els.visitNoteInput,
      fallbackTranscript: 'গত ৩ দিন ধরে সন্ধ্যায় হালকা জ্বর আসছে, সাথে শুষ্ক কাশি ও শরীর দুর্বল লাগছে।',
      onComplete: (val) => {
        controller.state.visitCustomNote = val;
        controller.renderVisitAssistant();
      },
    });
  });

  document.getElementById('visit-generate-btn')?.addEventListener('click', () => {
    controller.state.visitCustomNote = controller.els.visitNoteInput?.value || '';
    controller.renderVisitAssistant();
  });

  document.getElementById('visit-after-mic-btn')?.addEventListener('click', (event) => {
    controller.startBanglaVoiceDictation({
      buttonEl: event.currentTarget,
      statusEl: controller.els.afterVisitVoiceStatus,
      targetInputEl: controller.els.afterVisitInput,
      fallbackTranscript: 'সম্মতিসহ নোট: খাবার পর ওষুধ খেতে হবে এবং সকালে রক্ত পরীক্ষা করিয়ে ৭ দিন পর দেখাতে হবে।',
      onComplete: (val) => {
        controller.state.afterVisitNote = val;
        controller.renderVisitAssistant();
      },
    });
  });

  document.getElementById('after-visit-generate-btn')?.addEventListener('click', () => {
    controller.state.afterVisitNote = controller.els.afterVisitInput?.value || '';
    controller.renderVisitAssistant();
  });

  document.getElementById('after-visit-add-reminder-btn')?.addEventListener('click', () => {
    controller.addAfterVisitFollowUp();
  });

  // Medical Locker Q&A and records
  document.querySelectorAll('[data-qa-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.state.activeQaKey = btn.dataset.qaKey;
      controller.syncFilterButtons('[data-qa-key]', btn.dataset.qaKey, 'qaKey');
      controller.renderMedicalLocker();
    });
  });

  document.querySelectorAll('[data-record-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.setRecordFilter(btn.dataset.recordFilter);
    });
  });

  document.querySelectorAll('[data-locker-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.setLockerFilter(btn.dataset.lockerFilter);
    });
  });

  document.getElementById('add-record-btn')?.addEventListener('click', () => {
    controller.openAddRecordModal();
  });

  document.getElementById('locker-file-input')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (controller.els.lockerFileLabel) {
      controller.els.lockerFileLabel.textContent = file.name;
    }
    if (controller.els.lockerUploadTitle && !controller.els.lockerUploadTitle.value.trim()) {
      controller.els.lockerUploadTitle.value = file.name.replace(/\.[^.]+$/, '');
    }
  });

  document.getElementById('locker-upload-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    controller.handleLockerUploadSubmit();
  });

  [document.getElementById('records-list'), document.getElementById('locker-records-list')].forEach(
    (container) => {
      container?.addEventListener('click', (event) => {
        const viewBtn = event.target.closest('[data-record-id]');
        if (!viewBtn) return;
        controller.openRecordModal(viewBtn.dataset.recordId);
      });
    }
  );

  // Follow-up filters, toggles, and add reminder button
  document.querySelectorAll('[data-followup-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.setFollowUpFilter(btn.dataset.followupFilter);
    });
  });

  document.querySelectorAll('[data-followup-view-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      controller.setFollowUpViewFilter(btn.dataset.followupViewFilter);
    });
  });

  [document.getElementById('followup-list'), document.getElementById('followup-full-list')].forEach(
    (container) => {
      container?.addEventListener('click', (event) => {
        const toggleBtn = event.target.closest('[data-followup-toggle]');
        if (!toggleBtn) return;
        controller.toggleFollowUp(toggleBtn.dataset.followupToggle);
      });
    }
  );

  [document.getElementById('add-reminder-btn'), document.getElementById('add-reminder-view-btn')].forEach(
    (btn) => {
      btn?.addEventListener('click', () => {
        controller.openAddReminderModal();
      });
    }
  );

  // Emergency Hospital Directory controls
  document.getElementById('emergency-district-select')?.addEventListener('change', (event) => {
    controller.state.emergencyDistrict = event.target.value;
    controller.renderEmergencyDirectory();
  });

  document.getElementById('emergency-247-checkbox')?.addEventListener('change', (event) => {
    controller.state.emergencyOnly247 = event.target.checked;
    controller.renderEmergencyDirectory();
  });

  document.getElementById('emergency-directory-grid')?.addEventListener('click', (event) => {
    const callBtn = event.target.closest('[data-emergency-call-id]');
    if (!callBtn) return;
    controller.openEmergencyCallPreview(callBtn.dataset.emergencyCallId);
  });

  // Online Doctor Consultation & Specialist Network Interest Counter
  [document.getElementById('early-access-btn'), document.getElementById('network-view-early-btn')].forEach(
    (btn) => {
      btn?.addEventListener('click', () => {
        controller.toggleEarlyAccess();
      });
    }
  );

  // Notification popover
  notificationBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const willOpen = notificationPopover.hidden;
    closeAllPopovers();
    notificationPopover.hidden = !willOpen;
    notificationBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  });

  document.getElementById('notification-list')?.addEventListener('click', (event) => {
    const itemBtn = event.target.closest('[data-notification-id]');
    if (!itemBtn) return;
    controller.readNotification(itemBtn.dataset.notificationId);
  });

  markAllReadBtn?.addEventListener('click', () => {
    controller.readAllNotifications();
  });

  document.getElementById('notification-close-btn')?.addEventListener('click', () => {
    closeAllPopovers();
  });

  // Profile popover (topbar + sidebar card)
  [profileBtn, document.getElementById('sidebar-profile-btn')].forEach((trigger) => {
    trigger?.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = profilePopover.hidden;
      closeAllPopovers();
      profilePopover.hidden = !willOpen;
      profileBtn?.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  document.getElementById('profile-open-records-btn')?.addEventListener('click', () => {
    closeAllPopovers();
    controller.switchView('files');
  });

  document.getElementById('profile-login-btn')?.addEventListener('click', () => {
    closeAllPopovers();
    controller.openLoginModal();
  });

  document.getElementById('profile-signup-btn')?.addEventListener('click', () => {
    closeAllPopovers();
    controller.openSignUpModal();
  });

  document.getElementById('profile-logout-btn')?.addEventListener('click', () => {
    closeAllPopovers();
    controller.logoutUser();
  });

  // Modal controls
  modalCloseBtn?.addEventListener('click', () => controller.closeModal());
  modalSecondaryBtn?.addEventListener('click', () => controller.closeModal());
  modalPrimaryBtn?.addEventListener('click', () => {
    if (controller.state.modalMode === 'add-reminder') {
      controller.handleSaveReminder();
    } else if (controller.state.modalMode === 'add-record') {
      controller.handleSaveRecord();
    } else if (controller.state.modalMode === 'login') {
      controller.handleLoginSubmit();
    } else if (controller.state.modalMode === 'signup') {
      controller.handleSignUpSubmit();
    } else {
      controller.closeModal();
    }
  });

  modalOverlay?.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      controller.closeModal();
      return;
    }
    if (event.target.closest('#switch-to-signup-btn')) {
      controller.openSignUpModal();
    } else if (event.target.closest('#switch-to-login-btn')) {
      controller.openLoginModal();
    }
  });

  modalOverlay?.addEventListener('submit', (event) => {
    if (event.target?.id === 'demo-reminder-form') {
      event.preventDefault();
      controller.handleSaveReminder();
    } else if (event.target?.id === 'demo-record-form') {
      event.preventDefault();
      controller.handleSaveRecord();
    } else if (event.target?.id === 'demo-login-form') {
      event.preventDefault();
      controller.handleLoginSubmit();
    } else if (event.target?.id === 'demo-signup-form') {
      event.preventDefault();
      controller.handleSignUpSubmit();
    }
  });

  // Click outside popovers / search dropdown
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.popover-anchor')) {
      closeAllPopovers();
    }
    if (
      searchWrap &&
      !searchWrap.contains(event.target) &&
      !event.target.closest('[data-quick-query]')
    ) {
      searchDropdown.hidden = true;
    }
  });

  // Escape key closes modal, popovers, search dropdown, or mobile sidebar
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!modalOverlay.hidden) {
      controller.closeModal();
      return;
    }
    closeAllPopovers();
    searchDropdown.hidden = true;
    closeMobileSidebar();
  });
});
})();
