// Builds app/www (what goes inside the Android and iOS apps) from ../game. The browser game is only read, never changed.
// Run: node build-www.mjs   (npm run sync does this and then copies www into the native projects)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = path.dirname(fileURLToPath(import.meta.url));
const game = path.join(app, '..', 'game');
const nm = path.join(app, 'node_modules');
const www = path.join(app, 'www');
const put = (rel, data) => { const f = path.join(www, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const copy = (from, rel) => put(rel, fs.readFileSync(from));
fs.rmSync(www, { recursive: true, force: true });

let html = fs.readFileSync(path.join(game, 'index.html'), 'utf8');
// every change must hit exactly once: if the game is edited and one stops matching, the build fails instead of shipping a broken app
const swap = (what, re, to) => {
  const n = (html.match(new RegExp(re.source, 'g')) || []).length;
  if (n !== 1) throw new Error(`${what}: expected 1 match in game/index.html, found ${n}`);
  html = html.replace(re, () => to);
};
// the web portal's ad SDK does not belong in a store app (the apps have no ads)
swap('CrazyGames SDK', /<script async src="https:\/\/sdk\.crazygames\.com\/[^>]*><\/script>/, '');
// everything ships inside the app: nothing is fetched from a CDN
swap('font preconnect', /<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com"><link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>/, '');
swap('Google Fonts', /<link href="https:\/\/fonts\.googleapis\.com[^\n]*<\/noscript>/, '<link rel="stylesheet" href="fonts/fonts.css" onload="window.__gf&&__gf()">');
swap('PeerJS sources', /const PEER_SRC=\[[^\]]*\];/, "const PEER_SRC=['peerjs.min.js'];");
// window.GR_APP must exist before the game's first script runs: the game reads it to switch to app behaviour
const first = html.indexOf('<script>');
if (first < 0) throw new Error('no inline <script> in game/index.html');
html = html.slice(0, first) + '<script>window.GR_APP={}</script>\n' + html.slice(first);
const plugins = ['app', 'haptics', 'preferences', 'share', 'splash-screen'];
swap('body end', /<\/body>/, ['cap/core.js', ...plugins.map(p => `cap/${p}.js`), 'privacy.js', 'app-bridge.js']
  .map(s => `<script src="${s}"></script>`).join('\n') + '\n</body>');
const remote = html.match(/<(script|link)\b[^>]*\b(src|href)\s*=\s*["']https?:[^"']*/gi);
if (remote) throw new Error('remote code or styles left in the app page: ' + remote.join(' | '));
put('index.html', html);

copy(path.join(game, 'voice', 'voices.js'), 'voice/voices.js');
copy(path.join(nm, 'peerjs', 'dist', 'peerjs.min.js'), 'peerjs.min.js');
copy(path.join(nm, '@capacitor', 'core', 'dist', 'capacitor.js'), 'cap/core.js');
for (const p of plugins) copy(path.join(nm, '@capacitor', p, 'dist', 'plugin.js'), `cap/${p}.js`);
copy(path.join(app, 'src', 'app-bridge.js'), 'app-bridge.js');

// fonts the game asks Google for in a browser
let css = '';
for (const [dir, family, weights] of [['cinzel', 'Cinzel', [500, 600, 700]], ['creepster', 'Creepster', [400]], ['nosifer', 'Nosifer', [400]], ['special-elite', 'Special Elite', [400]]]) {
  for (const w of weights) {
    const file = `${dir}-latin-${w}-normal.woff2`;
    copy(path.join(nm, '@fontsource', dir, 'files', file), 'fonts/' + file);
    css += `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};font-display:swap;src:url(${file}) format('woff2')}\n`;
  }
  copy(path.join(nm, '@fontsource', dir, 'LICENSE'), `licenses/${dir}.txt`);
}
put('fonts/fonts.css', css);
// MIT asks for the licence text to travel with the copy that ships
for (const [pkg, name] of [['peerjs', 'peerjs'], ['@capacitor/core', 'capacitor']]) copy(path.join(nm, pkg, 'LICENSE'), `licenses/${name}.txt`);

// the in-app privacy text is the same file you put online for the store listings
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = fs.readFileSync(path.join(app, '..', 'docs', 'privacy-policy.md'), 'utf8').replace(/\r/g, '');
const privacy = md.split(/\n{2,}/).map(block => {
  const t = block.trim();
  if (!t) return '';
  if (t.startsWith('#')) return `<h3>${esc(t.replace(/^#+\s*/, ''))}</h3>`;
  if (t.startsWith('- ')) return '<ul>' + t.split(/\n- /).map(li => `<li>${esc(li.replace(/^- /, '').replace(/\n/g, ' '))}</li>`).join('') + '</ul>';
  return `<div style="margin:0 0 .9em">${esc(t.replace(/\n/g, ' '))}</div>`;   // not <p>: the game's CSS hides it
}).join('');
put('privacy.js', 'window.GR_PRIVACY=' + JSON.stringify(privacy) + ';\n');

console.log('app/www ready');
