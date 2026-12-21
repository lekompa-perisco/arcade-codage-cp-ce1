/* KeyQuest 6 Maternelle · Le chemin des couleurs
   Programme : Séquence — suivre un codage dessiné (des flèches) pour faire le trajet ; réaliser un trajet à partir de sa représentation.
   Liens : maths (compter jusqu'à 10 avec la bande numérique), anglais (colours : green, orange, pink), monde (le quartier de l'école : les rues, les bâtiments).
   Histoire : le Professeur sort de l'école et visite le quartier avec son plan. Sur le plan, les chemins sont dessinés en couleurs
   (vert vers le parc, orange vers la boulangerie, rose vers la bibliothèque). Les pastilles de couleur au sol montrent le chemin dessiné.
   Obstacle : la fontaine de la place (au défi 3 et au défi final). */
({
  niveau: 'gs', n: 6, moteur: 'cp',
  titre: "Le chemin des couleurs",
  carte: {
    resume: ["Le Professeur visite le quartier de l'école avec son plan. Les chemins sont dessinés en couleurs ! Suis les flèches et les pastilles pour aller au parc, à la boulangerie et à la bibliothèque.",
             "The Professor visits the school's neighbourhood with his map. The paths are drawn in colours! Follow the arrows and the dots to go to the park, the bakery and the library."],
    objectif: "Réaliser un trajet à partir de sa représentation : suivre un chemin dessiné avec des flèches.",
    notions: ["Un chemin dessiné avec des flèches, c'est un code", "Lire le dessin, puis faire le trajet", "Suivre les pastilles de couleur, case par case", "Compter les cases jusqu'à 10", "Le quartier de l'école : les rues, les bâtiments"],
    competences: ["Lire un chemin dessiné avec des flèches", "Écrire le programme qui suit les pastilles", "Retrouver la flèche effacée du plan", "Passer à côté de la fontaine", "Compter les cases du trajet", "Dire « green, orange, pink »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Aujourd'hui, on sort de l'école. On visite le quartier !", "Hello, Kompanions! Today, we're going out of school. We're visiting the neighbourhood!"],
    s1_b: ["Voilà mon plan du quartier. Les chemins sont dessinés en couleurs.", "Here is my map of the neighbourhood. The paths are drawn in colours."],
    s2_a: ["Le chemin vert va au parc. Le chemin orange va à la boulangerie. Le chemin rose va à la bibliothèque.", "The green path goes to the park. The orange path goes to the bakery. The pink path goes to the library."],
    s2_b: ["Sur le plan, chaque chemin est dessiné avec des flèches. C'est un code !", "On the map, each path is drawn with arrows. It's a code!"],
    s3_a: ["Je suis les flèches du dessin, case par case. Je compte : un, deux, trois, quatre, cinq !", "I follow the arrows of the drawing, square by square. I count: one, two, three, four, five!"],
    s3_b: ["Kompagnon, aide-moi à suivre les chemins de couleur !", "Kompanion, help me follow the colour paths!"],
    // Les devinettes
    q1_q: ["Regarde le chemin dessiné sur mon plan. Quel programme suit le chemin ?", "Look at the path drawn on my map. Which program follows the path?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Deux flèches, ce n'est pas assez. Compte les flèches du dessin !", "Two arrows is not enough. Count the arrows in the drawing!"],
    q1_hc: ["Le dessin monte, il ne descend pas ! Regarde bien les flèches.", "The drawing goes up, not down! Look carefully at the arrows."],
    q1_good: ["Bravo ! À droite, à droite, en haut, en haut. Comme sur le dessin !", "Well done! Right, right, up, up. Just like in the drawing!"],
    q2_q: ["Le chemin du parc est vert, comme l'herbe. En anglais, vert, c'est…", "The path to the park is green, like the grass. In English, this colour is…"],
    q2_oa: ["Green ?", "Green?"],
    q2_ob: ["Orange ?", "Orange?"],
    q2_oc: ["Pink ?", "Pink?"],
    q2_hb: ["Non ! Orange, c'est la couleur de la boulangerie. L'herbe n'est pas orange !", "No! Orange is the bakery colour. Grass isn't orange!"],
    q2_hc: ["Non ! Pink, c'est rose. Regarde bien l'herbe du parc !", "No! Pink is the library colour. Look at the park's grass!"],
    q2_good: ["Yes ! Green, vert. Répète avec moi : green, orange, pink !", "Yes! Green. Say it with me: green, orange, pink!"],
    def_1: ["Sur un plan, on peut dessiner un chemin avec des flèches.", "On a map, we can draw a path with arrows."],
    def_2: ["Le dessin, c'est un code. Je lis les flèches, et je fais le trajet, case par case.", "The drawing is a code. I read the arrows, and I make the trip, square by square."],
    def_3: ["Répète avec moi : je lis le dessin, je fais le chemin !", "Say it with me: I read the drawing, I make the path!"],
    def_4: ["Allez, visitons le quartier !", "Come on, let's visit the neighbourhood!"],
    // Écran des défis
    hub_done: ["Tout le quartier est colorié ! Appuie sur le bouton pour rentrer à l'école.", "The whole neighbourhood is coloured in! Press the button to go back to school."],
    ok_1: ["Bravo ! Le chemin vert du parc est colorié !", "Well done! The green path to the park is coloured in!"],
    ok_2: ["Bravo ! Le chemin orange de la boulangerie est colorié !", "Well done! The orange path to the bakery is coloured in!"],
    ok_3: ["Bravo ! Le chemin rose de la bibliothèque est colorié !", "Well done! The pink path to the library is coloured in!"],
    p_next: ["Encore un ! Suis les pastilles, puis va jusqu'au bâtiment.", "Another one! Follow the dots, then go to the building."],
    p_win: ["Pile poil ! J'ai suivi le chemin !", "Spot on! I followed the path!"],
    p_rock: ["Aïe ! C'est la fontaine ! Je ne peux pas passer dedans. Passe à côté !", "Ouch! It's the fountain! I can't go through it. Go around it!"],
    p_out: ["Oups ! Je suis sorti du plan. Essaie encore !", "Oops! I went off the map. Try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé. Regarde où je suis, et change tes flèches !", "Oops! I'm not there. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis arrivé, mais j'ai oublié une pastille ! Passe sur toutes les pastilles.", "I'm there, but I forgot a dot! Go over all the dots."],
    m_next: ["Encore un ! Quelle flèche est effacée ?", "Another one! Which arrow is rubbed out?"],
    m_win: ["Pile poil ! Le plan est réparé !", "Spot on! The map is fixed!"],
    m_miss: ["Ce n'est pas la bonne flèche. Suis le programme avec ton doigt, et essaie encore !", "That's not the right arrow. Follow the program with your finger, and try again!"],
    d1_intro: ["Défi numéro un ! Pour aller au parc, des pastilles vertes montrent le chemin.", "Challenge number one! To go to the park, green dots show the way."],
    d1_rule: ["Passe sur toutes les pastilles, puis va jusqu'au parc. Écris les flèches, puis appuie sur Go !", "Go over all the dots, then go to the park. Write the arrows, then press Go!"],
    d1_end: ["Bravo ! Tu sais suivre un chemin de couleur !", "Well done! You can follow a colour path!"],
    d2_intro: ["Défi numéro deux ! Il a plu sur mon plan. Une flèche du chemin orange est effacée !", "Challenge number two! It rained on my map. An arrow of the orange path is rubbed out!"],
    d2_rule: ["Suis le programme avec ton doigt. Puis touche la flèche qui manque pour aller à la boulangerie.", "Follow the program with your finger. Then tap the missing arrow to go to the bakery."],
    d2_end: ["Génial ! Mon plan est comme neuf !", "Great! My map is as good as new!"],
    d3_intro: ["Dernier défi ! Pour aller à la bibliothèque, il faut passer la place. Il y a une fontaine !", "Last challenge! To go to the library, we cross the square. There's a fountain!"],
    d3_rule: ["Je ne peux pas passer dans la fontaine. Passe sur la pastille, contourne la fontaine, et va à la bibliothèque.", "I can't go through the fountain. Go over the dot, go around the fountain, and go to the library."],
    d3_end: ["Bravo ! Tu as trouvé le chemin de la bibliothèque !", "Well done! You found the way to the library!"],
    t_1: ["La visite est finie. Il faut rentrer à l'école ! Le chemin est long : compte les cases avec moi.", "The visit is over. We must go back to school! The path is long: count the squares with me."],
    t_code: ["Passe sur les deux pastilles, puis va jusqu'à l'école. Écris tout le chemin, puis appuie sur Go !", "Go over the two dots, then go to the school. Write the whole way, then press Go!"],
    t_out: ["Oups ! Je suis sorti du plan. Change tes flèches !", "Oops! I went off the map. Change your arrows!"],
    t_miss: ["Je ne suis pas à l'école. Regarde où je suis, et change tes flèches !", "I'm not at school. Look where I am, and change your arrows!"],
    t_forgot: ["Je suis à l'école, mais j'ai oublié une pastille ! Passe sur les deux.", "I'm at school, but I forgot a dot! Go over both of them."],
    t_rock: ["Aïe ! La fontaine ! Passe à côté.", "Ouch! The fountain! Go around it."],
    t_win: ["Pile poil ! Sept cases, et me voilà à l'école !", "Spot on! Seven squares, and here I am at school!"],
    t_final: ["Merci, Kompagnon ! Grâce à toi, je connais le parc, la boulangerie et la bibliothèque. J'adore ce quartier !", "Thank you, Kompanion! Thanks to you, I know the park, the bakery and the library. I love this neighbourhood!"],
    end_p: ["Bravo, Kompagnon ! Tu sais lire un chemin dessiné, et le faire avec tes flèches !", "Well done, Kompanion! You can read a drawn path, and make it with your arrows!"],
    // Écrans
    ui_title: ["Le chemin\ndes couleurs", "The colour\npath"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["L'ANGLAIS (2/2)", "ENGLISH (2/2)"],
    ui_q1a: ["A", "A"],
    ui_q1b: ["B", "B"],
    ui_q1c: ["C", "C"],
    ui_q2a: ["green", "green"],
    ui_q2b: ["orange", "orange"],
    ui_q2c: ["pink", "pink"],
    ui_algo_w: ["LE CHEMIN DESSINÉ", "THE DRAWN PATH"],
    ui_algo_d: ["Je **lis** les flèches du dessin, et je **fais** le chemin.", "I **read** the arrows in the drawing, and I **make** the path."],
    ui_algo_btn: ["Visiter le quartier", "Visit the neighbourhood"],
    ui_hub_h: ["LE PLAN DU QUARTIER", "THE NEIGHBOURHOOD MAP"],
    ui_hub_note: ["Chaque défi réussi colorie un chemin.", "Each challenge won colours in a path."],
    ui_lv1: ["Le parc", "The park"],
    ui_lv2: ["La boulangerie", "The bakery"],
    ui_lv3: ["La bibliothèque", "The library"],
    ui_d1_t: ["Défi 1 · Le chemin vert", "Challenge 1 · The green path"],
    ui_d1_s: ["Suivre les pastilles", "Follow the dots"],
    ui_d2_t: ["Défi 2 · Le chemin orange", "Challenge 2 · The orange path"],
    ui_d2_s: ["Trouver la flèche effacée", "Find the rubbed-out arrow"],
    ui_d3_t: ["Défi 3 · Le chemin rose", "Challenge 3 · The pink path"],
    ui_d3_s: ["Passer à côté de la fontaine", "Go around the fountain"],
    ui_done_btn: ["Rentrer à l'école", "Go back to school"],
    ui_d1_h: ["DÉFI 1 · LE CHEMIN VERT", "CHALLENGE 1 · THE GREEN PATH"],
    ui_d2_h: ["DÉFI 2 · LE CHEMIN ORANGE", "CHALLENGE 2 · THE ORANGE PATH"],
    ui_d3_h: ["DÉFI 3 · LE CHEMIN ROSE", "CHALLENGE 3 · THE PINK PATH"],
    ui_s4_h: ["LE RETOUR À L'ÉCOLE", "BACK TO SCHOOL"],
    ui_b_q1: ["Devinette : lire le chemin dessiné", "Riddle: reading the drawn path"],
    ui_b_q2: ["Anglais : green, orange, pink", "English: green, orange, pink"],
    ui_b_d1: ["Défi 1 : le chemin vert", "Challenge 1: the green path"],
    ui_b_d2: ["Défi 2 : le chemin orange", "Challenge 2: the orange path"],
    ui_b_d3: ["Défi 3 : le chemin rose", "Challenge 3: the pink path"],
    ui_b_trip: ["Le retour à l'école", "Back to school"],
  },
})
/* @@CODE */
const VERT = '#3ac46a', ORANGE = '#ff8a2a', ROSE = '#ff6ac8';
PIX.pastille = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 3h6v1h2v2h1v4h-1v2h-2v1h-6v-1h-2v-2h-1v-4h1v-2h2z" fill="${VERT}" stroke="#120a2e" stroke-width="1"/><rect x="5" y="5" width="2" height="2" fill="#ffffff"/></svg>`;
PIX.parc = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 1h3v2h2v3h1v3h-2v1h-8v-1h-2v-3h1v-3h2v-2z" fill="${VERT}" stroke="#120a2e" stroke-width="1"/><rect x="7" y="10" width="2" height="5" fill="#8a5a2a" stroke="#120a2e" stroke-width="0.8"/><rect x="2" y="14" width="12" height="2" fill="#2a7a3a"/><rect x="5" y="4" width="2" height="2" fill="#9af09a"/></svg>`;
PIX.boulangerie = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="5" width="12" height="10" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><path d="M1 5h14v-2h-14z" fill="${ORANGE}" stroke="#120a2e" stroke-width="1"/><rect x="3" y="7" width="5" height="4" fill="#7ff7ff" stroke="#120a2e" stroke-width="0.8"/><path d="M4 9h3v1h-3z" fill="#c8843a"/><rect x="10" y="8" width="3" height="7" fill="#c8843a" stroke="#120a2e" stroke-width="0.8"/></svg>`;
PIX.biblio = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 6 L8 2 L15 6 Z" fill="${ROSE}" stroke="#120a2e" stroke-width="1"/><rect x="2" y="6" width="12" height="9" fill="#e8e0ff" stroke="#120a2e" stroke-width="1"/><rect x="4" y="8" width="2" height="5" fill="#ff5a4a"/><rect x="7" y="8" width="2" height="5" fill="#4fa8ff"/><rect x="10" y="8" width="2" height="5" fill="#ffd23f"/></svg>`;
PIX.ecole = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 7 L8 2 L15 7 Z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="7" width="12" height="8" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><rect x="7" y="10" width="2" height="5" fill="#c8843a"/><rect x="3" y="9" width="3" height="2" fill="#7ff7ff"/><rect x="10" y="9" width="3" height="2" fill="#7ff7ff"/><rect x="7" y="4" width="2" height="2" fill="#ffd23f"/></svg>`;
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="9" width="14" height="6" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="2" y="10" width="12" height="3" fill="#4fa8ff"/><rect x="7" y="4" width="2" height="6" fill="#8a8aa8" stroke="#120a2e" stroke-width="0.8"/><path d="M5 3h2v1h-2zM9 3h2v1h-2zM4 5h1v3h-1zM11 5h1v3h-1z" fill="#7ff7ff"/></svg>`;
const carte = (dirs, w=34) => `<span style="display:flex;gap:4px;justify-content:center">${dirs.map(d => `<span class="card" style="width:${w}px;height:${w}px;display:grid;place-items:center">${arrowSvg(d)}</span>`).join('')}</span>`;
const pave = (c, w=56) => `<span style="width:${w}px;height:${w}px;display:block;background:${c};border:4px solid #120a2e;border-radius:10px"></span>`;
function planSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="6" y="6" width="148" height="218" fill="#2a2060" stroke="#120a2e" stroke-width="4"/>
    <rect x="66" y="180" width="28" height="28" fill="#fff4d6" stroke="#120a2e" stroke-width="3"/><path d="M62 180 L80 166 L98 180 Z" fill="#ff5a4a" stroke="#120a2e" stroke-width="3"/>
    ${[[[80,166],[80,120],[30,120],[30,40]], [[80,166],[80,40]], [[80,166],[80,120],[130,120],[130,40]]].map((pts, i) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${done > i ? [VERT, ORANGE, ROSE][i] : '#5a4fa0'}" stroke-width="8" ${done > i ? '' : 'stroke-dasharray="8 6"'}/>`).join('')}
    ${[[30,VERT],[80,ORANGE],[130,ROSE]].map(([x,c], i) => `<rect x="${x-16}" y="16" width="32" height="28" fill="${done > i ? c : '#3a2f80'}" stroke="#120a2e" stroke-width="3"/><rect x="${x-4}" y="24" width="8" height="8" fill="${C(i)}"/>`).join('')}`);
}
function quartier(put, ground){
  put(ground('#8a8aa8', '#b8b8d0'));
  put(`<span class="actor" style="left:8%;top:30%;width:11%">${PIX.parc}</span>`);
  put(`<span class="actor" style="left:44%;top:28%;width:12%">${PIX.boulangerie}</span>`);
  put(`<span class="actor" style="left:78%;top:28%;width:12%">${PIX.biblio}</span>`);
}
const CFG = {
  item: 'pastille', goalPix: 'boulangerie',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); quartier(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:24%;width:14%">`);
        await wait(100, my); p.style.left = '26%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        put(`<span class="actor pop" style="left:60%;top:6%;width:16%">${planSvg(3)}</span>`); beep(800, 90);
        await talk('s1_b', my);
      },
      async my => {
        [[VERT, 14], [ORANGE, 50], [ROSE, 84]].forEach(([c, x], i) => setTimeout(() => {
          for (let k = 0; k < 4; k++) put(`<span class="actor pop" style="left:${x - 2}%;top:${84 - k*9}%;width:3%;aspect-ratio:1;background:${c};border:3px solid #120a2e;border-radius:50%"></span>`);
          beep(600 + i*150, 90);
        }, i*700));
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        clear('sky'); quartier(put, ground);
        const arr = ['R','R','U','U','R'];
        arr.forEach((d, i) => put(`<span class="actor" style="left:${20 + i*10}%;top:74%;width:6%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg(d)}</span></span>`));
        const t = put(`<img class="actor" src="${A.tete}" alt="La tête du Professeur" style="left:20%;top:60%;width:6%">`);
        for (let k = 1; k <= 5; k++){ await wait(500, my); t.style.left = (20 + k*10) + '%'; beep(500 + k*70, 80); }
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); quartier(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:26%;top:24%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => `<div class="row" style="justify-content:center"><span style="width:180px;display:block">${miniBoard(3, 3, {start:[0,2], goal:[2,0], goalPix:'boulangerie', path:['R','R','U','U'], noProg:true, grass:true})}</span></div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => carte(['R','U'])}, {id:'q1_ob', text:'ui_q1b', pic:() => carte(['R','R','U','U'])}, {id:'q1_oc', text:'ui_q1c', pic:() => carte(['R','R','D','D'])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center"><span style="width:72px;display:block">${PIX.parc}</span></div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => pave(VERT)}, {id:'q2_ob', text:'ui_q2b', pic:() => pave(ORANGE)}, {id:'q2_oc', text:'ui_q2c', pic:() => pave(ROSE)}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${miniBoard(3, 2, {start:[0,1], goal:[2,0], goalPix:'parc', path:['R','U','R'], noProg:true, grass:true})}</div><div class="dp"><b>→</b></div><div class="dp"><span class="card start">GO</span>${['R','U','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div>`,
  hub: {svg: planSvg},
  defis: [
    {type:'free', pts:4, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], goalPix:'parc', items:[[1,1],[2,1]], maxp:6},
      {W:4, H:4, start:[0,0], goal:[3,3], goalPix:'parc', items:[[0,2],[2,2]], maxp:6}]},
    {type:'missing', pts:4, puzzles:[
      {W:4, H:3, start:[0,1], goal:[3,0], prog:['R','R',null,'R']},
      {W:3, H:3, start:[0,0], goal:[2,2], prog:['D',null,'R','D']},
      {W:4, H:3, start:[3,0], goal:[0,2], prog:['D','L',null,'L','D']}]},
    {type:'free', pts:3, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], goalPix:'biblio', items:[[2,2]], rocks:[[1,1]], maxp:7},
      {W:5, H:3, start:[0,0], goal:[4,2], goalPix:'biblio', items:[[2,1]], rocks:[[1,0],[3,2]], maxp:7}]},
  ],
  fin: {W:5, H:4, start:[0,3], goal:[4,0], goalPix:'ecole', items:[[0,1],[3,1]], rocks:[[2,2]], maxp:8},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
