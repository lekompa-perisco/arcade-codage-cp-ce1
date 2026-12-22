#!/usr/bin/env node
/* =====================================================================
   CRÉER UNE KEYQUEST À PARTIR D'UNE FICHE
   ---------------------------------------------------------------------
   node outils/creer-keyquest.mjs outils/fiches/cp-4.js      → une KeyQuest
   node outils/creer-keyquest.mjs --tout                     → toutes les fiches
   node outils/creer-keyquest.mjs --verifier outils/fiches/cp-4.js   → vérifie sans écrire

   Une fiche (outils/fiches/<niveau>-<n>.js) a deux parties :
   1. en haut, un objet JavaScript entre parenthèses : niveau, n, titre, moteur, textes ;
   2. après la ligne  /* @@CODE *\/  : le code du jeu (dessin de l'écran des défis + const CFG = {...}).
   Le générateur remplit le modèle (outils/modele-<moteur>.html), écrit
   seances/<niveau>/seance-<n>/index.html et voix.json, puis vérifie que chaque plateau
   a une solution (dans la limite de blocs) et que tous les textes utilisés existent.
   ===================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const OUTILS = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(OUTILS);

const NIVEAUX = {
  gs:  {nom:'Maternelle', cahier:"'arcade-cahier-gs'",  cle:n => `arcade-gs-seance${n}`,  titre:' Maternelle', brand:n => `KeyQuest ${n} · Maternelle`},
  cp:  {nom:'CP',         cahier:"(() => { try { const e = JSON.parse(localStorage.getItem('arcade-enfant') || 'null'); if (e && e.classe === 'CE1') return 'arcade-cahier-ce1'; } catch(_) {} return 'arcade-cahier'; })()",
                          cle:n => `arcade-seance${n}`,      titre:'',            brand:n => `KeyQuest ${n} · Codage`},
  ce1: {nom:'CE1',        cahier:"'arcade-cahier-ce1'", cle:n => `arcade-ce1-seance${n}`, titre:' CE1',        brand:n => `KeyQuest ${n} · CE1`},
  ce2: {nom:'CE2',        cahier:"'arcade-cahier-ce2'", cle:n => `arcade-ce2-seance${n}`, titre:' CE2',        brand:n => `KeyQuest ${n} · CE2`},
  cm:  {nom:'CM1',        cahier:"'arcade-cahier-cm'",  cle:n => `arcade-cm-seance${n}`,  titre:' CM1',        brand:n => `CM1 · KeyQuest ${n}`},
  cm2: {nom:'CM2',        cahier:"'arcade-cahier-cm2'", cle:n => `arcade-cm2-seance${n}`, titre:' CM2',        brand:n => `CM2 · KeyQuest ${n}`},
};

/* ---------- lecture d'une fiche ---------- */
function lireFiche(file){
  const src = fs.readFileSync(file, 'utf8');
  const cut = src.indexOf('/* @@CODE */');
  if (cut < 0) throw new Error(`${file} : il manque la ligne /* @@CODE */`);
  const meta = vm.runInNewContext(src.slice(0, cut), {}, {filename:file});
  if (!meta || typeof meta !== 'object') throw new Error(`${file} : la première partie doit être un objet entre parenthèses`);
  meta.code = src.slice(cut + '/* @@CODE */'.length).trim();
  meta.moteur = meta.moteur || 'cp';
  for (const k of ['niveau', 'n', 'titre', 'textes']) if (meta[k] == null) throw new Error(`${file} : il manque « ${k} »`);
  if (!NIVEAUX[meta.niveau]) throw new Error(`${file} : niveau inconnu « ${meta.niveau} »`);
  return meta;
}

/* ---------- évaluer le code de la fiche pour récupérer CFG (sans navigateur) ---------- */
function evalCFG(code, file){
  const stub = new Proxy(function(){ return stub; }, {get:(t, k) => k === Symbol.toPrimitive ? () => '' : stub, apply:() => stub});
  const scope = new Proxy({}, {has:(t, k) => typeof k === 'string' && !(k in globalThis), get:(t, k) => k === Symbol.unscopables ? undefined : stub});
  const fn = new Function('__S', `with(__S){ return (function(){ ${code}\n; return CFG; })(); }`);
  try { return fn(scope); } catch(e) { throw new Error(`${file} : le code ne s'exécute pas (${e.message})`); }
}

