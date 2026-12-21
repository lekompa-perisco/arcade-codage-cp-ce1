/* KeyQuest 7 CE2 · Combien de tours ?
   Programme : Boucles · Debug — bug de boucle : trop ou pas assez de tours ; calculer le bon nombre de tours.
   Liens : maths (problèmes de multiplication), anglais (numbers and how many?), monde (mesurer le temps : le siècle, la frise).
   Fil rouge CE2 : la Préhistoire. Tak ramène les moutons du village avec des boucles… qui ne font pas le bon nombre de tours. */
({
  niveau: 'ce2', n: 7, moteur: 'cp',
  titre: "Combien de tours ?",
  carte: {
    resume: ["Tak doit ramener les moutons du village dans l'enclos. Ses programmes ont des boucles, mais elles ne font pas le bon nombre de tours : trop, et il dépasse ; pas assez, et il s'arrête trop tôt. Compte les cases, et répare les boucles !",
             "Tak must bring the village sheep back to the pen. His programs have loops, but they don't do the right number of turns: too many, and he goes too far; too few, and he stops too early. Count the squares, and fix the loops!"],
    objectif: "Trouver et corriger le nombre de tours d'une boucle (trop ou pas assez de tours).",
    notions: ["Le nombre de tours d'une boucle = le nombre de fois que les blocs sont répétés", "Trop de tours : on dépasse ; pas assez : on s'arrête trop tôt", "Compter les cases pour calculer le bon nombre de tours", "Mesurer le temps : le siècle (100 ans) et la frise chronologique", "Les problèmes de multiplication"],
    competences: ["Compter les cases d'un trajet pour choisir le nombre de tours", "Repérer une boucle qui a trop ou pas assez de tours", "Corriger le nombre de tours d'une boucle", "Écrire un trajet avec plusieurs boucles", "Résoudre un problème de multiplication (3 × 5)", "Répondre à « How many…? » en anglais"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Ce soir, Tak doit ramener les moutons du village dans l'enclos. Il a écrit ses programmes avec des boucles, comme je lui ai appris.", "Hello, Kompanions! This evening, Tak must bring the village sheep back to the pen. He wrote his programs with loops, just like I taught him."],
    s1_b: ["Mais ses boucles ne font pas le bon nombre de tours. Trop de tours, et il dépasse l'enclos. Pas assez, et il s'arrête au milieu du pré !", "But his loops don't do the right number of turns. Too many turns, and he goes past the pen. Too few, and he stops in the middle of the meadow!"],
    s2_a: ["Et moi aussi, j'ai un problème de tours. Regardez ma frise du temps : chaque case, c'est un siècle, c'est-à-dire cent ans.", "And I've got a problem with turns too. Look at my timeline: each box is a century, that means a hundred years."],
    s2_b: ["Pour rentrer chez nous, ma machine devra faire exactement le bon nombre de tours : ni trop, ni pas assez !", "To get back home, my machine will need exactly the right number of turns: not too many, not too few!"],
    s3_a: ["Pour trouver le bon nombre de tours, je compte les cases. Cinq cases à droite ? Répéter cinq fois « aller à droite ».", "To find the right number of turns, I count the squares. Five squares to the right? Repeat five times “go right”."],
    s3_b: ["Kompagnon, aide Tak à réparer ses boucles, et à ramener tous les moutons dans l'enclos !", "Kompanion, help Tak fix his loops, and bring all the sheep back to the pen!"],
    // Les devinettes
    q1_q: ["Pour aller jusqu'à l'enclos, combien de tours doit faire la boucle « aller à droite » ?", "To get to the pen, how many turns must the “go right” loop do?"],
    q1_oa: ["Quatre tours ?", "Four turns?"],
    q1_ob: ["Cinq tours ?", "Five turns?"],
    q1_oc: ["Six tours ?", "Six turns?"],
    q1_ha: ["Pas assez ! Avec quatre tours, je m'arrête juste avant l'enclos. Compte les cases une par une.", "Too few! With four turns, I stop just before the pen. Count the squares one by one."],
    q1_hc: ["Trop ! Avec six tours, je dépasse l'enclos et je sors du pré. Compte bien les cases.", "Too many! With six turns, I go past the pen and out of the meadow. Count the squares carefully."],
    q1_good: ["Bravo ! Cinq cases jusqu'à l'enclos : répéter cinq fois « aller à droite ». Ni trop, ni pas assez !", "Well done! Five squares to the pen: repeat five times “go right”. Not too many, not too few!"],
    q2_q: ["Au village, il y a trois enclos. Dans chaque enclos, il y a cinq moutons. Combien y a-t-il de moutons en tout ?", "In the village, there are three pens. In each pen, there are five sheep. How many sheep are there altogether?"],
    q2_oa: ["Huit moutons ?", "Eight sheep?"],
    q2_ob: ["Quinze moutons ?", "Fifteen sheep?"],
    q2_oc: ["Trente-cinq moutons ?", "Thirty-five sheep?"],
    q2_ha: ["Non ! Trois plus cinq, ça fait huit. Mais il y a trois fois cinq moutons : trois enclos de cinq.", "No! Three plus five makes eight. But there are three times five sheep: three pens of five."],
    q2_hc: ["Trop ! Compte de cinq en cinq, trois fois : cinq, dix…", "Too many! Count in fives, three times: five, ten…"],
    q2_good: ["Bravo ! Trois fois cinq, quinze. Cinq, dix, quinze : comme une boucle de trois tours !", "Well done! Three times five is fifteen. Five, ten, fifteen: like a loop with three turns!"],
    q3_q: ["Oko me demande : « How many sheep? » Compte les moutons. Quelle est la bonne réponse ?", "Oko asks me: “How many sheep?” Count the sheep. What's the right answer?"],
    q3_oa: ["Five sheep ?", "Five sheep?"],
    q3_ob: ["Six sheep ?", "Six sheep?"],
    q3_oc: ["Sixteen sheep ?", "Sixteen sheep?"],
    q3_ha: ["Non ! « Five », c'est cinq. Recompte les moutons.", "No! That's five. Count the sheep again."],
    q3_hc: ["Non ! « Sixteen », c'est seize. C'est beaucoup trop !", "No! Sixteen is far too many!"],
    q3_good: ["Yes ! « Six sheep », six moutons. Et en anglais, on dit « one sheep », mais aussi « six sheep », sans « s » ! Répète avec moi : How many sheep ? Six sheep !", "Yes! Six sheep. And in English, we say “one sheep”, and also “six sheep”, with no “s”! Say it with me: How many sheep? Six sheep!"],
    q4_q: ["Sur ma frise du temps, chaque case est un siècle. Un siècle, c'est combien d'années ?", "On my timeline, each box is a century. How many years is a century?"],
    q4_oa: ["Dix ans ?", "Ten years?"],
    q4_ob: ["Cent ans ?", "A hundred years?"],
    q4_oc: ["Mille ans ?", "A thousand years?"],
    q4_ha: ["Non ! Dix ans, c'est une décennie. Un siècle, c'est beaucoup plus long.", "No! Ten years is a decade. A century is much longer."],
    q4_hc: ["Non ! Mille ans, c'est un millénaire. Un siècle, c'est dix fois moins.", "No! A thousand years is a millennium. A century is ten times less."],
    q4_good: ["Bravo ! Un siècle, c'est cent ans. Et la Préhistoire, c'était il y a des centaines et des centaines de siècles !", "Well done! A century is a hundred years. And Prehistory was hundreds and hundreds of centuries ago!"],
    // Le mot du jour
    def_1: ["Le nombre de tours d'une boucle, c'est le nombre de fois qu'elle répète ses blocs.", "The number of turns of a loop is the number of times it repeats its blocks."],
    def_2: ["Trop de tours, et je dépasse. Pas assez de tours, et je m'arrête trop tôt. C'est un bug !", "Too many turns, and I go too far. Too few turns, and I stop too early. That's a bug!"],
    def_3: ["Pour trouver le bon nombre, je compte les cases du trajet. Pour réparer, je touche la boucle, et je choisis le bon nombre.", "To find the right number, I count the squares of the path. To fix it, I tap the loop, and choose the right number."],
    def_4: ["Répète avec moi : je compte les cases, ni trop, ni pas assez ! Allez, aidons Tak !", "Say it with me: I count the squares, not too many, not too few! Come on, let's help Tak!"],
    // Écran des défis
    hub_done: ["Tous les moutons sont rentrés ! Appuie sur le bouton pour le grand retour à l'enclos.", "All the sheep are back! Press the button for the big return to the pen."],
    ok_1: ["Bravo ! Le mouton blanc est rentré !", "Well done! The white sheep is back!"],
    ok_2: ["Bravo ! Le mouton noir est rentré !", "Well done! The black sheep is back!"],
    ok_3: ["Bravo ! Le petit agneau est rentré ! Le troupeau est au complet.", "Well done! The little lamb is back! The flock is complete."],
    d1_intro: ["Défi numéro un ! Les boucles de Tak n'ont pas le bon nombre de tours.", "Challenge number one! Tak's loops don't have the right number of turns."],
    d1_rule: ["Compte les cases avec ton doigt. Touche la boucle qui se trompe, puis choisis le bon nombre de tours.", "Count the squares with your finger. Tap the loop that's wrong, then choose the right number of turns."],
    d1_end: ["Bravo ! Tu sais compter les tours d'une boucle !", "Well done! You can count the turns of a loop!"],
    d2_intro: ["Défi numéro deux ! Il y a deux boucles, et des moutons à rassembler en chemin.", "Challenge number two! There are two loops, and sheep to gather on the way."],
    d2_rule: ["Une seule boucle se trompe. Regarde où je m'arrête : ai-je trop de tours, ou pas assez ?", "Only one loop is wrong. Look where I stop: do I have too many turns, or too few?"],
    d2_end: ["Génial ! Ni trop, ni pas assez : tu trouves toujours le bon nombre !", "Great! Not too many, not too few: you always find the right number!"],
    d3_intro: ["Dernier défi ! Maintenant, c'est toi qui écris les boucles, avec très peu de blocs.", "Last challenge! Now you write the loops, with very few blocks."],
    d3_rule: ["Compte les cases de chaque ligne droite, et mets le bon nombre de tours. Passe par les moutons !", "Count the squares of each straight line, and put the right number of turns. Go through the sheep!"],
    d3_end: ["Bravo ! Tu es un vrai berger programmeur !", "Well done! You're a real shepherd programmer!"],
    p_next: ["Encore un ! Compte bien les cases.", "Another one! Count the squares carefully."],
    p_win: ["Pile poil ! Le bon nombre de tours !", "Spot on! The right number of turns!"],
    p_rock: ["Aïe ! Un rocher ! Change tes blocs, ou le nombre de tours.", "Ouch! A rock! Change your blocks, or the number of turns."],
    p_out: ["Oups ! Je suis sorti du pré : trop de tours ! Enlève des tours à ta boucle.", "Oops! I went out of the meadow: too many turns! Take some turns off your loop."],
    p_miss: ["Oups ! Je ne suis pas arrivé à l'enclos. Trop de tours, ou pas assez ? Compte les cases !", "Oops! I didn't reach the pen. Too many turns, or too few? Count the squares!"],
    p_forgot: ["Je suis à l'enclos, mais j'ai oublié un mouton en chemin !", "I'm at the pen, but I forgot a sheep on the way!"],
    m_next: ["Encore un ! Quel bloc manque ?", "Another one! Which block is missing?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas le bon bloc. Essaie un autre bloc !", "That's not the right block. Try another block!"],
    w_next: ["Encore un ! Quelle boucle a le mauvais nombre de tours ?", "Another one! Which loop has the wrong number of turns?"],
    w_win: ["Pile poil ! Le bon nombre de tours, Tak arrive à l'enclos !", "Spot on! The right number of turns, Tak gets to the pen!"],
    w_miss: ["Ce n'est pas encore ça. Compte les cases, regarde où je m'arrête, puis essaie un autre nombre !", "Not quite. Count the squares, look where I stop, then try another number!"],
    // Défi final
    t_1: ["Pour le grand retour, Tak doit passer par trois moutons, puis rentrer à l'enclos, de l'autre côté des rochers.", "For the big return, Tak must go through three sheep, then go back to the pen, on the other side of the rocks."],
    t_code: ["Tu n'as pas assez de blocs pour tout écrire : utilise des boucles, avec le bon nombre de tours ! Puis appuie sur le bouton Go.", "You don't have enough blocks to write everything: use loops, with the right number of turns! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Vérifie le nombre de tours de tes boucles.", "Ouch! A rock! Check the number of turns in your loops."],
    t_out: ["Oups ! Je suis sorti du pré : trop de tours ! Change tes boucles.", "Oops! I went out of the meadow: too many turns! Change your loops."],
    t_miss: ["Je ne suis pas arrivé à l'enclos. Compte les cases, et change tes boucles !", "I didn't reach the pen. Count the squares, and change your loops!"],
    t_forgot: ["Je suis à l'enclos, mais il manque un mouton ! Passe par les trois.", "I'm at the pen, but a sheep is missing! Go through all three."],
    t_win: ["Pile poil ! Tout le troupeau est rentré !", "Spot on! The whole flock is back!"],
    t_final: ["Bravo ! Les moutons dorment dans l'enclos. Et grâce à toi, je sais régler ma machine : le bon nombre de tours pour rentrer. Mais avant de partir, j'ai encore une chose à voir… Merci, Kompagnon !", "Well done! The sheep are asleep in the pen. And thanks to you, I know how to set my machine: the right number of turns to get home. But before leaving, there's one more thing I want to see… Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais calculer le bon nombre de tours d'une boucle, et réparer celle qui en fait trop ou pas assez !", "Well done, Kompanion! You can work out the right number of turns for a loop, and fix one that does too many or too few!"],
    // Écrans
    ui_title: ["Combien\nde tours ?", "How many\nturns?"],
    ui_helpprof: ["Aider Tak", "Help Tak"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["LE TEMPS (4/4)", "TIME (4/4)"],
    ui_q1a: ["4 tours", "4 turns"],
    ui_q1b: ["5 tours", "5 turns"],
    ui_q1c: ["6 tours", "6 turns"],
    ui_q2a: ["8", "8"],
    ui_q2b: ["15", "15"],
    ui_q2c: ["35", "35"],
    ui_q3a: ["Five sheep", "Five sheep"],
    ui_q3b: ["Six sheep", "Six sheep"],
    ui_q3c: ["Sixteen sheep", "Sixteen sheep"],
    ui_q4a: ["10 ans", "10 years"],
    ui_q4b: ["100 ans", "100 years"],
    ui_q4c: ["1 000 ans", "1,000 years"],
    ui_algo_w: ["TOURS", "TURNS"],
    ui_algo_d: ["Le **nombre de tours** d'une boucle, c'est combien de fois elle **répète**. **Trop** de tours : je dépasse. **Pas assez** : je m'arrête trop tôt.", "The **number of turns** of a loop is how many times it **repeats**. **Too many** turns: I go too far. **Too few**: I stop too early."],
    ui_algo_btn: ["Compter les tours", "Count the turns"],
    ui_hub_h: ["L'ENCLOS", "THE PEN"],
    ui_hub_note: ["Chaque défi réussi ramène un mouton.", "Each challenge won brings back a sheep."],
    ui_lv1: ["Mouton blanc", "White sheep"],
    ui_lv2: ["Mouton noir", "Black sheep"],
    ui_lv3: ["Agneau", "Lamb"],
    ui_d1_t: ["Défi 1 · Trop ou pas assez ?", "Challenge 1 · Too many or too few?"],
    ui_d1_s: ["Réparer le nombre de tours", "Fix the number of turns"],
    ui_d2_t: ["Défi 2 · Deux boucles", "Challenge 2 · Two loops"],
    ui_d2_s: ["Trouver la boucle qui se trompe", "Find the wrong loop"],
    ui_d3_t: ["Défi 3 · Le berger", "Challenge 3 · The shepherd"],
    ui_d3_s: ["Écrire des boucles justes", "Write the right loops"],
    ui_done_btn: ["Le grand retour", "The big return"],
    ui_d1_h: ["DÉFI 1 · TROP OU PAS ASSEZ ?", "CHALLENGE 1 · TOO MANY OR TOO FEW?"],
    ui_d2_h: ["DÉFI 2 · DEUX BOUCLES", "CHALLENGE 2 · TWO LOOPS"],
    ui_d3_h: ["DÉFI 3 · LE BERGER", "CHALLENGE 3 · THE SHEPHERD"],
    ui_s4_h: ["LE GRAND RETOUR", "THE BIG RETURN"],
    ui_b_q1: ["Devinette : cinq tours", "Riddle: five turns"],
    ui_b_q2: ["Maths : 3 × 5 = 15", "Maths: 3 × 5 = 15"],
    ui_b_q3: ["Anglais : how many sheep?", "English: how many sheep?"],
    ui_b_q4: ["Temps : un siècle = 100 ans", "Time: a century = 100 years"],
    ui_b_d1: ["Défi 1 : trop ou pas assez ?", "Challenge 1: too many or too few?"],
    ui_b_d2: ["Défi 2 : deux boucles", "Challenge 2: two loops"],
    ui_b_d3: ["Défi 3 : le berger", "Challenge 3: the shepherd"],
    ui_b_trip: ["Le grand retour", "The big return"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
const moutonSvg = (laine, tete) => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 5h8v1h1v5h-1v1H3v-1H2V6h1z" fill="${laine}" stroke="#120a2e" stroke-width="1"/><path d="M11 4h3v4h-3z" fill="${tete}" stroke="#120a2e" stroke-width="1"/><rect x="12" y="5" width="1" height="1" fill="#fff4d6"/><path d="M4 12h1v3H4zM9 12h1v3H9z" fill="${tete}"/></svg>`;
PIX.mouton = moutonSvg('#fff4d6', '#3a2a2a');
PIX.enclos = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 6h14M1 10h14" stroke="#a8743a" stroke-width="1.6"/><path d="M2 4h2v11H2zM7 4h2v11H7zM12 4h2v11h-2z" fill="#8a5420" stroke="#120a2e" stroke-width=".8"/></svg>`;
/* la frise du temps : une case = un siècle */
const frise = () => `<svg viewBox="0 0 180 40" aria-hidden="true" style="width:240px"><path d="M6 20h164" stroke="#ffd23f" stroke-width="4"/><path d="M164 12l12 8-12 8z" fill="#ffd23f"/>${[0,1,2,3,4,5].map(i => `<rect x="${8 + i*26}" y="10" width="24" height="20" fill="${i % 2 ? '#4fa8ff' : '#7ff7ff'}" stroke="#120a2e" stroke-width="2"/>`).join('')}<text x="20" y="44" font-family="Press Start 2P, monospace" font-size="6" fill="#fff4d6" text-anchor="middle">100</text></svg>`;
function enclosSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  const m = (i, x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M3 5h8v1h1v5h-1v1H3v-1H2V6h1z" fill="${C0(i)}" stroke="#120a2e" stroke-width="1" ${dash(i)}/><path d="M11 4h3v4h-3z" fill="${i === 1 ? '#120a2e' : '#3a2a2a'}"/><path d="M4 12h1v3H4zM9 12h1v3H9z" fill="#3a2a2a"/></g>`;
  let C0;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => { C0 = C; return `
    <rect x="8" y="200" width="154" height="20" fill="#5a8a3a"/>
    <path d="M10 120h150M10 170h150" stroke="#a8743a" stroke-width="8"/>
    ${[14, 60, 106, 150].map(x => `<rect x="${x}" y="104" width="12" height="110" fill="#8a5420" stroke="#120a2e" stroke-width="3"/>`).join('')}
    ${m(0, 14, 20, 4.4)}${m(1, 84, 40, 4.4)}${m(2, 40, 128, 3.2)}`; });
}
const pre = (put, ground) => {
  put(ground('#5a8a3a', '#7aaa4a'));
  put(`<span class="actor" style="left:84%;top:40%;width:12%">${PIX.enclos}</span>`);
};
const CFG = {
  item: 'mouton', goalPix: 'enclos', mots: true, blocs: ['loop'], repMax: 9,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); pre(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '14%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        [[36,62],[48,70],[58,58],[66,72]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:6%">${PIX.mouton}</span>`); beep(500 + i*80, 60); }, i*350));
        await talk('s1_a', my);
        put(`<div class="actor pop" style="left:34%;top:8%">${BL([{rep:9, body:['R']}])}</div>`);
        put(`<div class="sbub big pop" style="left:60%;top:30%">${UE('ui_i_oups')}</div>`); buzz();
        await talk('s1_b', my);
      },
      async my => {
        clear('sky night'); put(ground('#2a3a5a', '#3a4a6a'));
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:34%;top:14%">${frise()}</div>`); beep(700, 90);
        await talk('s2_a', my);
        put(`<img class="actor pop" src="${A.fusee}" alt="La machine à remonter le temps" style="left:70%;top:44%;width:7%">`); jingle();
        await talk('s2_b', my);
      },
      async my => {
        clear('sky'); pre(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:14%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:34%;top:8%">${BL([{rep:5, body:['R']}])}</div>`); jingle();
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); pre(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:14%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center;gap:14px;flex-wrap:wrap">${miniBoard(6, 1, {start:[0,0], goal:[5,0], goalPix:'enclos', grass:true})}${BL([{rep:'?', body:['R']}])}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => big('4')}, {id:'q1_ob', text:'ui_q1b', pic:() => big('5')}, {id:'q1_oc', text:'ui_q1c', pic:() => big('6')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:12px">${[0,1,2].map(() => `<span style="display:flex;gap:2px;padding:4px;border:3px solid #8a5420">${[0,1,2,3,4].map(() => `<span style="width:18px">${PIX.mouton}</span>`).join('')}</span>`).join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('8')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('15')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('35')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center;gap:6px">${[0,1,2,3,4,5].map(() => `<span style="width:40px">${PIX.mouton}</span>`).join('')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('5')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('6')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('16')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:1, hints:['q4_ha', null, 'q4_hc'], good:'q4_good',
      before:() => `<div class="row" style="justify-content:center">${frise()}</div>`,
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => big('10')}, {id:'q4_ob', text:'ui_q4b', pic:() => big('100')}, {id:'q4_oc', text:'ui_q4c', pic:() => big('1000')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${miniBoard(6, 1, {start:[0,0], goal:[5,0], goalPix:'enclos', path:['R','R','R','R','R'], grass:true, noProg:true})}</div><div class="dp"><b>=</b></div><div class="dp">${BL([{rep:5, body:['R']}])}</div>`,
  hub: {svg: enclosSvg},
  defis: [
    {type:'wrong', pts:3, puzzles:[
      {W:7, H:3, start:[0,1], goal:[6,1], rocks:[[2,0],[4,2]], prog:[{rep:5, body:['R']}], nums:[4,5,6,7]},
      {W:6, H:5, start:[0,4], goal:[5,0], rocks:[[2,2],[3,1],[1,0]], prog:[{rep:5, body:['R']}, {rep:5, body:['U']}], nums:[3,4,5,6]},
      {W:5, H:5, start:[0,4], goal:[4,0], rocks:[[0,1],[2,4],[4,2]], prog:[{rep:3, body:['U','R']}], nums:[2,3,4,5]}]},
    {type:'wrong', pts:2, puzzles:[
      {W:8, H:4, start:[0,3], goal:[7,0], items:[[3,3],[7,2]], rocks:[[2,1],[5,0],[4,2]], prog:[{rep:8, body:['R']}, {rep:3, body:['U']}], nums:[6,7,8,9]},
      {W:8, H:5, start:[0,0], goal:[7,4], items:[[0,3],[5,4]], rocks:[[2,1],[4,2],[6,1]], prog:[{rep:4, body:['D']}, {rep:6, body:['R']}], nums:[5,6,7,8]},
      {W:8, H:6, start:[7,5], goal:[0,0], items:[[5,4],[3,3]], rocks:[[6,2],[2,5],[0,3]], prog:[{rep:4, body:['U','L','L']}, {rep:2, body:['U']}, 'L'], nums:[2,3,4,5]}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:8, H:6, start:[0,0], goal:[7,5], items:[[0,2],[4,5]], rocks:[[1,1],[3,3],[5,2],[6,4]], maxp:5},
      {W:8, H:4, start:[0,3], goal:[7,0], items:[[2,3],[4,2]], rocks:[[1,1],[3,0],[6,3],[5,2]], maxp:6}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,0], items:[[1,5],[3,2],[6,0]], rocks:[[2,0],[2,1],[2,2],[2,3],[4,1],[4,2],[4,3],[4,4],[4,5]], maxp:7, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
