/* KeyQuest 7 CP · Les escaliers de Mars
   Programme : Séquences · Boucle — introduire la boucle « répète » (3 fois maximum). Mot : BOUCLE.
   Liens : maths (suites répétitives : quelle est la 10e ?), anglais (one, two, three… comptine), monde (Mars, la planète rouge). */
({
  niveau: 'cp', n: 7, moteur: 'cp',
  titre: "Les escaliers de Mars",
  carte: {
    resume: ["Le Professeur est arrivé sur Mars ! Pour appeler ses amis depuis le sommet de la montagne, il doit grimper de grands escaliers. Découvre la boucle « répète » : moins de cartes pour monter plus haut !",
             "The Professor has landed on Mars! To call his friends from the top of the mountain, he must climb big staircases. Discover the « repeat » loop: fewer cards to climb higher!"],
    objectif: "Découvrir la boucle « répète » (3 fois maximum) pour écrire un motif qui se répète.",
    notions: ["Un motif qui se répète : en haut, à droite, en haut, à droite…", "La boucle « répète » : répéter des flèches 2 ou 3 fois", "Une boucle écrit le même trajet avec moins de cartes", "Le bon nombre de tours : ni trop, ni pas assez", "Une suite répétitive : trouver le 10e élément", "Mars, la planète rouge"],
    competences: ["Reconnaître un motif qui se répète dans un trajet", "Écrire une boucle « répète » avec 2 ou 3 tours", "Réparer une boucle qui fait trop ou pas assez de tours", "Écrire un trajet avec moins de cartes grâce à la boucle", "Trouver le 10e élément d'une suite rouge, bleu, rouge, bleu…", "Réciter « one, two, three, four, five »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Ça y est, ma fusée s'est posée sur Mars, la planète rouge !", "Hello, Kompanions! That's it, my rocket has landed on Mars, the red planet!"],
    s1_b: ["Pourquoi est-elle rouge ? Parce que son sol est couvert d'une poussière couleur rouille. Et ici, il y a la plus haute montagne de toutes les planètes !", "Why is it red? Because its ground is covered in rust-coloured dust. And here stands the highest mountain of all the planets!"],
    s2_a: ["Tout en haut, il y a une antenne. De là-haut, je pourrai appeler mes amis les savants, pour leur dire que les enfants de la Terre sont très malins !", "Right at the top, there's an antenna. From up there, I can call my friends the scientists, to tell them that Earth children are very clever!"],
    s2_b: ["Mais pour monter, il faut grimper des escaliers : en haut, à droite, en haut, à droite, en haut, à droite… Ouf ! C'est long à écrire !", "But to get up there, I must climb stairs: up, right, up, right, up, right… Phew! That takes ages to write!"],
    s3_a: ["Heureusement, j'ai un bloc magique : la boucle répète. Elle répète des flèches, jusqu'à trois fois ! Kompagnon, grimpons ensemble, et ramassons trois cristaux de Mars.", "Luckily, I have a magic block: the repeat loop. It repeats arrows, up to three times! Kompanion, let's climb together, and pick up three Mars crystals."],
    // Les devinettes
    q1_q: ["Quel programme me fait monter tout l'escalier, jusqu'à l'antenne ?", "Which program takes me up the whole staircase, to the antenna?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A commence par aller à droite : je fonce dans un rocher ! Dans cet escalier, on monte d'abord.", "Program A starts by going right: I crash into a rock! On these stairs, we go up first."],
    q1_hc: ["Le programme C répète seulement deux fois. Je m'arrête au milieu de l'escalier ! Essaie encore.", "Program C only repeats twice. I stop halfway up the stairs! Try again."],
    q1_good: ["Bravo ! Répète trois fois : en haut, à droite. Me voilà tout en haut !", "Well done! Repeat three times: up, right. Here I am at the very top!"],
    q2_q: ["Regarde mon collier de perles de Mars : rouge, bleu, rouge, bleu… De quelle couleur est la dixième perle ?", "Look at my Mars bead necklace: red, blue, red, blue… What colour is the tenth bead?"],
    q2_oa: ["Bleue ?", "Blue?"],
    q2_ob: ["Rouge ?", "Red?"],
    q2_oc: ["Verte ?", "Green?"],
    q2_hb: ["Compte les perles avec ton doigt, jusqu'à dix : rouge, bleu, rouge, bleu… Sur quelle couleur tombe le dix ?", "Count the beads with your finger, up to ten: red, blue, red, blue… Which colour does ten land on?"],
    q2_hc: ["Il n'y a pas de perle verte dans ce collier ! Seulement du rouge et du bleu.", "There are no green beads in this necklace! Only red and blue."],
    q2_good: ["Exactement ! Rouge, bleu, rouge, bleu… la dixième perle est bleue. Le motif se répète, comme une boucle !", "Exactly! Red, blue, red, blue… the tenth bead is blue. The pattern repeats, like a loop!"],
    q3_q: ["Écoute la comptine : one, two, three… Quel nombre vient juste après ?", "Listen to the rhyme: one, two, three… Which number comes right after?"],
    q3_oa: ["Two ?", "Two?"],
    q3_ob: ["Five ?", "Five?"],
    q3_oc: ["Four ?", "Four?"],
    q3_ha: ["Non ! « Two », c'est deux. Il vient avant three. Essaie encore !", "No! Two comes before three. Try again!"],
    q3_hb: ["Presque ! « Five », c'est cinq. Juste après three, il y a un autre nombre. Essaie encore !", "Nearly! Five comes a little later. Right after three, there's another number. Try again!"],
    q3_good: ["Yes ! « Four », c'est quatre. Répète avec moi : one, two, three, four, five !", "Yes! Four. Say it with me: one, two, three, four, five!"],
    // Le mot du jour
    def_1: ["Quand les mêmes flèches reviennent plusieurs fois, je peux utiliser une boucle.", "When the same arrows come back several times, I can use a loop."],
    def_2: ["Au lieu d'écrire six flèches : en haut, à droite, en haut, à droite, en haut, à droite, j'écris : répète trois fois, en haut, à droite.", "Instead of writing six arrows: up, right, up, right, up, right, I write: repeat three times, up, right."],
    def_3: ["Pour faire une boucle, appuie sur Répète, mets les flèches dedans, puis appuie sur Fin de boucle. Touche le nombre pour le changer.", "To make a loop, press Repeat, put the arrows inside, then press End loop. Tap the number to change it."],
    def_4: ["Répète avec moi : une boucle, ça répète ! Allez, grimpons les escaliers de Mars !", "Say it with me: a loop repeats! Come on, let's climb the stairs of Mars!"],
    // Écran des défis
    hub_done: ["J'ai mes trois cristaux ! Appuie sur le bouton pour grimper jusqu'à l'antenne.", "I have my three crystals! Press the button to climb up to the antenna."],
    ok_1: ["Bravo ! Voilà le premier cristal de Mars !", "Well done! Here's the first Mars crystal!"],
    ok_2: ["Bravo ! Voilà le deuxième cristal de Mars !", "Well done! Here's the second Mars crystal!"],
    ok_3: ["Bravo ! Voilà le troisième cristal de Mars !", "Well done! Here's the third Mars crystal!"],
    p_next: ["Encore un escalier ! Pense à la boucle.", "Another staircase! Remember the loop."],
    p_win: ["Pile poil ! La boucle m'a fait grimper !", "Spot on! The loop made me climb!"],
    p_rock: ["Aïe ! Un rocher de Mars ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A Mars rock! I can't go over it. Change your program!"],
    p_out: ["Oups ! Je suis sorti de la montagne. As-tu répété trop de fois ?", "Oops! I went off the mountain. Did you repeat too many times?"],
    p_miss: ["Oups ! Je ne suis pas arrivé à l'antenne. Compte les marches : combien de fois faut-il répéter ?", "Oops! I didn't reach the antenna. Count the steps: how many times must we repeat?"],
    p_forgot: ["Je suis à l'antenne, mais j'ai oublié le cristal en chemin !", "I'm at the antenna, but I forgot the crystal on the way!"],
    w_next: ["Encore un ! Trouve la carte fausse : une flèche, ou le nombre de la boucle.", "Another one! Find the wrong card: an arrow, or the loop's number."],
    w_win: ["Pile poil ! La boucle est réparée !", "Spot on! The loop is fixed!"],
    w_miss: ["Ce n'est pas encore ça. Compte les marches avec ton doigt, puis essaie une autre réparation !", "Not quite. Count the steps with your finger, then try another fix!"],
    d1_intro: ["Défi numéro un ! Ces programmes ont une boucle… et un bug.", "Challenge number one! These programs have a loop… and a bug."],
    d1_rule: ["Touche la carte fausse. Si c'est la boucle, choisis le bon nombre de tours. Sinon, choisis la bonne flèche.", "Tap the wrong card. If it's the loop, choose the right number of turns. If not, choose the right arrow."],
    d1_end: ["Bravo ! Tu sais réparer une boucle !", "Well done! You know how to fix a loop!"],
    d2_intro: ["Défi numéro deux ! Cette fois, tu n'as pas assez de cartes pour écrire toutes les flèches.", "Challenge number two! This time, you don't have enough cards to write all the arrows."],
    d2_rule: ["Utilise la boucle ! Appuie sur Répète, mets tes flèches dedans, puis appuie sur Fin de boucle.", "Use the loop! Press Repeat, put your arrows inside, then press End loop."],
    d2_end: ["Génial ! Avec la boucle, tu grimpes avec très peu de cartes !", "Great! With the loop, you climb with very few cards!"],
    d3_intro: ["Dernier défi ! Un escalier, un chemin tout droit, et un cristal à ramasser.", "Last challenge! A staircase, a straight path, and a crystal to pick up."],
    d3_rule: ["Mets une boucle pour l'escalier, puis des flèches pour le reste. Passe par le cristal !", "Use a loop for the stairs, then arrows for the rest. Go through the crystal!"],
    d3_end: ["Bravo ! Tu es un vrai alpiniste de Mars !", "Well done! You're a real Mars mountain climber!"],
    t_1: ["Dernière montée ! Il y a deux escaliers, et un cristal sur le palier. Puis l'antenne, tout en haut.", "Last climb! There are two staircases, and a crystal on the landing. Then the antenna, right at the top."],
    t_code: ["Tu n'as pas assez de cartes pour tout écrire : utilise des boucles ! Puis appuie sur le bouton Go.", "You don't have enough cards to write everything: use loops! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher de Mars ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A Mars rock! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti de la montagne. Vérifie le nombre de tours de tes boucles !", "Oops! I went off the mountain. Check the number of turns in your loops!"],
    t_miss: ["Je ne suis pas arrivé à l'antenne. Regarde où je suis, et change ton programme !", "I didn't reach the antenna. Look where I am, and change your program!"],
    t_forgot: ["Je suis à l'antenne, mais j'ai oublié le cristal sur le palier !", "I'm at the antenna, but I forgot the crystal on the landing!"],
    t_win: ["Pile poil ! Je suis au sommet. Allô, allô, les savants ? Ici le Professeur Pile Poil !", "Spot on! I'm at the top. Hello, hello, scientists? This is Professor Pile Poil!"],
    t_final: ["Grâce à toi, j'ai grimpé tous les escaliers de Mars. Mes amis vont me répondre… Je me demande ce qu'ils vont dire !", "Thanks to you, I climbed all the stairs of Mars. My friends are going to answer… I wonder what they'll say!"],
    end_p: ["Bravo, Kompagnon ! Tu sais utiliser la boucle répète pour écrire un trajet avec moins de cartes !", "Well done, Kompanion! You can use the repeat loop to write a path with fewer cards!"],
    // Écrans
    ui_title: ["Les escaliers\nde Mars", "The stairs\nof Mars"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/3)", "THE RIDDLE (1/3)"],
    ui_q_h2: ["LES MATHS (2/3)", "MATHS (2/3)"],
    ui_q_h3: ["L'ANGLAIS (3/3)", "ENGLISH (3/3)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["bleue", "blue"],
    ui_q2b: ["rouge", "red"],
    ui_q2c: ["verte", "green"],
    ui_q3a: ["two", "two"],
    ui_q3b: ["five", "five"],
    ui_q3c: ["four", "four"],
    ui_algo_w: ["BOUCLE", "LOOP"],
    ui_algo_d: ["Une **boucle** **répète** des flèches plusieurs fois. Répète 3 fois « haut, droite » : 6 pas avec seulement 3 cartes !", "A **loop** **repeats** arrows several times. Repeat « up, right » 3 times: 6 steps with only 3 cards!"],
    ui_algo_btn: ["Grimper les escaliers", "Climb the stairs"],
    ui_hub_h: ["LA MONTAGNE DE MARS", "THE MARS MOUNTAIN"],
    ui_hub_note: ["Chaque défi réussi rapporte un cristal de Mars.", "Each challenge won gives you a Mars crystal."],
    ui_lv1: ["Cristal 1", "Crystal 1"],
    ui_lv2: ["Cristal 2", "Crystal 2"],
    ui_lv3: ["Cristal 3", "Crystal 3"],
    ui_d1_t: ["Défi 1 · La boucle boguée", "Challenge 1 · The buggy loop"],
    ui_d1_s: ["Trop ou pas assez de tours ?", "Too many or too few turns?"],
    ui_d2_t: ["Défi 2 · Les escaliers", "Challenge 2 · The stairs"],
    ui_d2_s: ["Grimper avec une boucle", "Climb with a loop"],
    ui_d3_t: ["Défi 3 · Le cristal", "Challenge 3 · The crystal"],
    ui_d3_s: ["Une boucle et des flèches", "A loop and some arrows"],
    ui_done_btn: ["Monter au sommet", "Climb to the top"],
    ui_d1_h: ["DÉFI 1 · LA BOUCLE BOGUÉE", "CHALLENGE 1 · THE BUGGY LOOP"],
    ui_d2_h: ["DÉFI 2 · LES ESCALIERS", "CHALLENGE 2 · THE STAIRS"],
    ui_d3_h: ["DÉFI 3 · LE CRISTAL", "CHALLENGE 3 · THE CRYSTAL"],
    ui_s4_h: ["LE SOMMET DE MARS", "THE TOP OF MARS"],
    ui_b_q1: ["Devinette : répète trois fois", "Riddle: repeat three times"],
    ui_b_q2: ["Maths : la dixième perle", "Maths: the tenth bead"],
    ui_b_q3: ["Anglais : one, two, three, four", "English: one, two, three, four"],
    ui_b_d1: ["Défi 1 : la boucle boguée", "Challenge 1: the buggy loop"],
    ui_b_d2: ["Défi 2 : les escaliers", "Challenge 2: the stairs"],
    ui_b_d3: ["Défi 3 : le cristal", "Challenge 3: the crystal"],
    ui_b_trip: ["Le sommet de Mars", "The top of Mars"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
PIX.cristal = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 1 L13 6 L8 15 L3 6 Z" fill="#ff5a8a" stroke="#120a2e" stroke-width="1"/><path d="M8 1 L8 15 M3 6 H13" stroke="#ffc0d6" stroke-width="1"/></svg>`;
const perle = c => `<span style="width:24px;height:24px;border-radius:50%;display:block;background:${c};border:3px solid #120a2e"></span>`;
const ROUGE = '#ff5a4a', BLEU = '#4fa8ff', VERT = '#5fd35a';
/* petit programme de devinette, avec la boucle */
const miniCard = n => typeof n === 'object'
  ? `<span class="loopgrp" style="padding:2px;gap:2px"><span class="card loop" style="width:auto!important;padding:0 3px">${LOOP_ICON}<b class="lx" style="font-size:9px;padding:1px 2px">×${n.rep}</b></span>${n.body.map(miniCard).join('')}</span>`
  : `<span class="card">${arrowSvg(n)}</span>`;
const flatMoves = list => list.flatMap(n => typeof n === 'object' ? Array(n.rep).fill(n.body).flat() : [n]);
const quizBoard = (o, prog) => `<span class="mbx">${miniBoard(4, 4, Object.assign({path:flatMoves(prog), noProg:true, grass:true, goalPix:'antenna'}, o))}<span class="mprog"><span class="card start">GO</span>${prog.map(miniCard).join('')}</span></span>`;
const QB = {start:[0,3], goal:[3,0], rocks:[[1,3],[2,2],[3,1]]};
const MARS = ['#b4472a', '#d9643a'];
const ESCALIER = `<svg viewBox="0 0 60 60" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 60 V48 H12 V36 H24 V24 H36 V12 H48 V0 H60 V60 Z" fill="#8f3520" stroke="#120a2e" stroke-width="2"/></svg>`;
function montagneSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#2a1240" stroke="#120a2e" stroke-width="4"/>
    <path d="M12 218 V186 H48 V146 H84 V106 H120 V66 H158 V218 Z" fill="#b4472a" stroke="#120a2e" stroke-width="3"/>
    <rect x="137" y="30" width="4" height="36" fill="#cfc6ff"/><circle cx="139" cy="28" r="6" fill="#7ff7ff" stroke="#120a2e" stroke-width="2"/>
    ${[[30,170],[66,130],[102,90]].map(([x,y], i) => `<path d="M${x} ${y-16} l10 10 l-10 18 l-10 -18 z" fill="${C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/>`).join('')}
    ${done >= 3 ? '<path d="M20 200 L36 180 L54 160 L72 140 L90 120 L108 100 L126 80 L140 64" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 5" fill="none"/>' : ''}`);
}
const CFG = {
  item: 'cristal', goalPix: 'antenna', blocs: ['loop'], repMax: 3,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky');
        const m = put(`<img class="actor" src="${A.mars}" alt="Mars" style="left:70%;top:8%;width:8%;transition:all 1.6s ease-in">`);
        const f = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:10%;top:60%;width:8%;transition:all 1.6s ease-in">`);
        await wait(100, my); m.style.width = '60%'; m.style.left = '20%'; m.style.top = '-10%'; f.style.left = '45%'; f.style.top = '30%'; beep(300, 400, 'sawtooth');
        await wait(1800, my);
        clear('sky'); put(ground(...MARS));
        put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:12%;top:42%;width:8%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '22%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        put(`<div class="actor pop" style="left:52%;top:20%;width:40%">${ESCALIER}</div>`); beep(400, 120);
        put(`<span class="actor pop" style="left:86%;top:4%;width:6%">${PIX.antenna}</span>`); beep(1200, 80, 'sine');
        await talk('s2_a', my);
        ['U','R','U','R','U','R'].forEach((d, i) => setTimeout(() => { put(`<span class="actor pop card" style="left:${4 + i*7}%;top:6%;width:6%;height:auto;aspect-ratio:1">${arrowSvg(d)}</span>`); beep(500 + i*60, 60); }, i*350));
        await talk('s2_b', my);
      },
      async my => {
        put(`<span class="actor pop loopgrp" style="left:4%;top:20%"><span class="card loop">${LOOP_ICON}<b class="lx">×3</b></span><span class="card">${arrowSvg('U')}</span><span class="card">${arrowSvg('R')}</span></span>`); jingle();
        [[60,64],[72,46],[84,30]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.cristal}</span>`); beep(900 + i*150, 80); }, 600 + i*400));
        await talk('s3_a', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(ground(...MARS)); put(`<img class="actor" src="${A.fusee}" alt="" style="left:12%;top:42%;width:8%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:22%;top:22%;width:14%">`); put(`<div class="actor" style="left:52%;top:20%;width:40%">${ESCALIER}</div>`); put(`<span class="actor" style="left:86%;top:4%;width:6%">${PIX.antenna}</span>`); [[60,64],[72,46],[84,30]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:3.5%">${PIX.cristal}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => quizBoard(QB, [{rep:3, body:['R','U']}])},
      {id:'q1_ob', text:'ui_q1b', pic:() => quizBoard(QB, [{rep:3, body:['U','R']}])},
      {id:'q1_oc', text:'ui_q1c', pic:() => quizBoard(QB, [{rep:2, body:['U','R']}])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:6px;flex-wrap:wrap">${Array.from({length:9}, (_, i) => perle(i % 2 ? BLEU : ROUGE)).join('')}<span style="width:30px;height:30px;display:grid;place-items:center;border:3px dashed var(--yellow);border-radius:50%;font-family:var(--f-pixel);color:var(--yellow)">?</span></div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => perle(BLEU)}, {id:'q2_ob', text:'ui_q2b', pic:() => perle(ROUGE)}, {id:'q2_oc', text:'ui_q2c', pic:() => perle(VERT)}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:2, hints:['q3_ha', 'q3_hb', null], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center;gap:12px">${big('1', 'var(--cream)')}${big('2', 'var(--cream)')}${big('3', 'var(--cream)')}${big('?')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('2')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('5')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('4')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${['U','R','U','R','U','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>→</b></div><div class="dp"><span class="loopgrp"><span class="card loop">${LOOP_ICON}<b class="lx">×3</b></span><span class="card ok">${arrowSvg('U')}</span><span class="card ok">${arrowSvg('R')}</span></span></div>`,
  hub: {svg: montagneSvg},
  defis: [
    {type:'wrong', pts:4, puzzles:[
      {W:4, H:4, start:[0,3], goal:[3,0], rocks:[[1,3],[2,2],[3,1]], prog:[{rep:2, body:['U','R']}], nums:[1,2,3]},
      {W:4, H:4, start:[0,3], goal:[3,0], rocks:[[1,3],[2,2],[3,1]], prog:[{rep:3, body:['U','U']}], nums:[1,2,3]},
      {W:6, H:4, start:[0,3], goal:[5,0], rocks:[[3,3],[4,2],[5,1]], prog:['U','R',{rep:3, body:['U','R']}], nums:[1,2,3]}]},
    {type:'free', pts:3, compte:true, puzzles:[
      {W:4, H:4, start:[0,3], goal:[3,0], rocks:[[1,3],[2,2],[3,1]], maxp:3},
      {W:5, H:4, start:[0,3], goal:[4,0], rocks:[[2,3],[3,2],[4,1]], maxp:4},
      {W:6, H:4, start:[0,3], goal:[5,0], rocks:[[3,3],[4,2],[5,1]], maxp:5}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:6, H:5, start:[0,4], goal:[5,0], items:[[5,1]], rocks:[[1,4],[2,3],[3,2]], maxp:7},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[5,3]], rocks:[[0,1],[1,2],[2,3]], maxp:7}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[[4,2]], rocks:[[2,4],[3,3],[5,2]], maxp:9, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],3], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
