# Écrire une KeyQuest avec une fiche

Une KeyQuest = une fiche dans `outils/fiches/<niveau>-<n>.js` (ex. `cp-5.js`, `gs-1.js`, `ce2-3.js`).
Le générateur la transforme en séance jouable :

```
node outils/creer-keyquest.mjs outils/fiches/cp-5.js            # fabrique seances/cp/seance-5/ + la carte
node outils/creer-keyquest.mjs --verifier outils/fiches/cp-5.js # vérifie seulement (n'écrit rien)
node outils/creer-keyquest.mjs --tout                           # refait toutes les KeyQuests
```

Le générateur refuse la fiche (✗) s'il manque un texte, si un plateau n'a pas de solution,
si une flèche manquante a plusieurs réponses, ou si les points ne font pas 20. Il affiche (✓)
la longueur du plus court programme de chaque plateau : c'est le moment de vérifier que la
difficulté est bonne.

**Exemple complet à copier : `outils/fiches/cp-4.js`.**

Niveaux : `gs` (Maternelle), `cp`, `ce1`, `ce2` utilisent le moteur `cp` (plateau, flèches, rochers, objets).
`cm` (CM1) et `cm2` utilisent le moteur `cm` (voir plus bas).

---

## 1. La partie du haut : un objet entre parenthèses

```js
({
  niveau: 'cp', n: 5, moteur: 'cp',
  titre: "Le chemin le plus court",            // titre du programme (donnees/programmes.js)
  carte: {                                      // ce qui s'affiche sur la carte et dans l'espace admin
    resume: ["Résumé en 1-2 phrases pour l'enfant.", "Same in English."],
    objectif: "Une phrase (pour l'adulte).",
    notions: ["…", "…"],                       // 3 à 6 notions
    competences: ["…", "…"],                   // 4 à 7 compétences (verbes d'action)
  },
  textes: {
    clé: ["texte français", "English text"],
    // une clé nouvelle peut préciser son groupe et son libellé (affichés dans « Script oral ») :
    // ma_cle: ["fr", "en", "Défi 2", "Phrase quand on gagne"],
  },
})
/* @@CODE */
```

Les textes **sans `ui_`** sont dits à voix haute par le Professeur (voix ElevenLabs générées plus tard).
Écrire pour l'oreille : phrases courtes, pas de symboles ni d'abréviations, nombres en lettres quand
c'est mieux à l'oral. Les textes **`ui_`** sont écrits à l'écran (boutons, titres) ; dans `ui_algo_d`,
`**mot**` met en couleur. « Répète avec moi : … » (« Say it with me: … ») laisse 8 secondes à l'enfant.
Vouvoyer jamais : le Professeur tutoie l'enfant et l'appelle « Kompagnon » (« Kompanion »), le groupe
« les Kompagnons ». Points : « KodXP ».

### Les textes à fournir (moteur cp)

Liste complète et libellés : `outils/textes-cp.json` (les clés marquées `true` sont propres à chaque
KeyQuest). Le générateur dit exactement ce qui manque. En pratique :

| Clés | Rôle |
|---|---|
| `s1_a`, `s1_b`, `s2_a`, `s2_b`, `s3_a`… | L'histoire (dessin animé), une clé par réplique, celles que tes scènes appellent avec `talk()` |
| `q1_q`, `q1_oa/ob/oc`, `q1_ha/hb/hc`, `q1_good` (puis q2, q3, q4) | Devinette : question, lecture de chaque réponse, indice si mauvaise réponse (seulement pour les mauvaises), bravo |
| `ui_q_h1…`, `ui_q1a/b/c…` | Titres des devinettes, réponses écrites |
| `def_1…def_4`, `ui_algo_w`, `ui_algo_d`, `ui_algo_btn` | Le mot du jour (dit puis écrit), bouton pour aller aux défis |
| `hub_done`, `ok_1/2/3`, `ui_hub_h`, `ui_hub_note`, `ui_lv1/2/3`, `ui_done_btn` | Écran des 3 défis et des 3 pièces gagnées |
| `d1_intro/rule/end` (d2, d3), `ui_d1_t/s/h` (d2, d3) | Chaque défi : intro + règle (dites ensemble au 1er plateau), fin ; titre, sous-titre, titre d'écran |
| `p_next p_win p_out p_miss p_forgot` (+ `p_rock` si tu veux changer « rocher ») | Phrases des plateaux « programme libre » |
| `m_next m_win m_miss` | Phrases des plateaux « flèche qui manque » |
| `w_next w_win w_miss` | Phrases des plateaux « carte fausse » (valeurs par défaut correctes, à adapter au thème) |
| `t_1 t_code t_out t_miss t_forgot t_win t_final` (+ `t_rock`, `t_nopick`) | Défi final |
| `end_p` | Phrase de l'écran des points |
| `ui_title` (avec `\n`), `ui_helpprof`, `ui_s4_h`, `ui_b_q1…`, `ui_b_d1/2/3`, `ui_b_trip` | Écran-titre, bouton de fin d'histoire, titre du défi final, lignes du bilan |
| `p_nopick`, `t_nopick` | Seulement si le bloc « ramasser » est utilisé (valeurs par défaut correctes) |

`ui_tag` (« ARCADE · KEYQUEST 5 · CP ») est rempli tout seul.

---

## 2. La partie du bas : le code du jeu (moteur cp)

