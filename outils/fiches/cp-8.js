/* KeyQuest 8 CP · Le grand labyrinthe
   Programme : Séquences · Maze — maze complet : séquences longues, 2 changements de direction, 3 obstacles,
   items à collecter, boucle ×2, minimum d'instructions. Réinvestir toute la partie Séquences.
   Liens : maths (les nombres jusqu'à 30 sur la bande numérique), anglais (animals), monde (représenter l'espace : plan et maquette). */
({
  niveau: 'cp', n: 8, moteur: 'cp',
  titre: "Le grand labyrinthe",
  carte: {
    resume: ["Les savants ont répondu au Professeur : « Si les enfants de la Terre sont si malins, qu'ils traversent notre grand labyrinthe ! » Flèches, bloc ramasser, boucle et chemin le plus court : utilise tout ce que tu sais !",
             "The scientists answered the Professor: « If Earth children are so clever, let them cross our great maze! » Arrows, the pick-up block, the loop and the shortest path: use everything you know!"],
    objectif: "Réinvestir toute la partie Séquences dans un défi complet : long trajet, obstacles, items, boucle et minimum d'instructions.",
    notions: ["Un long programme avec plusieurs changements de direction", "Contourner trois obstacles", "Ramasser des items avec le bloc « ramasser »", "Raccourcir un programme avec la boucle « répète » (×2, ×3)", "Chercher le programme le plus court", "Le plan et la maquette : voir un lieu d'en haut ou en petit"],
    competences: ["Écrire un long trajet qui change plusieurs fois de direction", "Réparer une boucle, une flèche ou un bloc « ramasser » faux", "Compléter un long programme auquel il manque une carte", "Utiliser une ou deux boucles pour écrire un trajet avec peu de cartes", "Trouver un nombre manquant sur la bande numérique jusqu'à 30", "Dire « a cat, a dog, a bird »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Mes amis les savants m'ont répondu ! Écoutez leur message.", "Hello, Kompanions! My friends the scientists have answered me! Listen to their message."],
    s1_b: ["Ils disent : « Si les enfants de la Terre sont si malins, qu'ils traversent notre grand labyrinthe ! »", "They say: « If Earth children are so clever, let them cross our great maze! »"],
    s2_a: ["Ils m'ont envoyé une maquette du labyrinthe : c'est le labyrinthe en tout petit, qu'on peut toucher. Et voici le plan : le labyrinthe vu d'en haut.", "They sent me a model of the maze: it's the maze made very small, so we can touch it. And here's the map: the maze seen from above."],
    s2_b: ["Dans le labyrinthe, il y a des rochers, des clés d'or à ramasser, et de très longs chemins. Il faudra tout ce qu'on a appris : les flèches, le bloc ramasser, la boucle, et le chemin le plus court !", "In the maze, there are rocks, golden keys to pick up, and very long paths. We'll need everything we've learned: arrows, the pick-up block, the loop, and the shortest path!"],
    s3_a: ["Kompagnon, c'est le grand défi ! Montrons aux savants que les enfants de la Terre sont les plus malins de l'univers !", "Kompanion, this is the big challenge! Let's show the scientists that Earth children are the cleverest in the universe!"],
    // Les devinettes
    q1_q: ["Quel programme ramasse la clé, puis m'amène à la fusée ?", "Which program picks up the key, then takes me to the rocket?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A ramasse trop tôt : il n'y a pas de clé sur cette case ! Essaie encore.", "Program A picks up too early: there's no key on that square! Try again."],
    q1_hb: ["Le programme B répète trois fois à la fin : je dépasse la fusée, et je sors du labyrinthe ! Essaie encore.", "Program B repeats three times at the end: I go past the rocket, and out of the maze! Try again."],
    q1_good: ["Bravo ! Deux fois à droite, je ramasse la clé, encore deux fois à droite : la fusée !", "Well done! Right twice, I pick up the key, right twice again: the rocket!"],
    q2_q: ["Sur la bande des nombres du labyrinthe, il manque un nombre. Lequel ?", "On the maze's number line, one number is missing. Which one?"],
    q2_oa: ["Vingt-six ?", "Twenty-six?"],
    q2_ob: ["Vingt-neuf ?", "Twenty-nine?"],
    q2_oc: ["Soixante-deux ?", "Sixty-two?"],
    q2_hb: ["Non, vingt-neuf vient après vingt-huit. Regarde : vingt-cinq, puis… ?", "No, twenty-nine comes after twenty-eight. Look: twenty-five, then…?"],
    q2_hc: ["Attention, soixante-deux, c'est beaucoup trop grand ! Après vingt-cinq vient… ?", "Careful, sixty-two is far too big! After twenty-five comes…?"],
    q2_good: ["Exactement ! Vingt-cinq, vingt-six, vingt-sept. Il manquait vingt-six.", "Exactly! Twenty-five, twenty-six, twenty-seven. Twenty-six was missing."],
    q3_q: ["Dans le labyrinthe, j'ai croisé un chat. Comment dit-on « chat » en anglais ?", "In the maze, I met a cat. Which picture is a cat?"],
    q3_oa: ["A dog ?", "A dog?"],
    q3_ob: ["A cat ?", "A cat?"],
    q3_oc: ["A bird ?", "A bird?"],
    q3_ha: ["Non ! « A dog », c'est un chien. Essaie encore !", "No! That's a dog. Try again!"],
    q3_hc: ["Non ! « A bird », c'est un oiseau. Essaie encore !", "No! That's a bird. Try again!"],
    q3_good: ["Yes ! « A cat », c'est un chat. Répète avec moi : a cat, a dog, a bird !", "Yes! A cat. Say it with me: a cat, a dog, a bird!"],
    // Le mot du jour
    def_1: ["Un labyrinthe, c'est plein de chemins et d'obstacles. Pour en sortir, il faut un bon programme.", "A maze is full of paths and obstacles. To get out, you need a good program."],
    def_2: ["Rappelle-toi tout ce qu'on sait : les flèches pour avancer, le panier pour ramasser, et la boucle pour répéter.", "Remember everything we know: arrows to move, the basket to pick up, and the loop to repeat."],
    def_3: ["Et le meilleur programme, c'est le plus court ! Répète avec moi : avancer, ramasser, répéter… et le plus court !", "And the best program is the shortest! Say it with me: move, pick up, repeat… and the shortest!"],
    def_4: ["Allez, entrons dans le grand labyrinthe !", "Come on, let's go into the great maze!"],
    // Écran des défis
    hub_done: ["J'ai les trois clés d'or ! Appuie sur le bouton pour la traversée du grand labyrinthe.", "I have the three golden keys! Press the button to cross the great maze."],
    ok_1: ["Bravo ! Voilà la première clé d'or !", "Well done! Here's the first golden key!"],
    ok_2: ["Bravo ! Voilà la deuxième clé d'or !", "Well done! Here's the second golden key!"],
    ok_3: ["Bravo ! Voilà la troisième clé d'or !", "Well done! Here's the third golden key!"],
    p_next: ["Encore un ! Ramasse la clé, et trouve le programme le plus court.", "Another one! Pick up the key, and find the shortest program."],
    p_win: ["Pile poil ! Clé ramassée, avec très peu de cartes !", "Spot on! Key picked up, with very few cards!"],
    p_rock: ["Aïe ! Un rocher du labyrinthe ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A maze rock! I can't go over it. Change your program!"],
    p_out: ["Oups ! Je suis sorti du labyrinthe. As-tu répété trop de fois ?", "Oops! I went out of the maze. Did you repeat too many times?"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la fusée. Regarde où je suis, et change ton programme !", "Oops! I didn't reach the rocket. Look where I am, and change your program!"],
    p_forgot: ["Je suis à la fusée, mais je n'ai pas la clé ! As-tu mis le bloc ramasser sur sa case ?", "I'm at the rocket, but I don't have the key! Did you put the pick-up block on its square?"],
    p_nopick: ["Il n'y a pas de clé ici ! Mets le panier juste quand je suis sur la clé.", "There's no key here! Put the basket just when I'm on the key."],
    m_next: ["Encore un ! Quelle carte manque dans ce long programme ?", "Another one! Which card is missing from this long program?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas la bonne carte. Suis le programme avec ton doigt, et essaie une autre carte !", "That's not the right card. Follow the program with your finger, and try another card!"],
    w_next: ["Encore un ! Trouve le piège des savants : la carte fausse.", "Another one! Find the scientists' trap: the wrong card."],
    w_win: ["Pile poil ! Piège déjoué !", "Spot on! Trap beaten!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt, regarde où je m'arrête, puis essaie une autre réparation !", "Not quite. Follow the program with your finger, look where I stop, then try another fix!"],
    d1_intro: ["Défi numéro un ! Les savants ont caché un piège dans chaque programme : une carte est fausse.", "Challenge number one! The scientists hid a trap in each program: one card is wrong."],
    d1_rule: ["Ce peut être une flèche, le panier, ou le nombre d'une boucle. Touche la carte fausse, puis répare-la.", "It can be an arrow, the basket, or a loop's number. Tap the wrong card, then fix it."],
    d1_end: ["Bravo ! Aucun piège ne te résiste !", "Well done! No trap can beat you!"],
    d2_intro: ["Défi numéro deux ! Ces programmes sont très longs, et il manque une carte.", "Challenge number two! These programs are very long, and one card is missing."],
    d2_rule: ["Suis le programme avec ton doigt, carte par carte. Une flèche, ou le panier ?", "Follow the program with your finger, card by card. An arrow, or the basket?"],
    d2_end: ["Génial ! Même les très longs programmes ne te font pas peur !", "Great! Even very long programs don't scare you!"],
    d3_intro: ["Dernier défi ! Ramasse la clé, et va à la fusée avec le moins de cartes possible.", "Last challenge! Pick up the key, and go to the rocket with as few cards as possible."],
    d3_rule: ["Tu as juste assez de cartes : il faut des boucles ! Regarde bien le compteur.", "You have just enough cards: you need loops! Watch the counter carefully."],
    d3_end: ["Bravo ! Tu as trouvé les programmes les plus malins !", "Well done! You found the smartest programs!"],
    t_1: ["Voici le grand labyrinthe ! Ramasse les deux clés cachées dans le labyrinthe, puis va à la fusée.", "Here's the great maze! Pick up the two keys hidden in the maze, then go to the rocket."],
    t_code: ["Tu n'as pas assez de cartes pour tout écrire : utilise des boucles, et le bloc ramasser ! Puis appuie sur le bouton Go.", "You don't have enough cards to write everything: use loops, and the pick-up block! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher du labyrinthe ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A maze rock! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti du labyrinthe. Vérifie tes boucles, et change ton programme !", "Oops! I went out of the maze. Check your loops, and change your program!"],
    t_miss: ["Je ne suis pas arrivé à la fusée. Regarde où je suis, et change ton programme !", "I didn't reach the rocket. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la fusée, mais il manque une clé ! As-tu mis deux blocs ramasser ?", "I'm at the rocket, but a key is missing! Did you add two pick-up blocks?"],
    t_nopick: ["Il n'y a pas de clé ici ! Mets le bloc ramasser juste quand je suis sur la clé.", "There's no key here! Put the pick-up block just when I'm on the key."],
    t_win: ["Pile poil ! Nous avons traversé le grand labyrinthe !", "Spot on! We crossed the great maze!"],
    t_final: ["Bravo, Kompagnon ! Les savants n'en reviennent pas : les enfants de la Terre sont vraiment les plus malins de l'univers !", "Well done, Kompanion! The scientists can't believe it: Earth children really are the cleverest in the universe!"],
    end_p: ["Bravo, Kompagnon ! Flèches, bloc ramasser, boucle et chemin le plus court : tu sais tout utiliser ensemble !", "Well done, Kompanion! Arrows, the pick-up block, the loop and the shortest path: you can use them all together!"],
    // Écrans
    ui_title: ["Le grand\nlabyrinthe", "The great\nmaze"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/3)", "THE RIDDLE (1/3)"],
    ui_q_h2: ["LES MATHS (2/3)", "MATHS (2/3)"],
    ui_q_h3: ["L'ANGLAIS (3/3)", "ENGLISH (3/3)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["26", "26"],
    ui_q2b: ["29", "29"],
    ui_q2c: ["62", "62"],
    ui_q3a: ["a dog", "a dog"],
    ui_q3b: ["a cat", "a cat"],
    ui_q3c: ["a bird", "a bird"],
    ui_pick: ["Quelle carte manque ?", "Which card is missing?"],
    ui_algo_w: ["LABYRINTHE", "MAZE"],
    ui_algo_d: ["Dans un **labyrinthe**, j'utilise tout : les **flèches**, le bloc **ramasser**, la **boucle**, et le chemin le **plus court**.", "In a **maze**, I use everything: **arrows**, the **pick-up** block, the **loop**, and the **shortest** path."],
    ui_algo_btn: ["Entrer dans le labyrinthe", "Enter the maze"],
    ui_hub_h: ["LE PLAN DU LABYRINTHE", "THE MAZE MAP"],
    ui_hub_note: ["Chaque défi réussi rapporte une clé d'or.", "Each challenge won gives you a golden key."],
    ui_lv1: ["Clé 1", "Key 1"],
    ui_lv2: ["Clé 2", "Key 2"],
    ui_lv3: ["Clé 3", "Key 3"],
    ui_d1_t: ["Défi 1 · Les pièges", "Challenge 1 · The traps"],
    ui_d1_s: ["Trouver la carte fausse", "Find the wrong card"],
    ui_d2_t: ["Défi 2 · Le long couloir", "Challenge 2 · The long corridor"],
    ui_d2_s: ["Un très long programme à compléter", "A very long program to complete"],
    ui_d3_t: ["Défi 3 · Le plus malin", "Challenge 3 · The smartest"],
    ui_d3_s: ["Le moins de cartes possible", "As few cards as possible"],
    ui_done_btn: ["La grande traversée", "The great crossing"],
    ui_d1_h: ["DÉFI 1 · LES PIÈGES", "CHALLENGE 1 · THE TRAPS"],
    ui_d2_h: ["DÉFI 2 · LE LONG COULOIR", "CHALLENGE 2 · THE LONG CORRIDOR"],
    ui_d3_h: ["DÉFI 3 · LE PLUS MALIN", "CHALLENGE 3 · THE SMARTEST"],
    ui_s4_h: ["LA GRANDE TRAVERSÉE", "THE GREAT CROSSING"],
    ui_b_q1: ["Devinette : la clé et la boucle", "Riddle: the key and the loop"],
    ui_b_q2: ["Maths : la bande des nombres", "Maths: the number line"],
    ui_b_q3: ["Anglais : a cat", "English: a cat"],
    ui_b_d1: ["Défi 1 : les pièges", "Challenge 1: the traps"],
    ui_b_d2: ["Défi 2 : le long couloir", "Challenge 2: the long corridor"],
    ui_b_d3: ["Défi 3 : le plus malin", "Challenge 3: the smartest"],
    ui_b_trip: ["La grande traversée", "The great crossing"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
PIX.cle = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="5" width="7" height="7" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="3" y="7" width="3" height="3" fill="#120a2e"/><rect x="8" y="7" width="7" height="3" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="11" y="10" width="2" height="3" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="14" y="10" width="1" height="2" fill="#120a2e"/></svg>`;
const ANIMAL = {
  dog: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="3" width="8" height="9" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><rect x="1" y="3" width="3" height="7" fill="#8a5420" stroke="#120a2e" stroke-width="1"/><rect x="12" y="3" width="3" height="7" fill="#8a5420" stroke="#120a2e" stroke-width="1"/><rect x="6" y="6" width="1" height="1" fill="#120a2e"/><rect x="9" y="6" width="1" height="1" fill="#120a2e"/><rect x="6" y="9" width="4" height="2" fill="#fff4d6"/><rect x="7" y="9" width="2" height="1" fill="#120a2e"/><rect x="7" y="11" width="2" height="2" fill="#ff5a8a"/></svg>`,
  cat: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 2h2v2h6v-2h2v11h-10z" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="5" y="7" width="2" height="2" fill="#5fd35a"/><rect x="9" y="7" width="2" height="2" fill="#5fd35a"/><rect x="7" y="10" width="2" height="1" fill="#ff5a8a"/><path d="M1 10h4M1 12h4M11 10h4M11 12h4" stroke="#120a2e" stroke-width="0.6"/></svg>`,
  bird: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="5" width="9" height="7" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="9" y="3" width="5" height="5" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="14" y="5" width="2" height="1" fill="#ffd23f"/><rect x="11" y="4" width="1" height="1" fill="#120a2e"/><rect x="4" y="7" width="5" height="3" fill="#2a6fd0"/><rect x="5" y="12" width="1" height="3" fill="#c8843a"/><rect x="8" y="12" width="1" height="3" fill="#c8843a"/></svg>`,
};
/* petit programme de devinette, avec le panier et la boucle */
const miniCard = n => n === 'P' ? `<span class="card"><span class="pk" style="width:20px">${PICK_ICON}</span></span>`
  : typeof n === 'object' ? `<span class="loopgrp" style="padding:2px;gap:2px"><span class="card loop" style="width:auto!important;padding:0 3px">${LOOP_ICON}<b class="lx" style="font-size:9px;padding:1px 2px">×${n.rep}</b></span>${n.body.map(miniCard).join('')}</span>`
  : `<span class="card">${arrowSvg(n)}</span>`;
const flatMoves = list => list.flatMap(n => typeof n === 'object' ? Array(n.rep).fill(n.body).flat() : [n]).filter(d => d !== 'P');
const quizBoard = (o, prog) => `<span class="mbx">${miniBoard(5, 3, Object.assign({path:flatMoves(prog), noProg:true, grass:true, item:'cle'}, o))}<span class="mprog"><span class="card start">GO</span>${prog.map(miniCard).join('')}</span></span>`;
const QB = {start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[1,0],[3,2]]};
const MARS = ['#b4472a', '#d9643a'];
const MAQUETTE = `<svg viewBox="0 0 80 50" shape-rendering="crispEdges" aria-hidden="true"><path d="M10 20 L40 6 L74 20 L44 38 Z" fill="#d9c08a" stroke="#120a2e" stroke-width="2"/><path d="M10 20 V28 L44 46 V38 Z" fill="#a8885a" stroke="#120a2e" stroke-width="2"/><path d="M44 38 V46 L74 28 V20 Z" fill="#8f6e44" stroke="#120a2e" stroke-width="2"/><path d="M24 18 L40 26 M40 12 L56 20 M50 28 L62 22" stroke="#8f3520" stroke-width="3"/></svg>`;
const PLANLAB = `<svg viewBox="0 0 70 50" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="66" height="46" fill="#fff4d6" stroke="#120a2e" stroke-width="3"/><path d="M14 2 V30 M28 18 V48 M42 2 V30 M56 18 V48" stroke="#8f3520" stroke-width="4"/><rect x="5" y="39" width="6" height="6" fill="#4fa8ff"/><rect x="60" y="5" width="6" height="6" fill="#ffd23f"/></svg>`;
function planSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#fff4d6" stroke="#120a2e" stroke-width="4"/>
    <path d="M40 12 V150 M80 80 V218 M120 12 V150" stroke="#8f3520" stroke-width="10"/>
    ${[[25,190],[100,40],[140,190]].map(([x,y], i) => `<g transform="translate(${x - 14},${y - 10})"><rect x="0" y="4" width="12" height="12" fill="${C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/><rect x="12" y="8" width="16" height="5" fill="${C(i)}" stroke="#120a2e" stroke-width="2"/></g>`).join('')}
    ${done >= 3 ? '<path d="M25 210 V30 H60 V200 H100 V30 H140 V200" stroke="#ffd23f" stroke-width="3" stroke-dasharray="7 5" fill="none"/>' : ''}`);
}
const CFG = {
  item: 'cle', goalImg: 'fusee', blocs: ['pick', 'loop'], repMax: 3,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground(...MARS));
        put(`<span class="actor" style="left:84%;top:10%;width:6%">${PIX.antenna}</span>`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '18%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        [0,1,2].forEach(i => setTimeout(() => beep(1200, 80, 'sine'), i*250));
        await talk('s1_a', my);
        put(`<div class="actor pop" style="left:46%;top:8%;width:30%;background:#120a40;border:4px solid #7ff7ff;padding:1%"><img src="${A.savants}" alt="Les savants" style="width:100%;display:block"></div>`); jingle();
        await talk('s1_b', my);
      },
      async my => {
        clear('sky'); put(ground(...MARS));
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:30%;top:46%;width:28%">${MAQUETTE}</div>`); beep(600, 100);
        await wait(500, my);
        put(`<div class="actor pop" style="left:66%;top:12%;width:26%">${PLANLAB}</div>`); beep(800, 100);
        await talk('s2_a', my);
        [[36,40],[52,36],[78,8]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.cle}</span>`); beep(900 + i*150, 80); }, i*400));
        await talk('s2_b', my);
      },
      async my => {
        await talk('s3_a', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(ground(...MARS)); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:22%;width:14%">`); put(`<div class="actor" style="left:30%;top:46%;width:28%">${MAQUETTE}</div>`); put(`<div class="actor" style="left:66%;top:12%;width:26%">${PLANLAB}</div>`); [[36,40],[52,36],[78,8]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:3.5%">${PIX.cle}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => quizBoard(QB, ['R','P',{rep:3, body:['R']}])},
      {id:'q1_ob', text:'ui_q1b', pic:() => quizBoard(QB, [{rep:2, body:['R']},'P',{rep:3, body:['R']}])},
      {id:'q1_oc', text:'ui_q1c', pic:() => quizBoard(QB, [{rep:2, body:['R']},'P',{rep:2, body:['R']}])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:0;flex-wrap:wrap">${['24','25','?','27','28'].map(t => `<span style="width:54px;height:44px;display:grid;place-items:center;border:3px solid var(--ink);background:${t === '?' ? 'var(--yellow)' : 'var(--cream)'};font-family:var(--f-pixel);font-size:16px;color:var(--ink)">${t}</span>`).join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('26')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('29')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('62')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => `<span style="width:56px;display:block">${ANIMAL.dog}</span>`}, {id:'q3_ob', text:'ui_q3b', pic:() => `<span style="width:56px;display:block">${ANIMAL.cat}</span>`}, {id:'q3_oc', text:'ui_q3c', pic:() => `<span style="width:56px;display:block">${ANIMAL.bird}</span>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span class="card">${arrowSvg('R')}</span><span class="card">${arrowSvg('U')}</span></div><div class="dp"><span class="card"><span class="pk" style="width:30px">${PICK_ICON}</span></span></div><div class="dp"><span class="loopgrp"><span class="card loop">${LOOP_ICON}<b class="lx">×2</b></span><span class="card">${arrowSvg('R')}</span></span></div>`,
  hub: {svg: planSvg},
  defis: [
    {type:'wrong', pts:4, puzzles:[
      {W:5, H:3, start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[2,0],[3,2]], prog:[{rep:3, body:['R']},'P',{rep:2, body:['R']}], nums:[1,2,3]},
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[3,1]], rocks:[[1,2],[4,3],[5,2]], prog:[{rep:2, body:['R']},{rep:2, body:['U']},'R','P',{rep:2, body:['R']},'D'], nums:[1,2,3]},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[2,0],[4,2]], rocks:[[1,1],[3,1],[5,1]], prog:[{rep:2, body:['R']},'R',{rep:2, body:['R']},{rep:2, body:['D']},'P','R','D'], nums:[1,2,3]}]},
    {type:'missing', pts:3, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,2],[4,0]], rocks:[[1,2],[3,1],[5,2]], prog:['R','R','U','P','U','U','R','R',null,'R']},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[3,0],[3,4]], rocks:[[1,1],[4,1],[2,3],[5,3]], prog:['R','R','R','P','D','D',null,'D','P','R','R','R']},
      {W:7, H:5, start:[6,4], goal:[0,0], items:[[4,2],[1,1]], rocks:[[5,3],[3,2],[2,2],[0,3]], prog:['U','U','L','L','P','U','L',null,'L','P','U','L']}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[3,3]], rocks:[[4,3],[4,2],[1,1]], maxp:7},
      {W:7, H:5, start:[0,4], goal:[6,0], items:[[3,1]], rocks:[[1,4],[2,3],[3,2]], maxp:7}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,4], items:[[2,0],[4,0]], rocks:[[1,3],[3,2],[5,3]], maxp:14, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],3], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
