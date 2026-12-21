/* KeyQuest 8 CE1 · Le labyrinthe d'Halloween
   Programme : Maze — un labyrinthe complet : boucle, virages, objets. Réinvestir séquences et boucle.
   Liens : maths (suites évolutives : 1, 2, 4, 7, 11…), anglais (Halloween), monde (les fêtes d'ici et d'ailleurs).
   Tour de France du Professeur : un château de la Loire, Chenonceau, Hugo le guide et la nuit d'Halloween dans le labyrinthe du jardin. */
({
  niveau: 'ce1', n: 8, moteur: 'cp',
  titre: "Le labyrinthe d'Halloween",
  carte: {
    resume: ["C'est la nuit d'Halloween au château de Chenonceau ! Hugo le guide a caché des citrouilles dans le labyrinthe du jardin. Flèches, carte ramasser et boucle : utilise tout ce que tu sais pour en sortir !",
             "It's Halloween night at the Château de Chenonceau! Hugo the guide has hidden pumpkins in the garden maze. Arrows, the pick-up card and the loop: use everything you know to get out!"],
    objectif: "Réinvestir les séquences, la carte ramasser et la boucle dans un labyrinthe complet.",
    notions: ["Un labyrinthe : des virages, des couloirs, des impasses", "La boucle pour les longs couloirs et les escaliers", "La carte ramasser pile sur l'objet", "Bug : une flèche, un ramassage ou un nombre de tours", "Une suite qui grandit : 1, 2, 4, 7, 11…", "Les fêtes d'ici et d'ailleurs"],
    competences: ["Écrire un long trajet avec des boucles et des virages", "Ramasser les objets au bon moment", "Réparer une flèche, une carte ramasser ou un nombre de tours", "Retrouver la carte qui manque dans un programme avec boucle", "Trouver le nombre suivant d'une suite (+1, +2, +3, +4…)", "Nommer des mots d'Halloween en anglais", "Citer une fête d'ailleurs"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me voici dans la vallée de la Loire, au château de Chenonceau. Il est construit au-dessus d'une rivière, le Cher !", "Hello, Kompanions! Here I am in the Loire Valley, at the Château de Chenonceau. It's built over a river, the Cher!", "", "Scène 1 · le château"],
    s1_b: ["Je vous présente Hugo. Il est guide : il fait visiter le château. Ce soir, c'est la nuit d'Halloween !", "Meet Hugo. He is a guide: he shows people around the castle. Tonight is Halloween night!", "", "Scène 1 · le guide"],
    s2_a: ["Dans le jardin, il y a un grand labyrinthe, avec des haies très hautes. Hugo y a caché des citrouilles pour les enfants.", "In the garden, there is a big maze, with very tall hedges. Hugo has hidden pumpkins in it for the children.", "", "Scène 2 · le labyrinthe"],
    s2_b: ["Mais il fait nuit, et il y a des virages partout ! Et les couloirs sont très longs. Hou hou, j'ai un peu peur…", "But it's dark, and there are turns everywhere! And the corridors are very long. Ooh, I'm a little scared…", "", "Scène 2 · la nuit"],
    s3_a: ["Pas de panique ! J'ai tout ce qu'il faut : les flèches pour les virages, la carte ramasser pour les citrouilles, et la boucle pour les longs couloirs.", "Don't panic! I have everything I need: arrows for the turns, the pick-up card for the pumpkins, and the loop for the long corridors.", "", "Scène 3 · tout ce qu'on sait"],
    s3_b: ["Kompagnon, aide-moi à ramasser les citrouilles et à sortir du labyrinthe !", "Kompanion, help me pick up the pumpkins and get out of the maze!", "", "Scène 3 · appel à l'aide"],
    // Les devinettes
    q1_q: ["Quel programme ramasse la citrouille, puis m'amène à la porte ?", "Which program picks up the pumpkin, then takes me to the gate?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_hb: ["Le programme B ramasse trop tôt : je ne suis pas encore sur la citrouille !", "Program B picks up too early: I'm not on the pumpkin yet!"],
    q1_hc: ["Le programme C passe sur la citrouille, mais il oublie la carte ramasser !", "Program C walks over the pumpkin, but it forgets the pick-up card!"],
    q1_good: ["Bravo ! Répète deux fois à droite, je ramasse, puis répète deux fois à droite. Me voilà à la porte !", "Well done! Repeat right twice, pick up, then repeat right twice. Here I am at the gate!"],
    q2_q: ["Regarde la suite des citrouilles : un, deux, quatre, sept, onze… Quel nombre vient après ?", "Look at the pumpkin numbers: one, two, four, seven, eleven… Which number comes next?"],
    q2_oa: ["Seize ?", "Sixteen?"],
    q2_ob: ["Quinze ?", "Fifteen?"],
    q2_oc: ["Douze ?", "Twelve?"],
    q2_hb: ["Presque ! Regarde les sauts : plus un, plus deux, plus trois, plus quatre… Et ensuite ?", "Nearly! Look at the jumps: plus one, plus two, plus three, plus four… And next?"],
    q2_hc: ["Non, les sauts grandissent à chaque fois : plus un, plus deux, plus trois, plus quatre… Et ensuite ?", "No, the jumps get bigger each time: plus one, plus two, plus three, plus four… And next?"],
    q2_good: ["Exactement ! Le saut grandit à chaque fois. Onze plus cinq, ça fait seize !", "Exactly! The jump gets bigger each time. Eleven plus five makes sixteen!"],
    q3_q: ["Comment dit-on citrouille en anglais ?", "Which word means the big orange vegetable of Halloween?"],
    q3_oa: ["Ghost ?", "Ghost?"],
    q3_ob: ["Pumpkin ?", "Pumpkin?"],
    q3_oc: ["Witch ?", "Witch?"],
    q3_ha: ["Non ! « Ghost », c'est le fantôme. Hou hou !", "No! A ghost goes ooh ooh!"],
    q3_hc: ["Non ! « Witch », c'est la sorcière, avec son balai !", "No! A witch flies on a broomstick!"],
    q3_good: ["Yes ! « Pumpkin », c'est la citrouille. Répète avec moi : pumpkin, ghost, witch. Trick or treat !", "Yes! Pumpkin. Say it with me: pumpkin, ghost, witch. Trick or treat!"],
    q4_q: ["Au Mexique, début novembre, on fête ses ancêtres avec des fleurs orange et des petits crânes en sucre. Comment s'appelle cette fête ?", "In Mexico, at the start of November, people remember their ancestors with orange flowers and little sugar skulls. What is this festival called?"],
    q4_oa: ["Le jour des Morts ?", "The Day of the Dead?"],
    q4_ob: ["Noël ?", "Christmas?"],
    q4_oc: ["Le carnaval ?", "Carnival?"],
    q4_hb: ["Non, Noël, c'est en décembre, avec le sapin. Celle-ci est début novembre !", "No, Christmas is in December, with the tree. This one is at the start of November!"],
    q4_hc: ["Non, le carnaval, c'est avec des costumes, à la fin de l'hiver. Celle-ci est début novembre !", "No, carnival is with costumes, at the end of winter. This one is at the start of November!"],
    q4_good: ["Bravo ! Au Mexique, c'est le jour des Morts. Halloween vient d'Irlande, et en France, on fête la Toussaint. Chaque pays a ses fêtes !", "Well done! In Mexico, it's the Day of the Dead. Halloween comes from Ireland, and in France, there's All Saints' Day. Every country has its festivals!"],
    // Le mot du jour
    def_1: ["Un labyrinthe, c'est un chemin plein de virages, de couloirs et d'impasses.", "A maze is a path full of turns, corridors and dead ends."],
    def_2: ["Pour en sortir, j'utilise tout : les flèches pour les virages, la boucle pour les longs couloirs, et la carte ramasser pour les citrouilles.", "To get out, I use everything: arrows for the turns, the loop for the long corridors, and the pick-up card for the pumpkins."],
    def_3: ["Répète avec moi : je regarde le chemin, je compte les cases, et j'écris mon programme !", "Say it with me: I look at the path, I count the squares, and I write my program!"],
    def_4: ["Allez, entrons dans le labyrinthe !", "Come on, let's go into the maze!"],
    // Écran des défis
    hub_done: ["Les trois citrouilles sont allumées ! Appuie sur le bouton pour la grande traversée du labyrinthe.", "The three pumpkins are lit! Press the button for the great crossing of the maze."],
    ok_1: ["Bravo ! La petite citrouille s'allume !", "Well done! The little pumpkin lights up!"],
    ok_2: ["Bravo ! La moyenne citrouille s'allume !", "Well done! The middle pumpkin lights up!"],
    ok_3: ["Bravo ! La grosse citrouille s'allume !", "Well done! The big pumpkin lights up!"],
    p_next: ["Encore un ! Ramasse les citrouilles, et pense à la boucle.", "Another one! Pick up the pumpkins, and remember the loop."],
    p_win: ["Pile poil ! Je suis sorti, avec les citrouilles !", "Spot on! I'm out, with the pumpkins!"],
    p_rock: ["Aïe ! Une haie ! Je ne peux pas passer à travers. Change ton programme !", "Ouch! A hedge! I can't go through it. Change your program!"],
    p_out: ["Oups ! Je suis sorti du jardin. As-tu répété trop de fois ?", "Oops! I went out of the garden. Did you repeat too many times?"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la porte. Regarde où je suis, et change tes cartes !", "Oops! I didn't reach the gate. Look where I am, and change your cards!"],
    p_forgot: ["Je suis à la porte, mais il manque une citrouille ! As-tu mis la carte ramasser pile dessus ?", "I'm at the gate, but a pumpkin is missing! Did you put the pick-up card right on it?"],
    p_nopick: ["Il n'y a pas de citrouille ici ! Mets la carte ramasser seulement quand je suis pile dessus.", "There's no pumpkin here! Use the pick-up card only when I'm right on it."],
    m_next: ["Encore un ! Quelle carte manque : une flèche, ou ramasser ?", "Another one! Which card is missing: an arrow, or pick up?"],
    m_win: ["Pile poil ! La carte est retrouvée !", "Spot on! The card is found!"],
    m_miss: ["Ce n'est pas la bonne carte. Suis le programme avec ton doigt, et regarde où je suis !", "That's not the right card. Follow the program with your finger, and look where I am!"],
    w_next: ["Encore un ! Trouve la carte fausse : une flèche, ramasser, ou le nombre de la boucle.", "Another one! Find the wrong card: an arrow, pick up, or the loop's number."],
    w_win: ["Pile poil ! Bug réparé !", "Spot on! Bug fixed!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt, et compte les cases !", "Not quite. Follow the program with your finger, and count the squares!"],
    d1_intro: ["Défi numéro un ! Ces programmes ont un bug. Ce peut être une flèche, la carte ramasser, ou le nombre d'une boucle.", "Challenge number one! These programs have a bug. It can be an arrow, the pick-up card, or a loop's number."],
    d1_rule: ["Touche la carte fausse, puis répare-la. Si c'est la boucle, choisis le bon nombre de tours.", "Tap the wrong card, then fix it. If it's the loop, choose the right number of turns."],
    d1_end: ["Bravo ! Aucun bug ne te fait peur !", "Well done! No bug can scare you!"],
    d2_intro: ["Défi numéro deux ! Dans ces programmes, une carte a disparu dans la nuit.", "Challenge number two! In these programs, a card has disappeared in the night."],
    d2_rule: ["Suis le programme avec ton doigt. Où suis-je quand la carte manque ? Touche la bonne carte.", "Follow the program with your finger. Where am I when the card is missing? Tap the right card."],
    d2_end: ["Génial ! Tu as retrouvé toutes les cartes !", "Great! You found all the cards!"],
    d3_intro: ["Dernier défi ! Cette fois, c'est toi qui écris tout le programme, avec très peu de cartes.", "Last challenge! This time, you write the whole program, with very few cards."],
    d3_rule: ["Tu as juste assez de cartes : il faut des boucles ! Regarde bien le compteur.", "You have just enough cards: you need loops! Watch the counter carefully."],
    d3_end: ["Bravo ! Tu es un vrai maître du labyrinthe !", "Well done! You're a real maze master!"],
    t_1: ["Voici le grand labyrinthe ! Il faut ramasser les trois dernières citrouilles, puis sortir par la porte.", "Here's the great maze! We must pick up the last three pumpkins, then go out through the gate."],
    t_code: ["Tu n'as pas assez de cartes pour tout écrire : utilise des boucles, et la carte ramasser ! Puis appuie sur le bouton Go.", "You don't have enough cards to write everything: use loops, and the pick-up card! Then press the Go button."],
    t_rock: ["Aïe ! Une haie ! Change ton programme !", "Ouch! A hedge! Change your program!"],
    t_out: ["Oups ! Je suis sorti du jardin. Vérifie tes boucles, et change ton programme !", "Oops! I went out of the garden. Check your loops, and change your program!"],
    t_miss: ["Je ne suis pas arrivé à la porte. Regarde où je suis, et change ton programme !", "I didn't reach the gate. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la porte, mais il manque une citrouille ! Mets bien la carte ramasser sur les trois citrouilles.", "I'm at the gate, but a pumpkin is missing! Put the pick-up card on all three pumpkins."],
    t_nopick: ["Il n'y a pas de citrouille ici ! Mets la carte ramasser juste quand je suis dessus.", "There's no pumpkin here! Use the pick-up card just when I'm on one."],
    t_win: ["Pile poil ! Nous sommes sortis du labyrinthe !", "Spot on! We're out of the maze!"],
    t_final: ["Toutes les citrouilles sont allumées, le château brille dans la nuit. Joyeux Halloween, Kompagnon ! Trick or treat !", "All the pumpkins are lit, and the castle shines in the night. Happy Halloween, Kompanion! Trick or treat!"],
    end_p: ["Bravo, Kompagnon ! Flèches, carte ramasser et boucle : tu sais tout utiliser ensemble !", "Well done, Kompanion! Arrows, the pick-up card and the loop: you can use them all together!"],
    // Écrans
    ui_title: ["Le labyrinthe\nd'Halloween", "The Halloween\nmaze"],
    ui_helpprof: ["Entrer dans le labyrinthe", "Enter the maze"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["LES FÊTES DU MONDE (4/4)", "FESTIVALS OF THE WORLD (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["16", "16"],
    ui_q2b: ["15", "15"],
    ui_q2c: ["12", "12"],
    ui_q3a: ["Ghost", "Ghost"],
    ui_q3b: ["Pumpkin", "Pumpkin"],
    ui_q3c: ["Witch", "Witch"],
    ui_q4a: ["Le jour des Morts", "The Day of the Dead"],
    ui_q4b: ["Noël", "Christmas"],
    ui_q4c: ["Le carnaval", "Carnival"],
    ui_algo_w: ["LABYRINTHE", "MAZE"],
    ui_algo_d: ["Dans un **labyrinthe**, j'utilise tout : les **flèches** pour les virages, la **boucle** pour les longs couloirs, et **ramasser** pour les objets.", "In a **maze**, I use everything: **arrows** for the turns, the **loop** for long corridors, and **pick up** for objects."],
    ui_algo_btn: ["Entrer dans le labyrinthe", "Enter the maze"],
    ui_hub_h: ["LES CITROUILLES", "THE PUMPKINS"],
    ui_hub_note: ["Chaque défi réussi allume une citrouille.", "Each challenge won lights up a pumpkin."],
    ui_lv1: ["La petite citrouille", "The little pumpkin"],
    ui_lv2: ["La moyenne citrouille", "The middle pumpkin"],
    ui_lv3: ["La grosse citrouille", "The big pumpkin"],
    ui_d1_t: ["Défi 1 · Les bugs de la nuit", "Challenge 1 · The night bugs"],
    ui_d1_s: ["Réparer la carte fausse", "Fix the wrong card"],
    ui_d2_t: ["Défi 2 · La carte disparue", "Challenge 2 · The lost card"],
    ui_d2_s: ["Retrouver la carte qui manque", "Find the missing card"],
    ui_d3_t: ["Défi 3 · Le maître du labyrinthe", "Challenge 3 · The maze master"],
    ui_d3_s: ["Le moins de cartes possible", "As few cards as possible"],
    ui_done_btn: ["La grande traversée", "The great crossing"],
    ui_d1_h: ["DÉFI 1 · LES BUGS DE LA NUIT", "CHALLENGE 1 · THE NIGHT BUGS"],
    ui_d2_h: ["DÉFI 2 · LA CARTE DISPARUE", "CHALLENGE 2 · THE LOST CARD"],
    ui_d3_h: ["DÉFI 3 · LE MAÎTRE DU LABYRINTHE", "CHALLENGE 3 · THE MAZE MASTER"],
    ui_s4_h: ["LA GRANDE TRAVERSÉE", "THE GREAT CROSSING"],
    ui_b_q1: ["Devinette : boucle et ramasser", "Riddle: loop and pick up"],
    ui_b_q2: ["Maths : la suite qui grandit", "Maths: the growing sequence"],
    ui_b_q3: ["Anglais : pumpkin", "English: pumpkin"],
    ui_b_q4: ["Les fêtes du monde", "Festivals of the world"],
    ui_b_d1: ["Défi 1 : les bugs de la nuit", "Challenge 1: the night bugs"],
    ui_b_d2: ["Défi 2 : la carte disparue", "Challenge 2: the lost card"],
    ui_b_d3: ["Défi 3 : le maître du labyrinthe", "Challenge 3: the maze master"],
    ui_b_trip: ["La grande traversée", "The great crossing"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:24px;color:${c}">${t}</span>`;
PIX.citrouille = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="7" y="1" width="2" height="3" fill="#3f9a3a" stroke="#120a2e" stroke-width="0.6"/><path d="M3 4h10v1h2v7h-2v2h-10v-2h-2v-7h2z" fill="#ff8a1a" stroke="#120a2e" stroke-width="1"/><path d="M6 5v8M10 5v8" stroke="#d95a00" stroke-width="1"/><rect x="4" y="7" width="2" height="2" fill="#ffd23f"/><rect x="10" y="7" width="2" height="2" fill="#ffd23f"/><rect x="5" y="10" width="6" height="1" fill="#ffd23f"/></svg>`;
PIX.grille = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 15V6Q8 0 14 6V15" fill="#2a1240" stroke="#120a2e" stroke-width="1.2"/><path d="M5 15V5M8 15V3M11 15V5" stroke="#ffd23f" stroke-width="1.2"/><rect x="2" y="9" width="12" height="1" fill="#ffd23f"/></svg>`;
// dans le labyrinthe, les obstacles sont des haies de buis
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="2" width="14" height="13" fill="#2f7a2a" stroke="#120a2e" stroke-width="1"/><path d="M3 4h2v2h-2zM8 3h2v2h-2zM11 7h2v2h-2zM4 9h2v2h-2zM8 11h2v2h-2z" fill="#5fd35a"/></svg>`;
/* petit programme de devinette, avec ramasser et la boucle */
const miniCard = n => n === 'P' ? `<span class="card"><span class="pk" style="width:20px">${PICK_ICON}</span></span>`
  : typeof n === 'object' ? `<span class="loopgrp" style="padding:2px;gap:2px"><span class="card loop" style="width:auto!important;padding:0 3px">${LOOP_ICON}<b class="lx" style="font-size:9px;padding:1px 2px">×${n.rep}</b></span>${n.body.map(miniCard).join('')}</span>`
  : `<span class="card">${arrowSvg(n)}</span>`;
const flatMoves = list => list.flatMap(n => typeof n === 'object' ? Array(n.rep).fill(n.body).flat() : [n]).filter(d => d !== 'P');
const quizBoard = (o, prog) => `<span class="mbx">${miniBoard(5, 3, Object.assign({path:flatMoves(prog), noProg:true, grass:true, item:'citrouille', goalPix:'grille'}, o))}<span class="mprog"><span class="card start">GO</span>${prog.map(miniCard).join('')}</span></span>`;
const QB = {start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[1,0],[3,0],[1,2],[3,2]]};
const NUIT = ['#1f4a2a', '#2f6a3a'];
const CHATEAU = `<svg viewBox="0 0 100 50" shape-rendering="crispEdges" aria-hidden="true"><rect x="10" y="18" width="80" height="20" fill="#cfc6ff" stroke="#120a2e" stroke-width="2"/><rect x="4" y="8" width="14" height="30" fill="#cfc6ff" stroke="#120a2e" stroke-width="2"/><path d="M2 8 L11 0 L20 8 Z" fill="#4a3a8a" stroke="#120a2e" stroke-width="2"/>${[24,40,56,72].map(x => `<rect x="${x}" y="38" width="10" height="8" fill="#120a40" stroke="#120a2e" stroke-width="2"/><rect x="${x}" y="22" width="6" height="8" fill="#ffd23f"/>`).join('')}<rect x="0" y="44" width="100" height="6" fill="#4fa8ff"/></svg>`;
const HAIES = `<svg viewBox="0 0 70 50" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="66" height="46" fill="#2f6a3a" stroke="#120a2e" stroke-width="3"/><path d="M14 2 V30 M28 18 V48 M42 2 V30 M56 18 V48" stroke="#5fd35a" stroke-width="6"/></svg>`;
function citrouillesSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#120a40" stroke="#120a2e" stroke-width="4"/>
    <circle cx="126" cy="44" r="18" fill="#fff4d6"/><circle cx="134" cy="38" r="16" fill="#120a40"/>
    ${[[42,190,18],[86,184,24],[132,176,32]].map(([x,y,r], i) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.8}" fill="${done > i ? '#ff8a1a' : 'none'}" stroke="${C(i)}" stroke-width="4" ${done > i ? '' : 'stroke-dasharray="5 4"'}/><rect x="${x-2}" y="${y - r*0.8 - 8}" width="4" height="8" fill="#3f9a3a"/>${done > i ? `<path d="M${x-r/2} ${y-4} l4 -5 l4 5 z M${x+r/2-8} ${y-4} l4 -5 l4 5 z" fill="#ffd23f"/><rect x="${x-r/2}" y="${y+4}" width="${r}" height="4" fill="#ffd23f"/>` : ''}`).join('')}`);
}
const CFG = {
  item: 'citrouille', goalPix: 'grille', blocs: ['pick', 'loop'], repMax: 5,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky night'); put(ground(...NUIT));
        put(`<div class="actor" style="left:46%;top:12%;width:44%">${CHATEAU}</div>`);
        put(`<img class="actor" src="${A.tete}" alt="Hugo" style="left:66%;top:60%;width:9%;filter:hue-rotate(220deg) drop-shadow(3px 3px 0 #120a2e)">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:46%;width:14%">`);
        await wait(100, my); p.style.left = '18%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        put(`<div class="actor pop" style="left:34%;top:52%;width:26%">${HAIES}</div>`); beep(600, 100);
        [[38,58],[48,66],[56,56]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:4%">${PIX.citrouille}</span>`); beep(900 + i*150, 80); }, i*400));
        await talk('s2_a', my);
        [0,1,2].forEach(i => setTimeout(() => beep(300 - i*40, 200, 'sine'), i*300));
        await talk('s2_b', my);
      },
      async my => {
        put(`<span class="actor pop" style="left:6%;top:4%;display:flex;gap:6px"><span class="card">${arrowSvg('R')}</span><span class="card" style="background:#ff9a3c">${PICK_ICON}</span><span class="loopgrp"><span class="card loop">${LOOP_ICON}<b class="lx">×4</b></span><span class="card">${arrowSvg('U')}</span></span></span>`); jingle();
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky night'); put(ground(...NUIT)); put(`<div class="actor" style="left:46%;top:12%;width:44%">${CHATEAU}</div>`); put(`<div class="actor" style="left:34%;top:52%;width:26%">${HAIES}</div>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:18%;top:46%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => quizBoard(QB, [{rep:2, body:['R']},'P',{rep:2, body:['R']}])},
      {id:'q1_ob', text:'ui_q1b', pic:() => quizBoard(QB, ['R','P',{rep:3, body:['R']}])},
      {id:'q1_oc', text:'ui_q1c', pic:() => quizBoard(QB, [{rep:2, body:['R']},{rep:2, body:['R']}])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:0;flex-wrap:wrap">${['1','2','4','7','11','?'].map(t => `<span style="width:50px;height:44px;display:grid;place-items:center;border:3px solid var(--ink);background:${t === '?' ? 'var(--yellow)' : '#ff8a1a'};font-family:var(--f-pixel);font-size:16px;color:var(--ink)">${t}</span>`).join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('16')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('15')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('12')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('👻')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('🎃')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('🧙')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      before:() => `<div class="row" style="justify-content:center">${big('🇲🇽 💀🌼')}</div>`,
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => big('💀🌼')}, {id:'q4_ob', text:'ui_q4b', pic:() => big('🎄')}, {id:'q4_oc', text:'ui_q4c', pic:() => big('🎭')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span class="card">${arrowSvg('R')}</span><span class="card">${arrowSvg('U')}</span></div><div class="dp"><span class="card" style="background:#ff9a3c">${PICK_ICON}</span></div><div class="dp"><span class="loopgrp"><span class="card loop">${LOOP_ICON}<b class="lx">×4</b></span><span class="card">${arrowSvg('R')}</span></span></div>`,
  hub: {svg: citrouillesSvg},
  defis: [
    {type:'wrong', pts:3, puzzles:[
      {W:6, H:3, start:[0,1], goal:[5,1], items:[[3,1]], rocks:[[1,0],[4,2]], prog:[{rep:2, body:['R']},'P',{rep:2, body:['R']}], nums:[2,3,4,5]},
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[0,1],[4,0]], rocks:[[1,3],[1,2],[2,1],[3,1],[5,1]], prog:[{rep:2, body:['U']},'U','U',{rep:4, body:['R']},'P','R'], nums:[2,3,4,5]},
      {W:7, H:5, start:[0,4], goal:[6,0], items:[[4,0]], rocks:[[1,4],[2,3],[3,2],[4,1],[5,1],[0,1],[1,0]], prog:[{rep:3, body:['U','R']},'P',{rep:2, body:['R']}], nums:[2,3,4,5]}]},
    {type:'missing', pts:2, puzzles:[
      {W:7, H:4, start:[0,3], goal:[6,0], items:[[3,3],[6,2]], rocks:[[1,2],[3,2],[4,1],[5,1],[5,0]], prog:[{rep:3, body:['R']},'P',{rep:3, body:['R']},null,'P',{rep:2, body:['U']}]},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[2,2],[5,4]], rocks:[[1,0],[0,2],[3,2],[1,4],[3,3],[6,3]], prog:[{rep:2, body:['D','R']},null,{rep:2, body:['D']},{rep:3, body:['R']},'P','R']},
      {W:8, H:6, start:[0,5], goal:[7,0], items:[[4,5],[7,2]], rocks:[[0,4],[1,4],[2,4],[3,4],[5,5],[4,3],[5,2],[6,1],[6,4],[7,3]], prog:[null,{rep:3, body:['R']},'P',{rep:3, body:['U','R']},'P',{rep:2, body:['U']}]}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:7, H:5, start:[0,4], goal:[6,0], items:[[4,4]], rocks:[[0,3],[1,3],[2,3],[3,3],[5,4],[5,3],[5,2],[3,1],[2,1]], maxp:7},
      {W:8, H:6, start:[0,0], goal:[7,5], items:[[0,4],[5,4]], rocks:[[1,0],[1,1],[1,2],[1,3],[0,5],[1,5],[3,3],[4,3],[6,3],[7,3],[3,5]], maxp:9}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,5], items:[[0,0],[4,0],[7,3]], rocks:[[1,5],[1,4],[1,3],[1,2],[1,1],[2,1],[3,1],[4,2],[5,3],[6,4],[6,5],[5,0],[6,0],[7,0],[6,1],[7,1],[7,2]], maxp:15},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
