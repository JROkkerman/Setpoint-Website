import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const names = { en: 'English', nl: 'Nederlands', de: 'Deutsch', fr: 'Français', es: 'Español' };
const pages = { home: '', privacy: 'privacy/', support: 'support/' };
const read = file => readFileSync('src/' + file, 'utf8').trim();
const layout = read('layout.html').replaceAll('{{links}}', read('links.html'));
const keys = Object.keys(JSON.parse(read('locales/en.json'))).sort();
const github = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection';
const mail = 'jarikokkerman@hotmail.nl';
const languageDir = lang => lang === 'en' ? '' : lang + '/';

// Locale files contain plain text, emphasized app labels and two fixed links.
function format(text, subject) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[(.+?)\]/g, '<a href="' + github + '">$1</a>')
    .replace('{email}', '<a href="mailto:' + mail + '?subject=' + subject + '">' + mail + '</a>');
}

for (const [lang, native] of Object.entries(names)) {
  const copy = JSON.parse(read('locales/' + lang + '.json'));
  assert.deepEqual(Object.keys(copy).sort(), keys, 'Translation keys for ' + lang);
  for (const screen of ['setup', 'score', 'trends', 'stats', 'rivals', 'history', 'share', 'duo', 'outer', 'tabletop']) {
    for (const theme of ['light', 'dark']) {
      const file = `assets/screens/${lang}-${theme}-${screen}.png`;
      assert(existsSync(file), 'Missing screenshot ' + file);
    }
  }
  const strings = {};
  for (const [key, text] of Object.entries(copy)) {
    assert(text.trim(), lang + ' missing ' + key);
    strings[key] = format(text, encodeURIComponent(copy.privacyMail));
  }

  for (const [page, path] of Object.entries(pages)) {
    const dir = languageDir(lang) + path;
    const base = path ? '../' : './';
    const root = '../'.repeat(dir.split('/').length - 1) || './';
    const url = code => root + languageDir(code) + path;
    const alternates = Object.keys(names).map(code =>
      `<link rel="alternate" hreflang="${code}" href="${url(code)}">`
    ).join('\n  ');
    const languages = Object.entries(names).map(([code, name]) =>
      `<a href="${url(code)}" hreflang="${code}" lang="${code}"${lang === code ? ' aria-current="true"' : ''}>${name}</a>`
    ).join('\n          ');
    const current = name => page === name ? ' aria-current="page"' : '';
    const values = {
      ...strings, lang, native, page, code: lang.toUpperCase(), root, base, alternates, languages,
      title: strings[page + 'Meta'], description: strings[page + 'Description'],
      homeCurrent: current('home'), supportCurrent: current('support'), privacyCurrent: current('privacy'),
      supportSubject: encodeURIComponent(copy.supportMail),
      guideScript: page === 'home' ? `<script defer src="${root}assets/guide.js"></script>` : ''
    };
    const html = layout.replace('{{content}}', read(page + '.html'))
      .replaceAll('{{watchFace}}', read('watch.html'))
      .replace(/{{(\w+)}}/g, (_, key) => {
        assert(Object.hasOwn(values, key), 'Unknown template key ' + key);
        return values[key];
      }).replace(/^ +$/gm, '');
    mkdirSync(dir || '.', { recursive: true });
    writeFileSync(dir + 'index.html', html + '\n');
  }
}