/* ---------- simulation d'un plateau (mêmes règles que le moteur CP) ---------- */
const DIRS = {U:[0,-1], D:[0,1], L:[-1,0], R:[1,0]};
const has = (list, x, y) => (list || []).some(p => p[0] === x && p[1] === y);
function toNode(x){ if (x && typeof x === 'object') return x.t ? x : {t:'rep', n:x.rep, body:(x.body || []).map(toNode)}; return x === 'P' ? {t:'pick'} : {t:'mv', d:x}; }
function flat(nodes, out=[]){ for (const n of nodes){ if (n.t === 'rep') for (let k = 0; k < n.n; k++) flat(n.body, out); else out.push(n); } return out; }
const countBlocks = nodes => nodes.reduce((a, n) => a + 1 + (n.t === 'rep' ? countBlocks(n.body) : 0), 0);
function sim(P, nodes, pick){
  let [x, y] = P.start; const got = new Set();
  for (const s of flat(nodes)){
    if (s.t === 'pick'){ if (has(P.items, x, y) && !got.has(x+','+y)) got.add(x+','+y); else return 'nopick'; continue; }
    const nx = x + DIRS[s.d][0], ny = y + DIRS[s.d][1];
    if (nx < 0 || ny < 0 || nx >= P.W || ny >= P.H) return 'out';
    if (has(P.rocks, nx, ny)) return 'rock';
    x = nx; y = ny;
    if (!pick && has(P.items, x, y)) got.add(x+','+y);
  }
  if (x !== P.goal[0] || y !== P.goal[1]) return 'miss';
  return got.size >= (P.items || []).length ? 'win' : 'forgot';
}
/* plus court programme sans boucle (BFS) */
function plusCourt(P, pick){
  const items = P.items || [], full = (1 << items.length) - 1;
  const idx = (x, y) => items.findIndex(p => p[0] === x && p[1] === y);
  const start = [P.start[0], P.start[1], 0]; const seen = new Map([[start.join(), null]]); let q = [start], d = 0;
  while (q.length){
    const nq = [];
    for (const [x, y, m] of q){
      if (x === P.goal[0] && y === P.goal[1] && m === full) return d;
      const nexts = [];
      for (const [dx, dy] of Object.values(DIRS)){
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= P.W || ny >= P.H || has(P.rocks, nx, ny)) continue;
        let nm = m; if (!pick){ const i = idx(nx, ny); if (i >= 0) nm |= 1 << i; }
        nexts.push([nx, ny, nm]);
      }
      if (pick){ const i = idx(x, y); if (i >= 0 && !(m & (1 << i))) nexts.push([x, y, m | (1 << i)]); }
      for (const s of nexts){ const k = s.join(); if (!seen.has(k)){ seen.set(k, 1); nq.push(s); } }
    }
    q = nq; d++;
  }
  return Infinity;
}
/* plus court programme avec boucles (recherche bornée) : renvoie le nombre de blocs, ou Infinity */
function plusCourtBoucle(P, pick, maxBlocks, repMax){
  const toks = ['U','D','L','R'].concat(pick ? ['P'] : []).map(toNode);
  const bodies = [];
  (function gen(cur, len){ if (cur.length) bodies.push(cur.slice()); if (len === 0) return; for (const t of toks){ cur.push(t); gen(cur, len - 1); cur.pop(); } })([], Math.min(3, maxBlocks - 1));
  const elems = toks.map(t => ({node:t, cost:1}));
  for (const b of bodies) for (let n = 2; n <= repMax; n++) elems.push({node:{t:'rep', n, body:b}, cost:1 + b.length});
  let best = Infinity, budget = 400000;
  const prefixOk = prog => { const r = sim(Object.assign({}, P, {goal:[-9, -9]}), prog, pick); return r === 'miss' || r === 'forgot' || r === 'win'; };
  (function dfs(prog, cost){
    if (--budget < 0 || cost >= best) return;
    if (prog.length && sim(P, prog, pick) === 'win'){ best = cost; return; }
    for (const e of elems){
      if (cost + e.cost > Math.min(maxBlocks, best - 1)) continue;
      prog.push(e.node);
      if (prefixOk(prog)) dfs(prog, cost + e.cost);
      prog.pop();
    }
  })([], 0);
  return best;
}
function checkBoard(P, where, errs){
  const inb = p => Array.isArray(p) && p[0] >= 0 && p[1] >= 0 && p[0] < P.W && p[1] < P.H;
  if (!inb(P.start) || !inb(P.goal)) errs.push(`${where} : départ ou arrivée hors du plateau`);
  for (const p of (P.items || []).concat(P.rocks || [])) if (!inb(p)) errs.push(`${where} : case ${JSON.stringify(p)} hors du plateau`);
  for (const p of (P.items || [])) if (has(P.rocks, p[0], p[1])) errs.push(`${where} : un objet est sur un rocher`);
  if (has(P.rocks, P.goal[0], P.goal[1]) || has(P.rocks, P.start[0], P.start[1])) errs.push(`${where} : rocher sur le départ ou l'arrivée`);
}

