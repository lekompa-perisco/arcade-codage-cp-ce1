/* =====================================================================
   Éditeur en direct de L'Arcade (chargé sur toutes les pages).

   Pour tout le monde : applique les réglages de /donnees/apparence.json
     - theme  : couleurs, polices, arrondis (variables CSS)
     - textes : { fr: {"texte d'origine": "nouveau texte"}, en: {…} }
     - images : { "adresse d'origine": "nouvelle adresse" }
     - masques: { "/page/": ["signature d'un élément supprimé", …] }  (boutons, textes… retirés par l'admin)
   Pour l'admin connecté (« Vous êtes admin ? ») : un bouton « ✎ Éditeur » par-dessus
   la vue enfant. On clique sur un texte ou une image pour le changer, on règle le thème,
   et tout se voit tout de suite. Enregistrement dans apparence.json via le serveur local,
   puis « Publier » (page de déploiement).
   ===================================================================== */
(() => {
  'use strict';
  if (window.__arcadeEditeur) return; window.__arcadeEditeur = true;

  const CACHE_KEY = 'arcade-apparence-cache';     // dernière version publiée (évite le clignotement)
  const DRAFT_KEY = 'arcade-apparence-brouillon'; // modifications de l'admin sur cet appareil
  const ls = {
    get(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e) { return null; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} },
    del(k){ try { localStorage.removeItem(k); } catch(e) {} },
  };
  const IS_ADMIN = (() => { try { return sessionStorage.getItem('arcade-admin') === '1'; } catch(e) { return false; } })();

  /* ---------- Thème : ce qu'on peut régler ---------- */
  const COULEURS = [
    ['--nuit', 'Fond de la page', '#0b1a5c'],
    ['--nuit-2', 'Panneaux et réponses', '#13288a'],
    ['--jaune', 'Boutons principaux', '#ffcf00'],
    ['--encre', 'Texte des boutons et cadres', '#1b1b1e'],
    ['--vert', 'Bonne réponse / réussite', '#1aa638'],
    ['--rouge', 'Mauvaise réponse', '#e30613'],
    ['--profond', 'Titres sur fond blanc', '#1546c8'],
    ['--lavande-claire', 'Texte secondaire', '#dfe4ff'],
    ['--a-cyan', 'Couleur d\'accent', '#1ff2e3'],
  ];
  const FLANCS = {'--jaune': '--jaune-flanc', '--vert': '--vert-flanc', '--rouge': '--rouge-flanc', '--profond': '--profond-flanc'};
  const POLICES = [
    ['"Bungee","Arial Black",sans-serif', 'Bungee (L\'Arcade)'],
    ['"Hubot Sans",system-ui,sans-serif', 'Hubot Sans (L\'Arcade)'],
    ['"Arial Black",Arial,sans-serif', 'Arial Black'],
    ['"Trebuchet MS",Arial,sans-serif', 'Trebuchet'],
    ['Verdana,Geneva,sans-serif', 'Verdana (très lisible)'],
    ['Georgia,"Times New Roman",serif', 'Georgia'],
    ['"Comic Sans MS","Chalkboard SE",cursive', 'Comic Sans'],
    ['system-ui,-apple-system,"Segoe UI",sans-serif', 'Police de l\'appareil'],
  ];
  const DEF_TITRE = POLICES[0][0], DEF_TEXTE = POLICES[1][0];

  const vide = () => ({theme: {}, textes: {fr: {}, en: {}}, images: {}, masques: {}});
  const propre = d => {
    const o = vide();
    if (d && typeof d === 'object'){
      if (d.theme && typeof d.theme === 'object') o.theme = d.theme;
      if (d.textes && typeof d.textes === 'object') for (const l of ['fr', 'en']) if (d.textes[l] && typeof d.textes[l] === 'object') o.textes[l] = d.textes[l];
      if (d.images && typeof d.images === 'object') o.images = d.images;
      if (d.masques && typeof d.masques === 'object') for (const [pg, l] of Object.entries(d.masques)) if (Array.isArray(l) && l.length) o.masques[pg] = l.filter(x => typeof x === 'string');
    }
    return o;
  };
  let PUB = propre(ls.get(CACHE_KEY));
  let DATA = IS_ADMIN && ls.get(DRAFT_KEY) ? propre(ls.get(DRAFT_KEY)) : PUB;

  /* ---------- Application du thème ---------- */
  const assombrir = (hex, k = .22) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return hex;
    const n = parseInt(m[1], 16), c = s => Math.round(((n >> s) & 255) * (1 - k));
    return '#' + [16, 8, 0].map(s => c(s).toString(16).padStart(2, '0')).join('');
  };
  let themeStyle = null;
  function appliquerTheme(){
    const t = DATA.theme || {}, out = [];
    for (const [v] of COULEURS) if (t[v]){ out.push(`${v}:${t[v]}`); if (FLANCS[v]) out.push(`${FLANCS[v]}:${assombrir(t[v])}`); }
    if (t.titre) out.push(`--f-pixel:${t.titre}`);
    if (t.texte) out.push(`--f-read:${t.texte}`);
    if (t.arrondi != null && t.arrondi !== 1){ const a = +t.arrondi; out.push(`--r-petit:${Math.round(6 * a)}px`, `--r-moyen:${Math.round(12 * a)}px`, `--r-grand:${Math.round(22 * a)}px`); }
    let css = out.length ? `:root{${out.map(x => x + '!important').join(';')}}` : '';
    if (t['--lavande-claire']) css += `:root{--lavande:${t['--lavande-claire']}!important;--muted:${t['--lavande-claire']}!important}`;
    if (t.taille && t.taille !== 1) css += `html{zoom:${+t.taille}}`;
    if (!themeStyle){ themeStyle = document.createElement('style'); themeStyle.id = 'arcade-apparence'; }
    themeStyle.textContent = css;
    // toujours en dernier dans <head> (après arcade-theme.css)
    const head = document.head || document.documentElement;
    if (themeStyle.parentNode !== head || head.lastElementChild !== themeStyle) head.appendChild(themeStyle);
  }

  /* ---------- Textes et images : remplacement dans la page, y compris ce qui s'affiche plus tard ---------- */
  const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
  /* Texte anglais d'origine qui correspond à un texte français d'origine (tables de traduction de la page).
     Sans correspondance, le texte est le même dans les deux langues (noms, mots non traduits…). */
  const sansGras = s => norm(String(s || '').replace(/\*\*/g, ''));
  let PAIRES = null;
  const cleAnglaise = fr => {
    if (!PAIRES){
      PAIRES = {};
      const ajouter = (a, b) => { if (a && b) for (const k in a) if (typeof a[k] === 'string' && typeof b[k] === 'string') PAIRES[sansGras(a[k])] = sansGras(b[k]); };
      try { if (typeof I18N !== 'undefined') ajouter(I18N.fr, I18N.en); } catch(e) {}
      try { if (typeof TEXT_FR !== 'undefined' && typeof TEXT_EN !== 'undefined') ajouter(TEXT_FR, TEXT_EN); } catch(e) {}
      try { if (window.ARCADE_I18N) ajouter(window.ARCADE_I18N.fr, window.ARCADE_I18N.en); } catch(e) {}
    }
    return PAIRES[norm(fr)] || norm(fr);
  };
  const lang = () => ((document.documentElement.lang || 'fr').slice(0, 2) === 'en' ? 'en' : 'fr');
  const ORIG = new WeakMap(), APPLIED = new WeakMap();      // nœud texte → texte d'origine / texte posé par l'éditeur
  const PH_ORIG = new WeakMap(), IMG_ORIG = new WeakMap();
  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'TITLE']);
  const imgKey = src => { src = String(src || ''); if (src.length < 400) return src; let h = 5381; for (let i = 0; i < src.length; i++) h = (h * 33 ^ src.charCodeAt(i)) >>> 0; return 'h:' + h.toString(36) + ':' + src.length; };
  let EDITING = false;

  function origDe(node){
    const cur = node.data;
    if (APPLIED.has(node) && APPLIED.get(node) === cur) return ORIG.get(node);
    ORIG.set(node, norm(cur)); APPLIED.delete(node);
    return ORIG.get(node);
  }
  function traiterTexte(node){
    const p = node.parentNode; if (!p || SKIP.has(p.nodeName) || p.isContentEditable) return;
    if (!/\S/.test(node.data) && !APPLIED.has(node)) return;
    const o = origDe(node), map = DATA.textes[lang()] || {};
    const voulu = Object.prototype.hasOwnProperty.call(map, o) ? map[o] : null;
    if (voulu != null){
      if (node.data !== voulu){ const lead = /^\s*/.exec(node.data)[0], trail = /\s*$/.exec(node.data)[0]; const v = lead + voulu + trail; node.data = v; APPLIED.set(node, v); }
      else APPLIED.set(node, node.data);
    } else if (APPLIED.has(node)){   // modification retirée : on remet l'origine
      const v = ORIG.get(node); APPLIED.delete(node); if (norm(node.data) !== v) node.data = v;
    }
  }
  function traiterPlaceholder(el){
    if (!PH_ORIG.has(el) || (el.getAttribute('placeholder') !== el.__phSet)) PH_ORIG.set(el, norm(el.getAttribute('placeholder')));
    const o = PH_ORIG.get(el), map = DATA.textes[lang()] || {};
    const v = Object.prototype.hasOwnProperty.call(map, o) ? map[o] : o;
    if (el.getAttribute('placeholder') !== v){ el.__phSet = v; el.setAttribute('placeholder', v); } else el.__phSet = v;
  }
  function traiterImage(el){
    const attr = el.nodeName === 'IMG' ? 'src' : (el.hasAttribute('href') ? 'href' : 'xlink:href');
    const cur = el.getAttribute(attr); if (cur == null) return;
    if (!IMG_ORIG.has(el) || cur !== el.__imgSet) IMG_ORIG.set(el, {src: cur, attr});
    const o = IMG_ORIG.get(el), k = imgKey(o.src), v = DATA.images[k] || o.src;
    if (cur !== v){ el.__imgSet = v; el.setAttribute(attr, v); } else el.__imgSet = v;
  }
  /* ---------- Éléments supprimés par l'admin ---------- */
  const PAGE = (location.pathname || '/').replace(/index\.html$/, '') || '/';
  const MASQUES_VUS = new Set();   // éléments actuellement cachés
  const masquesPage = () => new Set((DATA.masques || {})[PAGE] || []);
  let MASK = masquesPage(), MASK_TAGS = new Set([...MASK].map(k => k.split(/[#.|]/)[0]));
  function signature(el){
    const tag = el.nodeName, cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/)[0] : '';
    let txt = '';
    if (tag === 'IMG' || tag === 'image'){ const o = IMG_ORIG.get(el); txt = imgKey(o ? o.src : el.getAttribute('src') || el.getAttribute('href') || ''); }
    else { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, k = 0; while ((n = w.nextNode()) && k < 12){ if (n.parentNode && SKIP.has(n.parentNode.nodeName)) continue; if (!/\S/.test(n.data)) continue; txt += (txt ? ' ' : '') + origDe(n); k++; } }
    return tag + (el.id ? '#' + el.id : cls ? '.' + cls : '') + '|' + txt.slice(0, 120);
  }
  function traiterMasque(el){
    if (!MASK.size || !MASK_TAGS.has(el.nodeName)) return;
    if (MASK.has(signature(el))){ if (!el.__masque){ el.__masque = true; el.style.setProperty('display', 'none', 'important'); MASQUES_VUS.add(el); } }
  }
  function majMasques(){
    MASK = masquesPage(); MASK_TAGS = new Set([...MASK].map(k => k.split(/[#.|]/)[0]));
    for (const el of [...MASQUES_VUS]) if (!el.isConnected || !MASK.has(signature(el))){ el.__masque = false; el.style.removeProperty('display'); MASQUES_VUS.delete(el); }
  }
  function parcourir(root){
    if (!root) return;
    if (root.nodeType === 3) return traiterTexte(root);
    if (root.nodeType !== 1 || root.id === 'arcade-editeur') return;
    if (SKIP.has(root.nodeName)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {acceptNode: n => n.nodeType === 1 && (n.id === 'arcade-editeur' || SKIP.has(n.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    let n = root;
    do {
      if (n.nodeType === 3) traiterTexte(n);
      else {
        if (n.hasAttribute && n.hasAttribute('placeholder')) traiterPlaceholder(n);
        if (n.nodeName === 'IMG' || n.nodeName === 'image') traiterImage(n);
        traiterMasque(n);
      }
    } while ((n = w.nextNode()));
  }
  let busy = false;
  const obs = new MutationObserver(list => {
    if (busy) return; busy = true;
    try {
      for (const m of list){
        if (m.type === 'characterData') traiterTexte(m.target);
        else if (m.type === 'attributes'){ const el = m.target; if (m.attributeName === 'placeholder') traiterPlaceholder(el); else if (el.nodeName === 'IMG' || el.nodeName === 'image') traiterImage(el); }
        else m.addedNodes.forEach(parcourir);
      }
      if (m0lang !== lang()){ m0lang = lang(); parcourir(document.body); }
    } finally { busy = false; }
  });
  let m0lang = lang();
  function toutAppliquer(){ appliquerTheme(); majMasques(); if (document.body){ busy = true; try { parcourir(document.body); } finally { busy = false; } } }

  appliquerTheme();
  obs.observe(document.documentElement, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'src', 'href', 'lang']});
  // la langue change via <html lang> : on repasse sur toute la page
  new MutationObserver(() => { if (m0lang !== lang()){ m0lang = lang(); toutAppliquer(); } }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  const quandPret = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f();
  quandPret(toutAppliquer);

  // version publiée (donnees/apparence.json)
  fetch('/donnees/apparence.json', {cache: 'no-store'}).then(r => r.ok ? r.json() : null).catch(() => null).then(j => {
    PUB = propre(j); ls.set(CACHE_KEY, PUB);
    if (!(IS_ADMIN && ls.get(DRAFT_KEY))){ DATA = PUB; quandPret(toutAppliquer); }
  });

  // L'interface de l'admin : tout de suite si l'admin est déjà connecté, sinon dès qu'il se connecte (évènement « arcade-admin », sans recharger la page)
  let adminPret = false;
  const demarrerAdmin = () => {
    if (adminPret) return; adminPret = true;
    if (!IS_ADMIN){ const d = ls.get(DRAFT_KEY); if (d){ DATA = propre(d); quandPret(toutAppliquer); } }
    interfaceAdmin();
  };
  window.addEventListener('arcade-admin', demarrerAdmin);
  quandPret(() => { if (IS_ADMIN) demarrerAdmin(); });

  function interfaceAdmin(){

  /* =====================================================================
     Interface de l'admin
     ===================================================================== */
  let HAS_SERVER = null;
  fetch('/api/status', {cache: 'no-store'}).then(r => { HAS_SERVER = r.ok; majEtat(); }).catch(() => { HAS_SERVER = false; majEtat(); });

  let host, sh, panneau, cadre, sel = null, ouvert = false, saveTimer = null, etat = '', onglet = 'element';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const nbTextes = () => Object.keys(DATA.textes.fr || {}).length + Object.keys(DATA.textes.en || {}).length;

  function changer(fn){
    if (DATA === PUB) DATA = propre(JSON.parse(JSON.stringify(PUB)));
    fn(DATA); ls.set(DRAFT_KEY, DATA); toutAppliquer();
    etat = 'Enregistrement…'; majEtat();
    clearTimeout(saveTimer); saveTimer = setTimeout(enregistrer, 700);
  }
  async function enregistrer(){
    if (HAS_SERVER === false){ etat = 'local'; majEtat(); return; }
    try {
      const r = await fetch('/api/apparence', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(DATA)});
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Erreur ' + r.status);
      PUB = propre(JSON.parse(JSON.stringify(DATA))); ls.set(CACHE_KEY, PUB);
      etat = 'ok';
    } catch(e) { HAS_SERVER = false; etat = 'local'; }
    majEtat();
  }
  function majEtat(){
    if (!sh) return;
    const el = sh.getElementById('etat'); if (!el) return;
    if (etat === 'ok') el.innerHTML = '<span class="ok">✓ Enregistré dans le site.</span> Clique sur « Publier » pour le mettre en ligne.';
    else if (etat === 'local' || HAS_SERVER === false) el.innerHTML = '<span class="bad">Enregistré sur cet appareil seulement.</span> Pour l\'enregistrer dans le site, ouvre l\'Arcade depuis le serveur local (python3 server.py), puis publie.';
    else if (etat) el.textContent = etat;
    else el.textContent = 'Les modifications s\'enregistrent toutes seules.';
  }

  const CSS = `
  :host{all:initial}
  *{box-sizing:border-box;font-family:"Hubot Sans",system-ui,-apple-system,sans-serif}
  .fab{position:fixed;right:16px;bottom:16px;z-index:2147483646;font:400 13px "Bungee","Arial Black",sans-serif;letter-spacing:.03em;text-transform:uppercase;
    background:#ffcf00;color:#1b1b1e;border:0;border-radius:12px;padding:14px 18px;box-shadow:0 5px 0 #c99f00,0 10px 30px rgba(0,0,0,.35);cursor:pointer}
  .fab.on{background:#fff;box-shadow:0 5px 0 #aab1d6,0 10px 30px rgba(0,0,0,.35)}
  .pan{position:fixed;top:0;right:0;bottom:0;width:min(380px,100vw);z-index:2147483645;background:#0b1a5c;color:#fff;border-left:2px solid rgba(255,255,255,.12);
    box-shadow:-10px 0 40px rgba(0,0,0,.4);display:flex;flex-direction:column;font-size:15px;line-height:1.4}
  .pan[hidden]{display:none}
  .hd{padding:14px 16px 10px;display:flex;flex-direction:column;gap:10px;border-bottom:1px solid rgba(255,255,255,.1)}
  .hd h2{margin:0;font:400 18px "Bungee","Arial Black",sans-serif;letter-spacing:.02em}
  .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  .tabs{display:flex;gap:6px}
  .tab{flex:1;background:rgba(255,255,255,.08);color:#dfe4ff;border:0;border-radius:10px;padding:9px 6px;font-weight:700;font-size:13px;cursor:pointer}
  .tab[aria-selected="true"]{background:#fff;color:#1b1b1e}
  .bd{flex:1;overflow:auto;padding:14px 16px 90px;display:flex;flex-direction:column;gap:14px}
  .ft{padding:10px 16px 14px;border-top:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;gap:8px;font-size:13px;color:#cfd6ff}
  .ok{color:#7ee69a;font-weight:700} .bad{color:#ff9aa2;font-weight:700}
  .b{font:400 11px "Bungee","Arial Black",sans-serif;letter-spacing:.03em;text-transform:uppercase;border:0;border-radius:10px;padding:10px 12px;cursor:pointer;
    background:#ffcf00;color:#1b1b1e;box-shadow:0 4px 0 #c99f00;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px}
  .b.w{background:#fff;box-shadow:0 4px 0 #aab1d6} .b.d{background:rgba(255,255,255,.1);color:#fff;box-shadow:none}
  .b:active{transform:translateY(3px);box-shadow:none}
  .sw{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.07);border-radius:12px;padding:10px 12px;cursor:pointer;font-weight:700}
  .sw input{width:20px;height:20px;accent-color:#ffcf00}
  .card{background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.1);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:10px}
  .card h3{margin:0;font:400 12px "Bungee","Arial Black",sans-serif;color:#ffcf00;letter-spacing:.03em}
  .muted{color:#cfd6ff;font-size:13px;margin:0}
  label.f{display:flex;flex-direction:column;gap:5px;font-size:13px;font-weight:700;color:#dfe4ff}
  textarea,input[type=text],select{width:100%;border:0;border-radius:10px;padding:10px 12px;font-size:15px;background:#fff;color:#1b1b1e}
  textarea{resize:vertical;min-height:58px}
  .orig{font-size:12px;color:#9fb0ff;font-weight:400}
  .col{display:grid;grid-template-columns:1fr auto;gap:8px 10px;align-items:center}
  .col span{font-size:14px}
  input[type=color]{width:46px;height:34px;border:2px solid rgba(255,255,255,.3);border-radius:8px;background:none;padding:0;cursor:pointer}
  input[type=range]{width:100%;accent-color:#ffcf00}
  .img{max-width:100%;max-height:140px;object-fit:contain;background:repeating-conic-gradient(#2a3a8a 0 25%,#1d2c78 0 50%) 0 0/16px 16px;border-radius:10px}
  .li{display:flex;flex-direction:column;gap:6px;background:rgba(255,255,255,.06);border-radius:12px;padding:10px}
  .li .o{font-size:12px;color:#9fb0ff} .li .n{font-weight:700}
  .x{background:none;border:0;color:#ff9aa2;font-weight:700;cursor:pointer;padding:0;font-size:13px;align-self:flex-start}
  .cadre{position:fixed;z-index:2147483644;pointer-events:none;border:3px solid #ffcf00;border-radius:8px;box-shadow:0 0 0 9999px rgba(11,26,92,.18);transition:all .06s}
  .cadre.sel{border-color:#1ff2e3;box-shadow:none}
  .tip{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483646;background:#1b1b1e;color:#fff;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:700;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.4)}
  .tip[hidden],.cadre[hidden]{display:none}
  `;

  function construire(){
    host = document.createElement('div'); host.id = 'arcade-editeur';
    sh = host.attachShadow({mode: 'open'});
    sh.innerHTML = `<style>${CSS}</style>
      <div class="cadre" id="hov" hidden></div><div class="cadre sel" id="selc" hidden></div>
      <div class="tip" id="tip" hidden>Mode modification : clique sur un texte ou une image</div>
      <button class="fab" id="fab" title="Éditeur de l'Arcade (admin)">✎ Éditeur</button>
      <aside class="pan" id="pan" hidden>
        <div class="hd">
          <div class="row" style="justify-content:space-between"><h2>ÉDITEUR</h2><button class="b d" id="close">Fermer ✕</button></div>
          <label class="sw"><input type="checkbox" id="mode"> Modifier en cliquant sur la page</label>
          <div class="row">
            <a class="b w" href="/" id="vueEnfant" title="Le site comme le voit un enfant (le bouton Éditeur reste là)">👀 Vue enfant</a>
            <a class="b w" href="/#admin">Espace admin</a>
          </div>
          <div class="tabs" role="tablist">
            <button class="tab" data-t="element" role="tab">Élément</button>
            <button class="tab" data-t="theme" role="tab">Thème</button>
            <button class="tab" data-t="liste" role="tab">Modifiés</button>
          </div>
        </div>
        <div class="bd" id="bd"></div>
        <div class="ft"><div id="etat"></div><div class="row"><a class="b" href="/deploiement.html">Publier le site ▶</a></div></div>
      </aside>`;
    document.body.appendChild(host);
    panneau = sh.getElementById('pan');
    sh.getElementById('fab').onclick = () => basculer(!ouvert);
    sh.getElementById('close').onclick = () => basculer(false);
    sh.getElementById('mode').onchange = e => modeEdition(e.target.checked);
    sh.querySelectorAll('.tab').forEach(b => b.onclick = () => { onglet = b.dataset.t; rendre(); });
    // on garde l'éditeur ouvert d'une page à l'autre
    try { if (sessionStorage.getItem('arcade-editeur-ouvert') === '1') basculer(true); } catch(e) {}
    majEtat();
  }
  function basculer(v){
    ouvert = v; panneau.hidden = !v;
    sh.getElementById('fab').classList.toggle('on', v); sh.getElementById('fab').textContent = v ? '✕ Fermer' : '✎ Éditeur';
    sh.getElementById('fab').style.display = v ? 'none' : '';
    try { sessionStorage.setItem('arcade-editeur-ouvert', v ? '1' : '0'); } catch(e) {}
    if (!v){ modeEdition(false); sh.getElementById('mode').checked = false; choisir(null); }
    else rendre();
  }

  /* ---------- Mode « cliquer pour modifier » ---------- */
  const dansEditeur = e => e.composedPath().includes(host);
  function cible(e){
    let el = e.target; if (!el || el === document.documentElement || el === document.body) return null;
    if (el.nodeName === 'image' || el.nodeName === 'IMG') return el;
    // un élément qui contient du texte ou une image
    for (let x = el; x && x !== document.body; x = x.parentElement){
      if (x.nodeName === 'IMG' || x.nodeName === 'image' || x.hasAttribute('placeholder')) return x;
      if (textesDe(x).length) return x;
    }
    return null;
  }
  function textesDe(el){
    const out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode: n => (n.parentNode && SKIP.has(n.parentNode.nodeName)) || !/\S/.test(n.data) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    let n; while ((n = w.nextNode()) && out.length < 12) out.push(n);
    return out;
  }
  function placerCadre(id, el){
    const c = sh.getElementById(id);
    if (!el || !el.isConnected){ c.hidden = true; return; }
    const r = el.getBoundingClientRect(); c.hidden = false;
    Object.assign(c.style, {left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px'});
  }
  const bloque = e => { if (dansEditeur(e)) return; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); };
  const survol = e => { if (dansEditeur(e)) return; placerCadre('hov', cible(e)); };
  const clic = e => { if (dansEditeur(e)) return; bloque(e); const c = cible(e); if (c){ choisir(c); onglet = 'element'; rendre(); } };
  function modeEdition(v){
    EDITING = v;
    sh.getElementById('tip').hidden = !v;
    const opt = {capture: true, passive: false};
    for (const t of ['pointerdown', 'mousedown', 'mouseup', 'pointerup', 'touchstart', 'touchend', 'dblclick', 'submit'])
      (v ? window.addEventListener : window.removeEventListener).call(window, t, bloque, opt);
    (v ? window.addEventListener : window.removeEventListener).call(window, 'click', clic, opt);
    (v ? window.addEventListener : window.removeEventListener).call(window, 'mousemove', survol, opt);
    if (!v) placerCadre('hov', null);
  }
  addEventListener('scroll', () => { if (sel) placerCadre('selc', sel); }, true);
  addEventListener('resize', () => { if (sel) placerCadre('selc', sel); });
  function choisir(el){ sel = el; placerCadre('selc', el); }

  /* ---------- Panneau ---------- */
  function rendre(){
    if (!sh) return;
    sh.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.t === onglet)));
    const bd = sh.getElementById('bd');
    if (onglet === 'theme') return rendreTheme(bd);
    if (onglet === 'liste') return rendreListe(bd);
    rendreElement(bd);
  }

  function rendreElement(bd){
    if (!sel || !sel.isConnected){
      sel = null; placerCadre('selc', null);
      bd.innerHTML = `<div class="card"><h3>COMMENT ÇA MARCHE</h3>
        <p class="muted">1. Coche « Modifier en cliquant sur la page ».</p>
        <p class="muted">2. Clique sur n'importe quel texte, bouton ou image du site : il s'affiche ici et tu le changes ou tu le supprimes. Le site se met à jour tout de suite.</p>
        <p class="muted">3. Décoche pour naviguer normalement, comme un enfant (cartes, KodeQuests, quiz…), puis recoche pour modifier l'écran suivant.</p>
        <p class="muted">Un texte modifié est changé partout où il apparaît. ${lang() === 'en' ? 'Tu es en anglais : seul le texte anglais change.' : 'Un texte changé en français est aussi traduit automatiquement en anglais (tu peux corriger la traduction en passant le site en anglais).'} Les voix déjà enregistrées ne changent pas : pour ce que dit le Professeur à l'oral, utilise aussi « Script oral » dans une KodeQuest.</p></div>`;
      return;
    }
    const L = lang(), map = DATA.textes[L] || (DATA.textes[L] = {});
    let html = '';
    if (sel.nodeName === 'IMG' || sel.nodeName === 'image'){
      const o = IMG_ORIG.get(sel) || {src: sel.getAttribute('src') || sel.getAttribute('href')};
      const k = imgKey(o.src), cur = DATA.images[k];
      html += `<div class="card"><h3>IMAGE</h3>
        <img class="img" src="${esc(cur || o.src)}" alt="">
        <label class="b w">Remplacer par une image de l'ordinateur<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" id="imgf" hidden></label>
        <label class="f">ou adresse d'une image<input type="text" id="imgu" value="${esc(cur || '')}" placeholder="https://… ou /images/mon-image.png"></label>
        <div class="row"><button class="b" id="imgok">Utiliser cette adresse</button>${cur ? '<button class="b d" id="imgx">Remettre l\'image d\'origine</button>' : ''}</div>
        <p class="muted" id="imgmsg">L'image est remplacée partout où elle apparaît.</p></div>`;
    }
    if (sel.hasAttribute && sel.hasAttribute('placeholder')){
      const o = PH_ORIG.get(sel) || norm(sel.getAttribute('placeholder'));
      html += `<div class="card"><h3>TEXTE D'AIDE DU CHAMP</h3>
        <label class="f">Texte<textarea data-k="${esc(o)}">${esc(map[o] != null ? map[o] : o)}</textarea><span class="orig">Origine : ${esc(o)}</span></label></div>`;
    }
    const nodes = sel.nodeName === 'IMG' || sel.nodeName === 'image' ? [] : textesDe(sel);
    if (nodes.length){
      html += `<div class="card"><h3>TEXTE${nodes.length > 1 ? 'S' : ''}</h3>` + nodes.map(n => {
        const o = origDe(n), v = map[o] != null ? map[o] : o;
        return `<label class="f"><textarea data-k="${esc(o)}" rows="${Math.min(6, Math.ceil(v.length / 34) || 1)}">${esc(v)}</textarea>${map[o] != null ? `<span class="orig">Origine : ${esc(o)}</span><button class="x" data-r="${esc(o)}">Remettre le texte d'origine</button>` : ''}</label>`;
      }).join('') + `<p class="muted">Écris, le site change en direct.</p></div>`;
    }
    if (!html) html = '<div class="card"><p class="muted">Rien à modifier sur cet élément. Clique plutôt directement sur un texte ou une image.</p></div>';
    html += `<div class="card"><h3>SUPPRIMER</h3><p class="muted">Retire cet élément de cette page (pour tout le monde). Tu pourras le remettre dans l'onglet « Modifiés ».</p><button class="b d" id="suppr" style="background:#e30613;color:#fff">🗑 Supprimer cet élément</button></div>`;
    const tag = sel.nodeName === 'image' ? 'image' : sel.nodeName.toLowerCase();
    bd.innerHTML = `<div class="row" style="justify-content:space-between"><span class="muted">Élément choisi : &lt;${esc(tag)}${sel.className && typeof sel.className === 'string' ? ' .' + esc(sel.className.split(' ')[0]) : ''}&gt;</span>
      ${sel.parentElement && sel.parentElement !== document.body ? '<button class="b d" id="up" title="Choisir le bloc qui contient cet élément">▲ Bloc parent</button>' : ''}</div>` + html;
    const up = bd.querySelector('#up'); if (up) up.onclick = () => { choisir(sel.parentElement); rendre(); };
    bd.querySelector('#suppr').onclick = () => {
      const k = signature(sel);
      changer(d => { const l = (d.masques = d.masques || {})[PAGE] = d.masques[PAGE] || []; if (!l.includes(k)) l.push(k); });
      busy = true; try { parcourir(document.body); } finally { busy = false; }
      choisir(null); rendre();
    };
    bd.querySelectorAll('textarea[data-k]').forEach(t => {
      let minuteur = 0;
      const st = document.createElement('span'); st.className = 'orig'; t.after(st);
      if (L === 'fr'){ const ke = cleAnglaise(t.dataset.k), e = (DATA.textes.en || {})[ke]; if (e != null) st.textContent = '🇬🇧 Anglais : ' + e; }
      t.oninput = () => {
        const k = t.dataset.k, v = t.value; changer(d => { const m = d.textes[L] || (d.textes[L] = {}); if (norm(v) === k) delete m[k]; else m[k] = v; }); placerCadre('selc', sel);
        if (L !== 'fr') return;   // un texte français modifié change aussi le texte anglais (traduit automatiquement)
        clearTimeout(minuteur);
        const ke = cleAnglaise(k);
        if (norm(v) === k){ changer(d => { delete (d.textes.en || {})[ke]; }); st.textContent = ''; return; }
        st.textContent = '🇬🇧 Traduction en anglais…';
        minuteur = setTimeout(async () => {
          try {
            const r = await fetch('/api/traduire', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({texte: v})});
            const j = await r.json(); if (!r.ok || j.error) throw new Error(j.error || 'HTTP ' + r.status);
            if (t.value !== v) return;   // l'admin a continué d'écrire : la prochaine traduction s'en charge
            changer(d => { (d.textes.en || (d.textes.en = {}))[ke] = j.texte; });
            st.textContent = '🇬🇧 Anglais : ' + j.texte;
          } catch(err) { st.textContent = '🇬🇧 Traduction anglaise impossible (lance le serveur local avec Internet). Le texte anglais n\'a pas changé.'; }
        }, 900);
      };
      t.onchange = () => {};
      t.onblur = () => { if (L !== 'fr') rendre(); };
    });
    bd.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const k = b.dataset.r; changer(d => { delete (d.textes[L] || {})[k]; if (L === 'fr') delete (d.textes.en || {})[cleAnglaise(k)]; }); rendre(); });
    const f = bd.querySelector('#imgf');
    if (f){
      const o = IMG_ORIG.get(sel) || {src: sel.getAttribute('src') || sel.getAttribute('href')}, k = imgKey(o.src), msg = bd.querySelector('#imgmsg');
      const mettre = url => { changer(d => { if (url) d.images[k] = url; else delete d.images[k]; }); setTimeout(rendre, 50); };
      f.onchange = async () => {
        const file = f.files[0]; f.value = ''; if (!file) return;
        if (file.size > 5e6){ msg.innerHTML = '<span class="bad">Image trop lourde (5 Mo maximum).</span>'; return; }
        if (HAS_SERVER){
          msg.textContent = 'Import…';
          try {
            const r = await fetch('/api/upload?name=' + encodeURIComponent(file.name), {method: 'POST', headers: {'Content-Type': 'application/octet-stream'}, body: file});
            const j = await r.json(); if (!r.ok) throw new Error(j.error || r.status);
            mettre('/' + j.url.replace(/^\/+/, ''));
          } catch(e) { msg.innerHTML = '<span class="bad">Import impossible : ' + esc(e.message) + '</span>'; }
        } else {
          if (file.size > 400e3){ msg.innerHTML = '<span class="bad">Sans le serveur local, l\'image doit faire moins de 400 Ko (elle reste sur cet appareil).</span>'; return; }
          const rd = new FileReader(); rd.onload = () => mettre(rd.result); rd.readAsDataURL(file);
        }
      };
      bd.querySelector('#imgok').onclick = () => mettre(bd.querySelector('#imgu').value.trim());
      const x = bd.querySelector('#imgx'); if (x) x.onclick = () => mettre('');
    }
  }

  function rendreTheme(bd){
    const t = DATA.theme || {};
    const val = (v, d) => t[v] || d;
    bd.innerHTML = `<div class="card"><h3>COULEURS</h3><div class="col">
      ${COULEURS.map(([v, l, d]) => `<span>${esc(l)}</span><input type="color" data-v="${v}" value="${esc(val(v, d))}">`).join('')}
      </div></div>
      <div class="card"><h3>POLICES</h3>
        <label class="f">Titres et boutons<select data-p="titre">${POLICES.map(([v, l]) => `<option value='${esc(v)}' ${(t.titre || DEF_TITRE) === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
        <label class="f">Textes<select data-p="texte">${POLICES.map(([v, l]) => `<option value='${esc(v)}' ${(t.texte || DEF_TEXTE) === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
      </div>
      <div class="card"><h3>FORMES ET TAILLE</h3>
        <label class="f">Coins arrondis <input type="range" min="0" max="2" step="0.1" data-r="arrondi" value="${t.arrondi != null ? t.arrondi : 1}"></label>
        <label class="f">Taille de tout le site <input type="range" min="0.8" max="1.3" step="0.05" data-r="taille" value="${t.taille || 1}"></label>
      </div>
      <button class="b d" id="reset">Revenir au thème L'Arcade d'origine</button>`;
    bd.querySelectorAll('[data-v]').forEach(i => i.oninput = () => changer(d => { const def = COULEURS.find(c => c[0] === i.dataset.v)[2]; if (i.value.toLowerCase() === def) delete d.theme[i.dataset.v]; else d.theme[i.dataset.v] = i.value; }));
    bd.querySelectorAll('[data-p]').forEach(s => s.onchange = () => changer(d => { const def = s.dataset.p === 'titre' ? DEF_TITRE : DEF_TEXTE; if (s.value === def) delete d.theme[s.dataset.p]; else d.theme[s.dataset.p] = s.value; }));
    bd.querySelectorAll('[data-r]').forEach(r => r.oninput = () => changer(d => { const v = +r.value; if (v === 1) delete d.theme[r.dataset.r]; else d.theme[r.dataset.r] = v; }));
    bd.querySelector('#reset').onclick = () => { changer(d => { d.theme = {}; }); rendre(); };
  }

  function rendreListe(bd){
    const items = [];
    for (const L of ['fr', 'en']) for (const [o, n] of Object.entries(DATA.textes[L] || {})) items.push({L, o, n});
    const imgs = Object.entries(DATA.images || {});
    const msq = []; for (const [pg, l] of Object.entries(DATA.masques || {})) for (const k of l) msq.push({pg, k});
    const nomMasque = k => { const [t, ...r] = k.split('|'), txt = r.join('|'); return (txt && !txt.startsWith('h:') && !/^(\/|https?:|data:)/.test(txt) ? '« ' + txt.slice(0, 60) + ' »' : 'élément sans texte') + ' <span class="o">(' + esc(t.toLowerCase()) + ')</span>'; };
    bd.innerHTML = `<input type="text" id="q" placeholder="Chercher un texte…">
      <div class="card"><h3>TEXTES MODIFIÉS (${items.length})</h3><div id="lt" style="display:flex;flex-direction:column;gap:8px"></div></div>
      <div class="card"><h3>IMAGES REMPLACÉES (${imgs.length})</h3>
        ${imgs.length ? imgs.map(([k, v]) => `<div class="li"><img class="img" src="${esc(v)}" alt=""><span class="o">${esc(k.startsWith('h:') ? 'image intégrée' : k)}</span><button class="x" data-i="${esc(k)}">Remettre l'image d'origine</button></div>`).join('') : '<p class="muted">Aucune.</p>'}
      </div>
      <div class="card"><h3>ÉLÉMENTS SUPPRIMÉS (${msq.length})</h3>
        ${msq.length ? msq.map(m => `<div class="li"><span class="n">${nomMasque(esc(m.k))}</span><span class="o">Page : ${esc(m.pg)}</span><button class="x" data-mp="${esc(m.pg)}" data-mk="${esc(m.k)}">Remettre cet élément</button></div>`).join('') : '<p class="muted">Aucun.</p>'}
      </div>
      <button class="b d" id="all">Tout remettre comme à l'origine</button>`;
    const lt = bd.querySelector('#lt');
    const dessiner = () => {
      const q = norm(bd.querySelector('#q').value).toLowerCase();
      const f = items.filter(i => !q || (i.o + ' ' + i.n).toLowerCase().includes(q));
      lt.innerHTML = f.length ? f.map(i => `<div class="li"><span class="o">${i.L === 'en' ? '🇬🇧 ' : ''}${esc(i.o)}</span><span class="n">→ ${esc(i.n)}</span><button class="x" data-l="${i.L}" data-o="${esc(i.o)}">Remettre le texte d'origine</button></div>`).join('') : '<p class="muted">Aucun.</p>';
      lt.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { changer(d => { delete (d.textes[b.dataset.l] || {})[b.dataset.o]; if (b.dataset.l === 'fr') delete (d.textes.en || {})[cleAnglaise(b.dataset.o)]; }); rendre(); });
    };
    bd.querySelector('#q').oninput = dessiner; dessiner();
    bd.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { changer(d => { delete d.images[b.dataset.i]; }); rendre(); });
    bd.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => { changer(d => { const l = (d.masques || {})[b.dataset.mp] || []; const i = l.indexOf(b.dataset.mk); if (i >= 0) l.splice(i, 1); if (!l.length) delete d.masques[b.dataset.mp]; }); rendre(); });
    bd.querySelector('#all').onclick = () => { if (confirm('Remettre tous les textes, les images et le thème d\'origine ?')){ changer(d => { d.theme = {}; d.textes = {fr: {}, en: {}}; d.images = {}; d.masques = {}; }); rendre(); } };
  }

  quandPret(construire);
  }
})();
