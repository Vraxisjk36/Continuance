const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'localization.js'), 'utf8');
function boot(language) {
  const document = { documentElement: { lang: 'en' } };
  const window = {};
  const context = {
    window,
    document,
    navigator: { language, languages: [language] },
    Object, String
  };
  vm.runInNewContext(source, context, { filename: 'localization.js' });
  return { api: window.ContinuanceI18n, document };
}

{
  const { api, document } = boot('en-GB');
  assert.equal(api.detectInitialLocale(), 'en');
  assert.equal(api.getLocale(), 'en');
  assert.equal(api.setLocale('en'), true);
  assert.equal(document.documentElement.lang, 'en');
  assert.equal(api.t('settings.language.heading'), 'LANGUAGE');
  assert.equal(api.t('missing.key', 'fallback'), 'fallback');
}

{
  const { api } = boot('fr-FR');
  assert.equal(api.detectInitialLocale(), 'en', 'unfinished locales must fall back to English');
  assert.equal(api.setLocale('fr'), false, 'unfinished French must not be selectable');
  assert.equal(api.setLocale('es'), false, 'unfinished Spanish must not be selectable');
  assert.deepEqual(
    api.getLanguages().map(item => [item.code, item.status]),
    [['en', 'available'], ['fr', 'incomplete'], ['es', 'incomplete']]
  );
}

console.log('Localization foundation tests passed.');