Le code est du JavaScript inséré tel quel dans la page. Il définit le dessin de l'écran des défis
et `const CFG = {…}`. On peut y définir des aides (`const big = …`) et de nouvelles icônes
pixel (`PIX.pomme = \`<svg viewBox="0 0 16 16" shape-rendering="crispEdges">…</svg>\`;`).

**Ce qui existe déjà dans la page :**
- Images `A.` : `prof`, `profPixel` (le Professeur en pied), `tete` (sa tête, celle qui marche sur le plateau),
  `fusee`, `terre`, `lune`, `mars`, `jupiter`, `saturne`, `asteroides`, `savants`, `bg`.
- Icônes `PIX.` : `rock`, `star`, `pile`, `aileron`, `antenna`, `station`, `gear`, `laser`, `photo`, `journal`,
  `boussole`, `phare`, `lettre`, `poste`, `maison`, `mairie`.
- `beep(freq, ms, type)`, `buzz()`, `jingle()`, `arrowSvg('U'|'D'|'L'|'R')`, `ICON.hand`,
  `miniBoard(W, H, {start, goal, rocks, items, item, path, grass, goalPix, goalImg, who, noProg})`,
  `partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => svg)` (dessin à 3 pièces, `C(i)` = couleur de la pièce i ;
  dessiner dans la zone x 0-160, y 0-230), `UE(clé)` (texte échappé).
- Dans les scènes : `clear('sky' | 'sky night' | 'sky lab' | 'saturn')`, `put(html)`, `ground(couleur, reflet)`,
  `talk('s1_a', my)`, `wait(ms, my)`. Classes : `actor` (positionné en %), `bob` (flotte), `pop` (apparaît),
  `shake` (tremble), `<div class="sbub big pop">` (bulle « BOUM ! »).

```js
const CFG = {
  item: 'star',          // icône PIX des objets à ramasser sur les plateaux
  goalImg: 'fusee',      // image A de l'arrivée… ou goalPix: 'poste' (icône PIX)
  blocs: [],             // blocs en plus des flèches pour toute la KeyQuest : 'pick' (ramasser), 'loop' (répète)
  repMax: 3,             // nombre maximum de tours d'une boucle (3 en CP, jusqu'à 9 en CE2)
  compte: false,         // true : affiche « Blocs utilisés 4 / 6 » (défis « le moins de blocs »)
  mots: false,           // true (CE2) : cartes en blocs avec des mots (« aller à droite », « répéter ×3 »)
  intro: { subtitles: false, scenes: ({put, clear, talk, wait, ground}) => [async my => {…}, …], final: ({put, clear, ground}) => {…} },
  quiz: [ {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
           before:() => html, opts:[{id:'q1_oa', text:'ui_q1a', pic:() => html}, …]}, … ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => html,   // petit dessin sous le mot du jour
  hub: {svg: monDessinSvg},
  defis: [ {type:'free'|'missing'|'wrong', pts:4, blocs:[…], compte:true, puzzles:[…]}, ×3 ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[…], rocks:[…], maxp:18, blocs:[…]},
  bilan: [['ui_b_q1',['q1'],2], …, ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
```

**Toujours exactement 3 défis**, puis le défi final. Les points de `bilan` font **20** ; le `pts` de chaque
défi est égal à sa ligne de bilan ; chaque devinette vaut 2 ; le défi final vaut 5.

### Les plateaux

Coordonnées `[x, y]` : x de 0 (gauche) à W-1, y de 0 (haut) à H-1. Flèches : `'U'` haut, `'D'` bas, `'L'` gauche,
`'R'` droite, `'P'` ramasser, et une boucle s'écrit `{rep:3, body:['R','U']}`.

- **`free`** — l'enfant écrit tout le programme : `{W, H, start, goal, rocks, items, maxp}` (`maxp` = nombre
  maximum de cartes ; une boucle compte 1 + ses cartes). Le générateur affiche la longueur du plus court
  programme sans boucle et avec boucle : pour **obliger** la boucle, mettre `maxp` en dessous de la longueur sans
  boucle ; pour un défi « le plus court chemin », `maxp` = la longueur la plus courte, avec `compte:true`.
- **`missing`** — une carte manque : `prog:['R','U',null,'R']` (un seul `null`). Une seule réponse doit marcher
  (le générateur vérifie).
- **`wrong`** — une carte est fausse : `prog:[…]` qui échoue ; l'enfant touche la carte fausse puis choisit la
  réparation. `extra:true` ajoute le choix « Enlever » (une flèche de trop). Si le programme a une boucle, toucher
  la boucle propose des nombres (`nums:[2,3,4,5]`) : bug « trop ou pas assez de tours ».
- Objets (`items`) : sans le bloc `'pick'`, ils sont ramassés en passant dessus ; avec `'pick'`, il faut mettre la
  carte « ramasser » quand on est dessus. Il faut tous les ramasser avant l'arrivée.
- Rochers (`rocks`) : interdits. Sortir du plateau : bug.

Tailles conseillées : Maternelle 3×3 à 5×4 (programmes de 2 à 6 cartes) ; CP 5×3 à 7×5 (jusqu'à 14-18 cartes au
défi final) ; CE1-CE2 jusqu'à 8×6.

---

## 3. Moteur cm (CM1, CM2)

Voir `outils/FICHES-CM.md`.
