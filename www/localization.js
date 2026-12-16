/* Continuance localization foundation.
 * A locale is selectable only after its complete player-facing content and
 * language-dependent puzzles pass the localization release gates.
 */
(function (root) {
  'use strict';
  const STORAGE_KEY = 'continuance_standalone_v1';
  const SUPPORTED = Object.freeze({
    en: { label: 'English', native: 'English', status: 'available' },
    fr: { label: 'French', native: 'Français', status: 'incomplete' },
    es: { label: 'Spanish', native: 'Español', status: 'incomplete' }
  });
  const EN = Object.freeze({
    'settings.language.heading': 'LANGUAGE',
    'settings.language.label': 'GAME LANGUAGE',
    'settings.language.note': 'More languages are being prepared. A language will appear here once its story and puzzles are fully translated and tested.',
    'settings.language.english': 'ENGLISH',
    'settings.language.coming': 'IN PREPARATION',
    'settings.language.changed': 'Language preference saved.',
    'settings.language.unavailable': 'This language is not ready yet.',
    'settings.language.device': 'DEVICE DEFAULT'
  });
  const TABLES = Object.freeze({ en: EN });
  let locale = 'en';

  function normalize(tag) {
    const value = String(tag || '').trim().replace('_', '-').toLowerCase();
    const base = value.split('-')[0];
    return Object.prototype.hasOwnProperty.call(SUPPORTED, base) ? base : 'en';
  }
  function detectInitialLocale() {
    const candidates = [];
    try {
      if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
      if (navigator.language) candidates.push(navigator.language);
    } catch (_) {}
    for (const candidate of candidates) {
      const code = normalize(candidate);
      if (SUPPORTED[code] && SUPPORTED[code].status === 'available') return code;
    }
    return 'en';
  }
  function setLocale(code) {
    const next = normalize(code);
    if (!SUPPORTED[next] || SUPPORTED[next].status !== 'available') return false;
    locale = next;
    try { document.documentElement.lang = next; } catch (_) {}
    return true;
  }
  function getLocale() { return locale; }
  function getLanguages() {
    return Object.keys(SUPPORTED).map(code => ({ code, ...SUPPORTED[code] }));
  }
  function t(key, fallback) {
    const table = TABLES[locale] || EN;
    return Object.prototype.hasOwnProperty.call(table, key)
      ? table[key]
      : (fallback == null ? key : fallback);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }
  function languageOptions(selected) {
    return getLanguages().map(item => {
      const disabled = item.status !== 'available';
      const label = item.code === 'en'
        ? t('settings.language.english', 'ENGLISH')
        : item.native.toUpperCase() + ' — ' + t('settings.language.coming', 'IN PREPARATION');
      return '<option value="' + escapeHtml(item.code) + '"' +
        (selected === item.code ? ' selected' : '') +
        (disabled ? ' disabled' : '') + '>' + escapeHtml(label) + '</option>';
    }).join('');
  }

  root.ContinuanceI18n = Object.freeze({
    normalize, detectInitialLocale, setLocale, getLocale, getLanguages, t, languageOptions
  });
})(window);
