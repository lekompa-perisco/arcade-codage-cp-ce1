/* KeyQuest 5 CP · Le chemin le plus court
   Programme : Séquences · Challenge — atteindre la cible avec le minimum d'instructions.
   Liens : maths (additionner des déplacements : 3 cases + 2 cases), anglais (up, down, left, right), monde (le plan de la cour de récréation). */
({
  niveau: 'cp', n: 5, moteur: 'cp',
  titre: "Le chemin le plus court",
  carte: {
    resume: ["La fusée du Professeur s'est posée dans la cour d'une école, et son réservoir est presque vide ! Chaque flèche use une goutte de carburant : trouve le chemin le plus court, sans flèche en trop.",
             "The Professor's rocket landed in a school playground, and its tank is almost empty! Every arrow uses one drop of fuel: find the shortest path, with no extra arrows."],
    objectif: "Optimiser un programme : arriver au même endroit avec le moins de flèches possible.",
    notions: ["Plusieurs programmes peuvent arriver au même endroit", "Le programme le plus court : pas de détour, pas de flèche en trop", "Optimiser : faire la même chose avec moins de flèches", "Compter les flèches d'un programme", "Additionner des déplacements : 3 cases + 2 cases"],
    competences: ["Comparer deux programmes et trouver le plus court", "Écrire un trajet avec le nombre exact de flèches", "Repérer et enlever une flèche inutile", "Contourner des obstacles sans faire de détour", "Additionner deux déplacements (3 + 2)", "Dire « up, down, left, right »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Ma fusée a décollé… mais elle s'est vite reposée, dans la cour d'une école !", "Hello, Kompanions! My rocket took off… but it soon landed again, in a school playground!"],
    s1_b: ["Regardez le plan de la cour, vue d'en haut, comme un oiseau : la marelle, les bancs, et le grand arbre.", "Look at the map of the playground, seen from above, like a bird: the hopscotch, the benches, and the big tree."],
    s2_a: ["Oh oh ! Le réservoir de ma fusée est presque vide. Il reste juste quelques gouttes de carburant.", "Uh-oh! My rocket's tank is almost empty. There are only a few drops of fuel left."],
    s2_b: ["Chaque flèche de mon programme use une goutte. Une flèche en trop, et c'est la panne !", "Every arrow in my program uses one drop. One arrow too many, and I break down!"],
    s3_a: ["Kompagnon, aide-moi à trouver le chemin le plus court : le moins de flèches possible ! Et ramassons trois gouttes de super carburant.", "Kompanion, help me find the shortest path: as few arrows as possible! And let's pick up three drops of super fuel."],
    // Les devinettes
    q1_q: ["Ces trois programmes m'amènent tous à la fusée. Lequel est le plus court ?", "These three programs all take me to the rocket. Which one is the shortest?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A arrive bien à la fusée, mais il a huit flèches. Il fait un détour ! Cherche plus court.", "Program A does reach the rocket, but it has eight arrows. It takes a detour! Look for a shorter one."],
    q1_hc: ["Le programme C arrive bien, mais compte ses flèches : il y en a huit. On peut faire plus court !", "Program C gets there, but count its arrows: there are eight. We can do shorter!"],
    q1_good: ["Bravo ! Le programme B n'a que six flèches. C'est le chemin le plus court !", "Well done! Program B has only six arrows. It's the shortest path!"],
    q2_q: ["Je fais trois pas vers la droite, puis encore deux pas vers la droite. Combien de pas en tout ?", "I take three steps to the right, then two more steps to the right. How many steps altogether?"],
    q2_oa: ["Cinq ?", "Five?"],
    q2_ob: ["Six ?", "Six?"],
    q2_oc: ["Un ?", "One?"],
    q2_hb: ["Presque ! Compte sur tes doigts : trois, et encore deux.", "Nearly! Count on your fingers: three, and two more."],
    q2_hc: ["Attention : on ajoute les pas, on ne les enlève pas ! Trois et deux, ça fait combien ?", "Careful: we add the steps, we don't take them away! Three and two make how many?"],
    q2_good: ["Exactement ! Trois pas plus deux pas, ça fait cinq pas.", "Exactly! Three steps plus two steps make five steps."],
    q3_q: ["Ma fusée monte tout droit vers le ciel. Comment dit-on « en haut » en anglais ?", "My rocket goes straight up into the sky. Which word means this arrow?"],
    q3_oa: ["Down ?", "Down?"],
    q3_ob: ["Left ?", "Left?"],
    q3_oc: ["Up ?", "Up?"],
    q3_ha: ["Non ! « Down », c'est en bas. Essaie encore !", "No! Down is the other way. Try again!"],
    q3_hb: ["Non ! « Left », c'est à gauche. Essaie encore !", "No! Left is this way, to the side. Try again!"],
    q3_good: ["Yes ! « Up », c'est en haut. Répète avec moi : up, down, left, right !", "Yes! Up. Say it with me: up, down, left, right!"],
    // Le mot du jour
    def_1: ["Quand deux programmes arrivent au même endroit, le meilleur, c'est souvent le plus court.", "When two programs reach the same place, the best one is often the shortest."],
    def_2: ["Optimiser, c'est faire la même chose avec moins de flèches. Pas de détour, pas de flèche en trop !", "To optimise is to do the same thing with fewer arrows. No detours, no extra arrows!"],
    def_3: ["Répète avec moi : le même chemin, avec moins de flèches. J'optimise !", "Say it with me: the same path, with fewer arrows. I optimise!"],
    def_4: ["Allez, économisons mon carburant !", "Come on, let's save my fuel!"],
    // Écran des défis
    hub_done: ["Le réservoir est plein ! Appuie sur le bouton pour repartir.", "The tank is full! Press the button to set off again."],
    ok_1: ["Bravo ! Voilà la première goutte de super carburant !", "Well done! Here's the first drop of super fuel!"],
    ok_2: ["Bravo ! Voilà la deuxième goutte de super carburant !", "Well done! Here's the second drop of super fuel!"],
    ok_3: ["Bravo ! Voilà la troisième goutte de super carburant !", "Well done! Here's the third drop of super fuel!"],
    p_next: ["Encore un ! Trouve le chemin le plus court.", "Another one! Find the shortest path."],
    p_win: ["Pile poil ! Pas une goutte gaspillée !", "Spot on! Not a single drop wasted!"],
    p_rock: ["Aïe ! Un gros caillou ! Je ne peux pas passer dessus. Contourne-le, sans faire de détour !", "Ouch! A big stone! I can't go over it. Go around it, without a detour!"],
    p_out: ["Oups ! Je suis sorti de la cour. Change tes flèches, et réessaie !", "Oops! I went out of the playground. Change your arrows, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la fusée. Regarde où je suis. As-tu fait un détour ?", "Oops! I didn't reach the rocket. Look where I am. Did you take a detour?"],
    p_forgot: ["Je suis à la fusée, mais j'ai oublié la goutte de carburant en chemin !", "I'm at the rocket, but I forgot the drop of fuel on the way!"],
    w_next: ["Encore un ! Trouve la flèche de trop, et enlève-la.", "Another one! Find the extra arrow, and take it away."],
    w_win: ["Pile poil ! Plus de flèche en trop, plus de détour !", "Spot on! No more extra arrow, no more detour!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt : quelle flèche ne sert à rien ?", "Not quite. Follow the program with your finger: which arrow is useless?"],
    d1_intro: ["Défi numéro un ! Va jusqu'à la fusée avec le moins de flèches possible.", "Challenge number one! Go to the rocket with as few arrows as possible."],
    d1_rule: ["Regarde le compteur : tu as juste assez de flèches. Pas une de trop !", "Look at the counter: you have just enough arrows. Not one too many!"],
    d1_end: ["Bravo ! Tu as trouvé trois chemins sans aucun détour !", "Well done! You found three paths with no detour at all!"],
    d2_intro: ["Défi numéro deux ! Dans ces programmes, il y a une flèche de trop. Elle me fait foncer dans un caillou, ou sortir de la cour.", "Challenge number two! In these programs, there's one arrow too many. It makes me crash into a stone, or go out of the playground."],
    d2_rule: ["Touche la flèche de trop, puis appuie sur Enlever.", "Tap the extra arrow, then press Remove."],
    d2_end: ["Génial ! Tu sais chasser les flèches inutiles !", "Great! You know how to chase away useless arrows!"],
    d3_intro: ["Dernier défi ! Passe par la goutte de super carburant, puis va à la fusée.", "Last challenge! Go through the drop of super fuel, then go to the rocket."],
    d3_rule: ["Toujours le chemin le plus court ! Compte bien tes flèches avant d'appuyer sur Go.", "Still the shortest path! Count your arrows carefully before you press Go."],
    d3_end: ["Bravo ! Tu es un vrai champion du chemin le plus court !", "Well done! You're a real shortest-path champion!"],
    t_1: ["Pour repartir, il faut ramasser les deux dernières gouttes, puis aller à la fusée.", "To set off again, we must pick up the last two drops, then go to the rocket."],
    t_code: ["Écris le programme le plus court. Tu as juste assez de cartes ! Puis appuie sur le bouton Go.", "Write the shortest program. You have just enough cards! Then press the Go button."],
    t_rock: ["Aïe ! Un gros caillou ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A big stone! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti de la cour. Change ton programme !", "Oops! I went out of the playground. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à la fusée. Regarde où je suis : il y a peut-être un détour. Change ton programme !", "I didn't reach the rocket. Look where I am: maybe there's a detour. Change your program!"],
    t_forgot: ["Je suis à la fusée, mais il manque une goutte ! Passe par les deux.", "I'm at the rocket, but a drop is missing! Go through both."],
    t_win: ["Pile poil ! Le réservoir est plein. Trois, deux, un… décollage !", "Spot on! The tank is full. Three, two, one… take-off!"],
    t_final: ["Grâce à toi, ma fusée n'a pas gaspillé une seule goutte. Maintenant, je vais préparer mon grand voyage vers Mars !", "Thanks to you, my rocket didn't waste a single drop. Now I'm going to get ready for my big trip to Mars!"],
    end_p: ["Bravo, Kompagnon ! Tu sais trouver le chemin le plus court, avec le moins de flèches possible !", "Well done, Kompanion! You can find the shortest path, with as few arrows as possible!"],
    // Écrans
    ui_title: ["Le chemin\nle plus court", "The shortest\npath"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/3)", "THE RIDDLE (1/3)"],
    ui_q_h2: ["LES MATHS (2/3)", "MATHS (2/3)"],
    ui_q_h3: ["L'ANGLAIS (3/3)", "ENGLISH (3/3)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["5", "5"],
    ui_q2b: ["6", "6"],
    ui_q2c: ["1", "1"],
    ui_q3a: ["down", "down"],
    ui_q3b: ["left", "left"],
    ui_q3c: ["up", "up"],
    ui_algo_w: ["OPTIMISER", "OPTIMISE"],
    ui_algo_d: ["**Optimiser**, c'est arriver au **même** endroit avec **moins** de flèches.", "To **optimise** is to reach the **same** place with **fewer** arrows."],
    ui_algo_btn: ["Économiser le carburant", "Save the fuel"],
    ui_hub_h: ["LE RÉSERVOIR", "THE FUEL TANK"],
    ui_hub_note: ["Chaque défi réussi remplit le réservoir d'une goutte.", "Each challenge won adds one drop to the tank."],
    ui_lv1: ["Goutte 1", "Drop 1"],
    ui_lv2: ["Goutte 2", "Drop 2"],
    ui_lv3: ["Goutte 3", "Drop 3"],
    ui_d1_t: ["Défi 1 · Pas une de trop", "Challenge 1 · Not one too many"],
    ui_d1_s: ["Le moins de flèches possible", "As few arrows as possible"],
    ui_d2_t: ["Défi 2 · La flèche de trop", "Challenge 2 · The extra arrow"],
    ui_d2_s: ["Enlever la flèche inutile", "Remove the useless arrow"],
    ui_d3_t: ["Défi 3 · Le raccourci", "Challenge 3 · The shortcut"],
    ui_d3_s: ["Le plus court, avec une goutte", "The shortest, with a drop"],
    ui_done_btn: ["Le plein et c'est parti", "Fill up and go"],
    ui_d1_h: ["DÉFI 1 · PAS UNE DE TROP", "CHALLENGE 1 · NOT ONE TOO MANY"],
    ui_d2_h: ["DÉFI 2 · LA FLÈCHE DE TROP", "CHALLENGE 2 · THE EXTRA ARROW"],
    ui_d3_h: ["DÉFI 3 · LE RACCOURCI", "CHALLENGE 3 · THE SHORTCUT"],
    ui_s4_h: ["LE PLEIN ET C'EST PARTI", "FILL UP AND GO"],
    ui_b_q1: ["Devinette : le programme le plus court", "Riddle: the shortest program"],
    ui_b_q2: ["Maths : trois pas et deux pas", "Maths: three steps and two steps"],
    ui_b_q3: ["Anglais : up", "English: up"],
    ui_b_d1: ["Défi 1 : pas une de trop", "Challenge 1: not one too many"],
    ui_b_d2: ["Défi 2 : la flèche de trop", "Challenge 2: the extra arrow"],
    ui_b_d3: ["Défi 3 : le raccourci", "Challenge 3: the shortcut"],
    ui_b_trip: ["Le plein et c'est parti", "Fill up and go"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
PIX.goutte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="#120a2e" d="M7 1h2v2h1v2h1v2h1v2h1v4h-1v1h-1v1h-6v-1h-1v-1h-1v-4h1v-2h1v-2h1v-2h1z"/><path fill="#4fa8ff" d="M7 3h2v2h1v2h1v2h1v4h-1v1h-6v-1h-1v-4h1v-2h1v-2h1z"/><rect x="5" y="9" width="2" height="2" fill="#bfe3ff"/></svg>`;
const PLAN = `<svg viewBox="0 0 120 80" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="116" height="76" fill="#d9c08a" stroke="#120a2e" stroke-width="3"/>
  ${[0,1,2,3].map(i => `<rect x="${12 + i*12}" y="56" width="12" height="12" fill="#fff4d6" stroke="#ff5a4a" stroke-width="2"/>`).join('')}
  <circle cx="92" cy="26" r="14" fill="#3f8f4a" stroke="#120a2e" stroke-width="3"/><rect x="12" y="12" width="34" height="8" fill="#c8843a" stroke="#120a2e" stroke-width="2"/><rect x="72" y="58" width="34" height="8" fill="#c8843a" stroke="#120a2e" stroke-width="2"/></svg>`;
const JAUGE = lvl => `<svg viewBox="0 0 40 70" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="4" width="32" height="62" fill="#2a1f5c" stroke="#120a2e" stroke-width="4"/><rect x="9" y="${61 - lvl}" width="22" height="${lvl}" fill="${lvl < 15 ? '#ff5a4a' : '#4fa8ff'}"/></svg>`;
function reservoirSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="30" y="20" width="100" height="196" fill="#2a1f5c" stroke="#120a2e" stroke-width="4"/>
    <rect x="62" y="8" width="36" height="14" fill="#8a8aa8" stroke="#120a2e" stroke-width="3"/>
    ${[0,1,2].map(i => `<rect x="40" y="${150 - i*62}" width="80" height="56" fill="${done > i ? '#4fa8ff' : '#1a1440'}" stroke="#120a2e" stroke-width="2"/>
      <path d="M80 ${156 - i*62} l12 20 a12 12 0 1 1 -24 0 z" fill="${C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/>`).join('')}`);
}
const QB = {start:[0,1], goal:[4,1], rocks:[[2,1]], grass:true};
const COUR = ['#c9a66b', '#e0c48a'];
const CFG = {
  item: 'goutte', goalImg: 'fusee', compte: true,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground(...COUR));
        const f = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:62%;top:-30%;width:8%;transition:top 1.6s ease-out">`);
        await wait(100, my); f.style.top = '40%'; beep(300, 300, 'sawtooth');
        await wait(1700, my);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '28%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        put(`<div class="actor pop" style="left:4%;top:6%;width:22%">${PLAN}</div>`); beep(900, 80);
        await talk('s1_b', my);
      },
      async my => {
        const pr = document.querySelector('.layers .actor[alt="Le Professeur Pile Poil"]');
        const g = put(`<div class="actor pop" style="left:78%;top:12%;width:6%">${JAUGE(30)}</div>`);
        await wait(600, my); g.innerHTML = JAUGE(8); buzz(); pr && pr.classList.add('shake'); setTimeout(() => pr && pr.classList.remove('shake'), 400);
        put(`<div class="sbub big pop" style="left:70%;top:4%">!!!</div>`);
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        [[20,70],[48,78],[84,70]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.goutte}</span>`); beep(900 + i*150, 80); }, i*400));
        await talk('s3_a', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(ground(...COUR)); put(`<div class="actor" style="left:4%;top:6%;width:22%">${PLAN}</div>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:28%;top:22%;width:14%">`); put(`<img class="actor" src="${A.fusee}" alt="" style="left:62%;top:40%;width:8%">`); [[20,70],[48,78],[84,70]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:3.5%">${PIX.goutte}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => miniBoard(5, 3, Object.assign({path:['R','D','R','R','U','U','R','D']}, QB))},
      {id:'q1_ob', text:'ui_q1b', pic:() => miniBoard(5, 3, Object.assign({path:['R','U','R','R','D','R']}, QB))},
      {id:'q1_oc', text:'ui_q1c', pic:() => miniBoard(5, 3, Object.assign({path:['U','R','R','R','D','D','R','U']}, QB))}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">${arrowsRow(['R','R','R'], 34)}<b style="font-family:var(--f-pixel);color:var(--cream)">+</b>${arrowsRow(['R','R'], 34)}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('5')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('6')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('1')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:2, hints:['q3_ha', 'q3_hb', null], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center"><span class="card" style="width:64px;height:64px">${arrowSvg('U')}</span></div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('DOWN', 'var(--cyan)')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('LEFT', 'var(--cyan)')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('UP', 'var(--cyan)')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${['R','D','R','R','U','U','R','D'].map(d => `<span class="card err">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>→</b></div><div class="dp">${['R','U','R','R','D','R'].map(d => `<span class="card ok">${arrowSvg(d)}</span>`).join('')}</div>`,
  hub: {svg: reservoirSvg},
  defis: [
    {type:'free', pts:4, compte:true, puzzles:[
      {W:5, H:3, start:[0,2], goal:[4,0], rocks:[[2,2],[1,0]], maxp:6},
      {W:6, H:3, start:[0,0], goal:[5,2], rocks:[[2,1],[4,0],[1,2]], maxp:7},
      {W:6, H:4, start:[0,3], goal:[5,0], rocks:[[1,2],[3,1],[4,3]], maxp:8}]},
    {type:'wrong', pts:3, puzzles:[
      {W:5, H:3, start:[0,1], goal:[4,1], rocks:[[2,0],[2,2]], prog:['R','R','U','R','R'], extra:true},
      {W:6, H:3, start:[0,2], goal:[5,0], rocks:[[3,1],[1,0]], prog:['R','R','U','U','U','R','R','R'], extra:true},
      {W:6, H:4, start:[0,0], goal:[5,3], rocks:[[2,1],[4,2]], prog:['R','R','R','D','L','D','D','R','R'], extra:true}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,1]], rocks:[[1,1],[3,2],[4,0]], maxp:8},
      {W:7, H:4, start:[0,0], goal:[6,3], items:[[3,3]], rocks:[[1,1],[3,1],[5,2]], maxp:9}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[[4,4],[2,1]], rocks:[[3,2],[5,1],[1,3]], maxp:14, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],3], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
