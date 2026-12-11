(() => {
  'use strict';

  const STORAGE_KEYS = {
    GOALS: 'goalify_active_goals_v1',
    HISTORY: 'goalify_history_goals_v1',
    SETTINGS: 'goalify_settings_v1'
  };

  const detectedLang = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'es';

  const DEFAULT_SETTINGS = {
    lang: detectedLang,        // 'es' | 'en'
    theme: 'system',           // 'system' | 'light' | 'dark'
    primaryColor: '#4F46E5',
    onboardingCompleted: false
  };

  const I18N = {
    es: {
      locale: 'es-ES',
      welcomeTitle: 'Bienvenido a Goalify',
      welcomeSubtitle: 'Personaliza tu experiencia antes de empezar. Podrás cambiarlo cuando quieras en Ajustes.',
      obStepLang: '1. Elige tu idioma',
      obStepTheme: '2. Elige el tema',
      obStepColor: '3. Elige tu color principal',
      obStartBtn: 'Empezar a usar Goalify',

      headerGoals: 'Goalify',
      headerHistory: 'Historial',
      headerSettings: 'Ajustes',
      subtitle: (active, monthDone) =>
        `${active} ${active === 1 ? 'activo' : 'activos'} · ${monthDone} ${monthDone === 1 ? 'logrado' : 'logrados'} este mes`,
      filterAria: 'Filtrar por categoría',

      catAll: 'Todas',
      cat_personal: 'Personal',
      cat_work: 'Trabajo',
      cat_study: 'Estudio',
      cat_health: 'Salud',
      cat_finance: 'Finanzas',

      horizonTitle_corto: 'Corto Plazo',
      horizonTitle_medio: 'Medio Plazo',
      horizonTitle_largo: 'Largo Plazo',
      horizonPill_corto: 'Corto plazo',
      horizonPill_medio: 'Medio plazo',
      horizonPill_largo: 'Largo plazo',
      emptyHint_corto: 'Sin objetivos a corto plazo',
      emptyHint_medio: 'Sin objetivos a medio plazo',
      emptyHint_largo: 'Sin objetivos a largo plazo',
      inThisCategory: ' en esta categoría',

      emptyGoalsTitle: 'Aún no tienes objetivos',
      emptyGoalsDescHtml: 'Pulsa el botón <strong>+ Nuevo objetivo</strong> para empezar a organizar tus metas a corto, medio y largo plazo.',
      fabNewGoal: 'Nuevo objetivo',

      navGoals: 'Objetivos',
      navHistory: 'Historial',
      navSettings: 'Ajustes',

      statTotal: 'Total logrados',
      statMonth: 'Este mes',
      emptyHistoryTitle: 'Tu historial está esperando',
      emptyHistoryDesc: 'Cuando taches un objetivo completado en la pantalla principal, aparecerá aquí guardado por meses.',
      completedOn: (dateStr) => `Completado el ${dateStr}`,
      restoreBtn: '↩ Devolver',
      restoreTitle: 'Devolver a objetivos activos',
      deleteHistoryAria: 'Eliminar del historial',

      installTitle: '📲 Instalar en tu móvil',
      installDesc: 'Añade Goalify a tu pantalla de inicio para usarla sin barra de navegador y sin conexión.',
      installBtn: 'Instalar aplicación',
      langTitle: 'Idioma',
      langDesc: 'Selecciona el idioma de la interfaz.',
      appearanceTitle: 'Apariencia',
      appearanceDesc: 'Elige si la app sigue el tema de tu teléfono o fuerza un modo concreto.',
      themeSystem: 'Sistema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      colorTitle: 'Color principal',
      colorDesc: 'Personaliza el color de botones, indicadores y detalles.',
      backupTitle: 'Copia de seguridad',
      backupDesc: 'Tus datos se guardan automáticamente en este dispositivo. Puedes exportarlos si cambias de móvil.',
      btnExport: 'Exportar JSON',
      btnImport: 'Importar JSON',

      modalNewTitle: 'Nuevo objetivo',
      modalEditTitle: 'Editar objetivo',
      labelTitle: '¿Qué quieres lograr? *',
      placeholderTitle: 'Ej. Leer 20 páginas al día',
      labelHorizon: 'Plazo',
      labelCategory: 'Categoría',
      labelDeadline: 'Fecha límite (opcional)',
      labelNotes: 'Notas o pasos clave (opcional)',
      placeholderNotes: 'Detalles adicionales, pasos a seguir...',
      btnDelete: 'Eliminar',
      btnSave: 'Guardar objetivo',

      overdue: (fmt) => `Venció el ${fmt}`,
      dueToday: 'Vence hoy',
      dueInDays: (days, fmt) => `Vence en ${days}d (${fmt})`,
      dueLimit: (fmt) => `Límite: ${fmt}`,

      toastUpdated: 'Objetivo actualizado',
      toastAdded: 'Objetivo añadido',
      toastCompleted: '¡Objetivo completado y guardado en historial!',
      toastUndo: 'Deshacer',
      toastRestored: 'Objetivo devuelto a la lista principal',
      toastDeleted: 'Objetivo eliminado',
      toastHistoryDeleted: 'Eliminado del historial',
      toastBackupDownloaded: 'Copia de seguridad descargada',
      toastBackupPreparing: 'Preparando copia de seguridad...',
      toastBackupRestored: 'Datos restaurados correctamente',
      toastBackupInvalid: 'El archivo seleccionado no es válido'
    },
    en: {
      locale: 'en-US',
      welcomeTitle: 'Welcome to Goalify',
      welcomeSubtitle: 'Customize your experience before starting. You can change this anytime in Settings.',
      obStepLang: '1. Choose your language',
      obStepTheme: '2. Choose your theme',
      obStepColor: '3. Choose your primary color',
      obStartBtn: 'Start using Goalify',

      headerGoals: 'Goalify',
      headerHistory: 'History',
      headerSettings: 'Settings',
      subtitle: (active, monthDone) =>
        `${active} active · ${monthDone} completed this month`,
      filterAria: 'Filter by category',

      catAll: 'All',
      cat_personal: 'Personal',
      cat_work: 'Work',
      cat_study: 'Study',
      cat_health: 'Health',
      cat_finance: 'Finance',

      horizonTitle_corto: 'Short Term',
      horizonTitle_medio: 'Medium Term',
      horizonTitle_largo: 'Long Term',
      horizonPill_corto: 'Short term',
      horizonPill_medio: 'Medium term',
      horizonPill_largo: 'Long term',
      emptyHint_corto: 'No short-term goals',
      emptyHint_medio: 'No medium-term goals',
      emptyHint_largo: 'No long-term goals',
      inThisCategory: ' in this category',

      emptyGoalsTitle: 'No goals yet',
      emptyGoalsDescHtml: 'Tap the <strong>+ New goal</strong> button to start organizing your short, medium, and long-term goals.',
      fabNewGoal: 'New goal',

      navGoals: 'Goals',
      navHistory: 'History',
      navSettings: 'Settings',

      statTotal: 'Total achieved',
      statMonth: 'This month',
      emptyHistoryTitle: 'Your history is waiting',
      emptyHistoryDesc: 'When you check off a completed goal on the main screen, it will be saved here grouped by month.',
      completedOn: (dateStr) => `Completed on ${dateStr}`,
      restoreBtn: '↩ Restore',
      restoreTitle: 'Move back to active goals',
      deleteHistoryAria: 'Delete from history',

      installTitle: '📲 Install on your phone',
      installDesc: 'Add Goalify to your home screen to use it full-screen and offline.',
      installBtn: 'Install app',
      langTitle: 'Language',
      langDesc: 'Select the interface language.',
      appearanceTitle: 'Appearance',
      appearanceDesc: 'Choose whether the app follows your phone theme or forces a specific mode.',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      colorTitle: 'Primary color',
      colorDesc: 'Customize the color of buttons, indicators, and accents.',
      backupTitle: 'Backup',
      backupDesc: 'Your data is saved automatically on this device. You can export it if you switch phones.',
      btnExport: 'Export JSON',
      btnImport: 'Import JSON',

      modalNewTitle: 'New goal',
      modalEditTitle: 'Edit goal',
      labelTitle: 'What do you want to achieve? *',
      placeholderTitle: 'E.g. Read 20 pages a day',
      labelHorizon: 'Timeframe',
      labelCategory: 'Category',
      labelDeadline: 'Deadline (optional)',
      labelNotes: 'Notes or key steps (optional)',
      placeholderNotes: 'Additional details, action steps...',
      btnDelete: 'Delete',
      btnSave: 'Save goal',

      overdue: (fmt) => `Overdue (${fmt})`,
      dueToday: 'Due today',
      dueInDays: (days, fmt) => `Due in ${days}d (${fmt})`,
      dueLimit: (fmt) => `Due: ${fmt}`,

      toastUpdated: 'Goal updated',
      toastAdded: 'Goal added',
      toastCompleted: 'Goal completed and saved to history!',
      toastUndo: 'Undo',
      toastRestored: 'Goal restored to active list',
      toastDeleted: 'Goal deleted',
      toastHistoryDeleted: 'Removed from history',
      toastBackupDownloaded: 'Backup downloaded',
      toastBackupPreparing: 'Preparing backup...',
      toastBackupRestored: 'Data restored successfully',
      toastBackupInvalid: 'The selected file is invalid'
    }
  };

  let state = {
    goals: [],
    history: [],
    settings: { ...DEFAULT_SETTINGS },
    activeFilter: 'all',
    activeView: 'view-goals',
    lastCompletedItem: null
  };

  let toastTimer = null;
  let deferredInstallPrompt = null;

  function t() {
    return I18N[state.settings.lang] || I18N.es;
  }

  function normalizeCategoryKey(raw) {
    const map = {
      personal: 'personal',
      trabajo: 'work',
      work: 'work',
      estudio: 'study',
      study: 'study',
      salud: 'health',
      health: 'health',
      finanzas: 'finance',
      finance: 'finance'
    };
    return map[(raw || '').toLowerCase()] || 'personal';
  }

  function getCategoryLabel(raw) {
    const key = normalizeCategoryKey(raw);
    return t()[`cat_${key}`] || t().cat_personal;
  }

  // =========================================================
  // PERSISTENCIA
  // =========================================================
  function loadState() {
    try {
      const savedGoals = JSON.parse(localStorage.getItem(STORAGE_KEYS.GOALS));
      const savedHistory = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY));
      const savedSettings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS));

      if (Array.isArray(savedGoals)) state.goals = savedGoals;
      if (Array.isArray(savedHistory)) state.history = savedHistory;
      if (savedSettings && typeof savedSettings === 'object') {
        state.settings = { ...DEFAULT_SETTINGS, ...savedSettings };
      }
    } catch (e) {
      console.error('Error loading local data:', e);
    }
  }

  function saveGoals() {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(state.goals));
  }

  function saveHistory() {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
  }

  function saveSettings() {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
  }

  // =========================================================
  // IDIOMA, TEMA Y COLOR PRINCIPAL
  // =========================================================
  function applyLanguage() {
    const dict = t();
    document.documentElement.lang = state.settings.lang;

    // Textos estáticos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    // Textos de Onboarding
    document.getElementById('welcome-title').textContent = dict.welcomeTitle;
    document.getElementById('welcome-subtitle').textContent = dict.welcomeSubtitle;
    document.getElementById('ob-label-lang').textContent = dict.obStepLang;
    document.getElementById('ob-label-theme').textContent = dict.obStepTheme;
    document.getElementById('ob-label-color').textContent = dict.obStepColor;
    document.getElementById('btn-finish-onboarding').textContent = dict.obStartBtn;

    // Placeholders & HTML específicos
    document.getElementById('empty-goals-desc').innerHTML = dict.emptyGoalsDescHtml;
    document.getElementById('goal-title').placeholder = dict.placeholderTitle;
    document.getElementById('goal-notes').placeholder = dict.placeholderNotes;
    document.getElementById('btn-filter-toggle').setAttribute('aria-label', dict.filterAria);

    // Sincronizar botones de idioma (tanto en Onboarding como en Ajustes)
    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langVal === state.settings.lang);
    });

    // Actualizar título de cabecera según vista activa
    const titleEl = document.getElementById('header-title');
    if (state.activeView === 'view-goals') titleEl.textContent = dict.headerGoals;
    else if (state.activeView === 'view-history') titleEl.textContent = dict.headerHistory;
    else if (state.activeView === 'view-settings') titleEl.textContent = dict.headerSettings;

    renderGoals();
    renderHistory();
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const bigint = parseInt(clean, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
  }

  function getContrastColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 155 ? '#0F172A' : '#FFFFFF';
  }

  function applyThemeAndColor() {
    const root = document.documentElement;
    const { theme, primaryColor } = state.settings;

    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }

    const { r, g, b } = hexToRgb(primaryColor);
    const contrast = getContrastColor(primaryColor);

    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--primary-rgb', `${r}, ${g}, ${b}`);
    root.style.setProperty('--primary-contrast', contrast);

    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', primaryColor);

    // Sincronizar todos los selectores de tema (Onboarding + Ajustes)
    document.querySelectorAll('.theme-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeVal === theme);
    });

    // Sincronizar todas las muestras de color (Onboarding + Ajustes)
    let matchedSwatch = false;
    document.querySelectorAll('.swatch[data-color]').forEach((btn) => {
      const isMatch = btn.dataset.color.toLowerCase() === primaryColor.toLowerCase();
      btn.classList.toggle('active', isMatch);
      if (isMatch) matchedSwatch = true;
    });

    document.querySelectorAll('.custom-color-input').forEach((picker) => {
      picker.value = primaryColor;
      picker.parentElement.classList.toggle('active', !matchedSwatch);
    });
  }

  // =========================================================
  // UTILIDADES DE FECHA Y FORMATO
  // =========================================================
  function formatDeadline(dateStr) {
    if (!dateStr) return null;
    const dict = t();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [y, m, d] = dateStr.split('-').map(Number);
    const target = new Date(y, m - 1, d);
    const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

    const formatted = target.toLocaleDateString(dict.locale, {
      day: 'numeric',
      month: 'short'
    });

    if (diffDays < 0) return { text: dict.overdue(formatted), cls: 'deadline-overdue' };
    if (diffDays === 0) return { text: dict.dueToday, cls: 'deadline-soon' };
    if (diffDays <= 3) return { text: dict.dueInDays(diffDays, formatted), cls: 'deadline-soon' };
    return { text: dict.dueLimit(formatted), cls: '' };
  }

  function getMonthKey(isoString) {
    const d = new Date(isoString);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }

  function formatMonthLabel(monthKey) {
    const [year, month] = monthKey.split('-').map(Number);
    const d = new Date(year, month - 1, 1);
    return d.toLocaleDateString(t().locale, { month: 'long', year: 'numeric' });
  }

  function formatCompletedDate(isoString) {
    const d = new Date(isoString);
    return d.toLocaleDateString(t().locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // =========================================================
  // RENDERIZADO: CABECERA, OBJETIVOS E HISTORIAL
  // =========================================================
  function updateHeaderStats() {
    const activeCount = state.goals.length;
    const currentMonthKey = getMonthKey(new Date().toISOString());
    const completedThisMonth = state.history.filter(
      (item) => getMonthKey(item.completedAt) === currentMonthKey
    ).length;

    document.getElementById('header-subtitle').textContent = t().subtitle(activeCount, completedThisMonth);
  }

  function renderGoals() {
    const dict = t();
    const horizons = ['corto', 'medio', 'largo'];
    const filteredGoals = state.activeFilter === 'all'
      ? state.goals
      : state.goals.filter((g) => normalizeCategoryKey(g.category) === state.activeFilter);

    const emptyAllEl = document.getElementById('empty-all-goals');
    emptyAllEl.classList.toggle('hidden', state.goals.length > 0);

    horizons.forEach((h) => {
      const listEl = document.getElementById(`list-${h}`);
      const countEl = document.getElementById(`count-${h}`);
      const sectionEl = document.querySelector(`.horizon-section[data-horizon="${h}"]`);

      const items = filteredGoals.filter((g) => g.horizon === h);
      countEl.textContent = items.length;
      sectionEl.classList.toggle('hidden', state.goals.length === 0);

      if (items.length === 0) {
        const hintBase = dict[`emptyHint_${h}`];
        const hintSuffix = state.activeFilter !== 'all' ? dict.inThisCategory : '';
        listEl.innerHTML = `<div class="section-empty-hint">${escapeHtml(hintBase + hintSuffix)}.</div>`;
        return;
      }

      listEl.innerHTML = items
        .map((goal) => {
          const deadlineInfo = formatDeadline(goal.deadline);
          return `
            <article class="goal-card" data-id="${goal.id}">
              <button type="button" class="check-btn" data-action="complete" data-id="${goal.id}">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </button>
              <div class="goal-body" data-action="edit" data-id="${goal.id}">
                <h3 class="goal-title">${escapeHtml(goal.title)}</h3>
                ${goal.notes ? `<p class="goal-notes">${escapeHtml(goal.notes)}</p>` : ''}
                <div class="goal-meta">
                  <span class="tag">${escapeHtml(getCategoryLabel(goal.category))}</span>
                  ${deadlineInfo ? `<span class="tag ${deadlineInfo.cls}">${escapeHtml(deadlineInfo.text)}</span>` : ''}
                </div>
              </div>
              <button type="button" class="edit-btn" data-action="edit" data-id="${goal.id}">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </button>
            </article>
          `;
        })
        .join('');
    });

    updateHeaderStats();
  }

  function renderHistory() {
    const dict = t();
    const container = document.getElementById('history-months-container');
    const emptyEl = document.getElementById('empty-history');
    const totalEl = document.getElementById('stat-total-completed');
    const monthEl = document.getElementById('stat-month-completed');

    const currentMonthKey = getMonthKey(new Date().toISOString());
    const monthCount = state.history.filter(
      (item) => getMonthKey(item.completedAt) === currentMonthKey
    ).length;

    totalEl.textContent = state.history.length;
    monthEl.textContent = monthCount;

    if (state.history.length === 0) {
      container.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }

    emptyEl.classList.add('hidden');

    const sorted = [...state.history].sort(
      (a, b) => new Date(b.completedAt) - new Date(a.completedAt)
    );

    const groups = new Map();
    sorted.forEach((item) => {
      const key = getMonthKey(item.completedAt);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    let html = '';
    groups.forEach((items, monthKey) => {
      html += `
        <div class="month-group">
          <div class="month-header">
            <h3>${escapeHtml(formatMonthLabel(monthKey))}</h3>
            <span class="badge">${items.length}</span>
          </div>
          ${items
            .map(
              (item) => `
              <article class="history-card">
                <div class="history-info">
                  <h4 class="history-title">${escapeHtml(item.title)}</h4>
                  <p class="history-date">${escapeHtml(dict.completedOn(formatCompletedDate(item.completedAt)))}</p>
                  <div class="goal-meta">
                    <span class="tag">${escapeHtml(dict[`horizonPill_${item.horizon}`] || dict.horizonPill_corto)}</span>
                    <span class="tag">${escapeHtml(getCategoryLabel(item.category))}</span>
                  </div>
                </div>
                <div class="history-actions">
                  <button type="button" class="restore-btn" data-action="restore" data-id="${item.id}" title="${escapeHtml(dict.restoreTitle)}">
                    ${escapeHtml(dict.restoreBtn)}
                  </button>
                  <button type="button" class="delete-perm-btn" data-action="delete-history" data-id="${item.id}" aria-label="${escapeHtml(dict.deleteHistoryAria)}">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                      <path d="M10 11v6"></path>
                      <path d="M14 11v6"></path>
                    </svg>
                  </button>
                </div>
              </article>
            `
            )
            .join('')}
        </div>
      `;
    });

    container.innerHTML = html;
  }

  // =========================================================
  // ACCIONES DE OBJETIVOS
  // =========================================================
  function openModal(goal = null) {
    const dict = t();
    const backdrop = document.getElementById('goal-modal-backdrop');
    const modalTitle = document.getElementById('modal-title');
    const idInput = document.getElementById('goal-id');
    const titleInput = document.getElementById('goal-title');
    const catSelect = document.getElementById('goal-category');
    const dateInput = document.getElementById('goal-deadline');
    const notesInput = document.getElementById('goal-notes');
    const deleteBtn = document.getElementById('btn-delete-goal');

    if (goal) {
      modalTitle.textContent = dict.modalEditTitle;
      idInput.value = goal.id;
      titleInput.value = goal.title;
      catSelect.value = normalizeCategoryKey(goal.category);
      dateInput.value = goal.deadline || '';
      notesInput.value = goal.notes || '';
      const radio = document.querySelector(`input[name="horizon"][value="${goal.horizon}"]`);
      if (radio) radio.checked = true;
      deleteBtn.classList.remove('hidden');
    } else {
      modalTitle.textContent = dict.modalNewTitle;
      idInput.value = '';
      titleInput.value = '';
      catSelect.value = 'personal';
      dateInput.value = '';
      notesInput.value = '';
      const defaultRadio = document.querySelector('input[name="horizon"][value="corto"]');
      if (defaultRadio) defaultRadio.checked = true;
      deleteBtn.classList.add('hidden');
    }

    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => titleInput.focus(), 100);
  }

  function closeModal() {
    const backdrop = document.getElementById('goal-modal-backdrop');
    backdrop.classList.add('hidden');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const dict = t();
    const id = document.getElementById('goal-id').value;
    const title = document.getElementById('goal-title').value.trim();
    const horizon = document.querySelector('input[name="horizon"]:checked').value;
    const category = normalizeCategoryKey(document.getElementById('goal-category').value);
    const deadline = document.getElementById('goal-deadline').value;
    const notes = document.getElementById('goal-notes').value.trim();

    if (!title) return;

    if (id) {
      const idx = state.goals.findIndex((g) => g.id === id);
      if (idx !== -1) {
        state.goals[idx] = { ...state.goals[idx], title, horizon, category, deadline, notes };
      }
      showToast(dict.toastUpdated);
    } else {
      state.goals.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        title,
        horizon,
        category,
        deadline,
        notes,
        createdAt: new Date().toISOString()
      });
      showToast(dict.toastAdded);
    }

    saveGoals();
    renderGoals();
    closeModal();
  }

  function completeGoal(id) {
    const card = document.querySelector(`.goal-card[data-id="${id}"]`);
    if (card) card.classList.add('completing');

    setTimeout(() => {
      const currentIdx = state.goals.findIndex((g) => g.id === id);
      if (currentIdx === -1) return;

      const [goal] = state.goals.splice(currentIdx, 1);
      const completedEntry = {
        ...goal,
        completedAt: new Date().toISOString()
      };

      state.history.unshift(completedEntry);
      state.lastCompletedItem = completedEntry;

      saveGoals();
      saveHistory();
      renderGoals();
      renderHistory();
      showToast(t().toastCompleted, true);
    }, 260);
  }

  function undoLastComplete() {
    if (!state.lastCompletedItem) return;
    const item = state.lastCompletedItem;
    state.history = state.history.filter((h) => h.id !== item.id);
    const { completedAt, ...restoredGoal } = item;
    state.goals.push(restoredGoal);
    state.lastCompletedItem = null;

    saveGoals();
    saveHistory();
    renderGoals();
    renderHistory();
    hideToast();
  }

  function restoreFromHistory(id) {
    const idx = state.history.findIndex((h) => h.id === id);
    if (idx === -1) return;

    const [item] = state.history.splice(idx, 1);
    const { completedAt, ...restoredGoal } = item;
    state.goals.push(restoredGoal);

    saveGoals();
    saveHistory();
    renderGoals();
    renderHistory();
    showToast(t().toastRestored);
  }

  function deleteActiveGoal(id) {
    state.goals = state.goals.filter((g) => g.id !== id);
    saveGoals();
    renderGoals();
    closeModal();
    showToast(t().toastDeleted);
  }

  function deleteHistoryItem(id) {
    state.history = state.history.filter((h) => h.id !== id);
    saveHistory();
    renderHistory();
    updateHeaderStats();
    showToast(t().toastHistoryDeleted);
  }

  // =========================================================
  // TOAST NOTIFICATIONS
  // =========================================================
  function showToast(message, canUndo = false) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    const undoBtn = document.getElementById('toast-undo-btn');

    msgEl.textContent = message;
    undoBtn.textContent = t().toastUndo;
    undoBtn.classList.toggle('hidden', !canUndo);
    toast.classList.remove('hidden');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hideToast();
    }, canUndo ? 4500 : 2500);
  }

  function hideToast() {
    document.getElementById('toast').classList.add('hidden');
  }

  // =========================================================
  // NAVEGACIÓN ENTRE VISTAS
  // =========================================================
  function switchView(targetId) {
    const dict = t();
    state.activeView = targetId;

    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('hidden', v.id !== targetId);
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.target === targetId);
    });

    const titleEl = document.getElementById('header-title');
    const filterToggleBtn = document.getElementById('btn-filter-toggle');
    const filterBar = document.getElementById('category-filter-bar');
    const fab = document.getElementById('fab-add-goal');

    if (targetId === 'view-goals') {
      titleEl.textContent = dict.headerGoals;
      filterToggleBtn.classList.remove('hidden');
      fab.classList.remove('hidden');
      renderGoals();
    } else if (targetId === 'view-history') {
      titleEl.textContent = dict.headerHistory;
      filterToggleBtn.classList.add('hidden');
      filterBar.classList.add('hidden');
      fab.classList.add('hidden');
      renderHistory();
    } else if (targetId === 'view-settings') {
      titleEl.textContent = dict.headerSettings;
      filterToggleBtn.classList.add('hidden');
      filterBar.classList.add('hidden');
      fab.classList.add('hidden');
    }
  }

  // =========================================================
  // COPIA DE SEGURIDAD (EXPORTAR / IMPORTAR)
  // =========================================================
  function exportBackup() {
    const dict = t();
    const payload = {
      app: 'Goalify',
      exportedAt: new Date().toISOString(),
      goals: state.goals,
      history: state.history,
      settings: state.settings
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const fileName = `goalify-backup-${new Date().toISOString().slice(0, 10)}.json`;

    if (window.AndroidBridge && typeof window.AndroidBridge.shareBackup === 'function') {
      window.AndroidBridge.shareBackup(fileName, jsonStr);
      showToast(dict.toastBackupPreparing);
      return;
    }

    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    showToast(dict.toastBackupDownloaded);
  }

  function importBackup(file) {
    if (!file) return;
    const dict = t();
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (Array.isArray(data.goals)) state.goals = data.goals;
        if (Array.isArray(data.history)) state.history = data.history;
        if (data.settings) state.settings = { ...DEFAULT_SETTINGS, ...data.settings };

        saveGoals();
        saveHistory();
        saveSettings();
        applyThemeAndColor();
        applyLanguage();
        showToast(dict.toastBackupRestored);
      } catch (err) {
        showToast(dict.toastBackupInvalid);
      }
    };
    reader.readAsText(file);
  }

  // =========================================================
  // ONBOARDING (PRIMER ARRANQUE)
  // =========================================================
  function checkOnboarding() {
    const onboardingEl = document.getElementById('onboarding-screen');
    if (!state.settings.onboardingCompleted) {
      onboardingEl.classList.remove('hidden');
    } else {
      onboardingEl.classList.add('hidden');
    }
  }

  function finishOnboarding() {
    state.settings.onboardingCompleted = true;
    saveSettings();
    document.getElementById('onboarding-screen').classList.add('hidden');
  }

  // =========================================================
  // EVENTOS Y SERVICE WORKER
  // =========================================================
  function bindEvents() {
    // Botón finalizar bienvenida (primer arranque)
    document.getElementById('btn-finish-onboarding').addEventListener('click', finishOnboarding);

    // Selectores de idioma (Onboarding y Ajustes)
    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.lang = btn.dataset.langVal;
        saveSettings();
        applyLanguage();
      });
    });

    // Selectores de tema (Onboarding y Ajustes)
    document.querySelectorAll('.theme-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.theme = btn.dataset.themeVal;
        saveSettings();
        applyThemeAndColor();
      });
    });

    // Muestras de color predefinidas (Onboarding y Ajustes)
    document.querySelectorAll('.swatch[data-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.primaryColor = btn.dataset.color;
        saveSettings();
        applyThemeAndColor();
      });
    });

    // Selector de color personalizado (Onboarding y Ajustes)
    document.querySelectorAll('.custom-color-input').forEach((picker) => {
      picker.addEventListener('input', (e) => {
        state.settings.primaryColor = e.target.value;
        saveSettings();
        applyThemeAndColor();
      });
    });

    // Navegación inferior
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.target));
    });

    // Botón flotante nuevo objetivo
    document.getElementById('fab-add-goal').addEventListener('click', () => openModal());

    // Cerrar modal
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    document.getElementById('goal-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'goal-modal-backdrop') closeModal();
    });

    // Guardar formulario objetivo
    document.getElementById('goal-form').addEventListener('submit', handleFormSubmit);

    // Eliminar objetivo desde modal
    document.getElementById('btn-delete-goal').addEventListener('click', () => {
      const id = document.getElementById('goal-id').value;
      if (id) deleteActiveGoal(id);
    });

    // Acciones en lista de objetivos
    document.getElementById('view-goals').addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const { action, id } = actionEl.dataset;
      if (action === 'complete') {
        completeGoal(id);
      } else if (action === 'edit') {
        const goal = state.goals.find((g) => g.id === id);
        if (goal) openModal(goal);
      }
    });

    // Acciones en historial
    document.getElementById('view-history').addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const { action, id } = actionEl.dataset;
      if (action === 'restore') {
        restoreFromHistory(id);
      } else if (action === 'delete-history') {
        deleteHistoryItem(id);
      }
    });

    // Filtro por categoría
    const filterToggleBtn = document.getElementById('btn-filter-toggle');
    const filterBar = document.getElementById('category-filter-bar');
    filterToggleBtn.addEventListener('click', () => {
      filterBar.classList.toggle('hidden');
      filterToggleBtn.classList.toggle('active', !filterBar.classList.contains('hidden'));
    });

    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        state.activeFilter = chip.dataset.cat;
        renderGoals();
      });
    });

    // Deshacer desde Toast
    document.getElementById('toast-undo-btn').addEventListener('click', undoLastComplete);

    // Copia de seguridad
    document.getElementById('btn-export-data').addEventListener('click', exportBackup);
    document.getElementById('input-import-data').addEventListener('change', (e) => {
      importBackup(e.target.files[0]);
      e.target.value = '';
    });

    // Instalación PWA
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById('install-card').classList.remove('hidden');
    });

    document.getElementById('btn-install-pwa').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        document.getElementById('install-card').classList.add('hidden');
      }
      deferredInstallPrompt = null;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadState();
    applyThemeAndColor();
    applyLanguage();
    checkOnboarding();
    bindEvents();

    if ('serviceWorker' in navigator && location.hostname !== 'appassets.androidplatform.net') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
