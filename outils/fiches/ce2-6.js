/* KeyQuest 6 CE2 · Les champs du Néolithique
   Programme : Boucles — boucle + action dans un trajet : répéter une suite de plusieurs blocs (dont « ramasser »).
   Liens : maths (multiplier par 10 et par 100), anglais (farm, food), monde (le Néolithique : l'agriculture et l'élevage).
   Fil rouge CE2 : la Préhistoire. Au village d'Oko, c'est la moisson : il faut ramasser les épis de blé, rangée après rangée. */
({
  niveau: 'ce2', n: 6, moteur: 'cp',
  titre: "Les champs du Néolithique",
  carte: {
    resume: ["Au village d'Oko, le blé a poussé : c'est la moisson ! Pour ramasser les épis rangée après rangée, la boucle répète plusieurs blocs à la fois : « aller à droite, ramasser ». Remplis le grenier, et fabrique le premier pain !",
             "In Oko's village, the wheat has grown: it's harvest time! To pick up the ears of wheat row after row, the loop repeats several blocks at once: “go right, pick up”. Fill the granary, and make the first bread!"],
    objectif: "Répéter une suite de plusieurs blocs (déplacement + action « ramasser ») avec une boucle.",
    notions: ["Une boucle peut répéter une suite de plusieurs blocs", "Le motif qui se répète : « aller à droite, ramasser »", "L'ordre des blocs dans la boucle compte", "Le Néolithique : l'agriculture et l'élevage", "Multiplier par 10 et par 100"],
    competences: ["Repérer le motif qui se répète dans un trajet", "Mettre plusieurs blocs dans une boucle, dont « ramasser »", "Choisir le bon nombre de tours", "Réparer une boucle dont un bloc est faux", "Multiplier un nombre par 10 (34 × 10 = 340)", "Nommer des aliments et des animaux de la ferme en anglais"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Au village d'Oko, c'est le printemps. Sa famille sème des graines de blé dans de grands champs.", "Hello, Kompanions! In Oko's village, it's spring. Her family sows wheat seeds in big fields."],
    s1_b: ["Elle garde aussi des animaux près des maisons : des moutons, des chèvres, des vaches. L'agriculture et l'élevage, ce sont les grandes inventions du Néolithique !", "They also keep animals near the houses: sheep, goats, cows. Farming and raising animals are the great inventions of the Neolithic!"],
    s2_a: ["Quelques mois plus tard, le blé a poussé. C'est la moisson ! Mais les champs sont immenses, avec des rangées et des rangées d'épis.", "A few months later, the wheat has grown. It's harvest time! But the fields are huge, with rows and rows of wheat."],
    s2_b: ["Aller à droite, ramasser, aller à droite, ramasser… Mon programme est beaucoup trop long !", "Go right, pick up, go right, pick up… My program is far too long!"],
    s3_a: ["Bonne nouvelle : une boucle peut répéter plusieurs blocs à la fois ! Répéter quatre fois « aller à droite, ramasser » : trois blocs pour ramasser quatre épis.", "Good news: a loop can repeat several blocks at once! Repeat four times “go right, pick up”: three blocks to pick up four ears of wheat."],
    s3_b: ["Kompagnon, aide-moi à faire la moisson, et à remplir le grenier du village !", "Kompanion, help me bring in the harvest, and fill the village granary!"],
    // Les devinettes
    q1_q: ["Il y a un épi sur chaque case jaune. Quel programme ramasse les quatre épis, puis arrive au grenier ?", "There's an ear of wheat on each yellow square. Which program picks up all four, then reaches the granary?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Non ! Le programme A avance de quatre cases, puis ramasse une seule fois. Il oublie trois épis !", "No! Program A moves four squares, then picks up only once. It forgets three ears of wheat!"],
    q1_hc: ["Attention à l'ordre ! Le programme C ramasse avant d'avancer : sur la première case, il n'y a rien à ramasser.", "Careful with the order! Program C picks up before moving: on the first square, there's nothing to pick up."],
    q1_good: ["Bravo ! Répéter quatre fois « aller à droite, ramasser », puis aller à droite : les quatre épis, et le grenier !", "Well done! Repeat four times “go right, pick up”, then go right: all four ears of wheat, and the granary!"],
    q2_q: ["Dans le grenier, il y a trente-quatre gerbes de blé. Chaque gerbe a dix épis. Combien d'épis en tout ?", "In the granary, there are thirty-four sheaves of wheat. Each sheaf has ten ears. How many ears altogether?"],
    q2_oa: ["Trente-quatre ?", "Thirty-four?"],
    q2_ob: ["Trois cent quarante ?", "Three hundred and forty?"],
    q2_oc: ["Trois mille quatre cents ?", "Three thousand four hundred?"],
    q2_ha: ["Non ! Trente-quatre, c'est le nombre de gerbes. Mais chaque gerbe a dix épis !", "No! Thirty-four is the number of sheaves. But each sheaf has ten ears!"],
    q2_hc: ["Trop ! Ça, c'est trente-quatre fois cent. Ici, on multiplie par dix : les unités deviennent des dizaines.", "Too much! That's thirty-four times a hundred. Here, we multiply by ten: ones become tens."],
    q2_good: ["Bravo ! Trente-quatre fois dix, trois cent quarante. Quand on multiplie par dix, les unités deviennent des dizaines : on écrit un zéro à droite.", "Well done! Thirty-four times ten is three hundred and forty. When you multiply by ten, ones become tens: you write a zero on the right."],
    q3_q: ["Avec le blé, on fait de la farine, puis du pain. Comment dit-on « pain » en anglais ?", "With wheat, we make flour, then bread. Which picture is “bread”?"],
    q3_oa: ["Milk ?", "Milk?"],
    q3_ob: ["Apple ?", "Apple?"],
    q3_oc: ["Bread ?", "Bread?"],
    q3_ha: ["Non ! « Milk », c'est le lait, celui des vaches et des chèvres.", "No! “Milk” comes from cows and goats."],
    q3_hb: ["Non ! « Apple », c'est la pomme.", "No! An “apple” is a fruit."],
    q3_good: ["Yes ! « Bread », c'est le pain. Répète avec moi : bread, milk, apple. Yummy !", "Yes! This is bread. Say it with me: bread, milk, apple. Yummy!"],
    q4_q: ["Au Néolithique, on invente l'élevage. Mais l'élevage, qu'est-ce que c'est ?", "In the Neolithic, people start raising animals. But what does that mean?"],
    q4_oa: ["Garder et nourrir des animaux près de chez soi ?", "Keeping and feeding animals near your home?"],
    q4_ob: ["Faire pousser du blé dans un champ ?", "Growing wheat in a field?"],
    q4_oc: ["Chasser les animaux dans la forêt ?", "Hunting animals in the forest?"],
    q4_hb: ["Presque ! Faire pousser du blé, c'est l'agriculture. L'élevage, c'est avec des animaux.", "Nearly! Growing wheat is farming crops. Raising animals is with animals."],
    q4_hc: ["Non ! Chasser, c'est ce que faisaient les chasseurs-cueilleurs. Avec l'élevage, plus besoin d'aller chercher les animaux.", "No! Hunting is what hunter-gatherers did. When you raise animals, you don't need to go and find them."],
    q4_good: ["Bravo ! L'élevage, c'est garder des moutons, des chèvres et des vaches près du village. On a du lait, de la laine et de la viande.", "Well done! Raising animals means keeping sheep, goats and cows near the village. That gives milk, wool and meat."],
    // Le mot du jour
    def_1: ["Une boucle peut répéter plusieurs blocs à la suite : c'est un motif.", "A loop can repeat several blocks in a row: that's a pattern."],
    def_2: ["Répéter quatre fois « aller à droite, ramasser » : j'avance, je ramasse, j'avance, je ramasse… quatre fois !", "Repeat four times “go right, pick up”: I move, I pick up, I move, I pick up… four times!"],
    def_3: ["Attention à l'ordre des blocs dans la boucle : d'abord j'arrive sur l'épi, ensuite je le ramasse.", "Be careful with the order of the blocks in the loop: first I get onto the ear of wheat, then I pick it up."],
    def_4: ["Répète avec moi : j'avance, je ramasse, et la boucle recommence ! Allez, à la moisson !", "Say it with me: I move, I pick up, and the loop starts again! Come on, let's bring in the harvest!"],
    // Écran des défis
    hub_done: ["Le grenier est plein, et le pain est cuit ! Appuie sur le bouton pour la dernière moisson.", "The granary is full, and the bread is baked! Press the button for the last harvest."],
    ok_1: ["Bravo ! Voilà le blé !", "Well done! Here's the wheat!"],
    ok_2: ["Bravo ! Le blé est écrasé : voilà la farine !", "Well done! The wheat is ground: here's the flour!"],
    ok_3: ["Bravo ! Voilà le pain ! Il sent bon.", "Well done! Here's the bread! It smells good."],
    d1_intro: ["Défi numéro un ! Les rangées de blé sont longues, et tu as peu de blocs.", "Challenge number one! The rows of wheat are long, and you have few blocks."],
    d1_rule: ["Mets deux blocs dans ta boucle : un pour avancer, et « ramasser ». Puis choisis le nombre de tours.", "Put two blocks in your loop: one to move, and “pick up”. Then choose the number of turns."],
    d1_end: ["Bravo ! Ta boucle avance et ramasse toute seule !", "Well done! Your loop moves and picks up all by itself!"],
    d2_intro: ["Défi numéro deux ! Le programme de Tak a une boucle, mais il y a un bug.", "Challenge number two! Tak's program has a loop, but there's a bug."],
    d2_rule: ["Le bug peut être un bloc dans la boucle, ou le nombre de tours. Touche ce qui est faux, puis répare-le.", "The bug can be a block in the loop, or the number of turns. Tap what's wrong, then fix it."],
    d2_end: ["Génial ! Tu sais réparer une boucle !", "Great! You can fix a loop!"],
    d3_intro: ["Dernier défi ! Les champs ont plusieurs rangées, et même des épis en escalier.", "Last challenge! The fields have several rows, and even ears of wheat like a staircase."],
    d3_rule: ["Trouve le motif qui se répète, mets-le dans une boucle, et n'oublie pas de ramasser !", "Find the pattern that repeats, put it in a loop, and don't forget to pick up!"],
    d3_end: ["Bravo ! Tu es un vrai moissonneur programmeur !", "Well done! You're a real harvest programmer!"],
    p_next: ["Encore un champ ! Cherche le motif qui se répète.", "Another field! Look for the pattern that repeats."],
    p_win: ["Pile poil ! Tous les épis sont ramassés !", "Spot on! All the wheat is picked up!"],
    p_rock: ["Aïe ! Un rocher dans le champ ! Change tes blocs.", "Ouch! A rock in the field! Change your blocks."],
    p_out: ["Oups ! Je suis sorti du champ. Vérifie le nombre de tours de ta boucle !", "Oops! I went out of the field. Check the number of turns in your loop!"],
    p_miss: ["Oups ! Je ne suis pas arrivé au grenier. Regarde où je suis, et change ta boucle !", "Oops! I didn't reach the granary. Look where I am, and change your loop!"],
    p_forgot: ["Je suis au grenier, mais il reste des épis dans le champ ! As-tu mis « ramasser » dans la boucle ?", "I'm at the granary, but there's still wheat in the field! Did you put “pick up” in the loop?"],
    p_nopick: ["Il n'y a pas d'épi ici ! Dans la boucle, il faut d'abord avancer sur l'épi, puis ramasser.", "There's no wheat here! In the loop, first move onto the ear of wheat, then pick it up."],
    w_next: ["Encore un ! Trouve le bug : un bloc, ou le nombre de tours.", "Another one! Find the bug: a block, or the number of turns."],
    w_win: ["Pile poil ! La boucle est réparée !", "Spot on! The loop is fixed!"],
    w_miss: ["Ce n'est pas encore ça. Suis la boucle tour après tour, puis essaie une autre réparation !", "Not quite. Follow the loop turn by turn, then try another fix!"],
    m_next: ["Encore un ! Quel bloc manque ?", "Another one! Which block is missing?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas le bon bloc. Essaie un autre bloc !", "That's not the right block. Try another block!"],
    // Défi final
    t_1: ["Dernière moisson ! Il faut ramasser la longue rangée d'épis, puis les épis du chemin, et arriver au grenier.", "Last harvest! We must pick up the long row of wheat, then the wheat along the path, and reach the granary."],
    t_code: ["Tu n'as pas assez de blocs pour tout écrire : utilise des boucles avec « ramasser » dedans ! Puis appuie sur le bouton Go.", "You don't have enough blocks to write everything: use loops with “pick up” inside! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Change ton programme.", "Ouch! A rock! Change your program."],
    t_out: ["Oups ! Je suis sorti du champ. Vérifie le nombre de tours de tes boucles !", "Oops! I went out of the field. Check the number of turns in your loops!"],
    t_miss: ["Je ne suis pas arrivé au grenier. Regarde où je suis, et change tes boucles !", "I didn't reach the granary. Look where I am, and change your loops!"],
    t_forgot: ["Je suis au grenier, mais il reste des épis ! Vérifie tes blocs « ramasser ».", "I'm at the granary, but there's still some wheat! Check your “pick up” blocks."],
    t_nopick: ["Il n'y a pas d'épi ici ! Mets « ramasser » juste quand je suis sur un épi.", "There's no wheat here! Use “pick up” only when I'm on an ear of wheat."],
    t_win: ["Pile poil ! Le grenier déborde de blé !", "Spot on! The granary is overflowing with wheat!"],
    t_final: ["Grâce à toi, le village aura du pain tout l'hiver. Plus besoin de partir chasser au loin ! Merci, Kompagnon !", "Thanks to you, the village will have bread all winter. No more need to go far away to hunt! Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais répéter une suite de blocs avec une boucle : avancer et ramasser !", "Well done, Kompanion! You can repeat a list of blocks with a loop: move and pick up!"],
    // Écrans
    ui_title: ["Les champs\ndu Néolithique", "The Neolithic\nfields"],
    ui_helpprof: ["Faire la moisson", "Bring in the harvest"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["L'HISTOIRE (4/4)", "HISTORY (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["34", "34"],
    ui_q2b: ["340", "340"],
    ui_q2c: ["3 400", "3,400"],
    ui_q3a: ["Milk", "Milk"],
    ui_q3b: ["Apple", "Apple"],
    ui_q3c: ["Bread", "Bread"],
    ui_q4a: ["Garder des animaux", "Keeping animals"],
    ui_q4b: ["Faire pousser du blé", "Growing wheat"],
    ui_q4c: ["Chasser", "Hunting"],
    ui_algo_w: ["MOTIF", "PATTERN"],
    ui_algo_d: ["Une **boucle** peut répéter **plusieurs blocs** : un **motif**. Répéter ×4 « **aller à droite, ramasser** » : 4 épis avec **3 blocs** !", "A **loop** can repeat **several blocks**: a **pattern**. Repeat ×4 “**go right, pick up**”: 4 ears of wheat with **3 blocks**!"],
    ui_algo_btn: ["À la moisson", "To the harvest"],
    ui_hub_h: ["DU BLÉ AU PAIN", "FROM WHEAT TO BREAD"],
    ui_hub_note: ["Chaque défi réussi fait avancer le pain.", "Each challenge won brings the bread closer."],
    ui_lv1: ["Blé", "Wheat"],
    ui_lv2: ["Farine", "Flour"],
    ui_lv3: ["Pain", "Bread"],
    ui_d1_t: ["Défi 1 · Les rangées", "Challenge 1 · The rows"],
    ui_d1_s: ["Avancer et ramasser en boucle", "Move and pick up in a loop"],
    ui_d2_t: ["Défi 2 · La boucle de Tak", "Challenge 2 · Tak's loop"],
    ui_d2_s: ["Réparer une boucle", "Fix a loop"],
    ui_d3_t: ["Défi 3 · Les grands champs", "Challenge 3 · The big fields"],
    ui_d3_s: ["Trouver le motif qui se répète", "Find the pattern that repeats"],
    ui_done_btn: ["La dernière moisson", "The last harvest"],
    ui_d1_h: ["DÉFI 1 · LES RANGÉES", "CHALLENGE 1 · THE ROWS"],
    ui_d2_h: ["DÉFI 2 · LA BOUCLE DE TAK", "CHALLENGE 2 · TAK'S LOOP"],
    ui_d3_h: ["DÉFI 3 · LES GRANDS CHAMPS", "CHALLENGE 3 · THE BIG FIELDS"],
    ui_s4_h: ["LA DERNIÈRE MOISSON", "THE LAST HARVEST"],
    ui_b_q1: ["Devinette : avancer, ramasser", "Riddle: move, pick up"],
    ui_b_q2: ["Maths : 34 × 10 = 340", "Maths: 34 × 10 = 340"],
    ui_b_q3: ["Anglais : bread", "English: bread"],
    ui_b_q4: ["Histoire : l'élevage", "History: raising animals"],
    ui_b_d1: ["Défi 1 : les rangées", "Challenge 1: the rows"],
    ui_b_d2: ["Défi 2 : la boucle de Tak", "Challenge 2: Tak's loop"],
    ui_b_d3: ["Défi 3 : les grands champs", "Challenge 3: the big fields"],
    ui_b_trip: ["La dernière moisson", "The last harvest"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
PIX.epi = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 4v11" stroke="#8a6a2a" stroke-width="1.4"/><path d="M6 2h2v2H6zM8 3h2v2H8zM6 5h2v2H6zM8 6h2v2H8zM6 8h2v2H6zM8 9h2v2H8z" fill="#f0c040" stroke="#120a2e" stroke-width=".6"/><path d="M9 12h3v1H9z" fill="#6aa84a"/></svg>`;
PIX.grenier = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 7l6-5 6 5z" fill="#e0c060" stroke="#120a2e" stroke-width="1"/><path d="M3 7h10v6H3z" fill="#c8a070" stroke="#120a2e" stroke-width="1"/><path d="M4 13h1v2H4zM11 13h1v2h-1z" fill="#8a5420"/><path d="M7 9h2v4H7z" fill="#120a2e"/></svg>`;
PIX.pain = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 9V7l2-2h8l2 2v2l-1 3H3z" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><path d="M5 6l1 2M8 6l1 2M11 6l1 2" stroke="#f0c070" stroke-width="1"/></svg>`;
PIX.lait = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 3h8v11H4z" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><path d="M12 6h2v5h-2" fill="none" stroke="#120a2e" stroke-width="1"/><path d="M5 4h6v2H5z" fill="#ffffff"/></svg>`;
PIX.pomme = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 3V1M8 3h3" stroke="#3f8f4a" stroke-width="1.2"/><path d="M3 6l2-2h6l2 2v5l-3 3H6l-3-3z" fill="#e03a3a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="6" width="1" height="2" fill="#ff9a9a"/></svg>`;
function painSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M40 20v50" stroke="#8a6a2a" stroke-width="5"/>
    ${[0,1,2].map(i => `<rect x="${28}" y="${22 + i*14}" width="12" height="12" fill="${C(0)}" stroke="#120a2e" stroke-width="2" ${dash(0)}/><rect x="${40}" y="${28 + i*14}" width="12" height="12" fill="${C(0)}" stroke="#120a2e" stroke-width="2" ${dash(0)}/>`).join('')}
    <path d="M88 60h44l8 20v60H80V80z" fill="${C(1)}" stroke="#120a2e" stroke-width="4" ${dash(1)}/>
    <path d="M96 60l14-10 14 10" stroke="#120a2e" stroke-width="3" fill="none"/>
    <path d="M24 178l14-16h84l14 16v18l-10 16H34l-10-16z" fill="${C(2)}" stroke="#120a2e" stroke-width="4" ${dash(2)}/>
    <path d="M52 168l10 16M78 168l10 16M104 168l10 16" stroke="#120a2e" stroke-width="3" opacity=".5"/>`);
}
const champ = (put, ground, mur) => {
  put(ground('#7aa83a', '#9ac04a'));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) put(`<span class="actor" style="left:${40 + c*7}%;top:${56 + r*10}%;width:4%">${PIX.epi}</span>`);
  put(`<span class="actor" style="left:84%;top:26%;width:12%">${PIX.grenier}</span>`);
};
const CFG = {
  item: 'epi', goalPix: 'grenier', mots: true, blocs: ['pick', 'loop'], repMax: 9,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#6a4a2a', '#8a6a3a'));
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '20%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        for (let c = 0; c < 6; c++) setTimeout(() => { put(`<span class="actor pop" style="left:${42 + c*8}%;top:66%;width:3%;height:3%;background:#c8a050"></span>`); beep(700 + c*60, 50); }, c*250);
        await talk('s1_b', my);
      },
      async my => {
        clear('sky'); champ(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:14%;top:22%;width:14%">`);
        await talk('s2_a', my);
        put(`<div class="actor pop" style="left:28%;top:4%;width:66%">${BL(['R','P','R','P','R','P','R','P'])}</div>`);
        put(`<div class="sbub big pop" style="left:44%;top:30%">${UE('ui_i_oups')}</div>`); buzz();
        await talk('s2_b', my);
      },
      async my => {
        clear('sky'); champ(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:14%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:36%;top:8%">${BL([{rep:4, body:['R','P']}])}</div>`); jingle();
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); champ(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:14%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(6, 1, {start:[0,0], goal:[5,0], goalPix:'grenier', items:[[1,0],[2,0],[3,0],[4,0]], item:'epi', path:['R','R','R','R'], grass:true, noProg:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => BL([{rep:4, body:['R']}, 'P', 'R'])},
            {id:'q1_ob', text:'ui_q1b', pic:() => BL([{rep:4, body:['R','P']}, 'R'])},
            {id:'q1_oc', text:'ui_q1c', pic:() => BL([{rep:4, body:['P','R']}, 'R'])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;align-items:center;gap:10px">${big('34 × 10')}${ico('epi', 40)}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('34')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('340')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('3400')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:2, hints:['q3_ha', 'q3_hb', null], good:'q3_good',
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => ico('lait')}, {id:'q3_ob', text:'ui_q3b', pic:() => ico('pomme')}, {id:'q3_oc', text:'ui_q3c', pic:() => ico('pain')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => ico('lait')}, {id:'q4_ob', text:'ui_q4b', pic:() => ico('epi')}, {id:'q4_oc', text:'ui_q4c', pic:() => `<span style="width:56px;display:block"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 14L13 3" stroke="#8a5420" stroke-width="1.6"/><path d="M11 2h4v4l-2-1-1-1z" fill="#8f9bc4" stroke="#120a2e" stroke-width=".8"/></svg></span>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${BL(['R','P','R','P','R','P','R','P'])}</div><div class="dp"><b>=</b></div><div class="dp">${BL([{rep:4, body:['R','P']}])}</div>`,
  hub: {svg: painSvg},
  defis: [
    {type:'free', pts:3, compte:true, puzzles:[
      {W:6, H:3, start:[0,1], goal:[5,1], items:[[1,1],[2,1],[3,1],[4,1]], rocks:[[2,0],[4,2]], maxp:5},
      {W:7, H:3, start:[0,2], goal:[6,2], items:[[2,2],[4,2],[6,2]], rocks:[[1,1],[3,0],[5,1]], maxp:5},
      {W:5, H:6, start:[2,5], goal:[2,0], items:[[2,4],[2,3],[2,2],[2,1]], rocks:[[1,3],[3,1]], maxp:5}]},
    {type:'wrong', pts:2, puzzles:[
      {W:7, H:3, start:[0,1], goal:[6,1], items:[[1,1],[2,1],[3,1],[4,1],[5,1]], rocks:[[3,0],[3,2]], prog:[{rep:5, body:['R','U']}, 'R'], nums:[3,4,5,6]},
      {W:7, H:3, start:[0,2], goal:[6,2], items:[[2,2],[4,2],[6,2]], rocks:[[3,1],[5,0]], prog:[{rep:2, body:['R','R','P']}], nums:[2,3,4]},
      {W:6, H:5, start:[0,4], goal:[5,0], items:[[1,3],[2,2],[3,1],[4,0]], rocks:[[2,4],[4,2]], prog:[{rep:4, body:['U','U','P']}, 'R'], nums:[3,4,5]}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[1,3],[2,3],[3,3],[4,3],[5,3],[5,2],[5,1]], rocks:[[1,1],[3,1],[4,0]], maxp:7},
      {W:7, H:6, start:[0,5], goal:[6,0], items:[[1,4],[2,3],[3,2],[4,1],[5,0]], rocks:[[3,5],[5,3],[1,1]], maxp:6}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,0], items:[[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[7,4],[7,3],[7,2],[7,1]], rocks:[[2,3],[4,2],[5,0],[6,2],[1,1]], maxp:8, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
