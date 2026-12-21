/* KeyQuest 8 CE2 · Le labyrinthe du mammouth
   Programme : Défi — un labyrinthe en blocs avec boucles ; réinvestir séquences et boucles.
   Liens : maths (problèmes en plusieurs étapes), anglais (big, small, tall), monde (les animaux disparus).
   Fil rouge CE2 : avant de rentrer, le Professeur veut voir un mammouth. Un bébé mammouth s'est perdu dans un labyrinthe de glace. */
({
  niveau: 'ce2', n: 8, moteur: 'cp',
  titre: "Le labyrinthe du mammouth",
  carte: {
    resume: ["Avant de rentrer, le Professeur veut voir un mammouth ! Mais un bébé mammouth s'est perdu dans un labyrinthe de glace et de rochers. Avec tes blocs, tes boucles et le bloc « ramasser », ramasse l'herbe et rejoins-le.",
             "Before going home, the Professor wants to see a mammoth! But a baby mammoth is lost in a maze of ice and rocks. With your blocks, your loops and the “pick up” block, gather the grass and reach it."],
    objectif: "Réinvestir séquences, boucles et bloc « ramasser » pour sortir d'un labyrinthe en blocs.",
    notions: ["Un labyrinthe se découpe en lignes droites : une boucle par ligne droite", "Séquence + boucles + action « ramasser » dans un même programme", "Déboguer un programme long : un bloc faux ou un mauvais nombre de tours", "Les animaux disparus : le mammouth laineux", "Les problèmes en plusieurs étapes"],
    competences: ["Découper un labyrinthe en lignes droites", "Écrire un programme avec plusieurs boucles et des blocs « ramasser »", "Trouver le bloc ou le nombre de tours qui cloche", "Compléter un programme avec le bloc qui manque", "Résoudre un problème en deux étapes ((3 + 4) × 2)", "Décrire en anglais : big, small, tall"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! C'est bientôt l'heure de rentrer. Mais avant, j'ai un rêve : voir un vrai mammouth !", "Hello, Kompanions! It's nearly time to go home. But first, I have a dream: to see a real mammoth!"],
    s1_b: ["Le mammouth laineux ressemble à un éléphant, avec de grandes défenses et une épaisse fourrure pour avoir chaud. Il vit dans les pays froids.", "The woolly mammoth looks like an elephant, with long tusks and thick fur to keep warm. It lives in cold lands."],
    s2_a: ["Écoutez ! Un petit cri… Un bébé mammouth s'est perdu dans un labyrinthe de glace et de rochers. Il a faim, et il appelle sa maman !", "Listen! A little cry… A baby mammoth is lost in a maze of ice and rocks. It's hungry, and it's calling for its mum!"],
    s2_b: ["Pour le rejoindre, il faudra tout ce qu'on a appris : les blocs, les boucles, et le bloc « ramasser » pour cueillir de l'herbe en chemin.", "To reach it, we'll need everything we've learned: blocks, loops, and the “pick up” block to gather grass on the way."],
    s3_a: ["Mon astuce pour les labyrinthes : je découpe le chemin en lignes droites. Une longue ligne droite ? Une boucle !", "My tip for mazes: I cut the path into straight lines. A long straight line? A loop!"],
    s3_b: ["Kompagnon, aide-moi à traverser le labyrinthe, et à nourrir le bébé mammouth !", "Kompanion, help me cross the maze, and feed the baby mammoth!"],
    // Les devinettes
    q1_q: ["Quel programme me fait traverser le labyrinthe jusqu'au mammouth, sans toucher de rocher ?", "Which program takes me across the maze to the mammoth, without touching a rock?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_hb: ["Aïe ! Le programme B monte d'abord, puis fonce dans le rocher en haut. Change l'ordre des boucles !", "Ouch! Program B goes up first, then crashes into the rock at the top. Think about the order of the loops!"],
    q1_hc: ["Presque ! Mais avec quatre tours seulement, je m'arrête une case avant le mammouth.", "Nearly! But with only four turns, I stop one square before the mammoth."],
    q1_good: ["Bravo ! Cinq fois à droite par le bas, puis deux fois en haut : j'évite le rocher, et j'arrive au mammouth !", "Well done! Five times right along the bottom, then up twice: I avoid the rock, and reach the mammoth!"],
    q2_q: ["Le bébé mammouth mange trois touffes d'herbe le matin et quatre le soir. Combien de touffes mange-t-il en deux jours ?", "The baby mammoth eats three tufts of grass in the morning and four in the evening. How many tufts does it eat in two days?"],
    q2_oa: ["Sept touffes ?", "Seven tufts?"],
    q2_ob: ["Quatorze touffes ?", "Fourteen tufts?"],
    q2_oc: ["Douze touffes ?", "Twelve tufts?"],
    q2_ha: ["Presque ! Sept, c'est pour un seul jour. Mais il y a deux jours !", "Nearly! Seven is for just one day. But there are two days!"],
    q2_hc: ["Non ! D'abord, un jour : trois plus quatre. Ensuite, on compte pour deux jours.", "No! First, one day: three plus four. Then, count it for two days."],
    q2_good: ["Bravo ! Deux étapes : trois plus quatre, sept touffes par jour. Puis sept fois deux, quatorze !", "Well done! Two steps: three plus four, seven tufts a day. Then seven times two, fourteen!"],
    q3_q: ["Je regarde la maman mammouth et je dis : « Wow, the mammoth is very… » Quel mot veut dire « gros et énorme » ?", "I look at the mother mammoth and say: “Wow, the mammoth is very…” Which word means “huge”?"],
    q3_oa: ["Big ?", "Big?"],
    q3_ob: ["Small ?", "Small?"],
    q3_oc: ["Tall ?", "Tall?"],
    q3_hb: ["Non ! « Small », c'est petit, comme une souris.", "No! “Small” is little, like a mouse."],
    q3_hc: ["Presque ! « Tall », c'est grand en hauteur, comme une girafe ou un arbre. Pour gros et énorme, on dit autrement.", "Nearly! “Tall” is high, like a giraffe or a tree. For huge, there's another word."],
    q3_good: ["Yes ! « Big », c'est gros. The mammoth is big, the mouse is small, the tree is tall. Répète avec moi : big, small, tall !", "Yes! The mammoth is big, the mouse is small, the tree is tall. Say it with me: big, small, tall!"],
    q4_q: ["Aujourd'hui, à notre époque, lequel de ces animaux a disparu ?", "Today, in our time, which of these animals has died out?"],
    q4_oa: ["Le mammouth laineux ?", "The woolly mammoth?"],
    q4_ob: ["L'éléphant ?", "The elephant?"],
    q4_oc: ["Le cheval ?", "The horse?"],
    q4_hb: ["Non ! L'éléphant vit encore aujourd'hui, en Afrique et en Asie. C'est un cousin du mammouth.", "No! Elephants still live today, in Africa and Asia. They're cousins of the mammoth."],
    q4_hc: ["Non ! Il y a encore beaucoup de chevaux aujourd'hui.", "No! There are still lots of horses today."],
    q4_good: ["Bravo ! Les mammouths ont disparu il y a très longtemps, quand le climat s'est réchauffé. On connaît leurs os, leurs défenses, et les dessins des grottes.", "Well done! Mammoths died out a very long time ago, when the climate got warmer. We know them from their bones, their tusks, and cave drawings."],
    // Le mot du jour
    def_1: ["Un labyrinthe, c'est un chemin plein de tournants et de murs. Pour en sortir, il faut un programme bien pensé.", "A maze is a path full of turns and walls. To get out, you need a well-planned program."],
    def_2: ["Je découpe le chemin en lignes droites. Pour chaque ligne droite, une boucle, avec le bon nombre de tours. Et sur l'herbe, je ramasse !", "I cut the path into straight lines. For each straight line, a loop, with the right number of turns. And on the grass, I pick up!"],
    def_3: ["Répète avec moi : je découpe, je répète, je ramasse, et j'arrive au bout !", "Say it with me: I cut it up, I repeat, I pick up, and I reach the end!"],
    def_4: ["Allez, entrons dans le labyrinthe du mammouth !", "Come on, let's go into the mammoth's maze!"],
    // Écran des défis
    hub_done: ["Le mammouth est complet ! Appuie sur le bouton pour la grande traversée du labyrinthe.", "The mammoth is complete! Press the button for the big crossing of the maze."],
    ok_1: ["Bravo ! Voilà la trompe du mammouth !", "Well done! Here's the mammoth's trunk!"],
    ok_2: ["Bravo ! Voilà ses grandes défenses !", "Well done! Here are its long tusks!"],
    ok_3: ["Bravo ! Voilà sa fourrure ! Le mammouth est complet.", "Well done! Here's its fur! The mammoth is complete."],
    d1_intro: ["Défi numéro un ! Mes programmes pour le labyrinthe ont un bug.", "Challenge number one! My programs for the maze have a bug."],
    d1_rule: ["Le bug peut être un bloc, ou le nombre de tours d'une boucle. Touche ce qui cloche, puis répare-le.", "The bug can be a block, or the number of turns of a loop. Tap what's wrong, then fix it."],
    d1_end: ["Bravo ! Tu débogues même les longs programmes !", "Well done! You debug even long programs!"],
    d2_intro: ["Défi numéro deux ! Un bloc s'est perdu dans le labyrinthe.", "Challenge number two! A block got lost in the maze."],
    d2_rule: ["Suis le programme boucle après boucle. Où suis-je quand arrive le point d'interrogation ? Choisis le bloc qui manque.", "Follow the program loop after loop. Where am I when the question mark comes? Choose the missing block."],
    d2_end: ["Génial ! Tu lis les boucles comme un pro !", "Great! You read loops like a pro!"],
    d3_intro: ["Dernier défi ! Cette fois, tu écris tout le programme, avec très peu de blocs.", "Last challenge! This time, you write the whole program, with very few blocks."],
    d3_rule: ["Découpe le chemin en lignes droites, mets des boucles, et ramasse l'herbe quand tu es dessus !", "Cut the path into straight lines, use loops, and pick up the grass when you're on it!"],
    d3_end: ["Bravo ! Tu es un vrai explorateur programmeur !", "Well done! You're a real explorer programmer!"],
    p_next: ["Encore un labyrinthe ! Découpe-le en lignes droites.", "Another maze! Cut it into straight lines."],
    p_win: ["Pile poil ! Le bébé mammouth a son herbe !", "Spot on! The baby mammoth has its grass!"],
    p_rock: ["Aïe ! Un rocher de glace ! Change tes blocs, ou le nombre de tours.", "Ouch! An ice rock! Change your blocks, or the number of turns."],
    p_out: ["Oups ! Je suis sorti du labyrinthe. Ta boucle a peut-être trop de tours !", "Oops! I went out of the maze. Maybe your loop has too many turns!"],
    p_miss: ["Oups ! Je ne suis pas arrivé au mammouth. Regarde où je suis, et change ton programme !", "Oops! I didn't reach the mammoth. Look where I am, and change your program!"],
    p_forgot: ["Je suis près du mammouth, mais j'ai oublié de l'herbe ! As-tu mis tous les blocs « ramasser » ?", "I'm next to the mammoth, but I forgot some grass! Did you put in every “pick up” block?"],
    p_nopick: ["Il n'y a pas d'herbe ici ! Ramasse seulement quand je suis sur une touffe d'herbe.", "There's no grass here! Only pick up when I'm on a tuft of grass."],
    m_next: ["Encore un ! Quel bloc manque ?", "Another one! Which block is missing?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas le bon bloc. Suis les boucles, et essaie un autre bloc !", "That's not the right block. Follow the loops, and try another block!"],
    w_next: ["Encore un ! Trouve ce qui cloche : un bloc, ou le nombre de tours.", "Another one! Find what's wrong: a block, or the number of turns."],
    w_win: ["Pile poil ! Le programme est réparé !", "Spot on! The program is fixed!"],
    w_miss: ["Ce n'est pas encore ça. Regarde où je m'arrête, puis essaie une autre réparation !", "Not quite. Look where I stop, then try another fix!"],
    // Défi final
    t_1: ["Voici la grande traversée ! Le bébé mammouth est tout au bout du labyrinthe. Ramasse deux touffes d'herbe en chemin.", "Here's the big crossing! The baby mammoth is at the very end of the maze. Pick up two tufts of grass on the way."],
    t_code: ["Tu n'as pas assez de blocs pour tout écrire : utilise des boucles, et le bloc « ramasser » ! Puis appuie sur le bouton Go.", "You don't have enough blocks to write everything: use loops, and the “pick up” block! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher de glace ! Change ton programme.", "Ouch! An ice rock! Change your program."],
    t_out: ["Oups ! Je suis sorti du labyrinthe. Vérifie tes boucles !", "Oops! I went out of the maze. Check your loops!"],
    t_miss: ["Je ne suis pas arrivé au mammouth. Regarde où je suis, et change ton programme !", "I didn't reach the mammoth. Look where I am, and change your program!"],
    t_forgot: ["Je suis près du mammouth, mais il manque de l'herbe ! As-tu mis deux blocs « ramasser » ?", "I'm next to the mammoth, but some grass is missing! Did you put in two “pick up” blocks?"],
    t_nopick: ["Il n'y a pas d'herbe ici ! Mets « ramasser » juste quand je suis sur une touffe.", "There's no grass here! Use “pick up” only when I'm on a tuft."],
    t_win: ["Pile poil ! Le bébé mammouth a retrouvé sa maman !", "Spot on! The baby mammoth has found its mum!"],
    t_final: ["Regardez : le bébé mammouth et sa maman ! Mon rêve est réalisé. Grâce à toi, Kompagnon, j'ai traversé toute la Préhistoire. La prochaine fois, c'est toi qui la raconteras, en blocs. Merci !", "Look: the baby mammoth and its mum! My dream has come true. Thanks to you, Kompanion, I've travelled all through Prehistory. Next time, you'll tell its story, in blocks. Thank you!"],
    end_p: ["Bravo, Kompagnon ! Blocs, boucles et bloc « ramasser » : tu sais tout utiliser ensemble pour sortir d'un labyrinthe !", "Well done, Kompanion! Blocks, loops and the “pick up” block: you can use them all together to get out of a maze!"],
    // Écrans
    ui_title: ["Le labyrinthe\ndu mammouth", "The mammoth\nmaze"],
    ui_helpprof: ["Entrer dans le labyrinthe", "Enter the maze"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["LES ANIMAUX DISPARUS (4/4)", "EXTINCT ANIMALS (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["7", "7"],
    ui_q2b: ["14", "14"],
    ui_q2c: ["12", "12"],
    ui_q3a: ["Big", "Big"],
    ui_q3b: ["Small", "Small"],
    ui_q3c: ["Tall", "Tall"],
    ui_q4a: ["Le mammouth", "The mammoth"],
    ui_q4b: ["L'éléphant", "The elephant"],
    ui_q4c: ["Le cheval", "The horse"],
    ui_algo_w: ["LABYRINTHE", "MAZE"],
    ui_algo_d: ["Pour sortir d'un **labyrinthe**, je **découpe** le chemin en **lignes droites** : une **boucle** par ligne droite, et je **ramasse** sur l'herbe.", "To get out of a **maze**, I **cut** the path into **straight lines**: one **loop** per straight line, and I **pick up** on the grass."],
    ui_algo_btn: ["Entrer dans le labyrinthe", "Enter the maze"],
    ui_hub_h: ["LE MAMMOUTH", "THE MAMMOTH"],
    ui_hub_note: ["Chaque défi réussi dessine une partie du mammouth.", "Each challenge won draws a part of the mammoth."],
    ui_lv1: ["Trompe", "Trunk"],
    ui_lv2: ["Défenses", "Tusks"],
    ui_lv3: ["Fourrure", "Fur"],
    ui_d1_t: ["Défi 1 · Le bug du labyrinthe", "Challenge 1 · The maze bug"],
    ui_d1_s: ["Un bloc ou des tours qui clochent", "A wrong block or wrong turns"],
    ui_d2_t: ["Défi 2 · Le bloc perdu", "Challenge 2 · The lost block"],
    ui_d2_s: ["Suivre les boucles", "Follow the loops"],
    ui_d3_t: ["Défi 3 · L'explorateur", "Challenge 3 · The explorer"],
    ui_d3_s: ["Boucles et herbe à ramasser", "Loops and grass to pick up"],
    ui_done_btn: ["La grande traversée", "The big crossing"],
    ui_d1_h: ["DÉFI 1 · LE BUG DU LABYRINTHE", "CHALLENGE 1 · THE MAZE BUG"],
    ui_d2_h: ["DÉFI 2 · LE BLOC PERDU", "CHALLENGE 2 · THE LOST BLOCK"],
    ui_d3_h: ["DÉFI 3 · L'EXPLORATEUR", "CHALLENGE 3 · THE EXPLORER"],
    ui_s4_h: ["LA GRANDE TRAVERSÉE", "THE BIG CROSSING"],
    ui_b_q1: ["Devinette : l'ordre des boucles", "Riddle: the order of the loops"],
    ui_b_q2: ["Maths : (3 + 4) × 2 = 14", "Maths: (3 + 4) × 2 = 14"],
    ui_b_q3: ["Anglais : big", "English: big"],
    ui_b_q4: ["Animaux disparus : le mammouth", "Extinct animals: the mammoth"],
    ui_b_d1: ["Défi 1 : le bug du labyrinthe", "Challenge 1: the maze bug"],
    ui_b_d2: ["Défi 2 : le bloc perdu", "Challenge 2: the lost block"],
    ui_b_d3: ["Défi 3 : l'explorateur", "Challenge 3: the explorer"],
    ui_b_trip: ["La grande traversée", "The big crossing"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
PIX.herbe = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 15l-1-6 3 4V5l2 7 1-9 1 9 2-7v8l3-4-1 6z" fill="#5fd35a" stroke="#120a2e" stroke-width=".8"/></svg>`;
PIX.mammouth = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 5l2-2h6l3 3v5H3z" fill="#7a4a2a" stroke="#120a2e" stroke-width="1"/><path d="M12 8h2v5h-1v-3h-1z" fill="#7a4a2a" stroke="#120a2e" stroke-width=".8"/><path d="M10 10h3v1h-3z" fill="#fff4d6"/><path d="M4 11h2v4H4zM8 11h2v4H8z" fill="#5a3418" stroke="#120a2e" stroke-width=".8"/><rect x="11" y="6" width="1" height="1" fill="#120a2e"/><path d="M5 5h1v2H5zM7 4h1v2H7z" fill="#a8743a"/></svg>`;
PIX.glace = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 14V7l3-4h6l3 4v7z" fill="#bfe6ff" stroke="#120a2e" stroke-width="1"/><path d="M5 5h2v3H5zM9 8h2v3H9z" fill="#ffffff"/></svg>`;
const BETE = {
  elephant: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 5l2-2h6l3 3v5H3z" fill="#9a9ab0" stroke="#120a2e" stroke-width="1"/><path d="M12 8h2v6h-1v-4h-1z" fill="#9a9ab0" stroke="#120a2e" stroke-width=".8"/><path d="M6 4h3v5H6z" fill="#7a7a90"/><path d="M4 11h2v4H4zM8 11h2v4H8z" fill="#7a7a90" stroke="#120a2e" stroke-width=".8"/><rect x="11" y="6" width="1" height="1" fill="#120a2e"/></svg>`,
  cheval: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 6h8v5H3zM11 4h2v1h1v3h-2v1h-1zM12 2h1v2h-1zM3 11h1v4H3zM10 11h1v4h-1zM2 6h1v4H2z" fill="#a8582a" stroke="#120a2e" stroke-width=".6"/><path d="M10 3h1v4h-1z" fill="#3a1a0a"/></svg>`,
};
function mammouthSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M20 70l20-30h70l30 30v80H20z" fill="${C(2)}" stroke="#120a2e" stroke-width="4" ${dash(2)}/>
    <path d="M30 150h24v60H30zM96 150h24v60H96z" fill="#5a3418" stroke="#120a2e" stroke-width="4"/>
    <rect x="118" y="80" width="10" height="10" fill="#120a2e"/>
    <path d="M136 100h16v90h-14v-60h-2z" fill="${C(0)}" stroke="#120a2e" stroke-width="4" ${dash(0)}/>
    <path d="M110 128h40v12h-30l-10 14z" fill="${C(1)}" stroke="#120a2e" stroke-width="4" ${dash(1)}/>`);
}
const glacier = (put, ground) => {
  put(ground('#cfe8f5', '#ffffff'));
  [[6,30],[22,40],[70,34],[88,28]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:9%">${PIX.glace}</span>`));
};
const CFG = {
  item: 'herbe', goalPix: 'mammouth', mots: true, blocs: ['pick', 'loop'], repMax: 9,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); glacier(put, ground);
        put(`<img class="actor" src="${A.fusee}" alt="La machine à remonter le temps" style="left:4%;top:44%;width:7%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '30%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        put(`<span class="actor pop" style="left:56%;top:18%;width:24%">${PIX.mammouth}</span>`); jingle();
        await talk('s1_b', my);
      },
      async my => {
        clear('sky'); glacier(put, ground);
        put(`<img class="actor shake" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`);
        put(`<span class="actor pop bob" style="left:74%;top:58%;width:8%">${PIX.mammouth}</span>`);
        put(`<div class="sbub big pop" style="left:60%;top:30%">${UE('ui_i_oups')}</div>`); beep(300, 200); beep(260, 200);
        await talk('s2_a', my);
        [[46,70],[56,62],[64,74]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:4%">${PIX.herbe}</span>`); beep(700 + i*120, 70); }, i*400));
        await talk('s2_b', my);
      },
      async my => {
        put(`<div class="actor pop" style="left:34%;top:6%">${BL([{rep:5, body:['R']}, {rep:2, body:['U']}])}</div>`); jingle();
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); glacier(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`); put(`<span class="actor bob" style="left:74%;top:58%;width:8%">${PIX.mammouth}</span>`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(6, 3, {start:[0,2], goal:[5,0], goalPix:'mammouth', rocks:[[2,0],[3,1]], grass:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => BL([{rep:5, body:['R']}, {rep:2, body:['U']}])},
            {id:'q1_ob', text:'ui_q1b', pic:() => BL([{rep:2, body:['U']}, {rep:5, body:['R']}])},
            {id:'q1_oc', text:'ui_q1c', pic:() => BL([{rep:4, body:['R']}, {rep:2, body:['U']}])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;align-items:center;gap:10px">${big('3 + 4', 'var(--cyan)')}${ico('herbe', 36)}${big('× 2')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('7')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('14')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('12')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:0, hints:[null, 'q3_hb', 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${ico('mammouth', 110)}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('BIG', 'var(--cyan)')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('SMALL', 'var(--cyan)')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('TALL', 'var(--cyan)')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => ico('mammouth', 64)}, {id:'q4_ob', text:'ui_q4b', pic:() => `<span style="width:64px;display:block">${BETE.elephant}</span>`}, {id:'q4_oc', text:'ui_q4c', pic:() => `<span style="width:64px;display:block">${BETE.cheval}</span>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${miniBoard(6, 3, {start:[0,2], goal:[5,0], goalPix:'mammouth', rocks:[[2,0],[3,1]], path:['R','R','R','R','R','U','U'], grass:true, noProg:true})}</div><div class="dp"><b>=</b></div><div class="dp">${BL([{rep:5, body:['R']}, {rep:2, body:['U']}])}</div>`,
  hub: {svg: mammouthSvg},
  defis: [
    {type:'wrong', pts:3, puzzles:[
      {W:6, H:3, start:[0,1], goal:[5,1], items:[[2,1]], rocks:[[1,0],[3,2],[4,0]], prog:[{rep:3, body:['R']}, 'P', {rep:3, body:['R']}], nums:[1,2,3,4]},
      {W:7, H:4, start:[0,3], goal:[6,0], items:[[3,3],[6,1]], rocks:[[1,2],[3,1],[5,2],[5,0]], prog:[{rep:3, body:['R']}, 'P', {rep:3, body:['R']}, {rep:2, body:['R']}, 'P', 'U'], nums:[1,2,3]},
      {W:8, H:5, start:[0,4], goal:[7,0], items:[[4,0]], rocks:[[2,4],[0,1],[5,2],[6,1]], prog:[{rep:5, body:['U','R']}, 'P', {rep:3, body:['R']}], nums:[3,4,5,6]}]},
    {type:'missing', pts:2, puzzles:[
      {W:7, H:4, start:[0,0], goal:[6,3], items:[[3,0]], rocks:[[1,1],[4,1],[2,3],[5,2]], prog:[{rep:3, body:['R']}, 'P', null, {rep:2, body:['D']}, {rep:3, body:['R']}]},
      {W:8, H:5, start:[0,4], goal:[7,0], items:[[0,0],[7,0]], rocks:[[1,3],[2,1],[4,2],[6,3],[5,1]], prog:[{rep:4, body:['U']}, 'P', {rep:7, body:['R']}, null]},
      {W:8, H:6, start:[7,5], goal:[0,0], items:[[4,5],[4,2]], rocks:[[5,3],[2,1],[6,1],[1,4],[3,4]], prog:[{rep:3, body:['L']}, 'P', {rep:3, body:['U']}, null, {rep:4, body:['L']}, {rep:2, body:['U']}]}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:8, H:6, start:[0,5], goal:[7,0], items:[[7,5]], rocks:[[1,4],[2,3],[3,2],[4,1],[5,0],[6,4],[6,2]], maxp:6},
      {W:8, H:6, start:[0,0], goal:[7,5], items:[[1,1],[2,2],[3,3],[4,4],[5,5]], rocks:[[2,0],[4,1],[1,3],[3,5],[6,3]], maxp:7}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,0], items:[[0,2],[7,2]], rocks:[[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[3,5],[5,4]], maxp:9, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
