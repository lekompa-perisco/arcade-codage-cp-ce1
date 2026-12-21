# Fiches du moteur cm (CM1, CM2)

Lire d'abord `outils/FICHES.md` (format d'une fiche, générateur, règles d'écriture des textes).
**Exemple complet : `outils/exemple-cm-3.js`** (la KeyQuest CM1 3, réécrite en fiche ; il passe la vérification).
Liste des textes et libellés : `outils/textes-cm.json` (les clés `true` sont propres à chaque KeyQuest ;
le générateur dit ce qui manque).

Une KeyQuest cm a toujours la même forme : histoire → 2 devinettes → les 3 outils (boucle, condition,
variable) → 4 défis → défi final → bilan. **30 KodXP** au total, barème fixe :

```js
bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5],
        ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
```

Le thème de la KeyQuest (programme de calcul, géométrie, Moyen Âge, fleuves…) passe par l'histoire,
les devinettes, les mots des blocs, les valeurs des programmes et l'apparence. Les 4 défis restent :
1 boucles, 2 conditions, 3 variables, 4 débogage — mais on choisit leur difficulté et leur contenu.

## Les programmes (lignes de code)

```js
{t:'mv', d:'R'}                       // flèche (U, D, L, R) — mots : ui_c_U, ui_c_D, ui_c_L, ui_c_R
{t:'rep', n:3, body:[…]}              // répète n fois — ui_c_rep, ui_c_fois
{t:'if', c:'ast', then:[…], els:[…]}  // si … alors … sinon — c : 'ast' (obstacle devant), 'rien' (rien devant),
                                      //   'low' (variable < 3), 'etoile' (toujours faux, piège) — mots : ui_c_ast…
{t:'set', n:5}  {t:'add', n:-1}       // mettre la variable à 5, ajouter -1 à la variable — nom : ui_c_var
{t:'av'} {t:'laser'} {t:'station'} {t:'nop'}   // avancer, enlever l'obstacle devant, station, rien — ui_c_av, ui_c_laser…
{t:'slot', slot:'a', type:'dir'|'act'}  nSlot:'n'  cSlot:'c'   // cases à remplir par l'enfant
```

Il n'y a **qu'une variable** : son nom s'affiche avec `ui_c_var` (« carburant », « pièces », « niveau d'eau »…).
Les mots des blocs se changent dans `textes` : par exemple `ui_c_laser: ["abaisser le pont-levis", "lower the drawbridge"]`,
`ui_c_ast: ["douve devant", "moat ahead"]`, `ui_c_low: ["pièces < 3", "coins < 3"]`.

## CFG

```js
const CFG = {
  skin: {sprite:'tete', obstacle:'rock', laneStart:'maison', laneGoal:'mairie', cell:'grass', laser:'gear', station:'pile', goal1:'star', goal3:'gear'},
  intro: {subtitles: true, scenes: …, final: …},          // comme le moteur cp
  quiz: [q1, q2],                                          // exactement 2 ; before:() => codeView(ids([...])) montre du code
  hub: {svg: monDessin},                                   // dessin à 4 pièces : partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => …)
                                                           //   (option voyage:[['terre','ui_pl_terre'],…], here:2 : frise des lieux)
  d1: { A: {W, H, start, goal, long:[flèches du programme trop long], tpl:[boucles avec nSlot], types:{a:'num',…}, choices:{num:[1,…,9]}},
        B: {W, H, start, goal, walls:['x,y',…], tpl:[{t:'rep', nSlot:'n', body:[slots dir]}], types, choices:{dir:['U','L','D','R'], num:[…]}} },
  d2: { lanes:[{len:8, goal:7, asts:[2,5], ms:260, goalImg:'savants'}, ×3],   // le même programme est testé dans chaque couloir
        tpl, types:{c:'cond', a1:'act', a2:'act', n:'num'}, choices:{cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[…]},
        items:[{q:'d2b_q1', prog:[…], fuel:5, scene:{len:4, asts:[1,2]}, opts:[{id:'o_station', pic:'station'}|{id:'o_v3', n:3}, ×3], correct:1, hints:[…], good:'d2b_g1'}, …] },
  d3: { padMax:20, qs:[{prog:[set/add/rep…], ans:13}, ×3],          // le générateur recalcule ans
        B: {W, H, start, goal, stations:[[x,y]], rocks:[[x,y]], fuel:6, maxp:20, startImg:'saturne'} },  // chaque case coûte 1, une station +5
  d4: [ {say:'d4_b1', W:{len:8, goal:7, asts:[…]}, prog:[…], path:[0], fixes:[{patch:{n:7}}, {patch:{n:4}}, {patch:{n:2}}], good:'d4_ok1'}, ×3 ],
        // path : où est la ligne fausse ([0] = 1re ligne ; [1,'body',0] = 1re ligne dans la boucle de la ligne 2)
        // une seule correction doit marcher (le générateur vérifie)
  fin: {W:11, H:7, start, goal, fuel:13, maxLines:5, maxBody:3, stations:[[x,y]], startImg, goalImg, asts:['x,y',…], moons:['x,y']},
  bilan: [ … le barème fixe ci-dessus … ],
};
```

### L'apparence (`skin`)

Sans `skin`, c'est l'espace (fusée, astéroïdes, Mars, Jupiter). Avec `skin` :
- `sprite` : image `A` qui se déplace (`fusee`, `tete`, `profPixel`) ; elle ne tourne que si c'est la fusée.
- `obstacle`, `laneStart`, `laneGoal`, `laser`, `station`, `goal1` (arrivée du défi 1), `goal3` (arrivée du défi 3 B) :
  une icône `PIX` (existante ou créée dans la fiche, ex. `PIX.chateau = \`<svg …>\``) ou une image `A`.
- `cell` : `'space'` (espace) ou `'grass'` (herbe).
- `startImg` / `goalImg` des plateaux, `goalImg` des couloirs : même chose (icône PIX ou image A).

Quand le `skin` change le personnage, le générateur **refuse** la fiche tant que des textes communs parlent encore
de l'espace (« la fusée », « Jupiter », « carburant », « laser »…) : il donne la liste des clés à réécrire dans la fiche.
