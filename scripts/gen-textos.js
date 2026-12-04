// Gera documentation/TextosDoApp.md a partir do dicionário i18n (pt/en/es).
// Rodar da raiz: node scripts/gen-textos.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const ts = require(path.join(ROOT, 'node_modules', 'typescript'));

const src = fs.readFileSync(path.join(ROOT, 'src/contexts/LanguageContext.tsx'), 'utf8').replace(/\r\n/g, '\n');
const start = src.indexOf('const translations = {');
const end = src.indexOf('\n} as const;', start) + '\n} as const;'.length;
// `const` vira `var` para o objeto ficar visível no module.exports do eval.
const snippet = src.slice(start, end).replace('const translations', 'var translations') + '\nmodule.exports = translations;';
const js = ts.transpileModule(snippet, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const m = { exports: {} };
// eslint-disable-next-line no-new-func -- avalia o dicionário do próprio projeto
new Function('module', 'exports', js)(m, m.exports);
const T = m.exports;

// Código do app (sem o dicionário) para saber se a chave é usada.
function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?)$/.test(f) && !p.endsWith('LanguageContext.tsx')) out.push(fs.readFileSync(p, 'utf8'));
  }
  return out;
}
const code = [...walk(path.join(ROOT, 'src')), fs.readFileSync(path.join(ROOT, 'App.tsx'), 'utf8')].join('\n');
const used = (sec, key) =>
  new RegExp(`\\.${sec}\\.${key}\\b`).test(code) || new RegExp(`\\b${sec}\\b[\\s\\S]{0,40}\\[`).test(code) && new RegExp(`['"]${key}['"]`).test(code);

const show = v => {
  if (typeof v === 'function') {
    let s = v.toString();
    const i = s.indexOf('=>');
    s = s.slice(i + 2).trim().replace(/^`|`$/g, '').replace(/\$\{([^}]+)\}/g, '{$1}');
    return s.replace(/\s+/g, ' ');
  }
  if (Array.isArray(v)) return v.join(' · ');
  return String(v);
};
const cell = s => s.replace(/\|/g, '\\|').replace(/\n/g, ' ↵ ');

const L = [];
const A = s => L.push(s);
A('# Textos do app — supLista 1.2.1 (para revisão)');
A('');
A('Levantado do dicionário (`src/contexts/LanguageContext.tsx`) em 2026-12-04.');
A('Cada linha mostra a chave e o texto em português, inglês e espanhol.');
A('Entre chaves `{ }` = parte que muda conforme a tela (nome, número…).');
A('');
A('As chaves **sem uso no código** (sobra do app de origem: eventos, agenda,');
A('rotinas…) estão no fim, separadas: o usuário não vê. Dá para apagar depois.');
A('Marque o que quiser mudar; aplicamos tudo de uma vez nas 3 línguas.');
A('Para regerar: o script está descrito no `CLAUDE.md` (TextosDoApp.md).');
A('');
const unused = [];
let total = 0;
for (const sec of Object.keys(T.pt)) {
  const rows = [];
  for (const key of Object.keys(T.pt[sec])) {
    total++;
    const r = `| \`${key}\` | ${cell(show(T.pt[sec][key]))} | ${cell(show(T.en[sec]?.[key] ?? '—'))} | ${cell(show(T.es[sec]?.[key] ?? '—'))} |`;
    (used(sec, key) ? rows : unused).push(used(sec, key) ? r : `| \`${sec}.${key}\` | ${cell(show(T.pt[sec][key]))} |`);
  }
  if (!rows.length) continue;
  A(`## ${sec}`);
  A('');
  A('| Chave | Português | English | Español |');
  A('|---|---|---|---|');
  rows.forEach(A);
  A('');
}
A('## Sem uso no código (o usuário não vê)');
A('');
A('| Chave | Português |');
A('|---|---|');
unused.forEach(A);
A('');
fs.writeFileSync(path.join(ROOT, 'documentation/TextosDoApp.md'), L.join('\n'), 'utf8');
console.log('chaves', total, 'sem uso', unused.length, 'linhas', L.length);
