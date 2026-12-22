/* KeyQuest 3 Maternelle · La main qui tourne
   Programme : Repérage · Gauche et droite — distinguer la gauche de la droite pour diriger le robot ; tourner du bon côté.
   Liens : maths (le rang : 1er, 2e, 3e), anglais (left / right, en chanson), monde (mon corps : ma main droite, ma main gauche).
   Histoire : à la récréation, dans la cour, le Professeur confond sa gauche et sa droite ; les ballons roulent partout.
   Il faut les ramasser et les remettre dans le panier. */
({
  niveau: 'gs', n: 3, moteur: 'cp',
  titre: "La main qui tourne",
  carte: {
    resume: ["C'est la récréation ! Le Professeur confond sa gauche et sa droite, et les ballons roulent partout dans la cour. Aide-le à tourner du bon côté pour les remettre dans le panier.",
             "It's playtime! The Professor mixes up his left and his right, and the balls roll all over the yard. Help him turn the right way to put them back in the basket."],
    objectif: "Distinguer la gauche de la droite pour diriger le robot et tourner du bon côté.",
    notions: ["La flèche à gauche et la flèche à droite", "Tourner du bon côté pour atteindre la cible", "Aller d'un côté, puis revenir de l'autre", "Le rang : premier, deuxième, troisième", "Ma main droite, ma main gauche"],
    competences: ["Montrer sa main droite et sa main gauche", "Choisir la flèche à gauche ou à droite selon la cible", "Compléter un programme avec la bonne flèche", "Écrire un trajet qui change de côté", "Dire qui est premier, deuxième, troisième", "Dire « left » et « right »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Driiing ! C'est la récréation. Tout le monde dans la cour !", "Hello, Kompanions! Ring ring! It's playtime. Everybody out to the yard!"],
    s1_b: ["J'ai apporté trois ballons. Un rouge, un bleu, et un vert.", "I brought three balls. A red one, a blue one, and a green one."],
    s2_a: ["Oups ! Les ballons ont roulé partout. Il faut les remettre dans le panier.", "Oops! The balls rolled everywhere. We must put them back in the basket."],
    s2_b: ["Mais je ne sais plus où est ma gauche, et où est ma droite !", "But I can't remember where my left is, and where my right is!"],
    s3_a: ["Lève ta main droite. La flèche à droite va de ce côté. Lève ta main gauche. La flèche à gauche va de l'autre côté.", "Raise your right hand. The right arrow goes that way. Raise your left hand. The left arrow goes the other way."],
    s3_b: ["En anglais, droite, c'est right. Et gauche, c'est left. Kompagnon, aide-moi à tourner du bon côté !", "Right hand, right! Left hand, left! Kompanion, help me turn the right way!"],
    // Les devinettes
    q1_q: ["Le ballon est à droite de moi. Quelle flèche me mène au ballon ?", "The ball is on my right. Which arrow takes me to the ball?"],
    q1_oa: ["La flèche à gauche ?", "The left arrow?"],
    q1_ob: ["La flèche à droite ?", "The right arrow?"],
    q1_oc: ["La flèche en haut ?", "The up arrow?"],
    q1_ha: ["Ça, c'est la flèche à gauche. Elle va de l'autre côté. Le ballon est à droite !", "That's the left arrow. It goes the other way. The ball is on the right!"],
    q1_hc: ["La flèche en haut me fait monter. Le ballon est sur le côté, à droite !", "The up arrow makes me go up. The ball is to the side, on the right!"],
    q1_good: ["Bravo ! La flèche à droite. Right ! Je ramasse le ballon !", "Well done! The right arrow. Right! I pick up the ball!"],
    q2_q: ["Les ballons font la queue à côté de moi. Le rouge est premier. Le bleu est deuxième. Qui est troisième ?", "The balls are in a line next to me. Red is first. Blue is second. Who is third?"],
    q2_oa: ["Le ballon bleu ?", "The blue ball?"],
    q2_ob: ["Le ballon vert ?", "The green ball?"],
    q2_oc: ["Le ballon rouge ?", "The red ball?"],
    q2_ha: ["Le bleu est deuxième. Compte encore : un, deux, trois !", "Blue is second. Count again: one, two, three!"],
    q2_hc: ["Le rouge est premier : il est juste à côté de moi. Compte jusqu'à trois !", "Red is first: it's right next to me. Count to three!"],
    q2_good: ["Bravo ! Premier, deuxième, troisième. Le ballon vert est troisième !", "Well done! First, second, third. The green ball is third!"],
    def_1: ["La flèche à droite va du côté de ma main droite.", "The right arrow goes the same way as my right hand."],
    def_2: ["La flèche à gauche va du côté de ma main gauche.", "The left arrow goes the same way as my left hand."],
    def_3: ["Répète avec moi, en chantant : à droite, right ! À gauche, left !", "Sing it with me: right, right, right! Left, left, left!"],
    def_4: ["Allez, ramassons les ballons !", "Come on, let's pick up the balls!"],
    // Écran des défis
    hub_done: ["Le panier est plein ! Appuie sur le bouton pour la fin de la récréation.", "The basket is full! Press the button for the end of playtime."],
    ok_1: ["Bravo ! Le premier ballon est dans le panier !", "Well done! The first ball is in the basket!"],
    ok_2: ["Bravo ! Le deuxième ballon est dans le panier !", "Well done! The second ball is in the basket!"],
    ok_3: ["Bravo ! Le troisième ballon est dans le panier !", "Well done! The third ball is in the basket!"],
    p_next: ["Encore un ! Ramasse le ballon, puis va au panier.", "Another one! Pick up the ball, then go to the basket."],
    p_win: ["Pile poil ! Le ballon est dans le panier !", "Spot on! The ball is in the basket!"],
    p_out: ["Oups ! Je suis sorti de la cour. Gauche ou droite ? Essaie encore !", "Oops! I went out of the yard. Left or right? Try again!"],
    p_miss: ["Oups ! Je ne suis pas au panier. Regarde où je suis, et change tes flèches !", "Oops! I'm not at the basket. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis au panier, mais j'ai oublié le ballon !", "I'm at the basket, but I forgot the ball!"],
    m_next: ["Encore un ! Gauche ou droite ? Touche la flèche qui manque.", "Another one! Left or right? Tap the missing arrow."],
    m_win: ["Pile poil ! J'ai tourné du bon côté !", "Spot on! I turned the right way!"],
    m_miss: ["Oh, je suis parti de l'autre côté ! Montre ta main droite, ta main gauche, et essaie encore.", "Oh, I went the other way! Show your right hand, your left hand, and try again."],
    d1_intro: ["Défi numéro un ! Le panier est à gauche ou à droite de moi.", "Challenge number one! The basket is on my left or on my right."],
    d1_rule: ["Regarde où est le panier. Puis touche la flèche qui manque : à gauche, ou à droite ?", "Look where the basket is. Then tap the missing arrow: left, or right?"],
    d1_end: ["Bravo ! Tu sais où est la gauche, et où est la droite !", "Well done! You know where left is, and where right is!"],
    d2_intro: ["Défi numéro deux ! Le ballon est d'un côté. Le panier est de l'autre côté.", "Challenge number two! The ball is on one side. The basket is on the other side."],
    d2_rule: ["Va chercher le ballon, puis reviens de l'autre côté jusqu'au panier. Puis appuie sur Go !", "Go and get the ball, then come back the other way to the basket. Then press Go!"],
    d2_end: ["Génial ! Tu changes de côté sans te tromper !", "Great! You change sides without a mistake!"],
    d3_intro: ["Dernier défi ! Les ballons sont dans les coins de la cour.", "Last challenge! The balls are in the corners of the yard."],
    d3_rule: ["Ramasse le ballon, puis tourne du bon côté pour aller au panier.", "Pick up the ball, then turn the right way to go to the basket."],
    d3_end: ["Bravo ! Tu tournes toujours du bon côté !", "Well done! You always turn the right way!"],
    t_1: ["La récréation est bientôt finie ! Il reste deux ballons : un à gauche, et un en haut à droite.", "Playtime is almost over! There are two balls left: one on the left, and one up on the right."],
    t_code: ["Ramasse les deux ballons, puis va au panier. Écris tout le chemin, puis appuie sur Go !", "Pick up both balls, then go to the basket. Write the whole way, then press Go!"],
    t_out: ["Oups ! Je suis sorti de la cour. Change tes flèches !", "Oops! I went out of the yard. Change your arrows!"],
    t_miss: ["Je ne suis pas au panier. Regarde où je suis, et change tes flèches !", "I'm not at the basket. Look where I am, and change your arrows!"],
    t_forgot: ["Je suis au panier, mais il manque un ballon ! Passe par les deux.", "I'm at the basket, but a ball is missing! Go over both of them."],
    t_win: ["Pile poil ! Tous les ballons sont dans le panier ! Driiing !", "Spot on! All the balls are in the basket! Ring ring!"],
    t_final: ["Merci, Kompagnon ! Maintenant, je sais : ma main droite, right, et ma main gauche, left !", "Thank you, Kompanion! Now I know: my right hand, right, and my left hand, left!"],
    end_p: ["Bravo, Kompagnon ! À gauche, à droite : tu tournes toujours du bon côté !", "Well done, Kompanion! Left, right: you always turn the right way!"],
    // Écrans
    ui_title: ["La main\nqui tourne", "The turning\nhand"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["LES MATHS (2/2)", "MATHS (2/2)"],
    ui_q1a: ["À gauche", "Left"],
    ui_q1b: ["À droite", "Right"],
    ui_q1c: ["En haut", "Up"],
    ui_q2a: ["Bleu", "Blue"],
    ui_q2b: ["Vert", "Green"],
    ui_q2c: ["Rouge", "Red"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["La flèche **à droite** va du côté de ma **main droite**. La flèche **à gauche**, du côté de ma **main gauche**.", "The **right** arrow goes the way of my **right hand**. The **left** arrow, the way of my **left hand**."],
    ui_algo_btn: ["Ramasser les ballons", "Pick up the balls"],
    ui_hub_h: ["LE PANIER", "THE BASKET"],
    ui_hub_note: ["Chaque défi réussi remet un ballon dans le panier.", "Each challenge won puts a ball back in the basket."],
    ui_lv1: ["Ballon 1", "Ball 1"],
    ui_lv2: ["Ballon 2", "Ball 2"],
    ui_lv3: ["Ballon 3", "Ball 3"],
    ui_d1_t: ["Défi 1 · Gauche ou droite ?", "Challenge 1 · Left or right?"],
    ui_d1_s: ["Trouver la flèche qui manque", "Find the missing arrow"],
    ui_d2_t: ["Défi 2 · L'aller-retour", "Challenge 2 · There and back"],
    ui_d2_s: ["Changer de côté", "Change sides"],
    ui_d3_t: ["Défi 3 · Les coins de la cour", "Challenge 3 · The yard corners"],
    ui_d3_s: ["Tourner du bon côté", "Turn the right way"],
    ui_done_btn: ["La fin de la récré", "The end of playtime"],
    ui_d1_h: ["DÉFI 1 · GAUCHE OU DROITE ?", "CHALLENGE 1 · LEFT OR RIGHT?"],
    ui_d2_h: ["DÉFI 2 · L'ALLER-RETOUR", "CHALLENGE 2 · THERE AND BACK"],
    ui_d3_h: ["DÉFI 3 · LES COINS DE LA COUR", "CHALLENGE 3 · THE YARD CORNERS"],
    ui_s4_h: ["LA FIN DE LA RÉCRÉ", "THE END OF PLAYTIME"],
    ui_b_q1: ["Devinette : la flèche à droite", "Riddle: the right arrow"],
    ui_b_q2: ["Maths : le troisième", "Maths: the third one"],
    ui_b_d1: ["Défi 1 : gauche ou droite ?", "Challenge 1: left or right?"],
    ui_b_d2: ["Défi 2 : l'aller-retour", "Challenge 2: there and back"],
    ui_b_d3: ["Défi 3 : les coins de la cour", "Challenge 3: the yard corners"],
    ui_b_trip: ["La fin de la récré", "The end of playtime"],
  },
})
/* @@CODE */
const ballonSvg = c => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 2h4v1h2v1h1v2h1v4h-1v2h-1v1h-2v1h-4v-1h-2v-1h-1v-2h-1v-4h1v-2h1v-1h2z" fill="${c}" stroke="#120a2e" stroke-width="1"/><rect x="5" y="4" width="2" height="2" fill="#ffffff"/><path d="M2 8h12" stroke="#ffffff" stroke-width="1"/></svg>`;
PIX.ballon = ballonSvg('#ff5a4a');
PIX.panier = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 6 Q8 0 12 6" fill="none" stroke="#120a2e" stroke-width="1.6"/><path d="M1 6h14l-2 9h-10z" fill="#c8843a" stroke="#120a2e" stroke-width="1.2"/><path d="M3 9h10M4 12h8" stroke="#8a5420" stroke-width="1"/></svg>`;
PIX.main = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 7V3h2v4V2h2v5V3h2v5V5h2v6l-2 4h-5l-3-4-1-3h2z" fill="#ffd2a8" stroke="#120a2e" stroke-width="1"/></svg>`;
const teteImg = `<img src="${A.tete}" alt="" style="width:52px;height:auto">`;
const arrowCard = d => `<span class="card" style="width:64px;height:64px;display:grid;place-items:center">${arrowSvg(d)}</span>`;
const ball = (c, w=56) => `<span style="width:${w}px;display:block">${ballonSvg(c)}</span>`;
function panierSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <g stroke="#120a2e" stroke-width="4">
      ${[[44,96],[86,86],[124,100]].map(([x,y], i) => `<circle cx="${x}" cy="${y}" r="22" fill="${done > i ? ['#ff5a4a','#4fa8ff','#5fd35a'][i] : '#3a2f80'}" ${done > i ? '' : 'stroke-dasharray="6 5"'}/>`).join('')}
      <path d="M40 60 Q85 0 130 60" fill="none"/>
      <path d="M14 110h142l-18 100h-106z" fill="#c8843a"/>
      <path d="M26 140h118M32 172h106" stroke="#8a5420"/>
    </g>
    ${[0,1,2].map(i => `<rect x="${30 + i*44}" y="196" width="22" height="8" fill="${C(i)}" stroke="#120a2e" stroke-width="2"/>`).join('')}`);
}
function cour(put, ground){
  put(ground('#3a9a4a', '#7ad86a'));
  put(`<span class="actor" style="left:82%;top:54%;width:9%">${PIX.panier}</span>`);
}
const CFG = {
  item: 'ballon', goalPix: 'panier',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); cour(put, ground);
        [0,1,2,3].forEach(k => setTimeout(() => beep(k % 2 ? 1200 : 1500, 90, 'square'), k*110));
        put(`<div class="sbub big pop" style="left:60%;top:8%">DRIIING !</div>`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '38%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        ['#ff5a4a','#4fa8ff','#5fd35a'].forEach((c, i) => put(`<span class="actor pop" style="left:${36 + i*6}%;top:56%;width:4%">${ballonSvg(c)}</span>`));
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        const balls = [...document.querySelectorAll('.layers .actor')].slice(-3);
        [[8,60],[66,72],[24,80]].forEach(([x,y], i) => setTimeout(() => { if (balls[i]){ balls[i].style.left = x + '%'; balls[i].style.top = y + '%'; } beep(400 + i*120, 80); }, i*300));
        await wait(900, my);
        await talk('s2_a', my);
        const pr = document.querySelector('.layers .actor[alt="Le Professeur Pile Poil"]');
        if (pr){ pr.classList.add('shake'); setTimeout(() => pr.classList.remove('shake'), 500); }
        put(`<div class="sbub big pop" style="left:40%;top:8%">?!</div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky'); cour(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:43%;top:22%;width:14%">`);
        put(`<span class="actor pop" style="left:32%;top:14%;width:8%;transform:scaleX(-1)">${PIX.main}</span>`);
        put(`<span class="actor pop" style="left:22%;top:24%;width:8%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg('L')}</span></span>`);
        put(`<div class="sbub big pop" style="left:18%;top:40%">LEFT</div>`);
        await wait(500, my);
        put(`<span class="actor pop" style="left:60%;top:14%;width:8%">${PIX.main}</span>`);
        put(`<span class="actor pop" style="left:70%;top:24%;width:8%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg('R')}</span></span>`);
        put(`<div class="sbub big pop" style="left:68%;top:40%">RIGHT</div>`);
        beep(700, 80);
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); cour(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:38%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => miniBoard(3, 3, {start:[1,1], items:[[2,1]], item:'ballon', grass:true}),
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => arrowCard('L')}, {id:'q1_ob', text:'ui_q1b', pic:() => arrowCard('R')}, {id:'q1_oc', text:'ui_q1c', pic:() => arrowCard('U')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:10px;align-items:center">${teteImg}${ball('#ff5a4a', 44)}${ball('#4fa8ff', 44)}${ball('#5fd35a', 44)}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => ball('#4fa8ff')}, {id:'q2_ob', text:'ui_q2b', pic:() => ball('#5fd35a')}, {id:'q2_oc', text:'ui_q2c', pic:() => ball('#ff5a4a')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span style="width:40px;display:block;transform:scaleX(-1)">${PIX.main}</span><span class="card">${arrowSvg('L')}</span></div><div class="dp"><span class="card">${arrowSvg('R')}</span><span style="width:40px;display:block">${PIX.main}</span></div>`,
  hub: {svg: panierSvg},
  defis: [
    {type:'missing', pts:4, puzzles:[
      {W:5, H:3, start:[2,1], goal:[4,1], prog:['R',null]},
      {W:5, H:3, start:[2,1], goal:[0,1], prog:[null,'L']},
      {W:5, H:3, start:[2,0], goal:[0,2], prog:['D',null,'D','L']}]},
    {type:'free', pts:4, puzzles:[
      {W:5, H:3, start:[2,1], goal:[3,1], items:[[0,1]], maxp:5},
      {W:4, H:3, start:[1,1], goal:[0,1], items:[[3,1]], maxp:5}]},
    {type:'free', pts:3, puzzles:[
      {W:4, H:3, start:[3,2], goal:[0,0], items:[[0,2]], maxp:5},
      {W:4, H:3, start:[0,2], goal:[3,0], items:[[3,2]], maxp:5}]},
  ],
  fin: {W:4, H:3, start:[1,2], goal:[3,1], items:[[0,2],[2,1]], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