function verifierCP(CFG, errs, notes){
  const blocsOf = (P, D) => P.blocs || (D && D.blocs) || CFG.blocs || [];
  const freeCheck = (P, D, where) => {
    const B = blocsOf(P, D), pick = B.includes('pick'), loop = B.includes('loop'), maxp = P.maxp || 14;
    checkBoard(P, where, errs);
    const L = plusCourt(P, pick);
    if (L === Infinity){ errs.push(`${where} : aucun chemin possible`); return; }
    let msg = `${where} : ${L} blocs sans boucle (max ${maxp})`;
    if (loop){
      const LB = plusCourtBoucle(P, pick, Math.min(maxp, L), P.repMax || CFG.repMax || 3);
      msg += `, ${LB === Infinity ? '?' : LB} avec boucle`;
      if (L > maxp && LB > maxp) errs.push(`${where} : impossible en ${maxp} blocs, même avec une boucle`);
    } else if (L > maxp) errs.push(`${where} : il faut ${L} blocs mais le maximum est ${maxp}`);
    notes.push(msg);
  };
  if (!Array.isArray(CFG.defis) || CFG.defis.length !== 3) errs.push('CFG.defis doit contenir exactement 3 défis');
  (CFG.defis || []).forEach((D, i) => {
    if (!['free','missing','wrong'].includes(D.type)) errs.push(`défi ${i+1} : type inconnu « ${D.type} »`);
    (D.puzzles || []).forEach((P0, k) => {
      const P = Object.assign({}, P0), where = `défi ${i+1}, plateau ${k+1}`, B = blocsOf(P, D), pick = B.includes('pick');
      if (D.type === 'free') return freeCheck(P, D, where);
      checkBoard(P, where, errs);
      if (D.type === 'missing'){
        if (P.prog.filter(x => x === null).length !== 1){ errs.push(`${where} : il faut exactement un null (la flèche qui manque)`); return; }
        const ok = ['U','D','L','R'].concat(pick ? ['P'] : []).filter(d => sim(P, P.prog.map(x => x === null ? d : x).map(toNode), pick) === 'win');
        if (!ok.length) errs.push(`${where} : aucune flèche ne répare le programme`);
        else if (ok.length > 1) errs.push(`${where} : plusieurs flèches marchent (${ok.join(', ')})`);
        else notes.push(`${where} : flèche qui manque = ${ok[0]}`);
      }
      if (D.type === 'wrong'){
        const base = P.prog.map(toNode);
        if (sim(P, base, pick) === 'win'){ errs.push(`${where} : le programme marche déjà, il n'y a pas de bug`); return; }
        const fixes = [];
        const walkN = (nodes, path) => nodes.forEach((n, j) => {
          const here = path.concat(j);
          const tryP = mut => { const c = JSON.parse(JSON.stringify(base)); let arr = c; for (const s of here.slice(0, -1)) arr = arr[s].body; mut(arr, here[here.length - 1]); if (sim(P, c, pick) === 'win') fixes.push(here.join('.')); };
          if (n.t === 'rep'){ for (const v of (P.nums || [1,2,3,4,5,6,7,8,9])) if (v !== n.n) tryP((a, q) => { a[q].n = v; }); walkN(n.body, here); }
          else for (const d of ['U','D','L','R'].concat(pick ? ['P'] : [])) tryP((a, q) => { a[q] = toNode(d); });
          if (P.extra) tryP((a, q) => { a.splice(q, 1); });
        });
        walkN(base, []);
        if (!fixes.length) errs.push(`${where} : aucune réparation d'une seule carte ne marche`);
        else notes.push(`${where} : réparations possibles à la carte ${[...new Set(fixes)].join(', ')}`);
      }
    });
  });
  if (CFG.fin) freeCheck(Object.assign({}, CFG.fin), null, 'défi final'); else errs.push('il manque CFG.fin (le défi final)');
}

