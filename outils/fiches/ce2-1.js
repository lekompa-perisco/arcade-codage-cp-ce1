/* KeyQuest 1 CE2 · Des flèches aux blocs
   Programme : Blocs — le même trajet en flèches, puis en blocs de programmation (traduire des flèches en blocs).
   Liens : maths (nombres jusqu'à 1 000), anglais (My name is… I'm 8.), monde (les parties d'un ordinateur).
   Fil rouge CE2 : le Professeur voyage dans la Préhistoire avec sa machine à remonter le temps. */
({
  niveau: 'ce2', n: 1, moteur: 'cp',
  titre: "Des flèches aux blocs",
  carte: {
    resume: ["La fusée du Professeur devient une machine à remonter le temps ! Arrivé dans la Préhistoire, son ordinateur ne lit plus les flèches, mais des blocs avec des mots. Écris ses trajets en blocs et retrouve l'écran, le clavier et la souris.",
             "The Professor's rocket becomes a time machine! In Prehistory, his computer no longer reads arrows, but blocks with words. Write his paths in blocks and find the screen, the keyboard and the mouse."],
    objectif: "Traduire un trajet écrit en flèches en un programme en blocs avec des mots.",
    notions: ["Un bloc est une instruction écrite avec des mots (« aller à droite »)", "Une flèche = un bloc : le trajet ne change pas", "Lire un programme en blocs comme une phrase", "Les parties d'un ordinateur : écran, clavier, souris", "Centaines, dizaines, unités (nombres jusqu'à 1 000)"],
    competences: ["Traduire une suite de flèches en blocs", "Choisir le programme en blocs qui fait un trajet donné", "Retrouver le bloc qui manque dans un programme", "Écrire tout un trajet en blocs en évitant les obstacles", "Lire un nombre à trois chiffres (342)", "Se présenter : « My name is… I'm eight. »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Aujourd'hui, ma fusée devient une machine à remonter le temps. Direction : la Préhistoire !", "Hello, Kompanions! Today, my rocket becomes a time machine. Next stop: Prehistory!"],
    s1_b: ["Pour la piloter, il y a un ordinateur : un écran pour voir, un clavier pour écrire, et une souris pour montrer.", "To fly it, there's a computer: a screen to see, a keyboard to type, and a mouse to point."],
    s2_a: ["Boum ! Nous voilà il y a très, très longtemps. Mais l'atterrissage a tout secoué : l'écran, le clavier et la souris sont tombés dans la vallée !", "Boom! Here we are, a very, very long time ago. But the landing shook everything: the screen, the keyboard and the mouse fell into the valley!"],
    s2_b: ["Et surprise : mon nouvel ordinateur ne lit plus les flèches. Il lit des blocs, avec des mots !", "And surprise: my new computer doesn't read arrows any more. It reads blocks, with words!"],
    s3_a: ["La flèche vers la droite devient le bloc « aller à droite ». La flèche vers le haut devient « aller en haut ». Le trajet reste le même !", "The right arrow becomes the block “go right”. The up arrow becomes “go up”. The path stays the same!"],
    s3_b: ["Kompagnon, aide-moi à écrire mes trajets en blocs, et à retrouver les trois morceaux de mon ordinateur !", "Kompanion, help me write my paths in blocks, and find the three pieces of my computer!"],
    // Les devinettes
    q1_q: ["Voici mon trajet en flèches. Quel programme en blocs fait exactement le même trajet ?", "Here is my path in arrows. Which block program makes exactly the same path?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Pas tout à fait : le programme A monte trop tôt. Regarde bien l'ordre des flèches !", "Not quite: program A goes up too early. Look carefully at the order of the arrows!"],
    q1_hc: ["Attention : les flèches montent, mais le programme C dit « aller en bas ». Essaie encore !", "Careful: the arrows go up, but program C says “go down”. Try again!"],
    q1_good: ["Bravo ! Deux fois à droite, deux fois en haut, puis une fois à droite. Les mêmes étapes, écrites avec des mots !", "Well done! Right twice, up twice, then right once. The same steps, written with words!"],
    q2_q: ["Sur l'écran de ma machine, je vois trois centaines, quatre dizaines et deux unités. Quel nombre est-ce ?", "On my machine's screen, I see three hundreds, four tens and two ones. Which number is it?"],
    q2_oa: ["Trois cent quarante-deux ?", "Three hundred and forty-two?"],
    q2_ob: ["Quatre cent trente-deux ?", "Four hundred and thirty-two?"],
    q2_oc: ["Trois mille quarante-deux ?", "Three thousand and forty-two?"],
    q2_hb: ["Attention à l'ordre : d'abord les centaines, puis les dizaines, puis les unités. Il y a trois centaines !", "Careful with the order: first the hundreds, then the tens, then the ones. There are three hundreds!"],
    q2_hc: ["Presque ! Mais il n'y a pas de milliers ici. Trois centaines, quatre dizaines, deux unités : cela fait trois chiffres.", "Nearly! But there are no thousands here. Three hundreds, four tens, two ones: that makes three digits."],
    q2_good: ["Exactement ! Trois cent quarante-deux : trois centaines, quatre dizaines et deux unités.", "Exactly! Three hundred and forty-two: three hundreds, four tens and two ones."],
    q3_q: ["Une enfant de la Préhistoire me dit : « Hello! My name is Oko. I'm eight. » Quel âge a Oko ?", "A Prehistoric child tells me: “Hello! My name is Oko. I'm eight.” How old is Oko?"],
    q3_oa: ["Quatre-vingts ans ?", "Eighty?"],
    q3_ob: ["Dix-huit ans ?", "Eighteen?"],
    q3_oc: ["Huit ans ?", "Eight?"],
    q3_ha: ["Non ! Quatre-vingts, en anglais, c'est « eighty ». Écoute bien : Oko dit « eight ».", "No! That would be “eighty”. Listen carefully: Oko says “eight”."],
    q3_hb: ["Non ! Dix-huit, en anglais, c'est « eighteen ». Oko dit juste « eight ».", "No! That would be “eighteen”. Oko just says “eight”."],
    q3_good: ["Yes ! « I'm eight », ça veut dire « j'ai huit ans ». Et toi ? Répète avec moi, avec ton prénom : My name is… I'm eight !", "Yes! “I'm eight” means she is eight years old. And you? Say it with me, with your name: My name is… I'm eight!"],
    q4_q: ["Sur l'ordinateur de ma machine, avec quelle partie est-ce que j'écris les mots des blocs ?", "On my machine's computer, which part do I use to type the words of the blocks?"],
    q4_oa: ["Avec l'écran ?", "The screen?"],
    q4_ob: ["Avec le clavier ?", "The keyboard?"],
    q4_oc: ["Avec la souris ?", "The mouse?"],
    q4_ha: ["Non ! L'écran sert à voir les images et les mots. Essaie encore !", "No! The screen is for seeing pictures and words. Try again!"],
    q4_hc: ["Non ! La souris sert à montrer et à cliquer. Pour écrire, il faut des touches !", "No! The mouse is for pointing and clicking. To type, you need keys!"],
    q4_good: ["Bravo ! Le clavier et ses touches servent à écrire. L'écran affiche, et la souris montre.", "Well done! The keyboard and its keys are for typing. The screen shows, and the mouse points."],
    // Le mot du jour
    def_1: ["Un bloc, c'est une instruction écrite avec des mots, comme « aller à droite ».", "A block is an instruction written with words, like “go right”."],
    def_2: ["Chaque flèche a son bloc. Avec les blocs, on lit le programme comme une phrase.", "Every arrow has its block. With blocks, you read the program like a sentence."],
    def_3: ["Répète avec moi : une flèche, un bloc. Même trajet, mêmes étapes !", "Say it with me: one arrow, one block. Same path, same steps!"],
    def_4: ["Allez, écrivons mes trajets en blocs !", "Come on, let's write my paths in blocks!"],
    // Écran des défis
    hub_done: ["Les trois morceaux sont retrouvés ! Appuie sur le bouton pour aller jusqu'à la grotte d'Oko.", "All three pieces are found! Press the button to go to Oko's cave."],
    ok_1: ["Bravo ! Voilà l'écran !", "Well done! Here's the screen!"],
    ok_2: ["Bravo ! Voilà le clavier !", "Well done! Here's the keyboard!"],
    ok_3: ["Bravo ! Voilà la souris ! Mon ordinateur est complet.", "Well done! Here's the mouse! My computer is complete."],
    d1_intro: ["Défi numéro un ! Mon ordinateur attend un trajet, écrit en blocs.", "Challenge number one! My computer is waiting for a path, written in blocks."],
    d1_rule: ["Touche les blocs pour écrire le trajet jusqu'à la grotte, puis appuie sur Go. Évite les rochers !", "Tap the blocks to write the path to the cave, then press Go. Avoid the rocks!"],
    d1_end: ["Bravo ! Tu écris déjà tes trajets en blocs !", "Well done! You already write your paths in blocks!"],
    d2_intro: ["Défi numéro deux ! Dans ces programmes, un bloc est tombé.", "Challenge number two! In these programs, a block has fallen out."],
    d2_rule: ["Lis les blocs un par un, comme une phrase. Puis choisis le bloc qui manque, à la place du point d'interrogation.", "Read the blocks one by one, like a sentence. Then choose the missing block, in place of the question mark."],
    d2_end: ["Génial ! Tu lis les blocs comme un vrai programmeur !", "Great! You read blocks like a real programmer!"],
    d3_intro: ["Dernier défi ! Les trajets sont plus longs, avec des pierres de silex à ramasser.", "Last challenge! The paths are longer, with flint stones to pick up."],
    d3_rule: ["Écris tout le programme en blocs : passe par les silex, évite les rochers, et finis à la grotte !", "Write the whole program in blocks: go through the flints, avoid the rocks, and finish at the cave!"],
    d3_end: ["Bravo ! Tu es un vrai programmeur de blocs !", "Well done! You're a real block programmer!"],
    p_next: ["Encore un ! Écris le trajet en blocs jusqu'à la grotte.", "Another one! Write the path in blocks to the cave."],
    p_win: ["Pile poil ! Le trajet en blocs est parfait !", "Spot on! The block path is perfect!"],
    p_rock: ["Aïe ! Un rocher ! Je ne peux pas passer dessus. Change tes blocs pour le contourner !", "Ouch! A rock! I can't go over it. Change your blocks to go around it!"],
    p_out: ["Oups ! Je suis sorti de la vallée. Change tes blocs, et réessaie !", "Oops! I went out of the valley. Change your blocks, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la grotte. Regarde où je suis, et change tes blocs !", "Oops! I didn't reach the cave. Look where I am, and change your blocks!"],
    p_forgot: ["Je suis à la grotte, mais j'ai oublié une pierre de silex en chemin !", "I'm at the cave, but I forgot a flint stone on the way!"],
    m_next: ["Encore un ! Quel bloc manque dans ce programme ?", "Another one! Which block is missing from this program?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas le bon bloc : je ne suis pas arrivé au bon endroit. Essaie un autre bloc !", "That's not the right block: I didn't get to the right place. Try another block!"],
    // Défi final
    t_1: ["Oko m'invite dans la grotte de sa famille. En chemin, il faut ramasser deux pierres de silex pour allumer le feu.", "Oko invites me to her family's cave. On the way, we must pick up two flint stones to light the fire."],
    t_code: ["Écris tout le programme en blocs. Attention aux rochers ! Puis appuie sur le bouton Go.", "Write the whole program in blocks. Watch out for the rocks! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A rock! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti de la vallée. Change ton programme !", "Oops! I went out of the valley. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à la grotte. Regarde où je suis, et change ton programme !", "I didn't reach the cave. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la grotte, mais il manque une pierre de silex ! Passe par les deux.", "I'm at the cave, but a flint stone is missing! Go through both."],
    t_win: ["Pile poil ! Nous voilà à la grotte !", "Spot on! Here we are at the cave!"],
    t_final: ["Grâce à toi, mon ordinateur lit les blocs, et Oko a de quoi allumer le feu. Merci, Kompagnon ! La Préhistoire nous attend.", "Thanks to you, my computer reads blocks, and Oko can light the fire. Thank you, Kompanion! Prehistory is waiting for us."],
    end_p: ["Bravo, Kompagnon ! Tu sais écrire un trajet en flèches, puis le même trajet en blocs !", "Well done, Kompanion! You can write a path in arrows, then the same path in blocks!"],
    // Écrans
    ui_title: ["Des flèches\naux blocs", "From arrows\nto blocks"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["L'ORDINATEUR (4/4)", "THE COMPUTER (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["342", "342"],
    ui_q2b: ["432", "432"],
    ui_q2c: ["3 042", "3,042"],
    ui_q3a: ["80 ans", "80"],
    ui_q3b: ["18 ans", "18"],
    ui_q3c: ["8 ans", "8"],
    ui_q4a: ["L'écran", "The screen"],
    ui_q4b: ["Le clavier", "The keyboard"],
    ui_q4c: ["La souris", "The mouse"],
    ui_algo_w: ["BLOC", "BLOCK"],
    ui_algo_d: ["Un **bloc**, c'est une **instruction** écrite avec des **mots**. La flèche vers la droite devient le bloc **aller à droite**.", "A **block** is an **instruction** written with **words**. The right arrow becomes the block **go right**."],
    ui_algo_btn: ["Écrire en blocs", "Write in blocks"],
    ui_hub_h: ["L'ORDINATEUR", "THE COMPUTER"],
    ui_hub_note: ["Chaque défi réussi rapporte un morceau de l'ordinateur.", "Each challenge won gives you a piece of the computer."],
    ui_lv1: ["Écran", "Screen"],
    ui_lv2: ["Clavier", "Keyboard"],
    ui_lv3: ["Souris", "Mouse"],
    ui_d1_t: ["Défi 1 · Mes premiers blocs", "Challenge 1 · My first blocks"],
    ui_d1_s: ["Écrire un trajet en blocs", "Write a path in blocks"],
    ui_d2_t: ["Défi 2 · Le bloc perdu", "Challenge 2 · The lost block"],
    ui_d2_s: ["Retrouver le bloc qui manque", "Find the missing block"],
    ui_d3_t: ["Défi 3 · Les pierres de silex", "Challenge 3 · The flint stones"],
    ui_d3_s: ["Écrire un long trajet en blocs", "Write a long path in blocks"],
    ui_done_btn: ["Le chemin de la grotte", "The way to the cave"],
    ui_d1_h: ["DÉFI 1 · MES PREMIERS BLOCS", "CHALLENGE 1 · MY FIRST BLOCKS"],
    ui_d2_h: ["DÉFI 2 · LE BLOC PERDU", "CHALLENGE 2 · THE LOST BLOCK"],
    ui_d3_h: ["DÉFI 3 · LES PIERRES DE SILEX", "CHALLENGE 3 · THE FLINT STONES"],
    ui_s4_h: ["LE CHEMIN DE LA GROTTE", "THE WAY TO THE CAVE"],
    ui_b_q1: ["Devinette : flèches et blocs", "Riddle: arrows and blocks"],
    ui_b_q2: ["Maths : 342", "Maths: 342"],
    ui_b_q3: ["Anglais : I'm eight", "English: I'm eight"],
    ui_b_q4: ["Ordinateur : le clavier", "Computer: the keyboard"],
    ui_b_d1: ["Défi 1 : mes premiers blocs", "Challenge 1: my first blocks"],
    ui_b_d2: ["Défi 2 : le bloc perdu", "Challenge 2: the lost block"],
    ui_b_d3: ["Défi 3 : les pierres de silex", "Challenge 3: the flint stones"],
    ui_b_trip: ["Le chemin de la grotte", "The way to the cave"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
const flatP = p => p.flatMap(x => typeof x === 'object' ? Array.from({length:x.rep}, () => x.body).flat() : [x]).filter(d => d !== 'P');
PIX.silex = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 2h4l4 5-2 7H4L2 8z" fill="#8f9bc4" stroke="#120a2e" stroke-width="1"/><path d="M6 4h3l2 3-4 1z" fill="#d6dcf2"/><path d="M5 11h6v1H5z" fill="#5a648a"/></svg>`;
PIX.grotte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 15V9l3-5h8l3 5v6z" fill="#9a7650" stroke="#120a2e" stroke-width="1"/><path d="M5 15v-4h1v-1h4v1h1v4z" fill="#120a2e"/><path d="M4 6h3v1H4z" fill="#c8a070"/><path d="M7 13h2v2H7z" fill="#ff9a3c"/></svg>`;
PIX.ecran = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="9" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="3" y="4" width="5" height="2" fill="#bfe6ff"/><rect x="7" y="12" width="2" height="2" fill="#120a2e"/><rect x="4" y="14" width="8" height="1" fill="#120a2e"/></svg>`;
PIX.clavier = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0.5" y="5.5" width="15" height="7" fill="#d8d0f0" stroke="#120a2e" stroke-width="1"/><path d="M2 7h2v1H2zM5 7h2v1H5zM8 7h2v1H8zM11 7h2v1h-2zM3 9h2v1H3zM6 9h2v1H6zM9 9h2v1H9zM12 9h1v1h-1zM4 11h8v-0.6H4z" fill="#120a2e"/></svg>`;
PIX.souris = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 5h6v7l-1 2H6l-1-2z" fill="#d8d0f0" stroke="#120a2e" stroke-width="1"/><path d="M8 1v4M5 8h6M8 5v3" stroke="#120a2e" stroke-width="1"/></svg>`;
/* nombre en blocs de base dix : centaines (plaques), dizaines (barres), unités (cubes) */
const base10 = (c, d, u) => `<svg viewBox="0 0 ${c*46 + d*14 + u*14 + 30} 44" style="height:70px;max-width:100%" shape-rendering="crispEdges" aria-hidden="true">
  ${Array.from({length:c}, (_, i) => `<rect x="${i*46 + 2}" y="2" width="40" height="40" fill="#4fa8ff" stroke="#120a2e" stroke-width="2"/><path d="M${i*46+2} 12h40M${i*46+2} 22h40M${i*46+2} 32h40M${i*46+12} 2v40M${i*46+22} 2v40M${i*46+32} 2v40" stroke="#120a2e" stroke-width=".6"/>`).join('')}
  ${Array.from({length:d}, (_, i) => `<rect x="${c*46 + 10 + i*14}" y="2" width="9" height="40" fill="#ffd23f" stroke="#120a2e" stroke-width="2"/>`).join('')}
  ${Array.from({length:u}, (_, i) => `<rect x="${c*46 + d*14 + 20 + i*14}" y="32" width="9" height="9" fill="#ff5a8a" stroke="#120a2e" stroke-width="2"/>`).join('')}</svg>`;
function ordiSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#2a1f5a" stroke="#120a2e" stroke-width="4"/>
    <rect x="30" y="30" width="110" height="80" fill="${C(0)}" stroke="#120a2e" stroke-width="4" ${dash(0)}/>
    <rect x="75" y="110" width="20" height="20" fill="#120a2e"/><rect x="55" y="128" width="60" height="8" fill="#120a2e"/>
    <rect x="22" y="155" width="92" height="40" fill="${C(1)}" stroke="#120a2e" stroke-width="4" ${dash(1)}/>
    ${[0,1,2,3,4].map(i => `<rect x="${30 + i*16}" y="164" width="10" height="8" fill="#120a2e" opacity=".45"/><rect x="${30 + i*16}" y="178" width="10" height="8" fill="#120a2e" opacity=".45"/>`).join('')}
    <rect x="124" y="152" width="24" height="38" fill="${C(2)}" stroke="#120a2e" stroke-width="4" ${dash(2)}/>
    <path d="M124 166h24M136 152v14" stroke="#120a2e" stroke-width="3"/>`);
}
const decor = (put, ground) => {
  put(ground('#4f8a3a', '#6aa84a'));
  put(`<span class="actor" style="left:76%;top:30%;width:14%">${PIX.grotte}</span>`);
  put(`<img class="actor" src="${A.fusee}" alt="La machine à remonter le temps" style="left:58%;top:42%;width:7%">`);
};
const CFG = {
  item: 'silex', goalPix: 'grotte', mots: true, blocs: [],
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#24603a', '#3f8f4a'));
        put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:62%;top:40%;width:7%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '30%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        ['ecran','clavier','souris'].forEach((k, i) => setTimeout(() => { put(`<span class="actor pop" style="left:${46 + i*9}%;top:12%;width:7%">${PIX[k]}</span>`); beep(800 + i*150, 80); }, i*500));
        await talk('s1_b', my);
      },
      async my => {
        clear('sky'); decor(put, ground);
        put(`<div class="sbub big pop" style="left:40%;top:8%">${UE('ui_i_oups')}</div>`);
        const pr = put(`<img class="actor shake" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`);
        buzz();
        [[12,66],[40,74],[88,64]].forEach(([x,y], i) => { const k = ['ecran','clavier','souris'][i]; const e = put(`<span class="actor" style="left:58%;top:40%;width:5%;transition:all 1s">${PIX[k]}</span>`); setTimeout(() => { e.style.left = x + '%'; e.style.top = y + '%'; }, 100 + i*200); });
        await wait(800, my); pr.classList.remove('shake'); pr.classList.add('bob');
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        put(`<div class="actor pop" style="left:34%;top:4%"><span class="card" style="cursor:default">${arrowSvg('R')}</span></div>`);
        await wait(500, my);
        put(`<div class="actor pop" style="left:44%;top:6%;font-family:var(--f-pixel);color:var(--yellow)">→</div>`);
        put(`<div class="actor pop" style="left:50%;top:4%"><span class="card w" style="cursor:default">${cardInner(toNode('R'))}</span></div>`);
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); decor(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`); [[12,66],[40,74],[88,64]].forEach(([x,y], i) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:5%">${PIX[['ecran','clavier','souris'][i]]}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'grotte', path:['R','R','U','U','R'], grass:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => BL(['R','U','U','R','R'])},
            {id:'q1_ob', text:'ui_q1b', pic:() => BL(['R','R','U','U','R'])},
            {id:'q1_oc', text:'ui_q1c', pic:() => BL(['R','R','D','D','R'])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center">${base10(3, 4, 2)}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('342')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('432')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('3042')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:2, hints:['q3_ha', 'q3_hb', null], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('« I\'m eight. »', 'var(--cyan)')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('80')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('18')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('8')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:1, hints:['q4_ha', null, 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => ico('ecran')}, {id:'q4_ob', text:'ui_q4b', pic:() => ico('clavier')}, {id:'q4_oc', text:'ui_q4c', pic:() => ico('souris')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${['R','R','U'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>→</b></div><div class="dp">${['R','R','U'].map(d => `<span class="card w">${cardInner(toNode(d))}</span>`).join('')}</div>`,
  hub: {svg: ordiSvg},
  defis: [
    {type:'free', pts:3, puzzles:[
      {W:5, H:3, start:[0,2], goal:[4,0], rocks:[[2,2],[1,0]], maxp:8},
      {W:5, H:4, start:[0,0], goal:[4,3], rocks:[[2,1],[1,3],[3,3]], maxp:10},
      {W:6, H:4, start:[0,3], goal:[5,1], rocks:[[2,3],[3,1],[1,1]], maxp:10}]},
    {type:'missing', pts:2, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], rocks:[[1,2]], prog:['R','R','U',null,'U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[3,2]], rocks:[[1,1],[4,1]], prog:['R','R','D','D',null,'R','D','R']},
      {W:6, H:4, start:[5,3], goal:[0,0], items:[[2,1]], rocks:[[4,2],[1,2],[2,0]], prog:['U','U','L',null,'L','L','U','L']}]},
    {type:'free', pts:2, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,1]], rocks:[[1,1],[3,2],[4,0]], maxp:12},
      {W:6, H:5, start:[0,0], goal:[5,4], items:[[1,3],[4,1]], rocks:[[2,1],[2,3],[4,3]], maxp:14}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[[1,1],[5,3]], rocks:[[2,1],[3,3],[5,1],[1,3]], maxp:18},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
