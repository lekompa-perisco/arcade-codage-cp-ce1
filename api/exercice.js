/* Exercice de rappel (fonction Vercel) : la même chose que ia_test.py (serveur local), pour le site en ligne.
   POST /api/exercice {notions, famille} → un petit exercice sur ces notions. Gratuit, sans clé ; ne garde rien.
   Si on change une règle ici, la changer aussi dans ia_test.py. */
const FLECHES = {h: [0, -1], b: [0, 1], g: [-1, 0], d: [1, 0]};
const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pris = l => l[ent(0, l.length - 1)];
const melange = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--){ const j = ent(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };

function chemin(w, h, dep, cible, obs){   // plus court chemin en flèches, ou null
  const prev = new Map([[dep + '', null]]), q = [dep];
  while (q.length){
    const p = q.shift();
    if (p + '' === cible + ''){ const out = []; let k = p + ''; while (prev.get(k)){ const [av, f] = prev.get(k); out.unshift(f); k = av; } return out; }
    for (const [f, [dx, dy]] of Object.entries(FLECHES)){
      const n = [p[0] + dx, p[1] + dy], k = n + '';
      if (n[0] >= 0 && n[0] < w && n[1] >= 0 && n[1] < h && !obs.has(k) && !prev.has(k)){ prev.set(k, [p + '', f]); q.push(n); }
    }
  }
  return null;
}
function simule(w, h, dep, cible, obs, prog){
  let [x, y] = dep;
  for (const f of prog){ x += FLECHES[f][0]; y += FLECHES[f][1]; if (x < 0 || x >= w || y < 0 || y >= h || obs.has([x, y] + '')) return false; }
  return x === cible[0] && y === cible[1];
}
function grille(mode, avecObstacles, oubli){
  const w = 5, h = 4, cases = []; for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) cases.push([x, y]);
  for (let essai = 0; essai < 500; essai++){
    const [dep, cible, ...libres] = melange(cases), d = Math.abs(dep[0] - cible[0]) + Math.abs(dep[1] - cible[1]);
    if (d < 3 || d > 5) continue;
    const obstacles = avecObstacles ? libres.slice(0, ent(1, 2)) : [], obs = new Set(obstacles.map(String));
    const ch = chemin(w, h, dep, cible, obs);
    if (!ch || ch.length < 3 || ch.length > 7) continue;
    if (avecObstacles && ch.length === d && Math.random() < .7) continue;   // on préfère un vrai détour
    const ex = {w, h, depart: dep, cible, obstacles, solution: ch};
    if (mode === 'reparer'){
      const prog = ch.slice(), i = ent(0, ch.length - 1);
      if (oubli) prog[i] = null;
      else {
        const fausses = Object.keys(FLECHES).filter(f => f !== ch[i] && !simule(w, h, dep, cible, obs, ch.map((c, j) => j === i ? f : c)));
        if (!fausses.length) continue;
        prog[i] = pris(fausses);
      }
      ex.programme = prog; ex.erreur = i;
    }
    return ex;
  }
  return null;
}
const choix = (bonne, autres) => melange([String(bonne), ...[...new Set(autres.map(String))].filter(a => a !== String(bonne)).slice(0, 2)]);
const QUESTIONS = {
  boucleCP(){ const n = ent(2, 3), k = ent(1, 2); return {q: `Le robot fait : répète ${n} fois [ avance de ${k} case${k > 1 ? 's' : ''} ]. De combien de cases avance-t-il ?`, choix: choix(n * k, [n + k, n * k + 1, n * k + 2]), bonne: String(n * k)}; },
  boucle(){ const n = ent(2, 5), k = ent(2, 4); return {q: `Le robot fait : répète ${n} fois [ avance de ${k} pas ]. Combien de pas fait-il en tout ?`, choix: choix(n * k, [n + k, n * k + k, n * k - 1]), bonne: String(n * k)}; },
  imbriquee(){ const a = ent(2, 4), b = ent(2, 4); return {q: `Répète ${a} fois [ répète ${b} fois [ saute ] ]. Combien de sauts en tout ?`, choix: choix(a * b, [a + b, a * b + a, b]), bonne: String(a * b)}; },
  condition(){
    const devant = Math.random() < .5, bonne = devant ? 'Il tourne' : 'Il avance';
    return {q: `Si un astéroïde est devant, alors le vaisseau tourne, sinon il avance. ${devant ? 'Il y a un astéroïde devant.' : 'Il n’y a rien devant.'} Que fait le vaisseau ?`, choix: choix(bonne, [devant ? 'Il avance' : 'Il tourne', 'Il s’arrête']), bonne};
  },
  variable(){ const a = ent(2, 9), b = ent(1, 6), c = ent(1, 4), r = a + b - c; return {q: `carburant = ${a}. Ensuite : ajouter ${b} à carburant, puis ajouter -${c} à carburant. Combien vaut carburant ?`, choix: choix(r, [a + b + c, a + b, r + 1]), bonne: String(r)}; },
  debug(){ const n = ent(3, 6); return {q: `Le vaisseau doit avancer de ${n} cases. Le programme dit : répète ${n + 1} fois [ avance ]. Où est le bug ?`, choix: choix('Le nombre de tours', ['L’instruction avance', 'Il n’y a pas de bug']), bonne: 'Le nombre de tours'}; },
};
function qcm(txt, famille){
  if (famille === 'cp') return [1, 2, 3].map(() => QUESTIONS.boucleCP());
  const a = (...mots) => mots.some(m => txt.includes(m)), pool = [];
  if (a('imbriqu', 'dans une boucle')) pool.push('imbriquee');
  if (a('boucle', 'répète')) pool.push('boucle');
  if (a('condition', 'capteur', 'si…')) pool.push('condition');
  if (a('variable', 'ajoute')) pool.push('variable');
  if (a('bug', 'débog')) pool.push('debug');
  if (!pool.length) pool.push('boucle', 'condition', 'variable');
  return [0, 1, 2].map(i => QUESTIONS[pool[i % pool.length]]());
}
function generer(body){
  const notions = (Array.isArray(body.notions) ? body.notions : []).filter(Boolean).map(x => String(x).slice(0, 240)).slice(0, 6);
  const famille = body.famille === 'cm' ? 'cm' : 'cp', txt = notions.join(' ').toLowerCase(), a = (...mots) => mots.some(m => txt.includes(m));
  const base = {id: Date.now().toString(16) + ent(0, 4095).toString(16).padStart(3, '0'), genere: Date.now(), source: 'ia-test', notions, titre: 'Exercice du jour'};
  if (famille === 'cm' || (a('boucle') && !a('bug', 'débog', 'debug')))
    return {...base, type: 'qcm', consigne: 'Réponds juste aux 3 questions pour continuer ton aventure.', questions: qcm(txt, famille)};
  const reparer = a('bug', 'débog', 'debug', 'oubli', 'manqu', 'répar'), oubli = a('oubli', 'manqu') || (reparer && Math.random() < .5);
  const obstacles = a('obstacle', 'contourn', 'rocher', 'météorite') || Math.random() < .5;
  const g = grille(reparer ? 'reparer' : 'ecrire', obstacles, oubli) || grille('ecrire', false, false), mode = g.programme ? 'reparer' : 'ecrire';
  const consigne = mode === 'ecrire' ? 'Écris le programme de flèches qui amène le robot jusqu’à l’étoile' + (g.obstacles.length ? ', sans toucher les rochers.' : '.')
    : g.programme.includes(null) ? 'Il manque une flèche dans ce programme (?). Touche-la et choisis la bonne flèche.' : 'Ce programme a un bug : une flèche est fausse. Touche-la et remplace-la.';
  return {...base, type: 'grille', mode, consigne, ...g};
}

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({error: 'POST seulement'});
  let body = req.body; if (typeof body === 'string'){ try { body = JSON.parse(body); } catch(e) { body = {}; } }
  return res.status(200).json(generer(body && typeof body === 'object' ? body : {}));
};
module.exports.generer = generer;