/* ---------- vérification du moteur cm (CM1, CM2) ---------- */
function resolveCM(prog, vals){
  return prog.map(n => {
    if (n.t === 'slot') return n.type === 'dir' ? {t:'mv', d:vals[n.slot]} : {t:vals[n.slot]};
    const m = Object.assign({}, n);
    if (n.nSlot) m.n = vals[n.nSlot];
    if (n.cSlot) m.c = vals[n.cSlot];
    if (n.body) m.body = resolveCM(n.body, vals);
    if (n.then) m.then = resolveCM(n.then, vals);
    if (n.els) m.els = resolveCM(n.els, vals);
    return m;
  });
}
function* assignments(types, choices){
  const keys = Object.keys(types);
  function* rec(i, acc){ if (i === keys.length){ yield Object.assign({}, acc); return; } for (const v of choices[types[keys[i]]]){ acc[keys[i]] = v; yield* rec(i + 1, acc); } }
  yield* rec(0, {});
}
function flatMv(nodes, out=[]){ for (const n of nodes){ if (n.t === 'mv') out.push(n.d); else if (n.t === 'rep') for (let k = 0; k < n.n; k++) flatMv(n.body, out); } return out; }
function run2Dsim(prog, o){
  let [x, y] = o.start;
  for (const d of flatMv(prog)){ const nx = x + DIRS[d][0], ny = y + DIRS[d][1]; if (nx < 0 || ny < 0 || nx >= o.W || ny >= o.H) return 'out'; if (o.blocked && o.blocked(nx, ny)) return 'ast'; x = nx; y = ny; }
  return x === o.goal[0] && y === o.goal[1] ? 'win' : 'miss';
}
function laneSim(prog, W, startVars){
  const env = {pos:0, asts:new Set(W.asts || []), vars:Object.assign({}, startVars || {}), steps:0};
  const ex = nodes => { for (const n of nodes){ if (env.fail) return; if (++env.steps > 2000){ env.fail = 'boucle'; return; }
    if (n.t === 'rep'){ for (let k = 0; k < n.n && !env.fail; k++) ex(n.body); }
    else if (n.t === 'if'){ const c = n.c, e = env; const v = c === 'ast' ? e.asts.has(e.pos+1) : c === 'rien' ? !e.asts.has(e.pos+1) : c === 'low' ? (e.vars.carburant ?? 99) < 3 : false; ex(v ? n.then : (n.els || [])); }
    else if (n.t === 'set') env.vars.carburant = n.n;
    else if (n.t === 'add') env.vars.carburant = (env.vars.carburant ?? 0) + n.n;
    else if (n.t === 'av'){ if ('carburant' in env.vars && env.vars.carburant <= 0){ env.fail = 'panne'; return; } if (env.pos + 1 >= W.len){ env.fail = 'perdu'; return; } env.pos++; if (env.asts.has(env.pos)){ env.fail = 'boom'; return; } }
    else if (n.t === 'laser'){ if (env.asts.has(env.pos+1)) env.asts.delete(env.pos+1); else env.wasted = (env.wasted || 0) + 1; }
  } };
  ex(prog);
  if (!env.fail && env.pos !== W.goal) env.fail = env.pos < W.goal ? 'court' : 'perdu';
  return env;
}
function varSim(prog){ const env = {vars:{}}; const ex = ns => { for (const n of ns){ if (n.t === 'rep') for (let k = 0; k < n.n; k++) ex(n.body); else if (n.t === 'set') env.vars.carburant = n.n; else if (n.t === 'add') env.vars.carburant = (env.vars.carburant ?? 0) + n.n; else if (n.t === 'if') ex((n.c === 'low' ? (env.vars.carburant ?? 99) < 3 : false) ? n.then : (n.els || [])); } }; ex(prog); return env.vars.carburant; }
/* plus court trajet avec carburant et stations (BFS) */
function trajetCarburant(F, isObs){
  const st = F.stations || [], start = [F.start[0], F.start[1], F.fuel, 0];
  const seen = new Set([start.join()]); let q = [start], d = 0;
  while (q.length){
    const nq = [];
    for (const [x, y, f, m] of q){
      if (x === F.goal[0] && y === F.goal[1]) return d;
      if (f <= 0) continue;
      for (const [dx, dy] of Object.values(DIRS)){
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= F.W || ny >= F.H || isObs(nx, ny)) continue;
        let nf = f - 1, nm = m; const i = st.findIndex(p => p[0] === nx && p[1] === ny);
        if (i >= 0 && !(m & (1 << i))){ nm |= 1 << i; nf += 5; }
        const k = [nx, ny, nf, nm].join(); if (!seen.has(k)){ seen.add(k); nq.push([nx, ny, nf, nm]); }
      }
    }
    q = nq; d++;
  }
  return Infinity;
}
/* défi final cm : un programme de maxLines lignes (flèche ou boucle de maxBody flèches, 9 tours max) */
function finalCM(F, isObs){
  const dirs = ['U','D','L','R'], bodies = [];
  (function g(cur){ if (cur.length) bodies.push(cur.slice()); if (cur.length >= F.maxBody) return; for (const d of dirs){ cur.push(d); g(cur); cur.pop(); } })([]);
  const lines = dirs.map(d => [d]);
  for (const b of bodies) for (let n = 2; n <= 9; n++){ const seq = []; for (let k = 0; k < n; k++) seq.push(...b); lines.push(seq); }
  const st = F.stations || []; let budget = 3000000, found = false;
  const step = (s, seq) => { let [x, y, f, m] = s; for (const d of seq){ if (f <= 0) return null; const nx = x + DIRS[d][0], ny = y + DIRS[d][1]; if (nx < 0 || ny < 0 || nx >= F.W || ny >= F.H || isObs(nx, ny)) return null; x = nx; y = ny; f--; const i = st.findIndex(p => p[0] === x && p[1] === y); if (i >= 0 && !(m & (1 << i))){ m |= 1 << i; f += 5; } } return [x, y, f, m]; };
  const memo = new Set();
  (function dfs(s, k){
    if (found || --budget < 0) return;
    if (s[0] === F.goal[0] && s[1] === F.goal[1]){ found = true; return; }
    if (k === F.maxLines) return;
    const key = s.join() + '|' + k; if (memo.has(key)) return; memo.add(key);
    for (const L of lines){ const ns = step(s, L); if (ns) dfs(ns, k + 1); if (found) return; }
  })([F.start[0], F.start[1], F.fuel, 0], 0);
  return found ? true : budget < 0 ? null : false;
}
function verifierCM(CFG, errs, notes){
  const D1 = CFG.d1, D2 = CFG.d2, D3 = CFG.d3, D4 = CFG.d4, F = CFG.fin;
  if (!D1 || !D2 || !D3 || !D4 || !F){ errs.push('il faut CFG.d1, d2, d3, d4 et fin'); return; }
  // d1 A : le long programme arrive, et une boucle le remplace
  const A1 = D1.A;
  if (run2Dsim(A1.long.map(d => ({t:'mv', d})), A1) !== 'win') errs.push('d1.A : le programme long (long) n\'arrive pas au but');
  let nA = 0; for (const v of assignments(A1.types, A1.choices)) if (run2Dsim(resolveCM(A1.tpl, v), A1) === 'win') nA++;
  if (!nA) errs.push('d1.A : aucune façon de remplir la boucle n\'arrive au but'); else notes.push(`d1.A : ${nA} solution(s)`);
  const B1 = D1.B, wall = (x, y) => (B1.walls || []).includes(x + ',' + y);
  let nB = 0; for (const v of assignments(B1.types, B1.choices)) if (run2Dsim(resolveCM(B1.tpl, v), Object.assign({blocked:wall}, B1)) === 'win') nB++;
  if (!nB) errs.push('d1.B : aucune façon de remplir la boucle n\'arrive au but'); else notes.push(`d1.B : ${nB} solution(s)`);
  // d2 A : un programme qui marche dans tous les couloirs
  let n2 = 0; for (const v of assignments(D2.types, D2.choices)){ const p = resolveCM(D2.tpl, v); if (D2.lanes.every(W => !laneSim(p, W).fail)) n2++; }
  if (!n2) errs.push('d2 : aucune condition ne marche dans tous les couloirs'); else notes.push(`d2 : ${n2} solution(s) pour les ${D2.lanes.length} couloirs`);
  if (!Array.isArray(D2.items) || D2.items.length < 1) errs.push('d2.items : il faut au moins une question');
  (D2.items || []).forEach((it, i) => { if (!it.opts || it.correct == null || !it.opts[it.correct]) errs.push(`d2.items[${i}] : réponse correcte absente`); (it.opts || []).forEach(o => { if (o.n == null && !['laser','av','rien','station','laser_av'].includes(o.pic)) errs.push(`d2.items[${i}] : réponse ${o.id} : pic doit être laser, av, rien, station, laser_av, ou donner n`); }); });
  // d3 : les valeurs finales des variables
  (D3.qs || []).forEach((q, i) => { const v = varSim(q.prog); if (v !== q.ans) errs.push(`d3.qs[${i}] : la variable vaut ${v} à la fin, pas ${q.ans}`); if (q.ans > (D3.padMax || 13) || q.ans < 0) errs.push(`d3.qs[${i}] : réponse ${q.ans} hors du pavé (0 à ${D3.padMax || 13})`); });
  if ((D3.qs || []).length !== 3) errs.push('d3.qs : il faut 3 programmes');
  const B3 = D3.B, rock3 = (x, y) => (B3.rocks || []).some(p => p[0] === x && p[1] === y);
  const L3 = trajetCarburant(B3, rock3);
  if (L3 === Infinity) errs.push('d3.B : impossible d\'arriver avec ce carburant'); else if (L3 > B3.maxp) errs.push(`d3.B : il faut ${L3} flèches mais maxp = ${B3.maxp}`); else notes.push(`d3.B : ${L3} flèches au plus court (max ${B3.maxp})`);
  // d4 : 3 bugs, chacun réparé par une seule correction
  if (!Array.isArray(D4) || D4.length !== 3) errs.push('d4 : il faut exactement 3 bugs');
  (D4 || []).forEach((B, i) => {
    const base = JSON.parse(JSON.stringify(B.prog));
    if (!laneSim(base, B.W).fail) errs.push(`d4[${i}] : le programme marche déjà`);
    let node = base; for (const k of B.path) node = node[k];
    if (!node) { errs.push(`d4[${i}] : path ne désigne aucune ligne`); return; }
    const ok = (B.fixes || []).map((f, j) => { const p = JSON.parse(JSON.stringify(base)); let parent = p, key = B.path[0]; for (let z = 1; z < B.path.length; z++){ parent = parent[key]; key = B.path[z]; } parent[key] = Object.assign({}, parent[key], f.patch); return laneSim(p, B.W).fail ? null : j; }).filter(x => x !== null);
    if (ok.length !== 1) errs.push(`d4[${i}] : ${ok.length} corrections marchent (il en faut une seule)`); else notes.push(`d4[${i}] : la bonne correction est la n°${ok[0] + 1}`);
  });
  // défi final
  const obs = (x, y) => (F.asts || []).includes(x + ',' + y) || (F.moons || []).includes(x + ',' + y);
  const LF = trajetCarburant(F, obs);
  if (LF === Infinity) errs.push('défi final : impossible d\'arriver (obstacles ou carburant)');
  else { const r = finalCM(F, obs); if (r === false) errs.push(`défi final : impossible en ${F.maxLines} lignes (boucles de ${F.maxBody} flèches)`); notes.push(`défi final : ${LF} cases au plus court, ${r === true ? 'faisable' : r === null ? 'recherche trop longue : à vérifier à la main' : 'impossible'} en ${F.maxLines} lignes`); }
  if ((CFG.quiz || []).length !== 2) errs.push('CFG.quiz : il faut 2 devinettes (q1, q2)');
}

