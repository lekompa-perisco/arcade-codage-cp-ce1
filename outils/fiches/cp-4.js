/* KeyQuest 4 CP · La pluie de météorites
   Programme : Séquences · Debug — déboguer une séquence avec 2 obstacles.
   Liens : maths (la dizaine), anglais (school objects : pen, book, bag), monde (le ciel, les étoiles filantes). */
({
  niveau: 'cp', n: 4, moteur: 'cp',
  titre: "La pluie de météorites",
  carte: {
    resume: ["Une pluie de météorites est tombée dans le parc, et les programmes de vol du Professeur foncent dedans ! Trouve les flèches fausses, répare-les, et ramasse trois éclats d'étoile avant le grand décollage.",
             "A meteor shower fell into the park, and the Professor's flight programs crash into the meteorites! Find the wrong arrows, fix them, and pick up three star sparkles before the big take-off."],
    objectif: "Déboguer un programme plus long, avec plusieurs obstacles.",
    notions: ["Bug : une flèche fausse fait foncer dans un obstacle", "Déboguer : suivre le programme flèche par flèche, trouver l'erreur, la réparer", "Contourner deux obstacles", "Une dizaine, c'est dix unités"],
    competences: ["Suivre un programme pour prévoir où il s'arrête", "Repérer la flèche fausse et la remplacer par la bonne", "Compléter un long programme auquel il manque une flèche", "Écrire un trajet qui contourne deux ou trois obstacles", "Compter une dizaine et quelques unités (13)", "Dire « a pen, a book, a bag »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonsoir les Kompagnons ! Grâce à vous, mon cockpit est tout allumé. Regardez le ciel : des étoiles filantes !", "Good evening, Kompanions! Thanks to you, my cockpit is all lit up. Look at the sky: shooting stars!"],
    s1_b: ["Une étoile filante, ce n'est pas une vraie étoile : c'est un petit caillou de l'espace qui brille en traversant le ciel.", "A shooting star isn't a real star: it's a little space pebble that glows as it crosses the sky."],
    s2_a: ["Oh non ! Une pluie de météorites ! De gros cailloux de l'espace sont tombés dans le parc.", "Oh no! A meteor shower! Big space rocks have fallen into the park."],
    s2_b: ["Et mes programmes de vol foncent droit dedans ! Il y a des bugs partout.", "And my flight programs crash straight into them! There are bugs everywhere."],
    s3_a: ["Kompagnon, aide-moi à trouver les flèches fausses et à les réparer. En chemin, ramassons trois éclats d'étoile !", "Kompanion, help me find the wrong arrows and fix them. On the way, let's pick up three star sparkles!"],
    // Les devinettes
    q1_q: ["Deux météorites bloquent le chemin. Quel programme m'amène à la fusée sans toucher les météorites ?", "Two meteorites block the way. Which program takes me to the rocket without touching the meteorites?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Aïe ! Le programme A fonce tout droit dans une météorite. Essaie encore !", "Ouch! Program A goes straight into a meteorite. Try again!"],
    q1_hc: ["Regarde bien : le programme C monte, puis touche la deuxième météorite. Essaie encore !", "Look carefully: program C goes up, then hits the second meteorite. Try again!"],
    q1_good: ["Bravo ! Le programme B passe en dessous des deux météorites. Pas de bug !", "Well done! Program B goes under both meteorites. No bug!"],
    q2_q: ["J'ai ramassé une dizaine d'éclats d'étoile, et encore trois. Combien d'éclats en tout ?", "I picked up ten star sparkles, and three more. How many sparkles altogether?"],
    q2_oa: ["Treize ?", "Thirteen?"],
    q2_ob: ["Quatre ?", "Four?"],
    q2_oc: ["Trente et un ?", "Thirty-one?"],
    q2_hb: ["Attention : une dizaine, c'est dix, pas un ! Dix et trois, ça fait combien ?", "Careful: ten is ten, not one! Ten and three make how many?"],
    q2_hc: ["Presque ! Trente et un, c'est trois dizaines et un. Ici, on a une dizaine et trois.", "Nearly! Thirty-one is three tens and one. Here we have one ten and three."],
    q2_good: ["Exactement ! Une dizaine et trois unités, ça fait treize.", "Exactly! One ten and three ones make thirteen."],
    q3_q: ["Pour écrire mes programmes, j'ai besoin d'un stylo. Comment dit-on « stylo » en anglais ?", "To write my programs, I need a pen. Which picture is a pen?"],
    q3_oa: ["A book ?", "A book?"],
    q3_ob: ["A pen ?", "A pen?"],
    q3_oc: ["A bag ?", "A bag?"],
    q3_ha: ["Non ! « A book », c'est un livre. Essaie encore !", "No! That's a book. Try again!"],
    q3_hc: ["Non ! « A bag », c'est un sac. Essaie encore !", "No! That's a bag. Try again!"],
    q3_good: ["Yes ! « A pen », c'est un stylo. Répète avec moi : a pen !", "Yes! A pen. Say it with me: a pen!"],
    def_1: ["Quand un programme fonce dans un obstacle, c'est qu'une flèche est fausse : c'est un bug.", "When a program crashes into an obstacle, one arrow is wrong: it's a bug."],
    def_2: ["Pour le réparer, je suis le programme flèche par flèche, je trouve la mauvaise, et je la change.", "To fix it, I follow the program arrow by arrow, find the wrong one, and change it."],
    def_3: ["Répète avec moi : je trouve la flèche fausse, et je la répare. Je débogue !", "Say it with me: I find the wrong arrow, and I fix it. I debug!"],
    def_4: ["Allez, déboguons mes programmes de vol !", "Come on, let's debug my flight programs!"],
    // Écran des défis
    hub_done: ["Tous les programmes sont réparés ! Appuie sur le bouton pour le grand décollage.", "All the programs are fixed! Press the button for the big take-off."],
    ok_1: ["Bravo ! Voilà le premier éclat d'étoile !", "Well done! Here's the first star sparkle!"],
    ok_2: ["Bravo ! Voilà le deuxième éclat d'étoile !", "Well done! Here's the second star sparkle!"],
    ok_3: ["Bravo ! Voilà le troisième éclat d'étoile !", "Well done! Here's the third star sparkle!"],
    p_next: ["Encore un ! Évite les météorites et ramasse l'éclat d'étoile.", "Another one! Avoid the meteorites and pick up the star sparkle."],
    p_win: ["Pile poil ! Pas une seule météorite touchée !", "Spot on! Not a single meteorite touched!"],
    p_rock: ["Aïe ! Une météorite ! Je ne peux pas passer dessus. Change tes flèches pour la contourner !", "Ouch! A meteorite! I can't go over it. Change your arrows to go around it!"],
    p_out: ["Oups ! Je suis sorti du parc. Change tes flèches, et réessaie !", "Oops! I went out of the park. Change your arrows, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la fusée. Regarde où je suis, et change tes flèches !", "Oops! I didn't reach the rocket. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis à la fusée, mais j'ai oublié l'éclat d'étoile en chemin !", "I'm at the rocket, but I forgot the star sparkle on the way!"],
    m_next: ["Encore un ! Quelle flèche manque dans ce programme ?", "Another one! Which arrow is missing from this program?"],
    m_win: ["Pile poil ! Bug réparé, j'évite les météorites !", "Spot on! Bug fixed, I avoid the meteorites!"],
    m_miss: ["Ce n'est pas la bonne flèche : je ne suis pas arrivé au bon endroit. Essaie une autre flèche !", "That's not the right arrow: I didn't get to the right place. Try another arrow!"],
    w_next: ["Encore un ! Trouve la flèche fausse, et répare-la.", "Another one! Find the wrong arrow, and fix it."],
    w_win: ["Pile poil ! La flèche est réparée, plus de météorite sur ma route !", "Spot on! The arrow is fixed, no more meteorite in my way!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt, regarde où je m'arrête, puis essaie une autre réparation !", "Not quite. Follow the program with your finger, look where I stop, then try another fix!"],
    d1_intro: ["Défi numéro un ! Ce programme fonce dans une météorite : une flèche est fausse.", "Challenge number one! This program crashes into a meteorite: one arrow is wrong."],
    d1_rule: ["Suis le programme avec ton doigt. Touche la flèche fausse, puis choisis la bonne flèche.", "Follow the program with your finger. Tap the wrong arrow, then choose the right one."],
    d1_end: ["Bravo ! Tu as trouvé trois flèches fausses. Tu sais déboguer !", "Well done! You found three wrong arrows. You know how to debug!"],
    d2_intro: ["Défi numéro deux ! Les programmes sont plus longs, et il manque une flèche.", "Challenge number two! The programs are longer, and one arrow is missing."],
    d2_rule: ["Trouve la flèche qui manque pour passer par l'éclat d'étoile, sans toucher les météorites.", "Find the missing arrow to go through the star sparkle, without touching the meteorites."],
    d2_end: ["Génial ! Même dans les longs programmes, tu trouves les bugs !", "Great! Even in long programs, you find the bugs!"],
    d3_intro: ["Dernier défi ! Cette fois, c'est toi qui écris tout le programme.", "Last challenge! This time, you write the whole program."],
    d3_rule: ["Contourne les deux météorites, ramasse l'éclat d'étoile, et va jusqu'à la fusée !", "Go around the two meteorites, pick up the star sparkle, and go to the rocket!"],
    d3_end: ["Bravo ! Tu es un vrai pilote programmeur !", "Well done! You're a real programmer pilot!"],
    t_1: ["Pour le grand décollage, il faut ramasser les deux derniers éclats d'étoile, puis aller à la fusée.", "For the big take-off, we must pick up the last two star sparkles, then go to the rocket."],
    t_code: ["Écris tout le programme. Attention, il y a trois météorites ! Puis appuie sur le bouton Go.", "Write the whole program. Careful, there are three meteorites! Then press the Go button."],
    t_rock: ["Aïe ! Une météorite ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A meteorite! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti du parc. Change ton programme !", "Oops! I went out of the park. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à la fusée. Regarde où je suis, et change ton programme !", "I didn't reach the rocket. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la fusée, mais il manque un éclat d'étoile ! Passe par les deux.", "I'm at the rocket, but a star sparkle is missing! Go through both."],
    t_win: ["Pile poil ! Trois, deux, un… décollage !", "Spot on! Three, two, one… take-off!"],
    t_final: ["Grâce à toi, ma fusée a traversé la pluie de météorites sans une égratignure. Merci, Kompagnon !", "Thanks to you, my rocket crossed the meteor shower without a scratch. Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais trouver la flèche fausse et la réparer, même avec plusieurs obstacles !", "Well done, Kompanion! You can find the wrong arrow and fix it, even with several obstacles!"],
    // Écrans
    ui_title: ["La pluie\nde météorites", "The meteor\nshower"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/3)", "THE RIDDLE (1/3)"],
    ui_q_h2: ["LES MATHS (2/3)", "MATHS (2/3)"],
    ui_q_h3: ["L'ANGLAIS (3/3)", "ENGLISH (3/3)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["13", "13"],
    ui_q2b: ["4", "4"],
    ui_q2c: ["31", "31"],
    ui_q3a: ["a book", "a book"],
    ui_q3b: ["a pen", "a pen"],
    ui_q3c: ["a bag", "a bag"],
    ui_algo_w: ["DÉBOGUER", "DEBUG"],
    ui_algo_d: ["**Déboguer**, c'est **trouver** la flèche fausse d'un programme, puis la **réparer**.", "To **debug** is to **find** the wrong arrow in a program, then **fix** it."],
    ui_algo_btn: ["Réparer les programmes", "Fix the programs"],
    ui_hub_h: ["LE CIEL ÉTOILÉ", "THE STARRY SKY"],
    ui_hub_note: ["Chaque défi réussi rapporte un éclat d'étoile.", "Each challenge won gives you a star sparkle."],
    ui_lv1: ["Éclat 1", "Sparkle 1"],
    ui_lv2: ["Éclat 2", "Sparkle 2"],
    ui_lv3: ["Éclat 3", "Sparkle 3"],
    ui_d1_t: ["Défi 1 · La flèche fausse", "Challenge 1 · The wrong arrow"],
    ui_d1_s: ["Trouver et réparer le bug", "Find and fix the bug"],
    ui_d2_t: ["Défi 2 · La flèche oubliée", "Challenge 2 · The forgotten arrow"],
    ui_d2_s: ["Un long programme à compléter", "A long program to complete"],
    ui_d3_t: ["Défi 3 · Le slalom", "Challenge 3 · The slalom"],
    ui_d3_s: ["Écrire tout le programme", "Write the whole program"],
    ui_done_btn: ["Le grand décollage", "The big take-off"],
    ui_d1_h: ["DÉFI 1 · LA FLÈCHE FAUSSE", "CHALLENGE 1 · THE WRONG ARROW"],
    ui_d2_h: ["DÉFI 2 · LA FLÈCHE OUBLIÉE", "CHALLENGE 2 · THE FORGOTTEN ARROW"],
    ui_d3_h: ["DÉFI 3 · LE SLALOM", "CHALLENGE 3 · THE SLALOM"],
    ui_s4_h: ["LE GRAND DÉCOLLAGE", "THE BIG TAKE-OFF"],
    ui_b_q1: ["Devinette : le bon programme", "Riddle: the right program"],
    ui_b_q2: ["Maths : une dizaine et trois", "Maths: ten and three"],
    ui_b_q3: ["Anglais : a pen", "English: a pen"],
    ui_b_d1: ["Défi 1 : la flèche fausse", "Challenge 1: the wrong arrow"],
    ui_b_d2: ["Défi 2 : la flèche oubliée", "Challenge 2: the forgotten arrow"],
    ui_b_d3: ["Défi 3 : le slalom", "Challenge 3: the slalom"],
    ui_b_trip: ["Le grand décollage", "The big take-off"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const OBJ = {
  pen: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 13l1-3 7-7 2 2-7 7z" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><path d="M3 13l1-3 2 2z" fill="#ffd23f"/></svg>`,
  book: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="10" height="12" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="4" width="6" height="2" fill="#fff4b8"/></svg>`,
  bag: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 5V3h6v2" fill="none" stroke="#120a2e" stroke-width="1.2"/><rect x="2" y="5" width="12" height="9" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="8" width="6" height="3" fill="#2e9a36"/></svg>`,
};
function cielSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#120a40" stroke="#120a2e" stroke-width="4"/>
    <circle cx="128" cy="40" r="14" fill="#fff4b8"/><circle cx="134" cy="36" r="12" fill="#120a40"/>
    ${[[50,70],[100,120],[60,175]].map(([x,y], i) => `<path d="M${x} ${y-18} l6 12 h13 l-10 8 l4 14 l-13 -8 l-13 8 l4 -14 l-10 -8 h13 z" fill="${C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/>`).join('')}
    ${done >= 3 ? '<path d="M24 210 L150 30" stroke="#ffd23f" stroke-width="3" stroke-dasharray="8 6"/>' : ''}`);
}
const CFG = {
  item: 'star', goalImg: 'fusee',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky night'); put(ground('#24603a', '#3f8f4a'));
        put(`<img class="actor" src="${A.lune}" alt="" style="left:80%;top:6%;width:6%">`);
        put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:64%;top:42%;width:7%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '30%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        [[10,8],[40,4],[60,12]].forEach(([x,y], i) => setTimeout(() => { const s = put(`<span class="actor" style="left:${x}%;top:${y}%;width:3%;transition:all 1.4s linear">${PIX.star}</span>`); setTimeout(() => { s.style.left = (x + 18) + '%'; s.style.top = (y + 14) + '%'; s.style.opacity = '0'; }, 60); beep(1400 - i*120, 60, 'sine'); }, i*700));
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        const pr = document.querySelector('.layers .actor[alt="Le Professeur Pile Poil"]');
        [[18,60],[48,72],[80,58]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:5%">${PIX.rock}</span>`); buzz(); pr && pr.classList.add('shake'); setTimeout(() => pr && pr.classList.remove('shake'), 400); }, i*450));
        await wait(1500, my);
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        [[30,66],[62,76],[90,66]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.star}</span>`); beep(900 + i*150, 80); }, i*400));
        await talk('s3_a', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky night'); put(ground('#24603a', '#3f8f4a')); put(`<img class="actor" src="${A.lune}" alt="" style="left:80%;top:6%;width:6%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`); put(`<img class="actor" src="${A.fusee}" alt="" style="left:64%;top:42%;width:7%">`); [[18,60],[48,72],[80,58]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:5%">${PIX.rock}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => miniBoard(5, 3, {start:[0,1], goal:[4,1], rocks:[[2,1],[3,0]], path:['R','R','R','R'], grass:true})},
      {id:'q1_ob', text:'ui_q1b', pic:() => miniBoard(5, 3, {start:[0,1], goal:[4,1], rocks:[[2,1],[3,0]], path:['R','D','R','R','R','U'], grass:true})},
      {id:'q1_oc', text:'ui_q1c', pic:() => miniBoard(5, 3, {start:[0,1], goal:[4,1], rocks:[[2,1],[3,0]], path:['R','U','R','R','R','D'], grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:14px;flex-wrap:wrap"><span style="display:grid;grid-template-columns:repeat(5,22px);gap:3px;padding:6px;border:3px solid var(--yellow)">${'<span style="width:22px;display:block">' + PIX.star + '</span>'.repeat(1)}${Array(9).fill('<span style="width:22px;display:block">' + PIX.star + '</span>').join('')}</span><b style="font-family:var(--f-pixel);color:var(--cream)">+</b>${Array(3).fill('<span style="width:26px;display:block">' + PIX.star + '</span>').join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('13')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('4')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('31')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => `<span style="width:56px;display:block">${OBJ.book}</span>`}, {id:'q3_ob', text:'ui_q3b', pic:() => `<span style="width:56px;display:block">${OBJ.pen}</span>`}, {id:'q3_oc', text:'ui_q3c', pic:() => `<span style="width:56px;display:block">${OBJ.bag}</span>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${['R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card err">${arrowSvg('R')}</span></div><div class="dp"><b>→</b></div><div class="dp">${['R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card ok">${arrowSvg('U')}</span></div>`,
  hub: {svg: cielSvg},
  defis: [
    {type:'wrong', pts:4, puzzles:[
      {W:5, H:3, start:[0,1], goal:[4,1], rocks:[[2,1],[3,2]], prog:['R','R','R','R','D','R']},
      {W:5, H:4, start:[0,3], goal:[4,0], rocks:[[1,2],[3,1]], prog:['R','R','U','U','R','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], rocks:[[2,0],[3,2]], prog:['D','R','R','R','D','D','D','R']}]},
    {type:'missing', pts:3, puzzles:[
      {W:5, H:3, start:[0,2], goal:[4,2], items:[[2,1]], rocks:[[1,1],[3,2]], prog:['U','U','R','R',null,'R','R','D']},
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,1]], rocks:[[1,2],[3,1]], prog:['R','R','U',null,'U','R','R','R']},
      {W:6, H:4, start:[5,3], goal:[0,0], items:[[3,1]], rocks:[[4,2],[1,0]], prog:['L','L','U','U','L','L',null,'U']}]},
    {type:'free', pts:2, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[2,1]], rocks:[[1,1],[3,2]], maxp:12},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[2,3]], rocks:[[2,1],[4,2]], maxp:14}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[[1,1],[5,3]], rocks:[[2,1],[3,3],[5,1]], maxp:18},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],3], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
