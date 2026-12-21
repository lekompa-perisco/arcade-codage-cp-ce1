/* KeyQuest 7 CE1 · Répète 4 fois !
   Programme : Boucle — la boucle « répète » remplace une suite d'instructions identiques.
   Liens : maths (multiplier, c'est répéter une addition : 4 × 3), anglais (Happy Families), monde (la famille : l'arbre généalogique).
   Tour de France du Professeur : Colmar en Alsace, Joseph l'horloger prépare une grande fête de famille. */
({
  niveau: 'ce1', n: 7, moteur: 'cp',
  titre: "Répète 4 fois !",
  carte: {
    resume: ["En Alsace, Joseph l'horloger prépare une grande fête de famille. Aide le Professeur à porter les invitations dans les longues rues de Colmar, avec une nouvelle carte magique : la boucle « répète » !",
             "In Alsace, Joseph the clockmaker is planning a big family party. Help the Professor deliver the invitations along the long streets of Colmar, with a new magic card: the repeat loop!"],
    objectif: "Utiliser la boucle « répète » pour remplacer une suite d'instructions identiques.",
    notions: ["La boucle « répète » : répéter une ou deux cartes plusieurs fois", "Le nombre de tours de la boucle (jusqu'à 5)", "Une boucle écrit le même trajet avec moins de cartes", "Bug : trop ou pas assez de tours", "Multiplier, c'est répéter une addition : 4 × 3 = 3 + 3 + 3 + 3", "La famille et l'arbre généalogique"],
    competences: ["Repérer des cartes qui se répètent dans un trajet", "Écrire une boucle avec le bon nombre de tours", "Réparer une boucle qui fait trop ou pas assez de tours", "Écrire un escalier avec une boucle de deux cartes", "Calculer 4 × 3 en répétant une addition", "Nommer les membres de la famille en anglais", "Lire un arbre généalogique simple"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me voici à Colmar, en Alsace, dans l'est de la France. Regardez ces jolies maisons à colombages, avec des fleurs à tous les balcons !", "Hello, Kompanions! Here I am in Colmar, in Alsace, in the east of France. Look at these pretty half-timbered houses, with flowers on every balcony!", "", "Scène 1 · l'Alsace"],
    s1_b: ["Je vous présente Joseph. Il est horloger : il répare les horloges. Écoutez : tic tac, tic tac, tic tac… Toujours le même bruit, qui se répète !", "Meet Joseph. He is a clockmaker: he fixes clocks. Listen: tick tock, tick tock, tick tock… Always the same sound, again and again!", "", "Scène 1 · l'horloger"],
    s2_a: ["Dimanche, Joseph fait une grande fête de famille. Il invite ses enfants, ses petits-enfants, ses frères et ses sœurs. Toute la famille !", "On Sunday, Joseph is having a big family party. He is inviting his children, his grandchildren, his brothers and his sisters. The whole family!", "", "Scène 2 · la fête de famille"],
    s2_b: ["Je dois porter les invitations. Mais les rues sont longues : à droite, à droite, à droite, à droite… Ça fait beaucoup de cartes !", "I must deliver the invitations. But the streets are long: right, right, right, right… That's a lot of cards!", "", "Scène 2 · les longues rues"],
    s3_a: ["Heureusement, j'ai une carte magique : la boucle répète. Répète quatre fois, à droite : je fais quatre pas avec seulement deux cartes !", "Luckily, I have a magic card: the repeat loop. Repeat four times, right: I take four steps with only two cards!", "", "Scène 3 · la boucle"],
    s3_b: ["Kompagnon, aide-moi à porter les invitations, avec la boucle !", "Kompanion, help me deliver the invitations, with the loop!", "", "Scène 3 · appel à l'aide"],
    // Les devinettes
    q1_q: ["Regarde ce programme : répète quatre fois, à droite. Combien de pas je fais ?", "Look at this program: repeat four times, right. How many steps do I take?"],
    q1_oa: ["Quatre pas ?", "Four steps?"],
    q1_ob: ["Un pas ?", "One step?"],
    q1_oc: ["Deux pas ?", "Two steps?"],
    q1_hb: ["Non ! La boucle répète la flèche. Regarde le nombre sur la boucle !", "No! The loop repeats the arrow. Look at the number on the loop!"],
    q1_hc: ["Il y a deux cartes, mais la boucle répète la flèche. Regarde le nombre sur la boucle !", "There are two cards, but the loop repeats the arrow. Look at the number on the loop!"],
    q1_good: ["Bravo ! Répète quatre fois, à droite : un, deux, trois, quatre pas. La boucle travaille pour moi !", "Well done! Repeat four times, right: one, two, three, four steps. The loop does the work for me!"],
    q2_q: ["Joseph donne trois petits gâteaux à chacun de ses quatre petits-enfants. Combien de gâteaux en tout ?", "Joseph gives three little biscuits to each of his four grandchildren. How many biscuits altogether?"],
    q2_oa: ["Douze gâteaux ?", "Twelve biscuits?"],
    q2_ob: ["Sept gâteaux ?", "Seven biscuits?"],
    q2_oc: ["Neuf gâteaux ?", "Nine biscuits?"],
    q2_hb: ["Sept, c'est quatre plus trois. Mais chaque enfant a trois gâteaux : trois, plus trois, plus trois, plus trois !", "Seven is four plus three. But each child has three biscuits: three, plus three, plus three, plus three!"],
    q2_hc: ["Neuf, c'est pour trois enfants seulement. Et le quatrième petit-enfant ?", "Nine is for only three children. And the fourth grandchild?"],
    q2_good: ["Exactement ! Trois, six, neuf, douze. Répète quatre fois trois, c'est quatre fois trois : douze !", "Exactly! Three, six, nine, twelve. Repeat three four times: four times three is twelve!"],
    q3_q: ["On joue au jeu des sept familles en anglais : Happy Families ! Je demande la grand-mère. Quel mot je dis ?", "Let's play Happy Families! I'm asking for the grandmother. Which word do I say?"],
    q3_oa: ["Brother ?", "Brother?"],
    q3_ob: ["Grandmother ?", "Grandmother?"],
    q3_oc: ["Baby ?", "Baby?"],
    q3_ha: ["Non ! « Brother », c'est le frère. Essaie encore !", "No! A brother is a boy in your family. Try again!"],
    q3_hc: ["Non ! « Baby », c'est le bébé. Essaie encore !", "No! A baby is a very little child. Try again!"],
    q3_good: ["Yes ! « Grandmother », c'est la grand-mère. Répète avec moi : mother, father, grandmother, grandfather !", "Yes! Grandmother. Say it with me: mother, father, grandmother, grandfather!"],
    q4_q: ["Regarde l'arbre de la famille. Le papa de ma maman, c'est mon…", "Look at the family tree. My mum's dad is my…"],
    q4_oa: ["Grand-père ?", "Grandfather?"],
    q4_ob: ["Frère ?", "Brother?"],
    q4_oc: ["Oncle ?", "Uncle?"],
    q4_hb: ["Non, mon frère a les mêmes parents que moi. Le papa de ma maman est plus haut dans l'arbre !", "No, my brother has the same parents as me. My mum's dad is higher up in the tree!"],
    q4_hc: ["Non, mon oncle, c'est le frère de ma maman. Monte encore d'une branche dans l'arbre !", "No, my uncle is my mum's brother. Go up one more branch in the tree!"],
    q4_good: ["Bravo ! Le papa de ma maman, c'est mon grand-père. Dans l'arbre, les grands-parents sont tout en haut !", "Well done! My mum's dad is my grandfather. In the tree, the grandparents are at the very top!"],
    // Le mot du jour
    def_1: ["Quand la même carte revient plusieurs fois, je peux utiliser une boucle.", "When the same card comes back several times, I can use a loop."],
    def_2: ["Au lieu d'écrire quatre fois à droite, j'écris : répète quatre fois, à droite. Deux cartes au lieu de quatre !", "Instead of writing right four times, I write: repeat four times, right. Two cards instead of four!"],
    def_3: ["Pour faire une boucle, appuie sur Répète, mets les cartes dedans, puis appuie sur Fin de boucle. Touche le nombre pour le changer.", "To make a loop, press Repeat, put the cards inside, then press End loop. Tap the number to change it."],
    def_4: ["Répète avec moi : une boucle, ça répète ! Allez, portons les invitations !", "Say it with me: a loop repeats! Come on, let's deliver the invitations!"],
    // Écran des défis
    hub_done: ["Toute la famille est invitée ! Appuie sur le bouton pour la grande fête.", "The whole family is invited! Press the button for the big party."],
    ok_1: ["Bravo ! Les grands-parents sont invités !", "Well done! The grandparents are invited!"],
    ok_2: ["Bravo ! Les parents sont invités !", "Well done! The parents are invited!"],
    ok_3: ["Bravo ! Les enfants sont invités !", "Well done! The children are invited!"],
    p_next: ["Encore une rue ! Pense à la boucle.", "Another street! Remember the loop."],
    p_win: ["Pile poil ! La boucle m'a amené à la maison !", "Spot on! The loop took me to the house!"],
    p_rock: ["Attention ! Un pot de fleurs ! Je ne peux pas passer dessus. Change ton programme !", "Careful! A flowerpot! I can't walk over it. Change your program!"],
    p_out: ["Oups ! Je suis sorti de la rue. As-tu répété trop de fois ?", "Oops! I went off the street. Did you repeat too many times?"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la maison. Compte les cases : combien de fois faut-il répéter ?", "Oops! I didn't reach the house. Count the squares: how many times must we repeat?"],
    p_forgot: ["Je suis à la maison, mais j'ai oublié une invitation en chemin !", "I'm at the house, but I forgot an invitation on the way!"],
    m_next: ["Encore un ! Quelle carte manque ?", "Another one! Which card is missing?"],
    m_win: ["Pile poil ! La carte est retrouvée !", "Spot on! The card is found!"],
    m_miss: ["Ce n'est pas la bonne carte. Suis le programme avec ton doigt, et essaie encore !", "That's not the right card. Follow the program with your finger, and try again!"],
    w_next: ["Encore un ! Trouve la carte fausse : une flèche, ou le nombre de la boucle.", "Another one! Find the wrong card: an arrow, or the loop's number."],
    w_win: ["Pile poil ! La boucle est réparée !", "Spot on! The loop is fixed!"],
    w_miss: ["Ce n'est pas encore ça. Compte les cases avec ton doigt : combien de tours faut-il ?", "Not quite. Count the squares with your finger: how many turns do we need?"],
    d1_intro: ["Défi numéro un ! Ces rues sont longues, et tu n'as pas assez de cartes pour tout écrire.", "Challenge number one! These streets are long, and you don't have enough cards to write everything."],
    d1_rule: ["Utilise la boucle ! Appuie sur Répète, mets ta flèche dedans, puis appuie sur Fin de boucle. Change le nombre de tours.", "Use the loop! Press Repeat, put your arrow inside, then press End loop. Change the number of turns."],
    d1_end: ["Bravo ! Tu sais écrire une boucle !", "Well done! You can write a loop!"],
    d2_intro: ["Défi numéro deux ! Ces boucles ont un bug : trop de tours, pas assez de tours, ou une flèche fausse.", "Challenge number two! These loops have a bug: too many turns, not enough turns, or a wrong arrow."],
    d2_rule: ["Touche la carte fausse. Si c'est la boucle, choisis le bon nombre de tours. Sinon, choisis la bonne flèche.", "Tap the wrong card. If it's the loop, choose the right number of turns. If not, choose the right arrow."],
    d2_end: ["Génial ! Plus aucun bug dans les boucles !", "Great! No more bugs in the loops!"],
    d3_intro: ["Dernier défi ! Des escaliers dans les vieilles rues. En haut, à droite, en haut, à droite…", "Last challenge! Stairs in the old streets. Up, right, up, right…"],
    d3_rule: ["Mets deux flèches dans la boucle, et répète ! Regarde bien le compteur de cartes.", "Put two arrows in the loop, and repeat! Watch the card counter carefully."],
    d3_end: ["Bravo ! Une boucle avec deux cartes, c'est très malin !", "Well done! A loop with two cards is very clever!"],
    t_1: ["Pour la grande fête, il faut ramasser les deux dernières invitations, puis aller jusqu'à la maison de Joseph. Il y a de longues rues et un escalier !", "For the big party, we must collect the last two invitations, then go to Joseph's house. There are long streets and a staircase!"],
    t_code: ["Tu n'as pas assez de cartes pour tout écrire : utilise des boucles ! Puis appuie sur le bouton Go.", "You don't have enough cards to write everything: use loops! Then press the Go button."],
    t_rock: ["Attention ! Un pot de fleurs ! Change ton programme !", "Careful! A flowerpot! Change your program!"],
    t_out: ["Oups ! Je suis sorti de la rue. Vérifie le nombre de tours de tes boucles !", "Oops! I went off the street. Check the number of turns in your loops!"],
    t_miss: ["Je ne suis pas arrivé chez Joseph. Compte les cases, et change tes boucles !", "I didn't reach Joseph's house. Count the squares, and change your loops!"],
    t_forgot: ["Je suis chez Joseph, mais il manque une invitation !", "I'm at Joseph's house, but an invitation is missing!"],
    t_win: ["Pile poil ! Toute la famille est invitée !", "Spot on! The whole family is invited!"],
    t_final: ["Dimanche, toute la famille sera là : les grands-parents, les parents et les enfants. Joseph est si content ! Merci, Kompagnon !", "On Sunday, the whole family will be there: the grandparents, the parents and the children. Joseph is so happy! Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais utiliser la boucle répète pour écrire un trajet avec moins de cartes !", "Well done, Kompanion! You can use the repeat loop to write a path with fewer cards!"],
    // Écrans
    ui_title: ["Répète\n4 fois !", "Repeat\n4 times!"],
    ui_helpprof: ["Porter les invitations", "Deliver the invitations"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["LA FAMILLE (4/4)", "THE FAMILY (4/4)"],
    ui_q1a: ["4 pas", "4 steps"],
    ui_q1b: ["1 pas", "1 step"],
    ui_q1c: ["2 pas", "2 steps"],
    ui_q2a: ["12", "12"],
    ui_q2b: ["7", "7"],
    ui_q2c: ["9", "9"],
    ui_q3a: ["Brother", "Brother"],
    ui_q3b: ["Grandmother", "Grandmother"],
    ui_q3c: ["Baby", "Baby"],
    ui_q4a: ["Grand-père", "Grandfather"],
    ui_q4b: ["Frère", "Brother"],
    ui_q4c: ["Oncle", "Uncle"],
    ui_algo_w: ["BOUCLE", "LOOP"],
    ui_algo_d: ["Une **boucle** **répète** des cartes plusieurs fois. Répète **4 fois** « à droite » : **4 pas** avec seulement **2 cartes** !", "A **loop** **repeats** cards several times. Repeat « right » **4 times**: **4 steps** with only **2 cards**!"],
    ui_algo_btn: ["Porter les invitations", "Deliver the invitations"],
    ui_hub_h: ["L'ARBRE DE LA FAMILLE", "THE FAMILY TREE"],
    ui_hub_note: ["Chaque défi réussi invite une branche de la famille.", "Each challenge won invites one branch of the family."],
    ui_lv1: ["Les grands-parents", "Grandparents"],
    ui_lv2: ["Les parents", "Parents"],
    ui_lv3: ["Les enfants", "Children"],
    ui_d1_t: ["Défi 1 · Les longues rues", "Challenge 1 · The long streets"],
    ui_d1_s: ["Écrire une boucle", "Write a loop"],
    ui_d2_t: ["Défi 2 · La boucle boguée", "Challenge 2 · The buggy loop"],
    ui_d2_s: ["Le bon nombre de tours", "The right number of turns"],
    ui_d3_t: ["Défi 3 · Les escaliers", "Challenge 3 · The stairs"],
    ui_d3_s: ["Deux cartes dans la boucle", "Two cards in the loop"],
    ui_done_btn: ["La grande fête", "The big party"],
    ui_d1_h: ["DÉFI 1 · LES LONGUES RUES", "CHALLENGE 1 · THE LONG STREETS"],
    ui_d2_h: ["DÉFI 2 · LA BOUCLE BOGUÉE", "CHALLENGE 2 · THE BUGGY LOOP"],
    ui_d3_h: ["DÉFI 3 · LES ESCALIERS", "CHALLENGE 3 · THE STAIRS"],
    ui_s4_h: ["LA GRANDE FÊTE", "THE BIG PARTY"],
    ui_b_q1: ["Devinette : répète 4 fois", "Riddle: repeat 4 times"],
    ui_b_q2: ["Maths : 4 fois 3", "Maths: 4 times 3"],
    ui_b_q3: ["Anglais : Happy Families", "English: Happy Families"],
    ui_b_q4: ["La famille : l'arbre", "The family: the tree"],
    ui_b_d1: ["Défi 1 : les longues rues", "Challenge 1: the long streets"],
    ui_b_d2: ["Défi 2 : la boucle boguée", "Challenge 2: the buggy loop"],
    ui_b_d3: ["Défi 3 : les escaliers", "Challenge 3: the stairs"],
    ui_b_trip: ["La grande fête", "The big party"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:24px;color:${c}">${t}</span>`;
// dans les rues de Colmar, les obstacles sont des pots de géraniums
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="4" height="4" fill="#ff5a4a" stroke="#120a2e" stroke-width="0.8"/><rect x="9" y="1" width="4" height="4" fill="#ff5a4a" stroke="#120a2e" stroke-width="0.8"/><rect x="6" y="4" width="4" height="4" fill="#ff8a9a" stroke="#120a2e" stroke-width="0.8"/><rect x="2" y="7" width="12" height="2" fill="#5fd35a" stroke="#120a2e" stroke-width="0.8"/><path d="M3 9h10l-1 6h-8z" fill="#c8643a" stroke="#120a2e" stroke-width="1"/></svg>`;
const ic = (svg, w=48) => `<span style="width:${w}px;display:block">${svg}</span>`;
/* petit programme de devinette, avec la boucle */
const miniCard = n => typeof n === 'object'
  ? `<span class="loopgrp" style="padding:2px;gap:2px"><span class="card loop" style="width:auto!important;padding:0 3px">${LOOP_ICON}<b class="lx" style="font-size:9px;padding:1px 2px">×${n.rep}</b></span>${n.body.map(miniCard).join('')}</span>`
  : `<span class="card">${arrowSvg(n)}</span>`;
const flatMoves = list => list.flatMap(n => typeof n === 'object' ? Array(n.rep).fill(n.body).flat() : [n]);
const quizBoard = (o, prog) => `<span class="mbx">${miniBoard(5, 1, Object.assign({path:flatMoves(prog), noProg:true, grass:true, goalPix:'maison'}, o))}<span class="mprog"><span class="card start">GO</span>${prog.map(miniCard).join('')}</span></span>`;
const ROSE = ['#ffd28a', '#ffe7b8'];
// les maisons à colombages
const maisons = () => [4, 30, 56, 82].map((x, i) => `<span class="actor" style="left:${x}%;top:18%;width:16%;height:40%;background:${['#ffd23f','#ff9a8a','#7ff7ff','#b8f0a8'][i]};border:3px solid #120a2e;background-image:linear-gradient(45deg,transparent 46%,#6a3a1a 46% 54%,transparent 54%),linear-gradient(-45deg,transparent 46%,#6a3a1a 46% 54%,transparent 54%);background-size:50% 50%"></span><span class="actor" style="left:${x}%;top:6%;width:16%;height:12%;background:#c8443a;border:3px solid #120a2e;clip-path:polygon(50% 0,100% 100%,0 100%)"></span>`).join('');
const HORLOGE = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#fff4d6" stroke="#120a2e" stroke-width="3"/><path d="M20 20 V9 M20 20 H28" stroke="#120a2e" stroke-width="3"/><circle cx="20" cy="20" r="2" fill="#ff5a4a"/></svg>`;
function arbreSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="72" y="150" width="26" height="72" fill="#8a5420" stroke="#120a2e" stroke-width="4"/>
    <circle cx="85" cy="96" r="76" fill="#3f9a3a" stroke="#120a2e" stroke-width="4"/>
    ${[[[60,52],[110,52]],[[45,100],[85,100],[125,100]],[[60,148],[110,148]]].map((row, i) => row.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${C(i)}" stroke="#120a2e" stroke-width="3" ${done > i ? '' : 'stroke-dasharray="5 4"'}/>${done > i ? `<rect x="${x-5}" y="${y-4}" width="3" height="3" fill="#120a2e"/><rect x="${x+2}" y="${y-4}" width="3" height="3" fill="#120a2e"/><rect x="${x-4}" y="${y+4}" width="8" height="2" fill="#120a2e"/>` : ''}`).join('')).join('')}`);
}
const CFG = {
  item: 'lettre', goalPix: 'maison', blocs: ['loop'], repMax: 5,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground(...ROSE)); put(maisons());
        put(`<img class="actor" src="${A.tete}" alt="Joseph" style="left:60%;top:60%;width:9%;filter:hue-rotate(160deg) drop-shadow(3px 3px 0 #120a2e)">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:46%;width:14%">`);
        await wait(100, my); p.style.left = '22%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        put(`<span class="actor pop" style="left:72%;top:44%;width:8%">${HORLOGE}</span>`);
        [0,1,2,3].forEach(i => setTimeout(() => beep(i % 2 ? 700 : 900, 60, 'square'), i*350));
        await talk('s1_b', my);
      },
      async my => {
        [[10,66],[36,70],[62,72],[86,66]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:5%">${PIX.lettre}</span>`); beep(800 + i*120, 70); }, i*300));
        await talk('s2_a', my);
        ['R','R','R','R'].forEach((d, i) => setTimeout(() => { put(`<span class="actor pop card" style="left:${8 + i*9}%;top:4%">${arrowSvg(d)}</span>`); beep(600, 50); }, i*250));
        await talk('s2_b', my);
      },
      async my => {
        put(`<span class="actor pop loopgrp" style="left:52%;top:4%"><span class="card loop">${LOOP_ICON}<b class="lx">×4</b></span><span class="card">${arrowSvg('R')}</span></span>`); beep(700, 80); setTimeout(() => beep(990, 80), 100);
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(ground(...ROSE)); put(maisons()); put(`<span class="actor" style="left:72%;top:44%;width:8%">${HORLOGE}</span>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:22%;top:46%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${quizBoard({start:[0,0], goal:[4,0]}, [{rep:4, body:['R']}])}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => big('4')}, {id:'q1_ob', text:'ui_q1b', pic:() => big('1')}, {id:'q1_oc', text:'ui_q1c', pic:() => big('2')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">${Array(4).fill(big('🍪🍪🍪')).map(t => `<span style="padding:4px;border:3px solid var(--cyan);background:#1f4fbf">${t}</span>`).join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('12')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('7')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('9')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('🃏 Happy Families')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('👦')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('👵')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('👶')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      before:() => `<div class="row" style="justify-content:center">${big('👴 ❓', 'var(--cyan)')}<span style="width:16px"></span>${big('👩')}<span style="width:16px"></span>${big('🧒')}</div>`,
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => big('👴')}, {id:'q4_ob', text:'ui_q4b', pic:() => big('👦')}, {id:'q4_oc', text:'ui_q4c', pic:() => big('👨')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  // quatre flèches → une boucle « répète 4 fois » avec une flèche
  defPics: () => `<div class="dp">${['R','R','R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>→</b></div><div class="dp"><span class="loopgrp"><span class="card loop">${LOOP_ICON}<b class="lx">×4</b></span><span class="card">${arrowSvg('R')}</span></span></div>`,
  hub: {svg: arbreSvg},
  defis: [
    {type:'free', pts:3, puzzles:[
      {W:6, H:3, start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[1,0],[3,0],[2,2],[4,2]], maxp:3},
      {W:6, H:4, start:[0,3], goal:[5,3], items:[[3,3]], rocks:[[1,2],[2,2],[4,2],[5,2]], maxp:3},
      {W:6, H:5, start:[0,4], goal:[4,0], items:[[0,1]], rocks:[[1,4],[1,3],[1,2],[2,1],[3,1],[4,1]], maxp:5}]},
    {type:'wrong', pts:2, puzzles:[
      {W:6, H:3, start:[0,1], goal:[5,1], items:[[3,1]], rocks:[[2,0],[4,2]], prog:[{rep:4, body:['R']}], nums:[2,3,4,5]},
      {W:6, H:4, start:[0,3], goal:[4,0], items:[[2,0]], rocks:[[1,2],[2,2],[2,1],[3,1]], prog:[{rep:2, body:['U']}, {rep:4, body:['R']}], nums:[2,3,4,5]},
      {W:5, H:5, start:[0,4], goal:[4,0], items:[[2,2]], rocks:[[1,4],[2,3],[3,2],[4,1]], prog:[{rep:4, body:['U','U']}], nums:[2,3,4,5]}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:5, H:5, start:[0,4], goal:[4,0], items:[[2,2]], rocks:[[1,4],[2,3],[3,2],[4,1],[0,1],[1,0]], maxp:3},
      {W:8, H:6, start:[0,5], goal:[7,0], items:[[2,5],[5,2]], rocks:[[0,4],[1,4],[2,4],[4,5],[5,4],[6,3],[7,2],[3,3],[4,2],[5,1],[6,0]], maxp:5}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,5], items:[[2,0],[6,3]], rocks:[[1,5],[1,4],[1,3],[1,2],[1,1],[5,0],[6,1],[7,2],[4,2],[5,3],[6,4],[3,3],[2,3]], maxp:9},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