function verifierPoints(CFG, errs, notes, total=20){
  if (!Array.isArray(CFG.bilan)) { errs.push('il manque CFG.bilan'); return; }
  const tot = CFG.bilan.reduce((a, l) => a + l[2], 0);
  if (tot !== total) errs.push(`les points de CFG.bilan font ${tot}, il faut ${total}`);
  const keys = CFG.bilan.flatMap(l => l[1]);
  for (const q of (CFG.quiz || [])) if (!keys.includes(q.key)) errs.push(`la devinette ${q.key} n'a pas de ligne dans CFG.bilan`);
  (CFG.defis || []).forEach((D, i) => { const l = CFG.bilan.find(b => b[1].includes('d' + (i+1))); if (!l) errs.push(`le défi ${i+1} n'a pas de ligne dans CFG.bilan`); else if (D.pts !== undefined && D.pts !== l[2]) errs.push(`défi ${i+1} : pts = ${D.pts} mais ${l[2]} dans CFG.bilan`); });
  if (!keys.includes('trip')) errs.push("il manque la ligne ['ui_b_trip',['trip'],5] dans CFG.bilan");
  notes.push(`points : ${CFG.bilan.map(l => l[1].join('+') + '=' + l[2]).join(', ')}`);
}

/* les textes que le jeu va chercher : ceux nommés dans CFG et dans le code */
function textesUtilises(CFG, code, moteur, groupes){
  const need = new Set();
  const add = k => { if (typeof k === 'string' && k) need.add(k); };
  for (const q of (CFG.quiz || [])){ add(q.title); add(q.q); add(q.good); (q.hints || []).forEach(add); (q.opts || []).forEach(o => { add(o.id); add(o.text); }); }
  (CFG.defLines || []).forEach(add);
  for (const l of (CFG.bilan || [])) add(l[0]);
  const re = /['"`]((?:s\d|q\d|d\d|d\db|ok|def|t|p|m|w|o|hub|end|ui)_[A-Za-z0-9_]+)['"`]/g; let m;
  while ((m = re.exec(code))) add(m[1]);
  if (moteur === 'cp'){
    ['hub_done','ok_1','ok_2','ok_3','end_p','t_1','t_code','t_out','t_miss','t_win','t_final','ui_title','ui_tag','ui_helpprof',
     'ui_algo_d','ui_algo_btn','ui_hub_h','ui_hub_note','ui_done_btn','ui_s4_h','ui_b_tries','ui_pts'].forEach(add);
    if ((CFG.fin && CFG.fin.items || []).length) add('t_forgot');
    (CFG.defis || []).forEach((D, i) => {
      const n = i + 1; ['_intro','_rule','_end'].forEach(s => add('d' + n + s)); ['_t','_s','_h'].forEach(s => add('ui_d' + n + s));
      if (D.type === 'free') ['p_next','p_win','p_out','p_miss'].forEach(add);
      if (D.type === 'free' && D.puzzles.some(P => (P.items || []).length)) add('p_forgot');
      if (D.type === 'missing') ['m_next','m_win','m_miss'].forEach(add);
    });
  }
  if (moteur === 'cm'){
    for (const g of groupes) for (const [k,,,, spec] of g.items) if (spec && !/^(q\d_h|d2b_|ui_lv\d|ui_pl_)/.test(k)) add(k);
    for (const it of ((CFG.d2 || {}).items || [])){ add(it.q); add(it.good); (it.hints || []).forEach(add); (it.opts || []).forEach(o => add(o.id)); }
    for (const b of (CFG.d4 || [])){ add(b.say); add(b.good); }
  }
  return need;
}

/* ---------- fabrication ---------- */
function fabriquer(file, {ecrire=true}={}){
  const F = lireFiche(file), N = NIVEAUX[F.niveau], errs = [], notes = [];
  const modele = fs.readFileSync(path.join(OUTILS, `modele-${F.moteur}.html`), 'utf8');
  const groupes = JSON.parse(fs.readFileSync(path.join(OUTILS, `textes-${F.moteur}.json`), 'utf8'));
  const CFG = evalCFG(F.code, file);
  if (F.moteur === 'cp') verifierCP(CFG, errs, notes);
  if (F.moteur === 'cm'){
    verifierCM(CFG, errs, notes);
    const attendu = JSON.stringify([['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]]);
    if (JSON.stringify(CFG.bilan) !== attendu) errs.push('moteur cm : CFG.bilan doit être exactement ' + attendu);
  }
  verifierPoints(CFG, errs, notes, F.moteur === 'cm' ? 30 : 20);

  // textes : ceux de la fiche remplacent ceux du modèle ; les textes propres à une autre séance sont retirés
  const T = Object.assign({}, F.textes);
  const auto = {ui_tag:[`ARCADE · KEYQUEST ${F.n} · ${N.nom.toUpperCase()}`, `ARCADE · KEYQUEST ${F.n} · ${N.nom === 'Maternelle' ? 'KINDERGARTEN' : N.nom.toUpperCase()}`],
                ui_pts:['pts', 'pts'], ui_b_tries:['Essais pour le défi final', 'Tries for the final challenge']};
  (CFG.quiz || []).forEach((q, i) => { auto[q.title] = auto[q.title] || [`LA DEVINETTE (${i+1}/${CFG.quiz.length})`, `THE RIDDLE (${i+1}/${CFG.quiz.length})`]; });
  for (const [k, v] of Object.entries(auto)) if (!(k in T)) T[k] = v;
  for (const [k, v] of Object.entries(T)) if (!Array.isArray(v) || typeof v[0] !== 'string' || typeof v[1] !== 'string' || !v[0].trim() || !v[1].trim()) errs.push(`texte « ${k} » : il faut ["français", "anglais"]`);
  const used = new Set(), out = [], EN = {};
  for (const g of groupes){
    const items = [];
    for (const [k, label, fr, en, spec] of g.items){
      if (k in T){ items.push([k, T[k][3] || label, T[k][0]]); EN[k] = T[k][1]; used.add(k); }
      else if (!spec){ items.push([k, label, fr]); EN[k] = en; }
    }
    if (items.length) out.push({g:g.g, items});
  }
  const extra = Object.keys(T).filter(k => !used.has(k));
  for (const k of extra){
    const gname = T[k][2] || 'Textes de cette KeyQuest';
    let g = out.find(x => x.g === gname); if (!g) out.push(g = {g:gname, items:[]});
    g.items.push([k, T[k][3] || k, T[k][0]]); EN[k] = T[k][1];
  }
  const have = new Set(out.flatMap(g => g.items.map(i => i[0])));
  for (const k of textesUtilises(CFG, F.code, F.moteur, groupes)) if (!have.has(k)) errs.push(`texte manquant : « ${k} »`);
  // les textes appelés par le moteur lui-même (boutons, titres…)
  const reM = /\b(?:UE|UP|U|T|W)\('((?:ui|p|t|m|w)_[a-z0-9_]+)'\)/g; let mm; const moteurKeys = new Set();
  while ((mm = reM.exec(modele))) moteurKeys.add(mm[1]);
  for (const k of moteurKeys) if (!have.has(k)) errs.push(`texte du moteur manquant : « ${k} »`);

  if (!['gs', 'cm2'].includes(F.niveau) && !have.has('ui_algo_w')) errs.push('il manque le mot du jour (ui_algo_w)');
  if (F.niveau === 'gs'){   // Maternelle : trajets de 5 cases au maximum
    const plateaux = CFG.defis.flatMap(D => D.type === 'free' ? D.puzzles : []).concat([CFG.fin]);
    if (plateaux.some(P => (P.maxp || 14) > 5) || CFG.defis.some(D => D.puzzles.some(P => (P.prog || []).length > 5))) errs.push('Maternelle : 5 flèches maximum par trajet');
  }

  const dir = path.join(ROOT, 'seances', F.niveau, `seance-${F.n}`);
  const cle = N.cle(F.n);
  const banniere = `KEYQUEST ${F.n} ${N.nom.toUpperCase()} : ${F.titre.toUpperCase()}`;
  const json = v => JSON.stringify(v).replace(/<\/script/gi, '<\\/script');
  const rep = {TITRE:F.titre.replace(/</g, '&lt;'), N:String(F.n), TITRE_NIV:N.titre, BRAND:N.brand(F.n), CLE:cle, CLE_FICHIER:cle.replace(/-/g, '_'),
               CAHIER_KEY:N.cahier, TEXT_GROUPS:json(out), TEXT_EN:json(EN), BANNIERE:banniere, CODE:F.code};
  let html = modele.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => k in rep ? rep[k] : m);
  if (/\{\{[A-Z_]+\}\}/.test(html)) errs.push('le modèle a encore des {{…}} non remplis');
  const voix = {fr:{}, en:{}};
  for (const g of out) for (const [k,, fr] of g.items) if (!k.startsWith('ui_')){ voix.fr[k] = fr; voix.en[k] = EN[k]; }

  const C = F.carte || {};
  for (const k of ['resume', 'objectif', 'notions', 'competences']) if (!C[k]) errs.push(`carte : il manque « ${k} »`);
  if (C.resume && (!Array.isArray(C.resume) || C.resume.length < 2)) errs.push('carte.resume : il faut ["français", "anglais"]');
  const fr = k => (out.flatMap(g => g.items).find(i => i[0] === k) || [])[2] || '', en = k => EN[k] || fr(k);
  const nq = (CFG.quiz || []).length;
  const CM = F.moteur === 'cm';
  const etapeNoms = (L, f) => [L === 'fr' ? (nq > 1 ? 'Les devinettes' : 'La devinette') : (nq > 1 ? 'The riddles' : 'The riddle'), f('ui_d1_t'), f('ui_d2_t'), f('ui_d3_t')].concat(CM ? [f('ui_d4_t')] : [], [f('ui_b_trip')]);
  const niv = C.difficulte || (CM ? ['facile', 'moyen', 'moyen', 'moyen', 'difficile', 'difficile'] : ['facile', 'facile', 'moyen', 'moyen', 'difficile']);
  const ptsEtapes = CM ? [(CFG.quiz || []).map(q => q.key), ['d1a','d1b'], ['d2a','d2b'], ['d3a','d3b'], ['d4'], ['trip']] : [(CFG.quiz || []).map(q => q.key), ['d1'], ['d2'], ['d3'], ['trip']];
  const titreCase = t => t.charAt(0) + t.slice(1).toLowerCase();
  const ecrans = f => ({intro:f === fr ? "L'histoire" : 'The story', step2:etapeNoms(f === fr ? 'fr' : 'en', f)[0], hub:titreCase(f('ui_hub_h')), defi1:f('ui_d1_t'), defi2:f('ui_d2_t'), defi3:f('ui_d3_t'), ...(CM ? {defi4:f('ui_d4_t')} : {}), final:f('ui_b_trip'), bilan:f === fr ? 'Le bilan' : 'The summary'});
  const carte = {
    n:F.n, titre:F.titre, url:`seances/${F.niveau}/seance-${F.n}/index.html`, cle, max:F.moteur === 'cm' ? 30 : 20, image:C.image || 'fusee',
    decor:C.decor || [['prof', 'left:34%;top:20%;width:24%'], ['fusee', 'right:14%;bottom:14%;width:13%']],
    resume:(C.resume || [])[0], mot:fr('ui_algo_w'), ecrans:ecrans(fr),
    etapes:etapeNoms('fr', fr).map((nom, i) => ({nom, niveau:niv[i], pts:ptsEtapes[i], img:i === 0 ? (C.imgDevinette || 'terre') : 'fusee'})),
    en:{titre:F.titreEn || en('ui_title').replace(/\n/g, ' '), resume:(C.resume || [])[1], mot:en('ui_algo_w'), ecrans:ecrans(en), etapes:etapeNoms('en', en)},
  };
  const notions = {objectif:C.objectif, notions:C.notions, competences:C.competences};

  if (F.moteur === 'cm' && CFG.skin && CFG.skin.sprite && CFG.skin.sprite !== 'fusee'){
    const espace = out.flatMap(g => g.items).filter(([k]) => !(k in T)).filter(([,, fr]) => /fusée|astéroïde|Jupiter|carburant|laser|planète|espace/i.test(fr)).map(([k]) => k);
    if (espace.length) errs.push(`apparence changée (skin) : ces textes parlent encore de l'espace, donne-les dans la fiche : ${espace.join(', ')}`);
  }
  const rel = path.relative(ROOT, file);
  if (errs.length){ console.log(`✗ ${rel}\n  - ${errs.join('\n  - ')}`); return false; }
  if (ecrire){
    fs.mkdirSync(dir, {recursive:true});
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    fs.writeFileSync(path.join(dir, 'voix.json'), JSON.stringify(voix, null, 1) + '\n');
  }
  console.log(`✓ ${rel} → ${path.relative(ROOT, dir)}/ (${Object.keys(voix.fr).length} voix)\n  · ${notes.join('\n  · ')}`);
  return {cle:`${F.niveau}:${F.n}`, carte, notions};
}

const args = process.argv.slice(2);
const verif = args.includes('--verifier');
let files = args.filter(a => !a.startsWith('--'));
if (args.includes('--tout')) files = fs.readdirSync(path.join(OUTILS, 'fiches')).filter(f => f.endsWith('.js')).sort().map(f => path.join(OUTILS, 'fiches', f));
if (!files.length){ console.log('Usage : node outils/creer-keyquest.mjs outils/fiches/cp-4.js  (ou --tout, --verifier)'); process.exit(1); }
/* ---------- donnees/parcours-keyquests.js : les KeyQuests générées, ajoutées à la carte ---------- */
const PK = path.join(ROOT, 'donnees', 'parcours-keyquests.js');
function lirePK(){ try { const s = fs.readFileSync(PK, 'utf8'); return JSON.parse(s.slice(s.indexOf('/*DATA*/') + 8, s.indexOf('/*FIN*/'))); } catch(e) { return {seances:{}, notions:{}}; } }
function ecrirePK(D){
  const tri = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => { const [na, xa] = a.split(':'), [nb, xb] = b.split(':'); return na === nb ? xa - xb : na.localeCompare(nb); }));
  D = {seances:tri(D.seances), notions:tri(D.notions)};
  fs.writeFileSync(PK, `/* =====================================================================
   KEYQUESTS FABRIQUÉES PAR outils/creer-keyquest.mjs (une fiche = une KeyQuest, dans outils/fiches/)
   Ne pas modifier à la main : changer la fiche, puis relancer  node outils/creer-keyquest.mjs --tout
   Les changements faits dans l'espace admin restent prioritaires (parcours-perso.js).
   ===================================================================== */
(function(){
  const D = /*DATA*/${JSON.stringify(D, null, 1)}/*FIN*/;
  for (const [cle, s] of Object.entries(D.seances)){
    const N = NIVEAUX[cle.split(':')[0]]; if (!N) continue;
    const i = N.seances.findIndex(x => x.n === s.n);
    if (i >= 0) N.seances[i] = s; else N.seances.push(s);
    N.seances.sort((a, b) => a.n - b.n);
  }
  Object.assign(NOTIONS, D.notions);
})();
`);
}
let ok = true; const D = lirePK();
for (const f of files){
  try { const r = fabriquer(path.resolve(f), {ecrire:!verif}); if (r){ D.seances[r.cle] = r.carte; D.notions[r.cle] = r.notions; } else ok = false; }
  catch(e) { ok = false; console.log(`✗ ${f}\n  - ${e.message}`); }
}
if (!verif) ecrirePK(D);
process.exit(ok ? 0 : 1);
