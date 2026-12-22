#!/usr/bin/env node
/* =====================================================================
   DÉTAIL DES DÉFIS POUR LA FICHE ADMIN
   node outils/creer-defis.mjs   → écrit donnees/defis.js
   Consignes, types d'exercice et KodXP : lus dans chaque KeyQuest (à relancer si une KeyQuest change).
   Compétences de chaque défi : table CIBLES ci-dessous. Un groupe par étape, dans l'ordre de la fiche ;
   chaque chiffre est le rang (à partir de 0) de la compétence dans la liste de la KeyQuest.
   ===================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const lire = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const CIBLES = {
  gs: ['35 0123 24 013 0123', '145 012 3 03 03', '14 12 3 3 3', '045 2 01 13 13', '015 12 3 34 34', '05 14 02 13 14', '35 013 2 01 24', '25 1 04 34 034'],
  cp: ['02 3 4 5 16', '12 0 23 13 04', '0 0 1 2 013', '045 01 2 3 3', '045 1 2 13 13', '045 1 2 03 03', '045 2 01 13 13', '45 1 2 03 03'],
  ce1: ['345 0 01 2 01', '045 01 02 3 3', '0345 01 1 2 2', '0456 01 2 03 3', '345 0 1 12 12', '0456 1 2 03 03', '456 01 2 3 13', '1456 2 3 01 01'],
  ce2: ['0145 3 2 3 3', '045 1 2 3 3', '145 012 03 01 01', '045 03 2 01 13', '0145 12 2 3 23', '045 12 3 01 12', '045 12 12 03 03', '45 2 3 01 01'],
  cm: ['0 01 23 45 6 57', '3 0 12 34 5 4', '0 01 12 0 4 3', '012 3 4 012 5 3', '14 02 3 4 5 2', '34 2 01 4 5 2', '01 4 3 012 5 24', '3 3 4 2 01 5'],
  cm2: ['2 0 1 23 4 35', '02 01 4 3 5 1', '12 5 3 012 4 5', '1 5 012 3 4 35', '0 5 12 03 4 35', '4 3 3 4 012 45', '13 01 2 3 4 1', '0 0 12 03 4 3'],
};
const TYPES = {free: 'Écrire un programme', missing: 'Compléter un programme', wrong: 'Trouver et corriger le bug'};
const TYPES_CM = {d1: 'Raccourcir un programme avec des boucles', d2: 'Compléter une condition', d3: "Suivre une variable, puis écrire un chemin", d4: 'Trouver et corriger le bug'};
const TYPES_CP1 = {d1: "Construire un objet d'après un modèle", d2: 'Compter et calculer', d3: 'Reproduire un modèle'};

global.window = global;
for (const m of lire('index.html').matchAll(/<script src="\/(donnees\/(?!comptes|defis)[^"]+)"/g)) vm.runInThisContext(lire(m[1]), m[1]);
const NIVEAUX = vm.runInThisContext('NIVEAUX'), NOTIONS = window.NOTIONS || {};

const out = {}, erreurs = [];
for (const [niv, lignes] of Object.entries(CIBLES)) lignes.forEach((ligne, i) => {
  const n = i + 1, k = `${niv}:${n}`, s = NIVEAUX[niv].seances.find(x => x.n === n), page = lire(s.url.replace(/^\//, '').split(/[?#]/)[0]);
  const T = {};
  JSON.parse(page.match(/const TEXT_GROUPS = (\[.*\]);\n/)[1]).forEach(g => g.items.forEach(([id, , v]) => { T[id] = v; }));
  const PTS = {};
  const bilan = page.match(/^\s*bilan: (\[\[.*\]\])/m);
  if (bilan) vm.runInNewContext(bilan[1]).forEach(([, cles, p]) => { PTS[cles[0].replace(/[ab]$/, '')] = p; });
  else for (const m of page.matchAll(/row\(UP\('\w+'\), '(\w+)', (\d+)\)/g)) PTS[m[1]] = +m[2];
  const types = [...page.matchAll(/type: ?'(free|missing|wrong)'/g)].map(m => m[1]);
  const comp = (((window.PARCOURS_PERSO || {}).seances || {})[k] || {}).competences || (NOTIONS[k] || {}).competences || s.competences || [];
  const cibles = ligne.split(' ').map(g => [...g].map(Number)), cm = niv.startsWith('cm');
  if (cibles.length !== s.etapes.length) erreurs.push(`${k} : ${cibles.length} groupes pour ${s.etapes.length} étapes`);
  if (cibles.flat().some(c => !comp[c])) erreurs.push(`${k} : compétence inconnue`);
  const cles = p => p.replace(/[ab]$/, '');
  const etapes = s.etapes.map((e, j) => {
    const ids = [...new Set(e.pts.map(cles))], d = ids[0], l = (...x) => x.map(id => T[id]).filter(Boolean);
    let type, consigne = [], questions = [];
    if (d[0] === 'q'){ type = 'Questions à choix'; questions = l(...ids.map(q => q + '_q')); }
    else if (ids.includes('trip')){ type = 'Écrire tout le programme'; consigne = l(...(ids.includes('pos') ? ['t_q'] : []), 't_code'); }
    else {
      type = cm ? TYPES_CM[d] : k === 'cp:1' ? TYPES_CP1[d] : TYPES[types[+d[1] - 1]];
      consigne = l(d + '_intro', d + '_intro1', d + '_intro2', d + '_rule', d + '_ruleA', d + '_ruleB');
      questions = l(...['q1', 'q2', 'q3'].map(q => (cm ? d + (d === 'd2' ? 'b_' : '_') : d + '_') + q));
    }
    const pts = ids.reduce((a, x) => a + (PTS[x] || 0), 0);
    if (!type || !pts || !(consigne.length || questions.length)) erreurs.push(`${k} étape ${j + 1} : type, points ou consigne manquants`);
    return {type, pts, consigne, questions, comp: (cibles[j] || []).map(c => comp[c])};
  });
  const tot = etapes.reduce((a, e) => a + e.pts, 0);
  if (tot !== (s.max || 20)) erreurs.push(`${k} : ${tot} KodXP au lieu de ${s.max || 20}`);
  const seules = comp.filter((c, x) => !cibles.flat().includes(x));
  if (seules.length) console.log(`${k} : travaillé dans l'histoire, hors défi → ${seules.join(' ; ')}`);
  out[k] = etapes;
});
if (erreurs.length){ console.error(erreurs.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'donnees/defis.js'), `/* Fabriqué par outils/creer-defis.mjs : ne pas modifier à la main. */\nwindow.DEFIS = {\n${Object.entries(out).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n};\n`);
console.log(`donnees/defis.js : ${Object.keys(out).length} KeyQuests`);
