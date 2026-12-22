/* KeyQuest 4 Maternelle · Trois flèches pour la fusée
   Programme : Séquence — une suite de 3 instructions, dans le bon ordre ; choisir et ranger 3 flèches pour conduire à la case cible.
   Liens : maths (dénombrer jusqu'à 5), anglais (numbers : one to five), monde (les jours de la semaine : une suite toujours dans le même ordre).
   Histoire : le Professeur veut montrer sa fusée à la classe ; elle est au bout de la cour. Des étoiles sont tombées de la fusée.
   Premier petit caillou au défi 3. */
({
  niveau: 'gs', n: 4, moteur: 'cp',
  titre: "Trois flèches pour la fusée",
  carte: {
    resume: ["Le Professeur veut montrer sa fusée à la classe, au bout de la cour ! Choisis trois flèches, range-les dans le bon ordre, et ramasse les étoiles tombées de la fusée.",
             "The Professor wants to show his rocket to the class, at the end of the yard! Choose three arrows, put them in the right order, and pick up the stars that fell from the rocket."],
    objectif: "Choisir et ranger 3 flèches dans le bon ordre pour conduire le robot jusqu'à la case cible.",
    notions: ["Une séquence : des flèches les unes après les autres", "Trois flèches, dans le bon ordre", "Si l'ordre change, le chemin change", "Dénombrer jusqu'à 5", "Les jours de la semaine : toujours dans le même ordre"],
    competences: ["Choisir trois flèches pour aller à la cible", "Ranger les flèches dans le bon ordre", "Trouver la flèche du milieu qui manque", "Changer l'ordre des flèches pour éviter un caillou", "Compter jusqu'à 5", "Compter de one à five en anglais"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Aujourd'hui, je veux vous montrer ma fusée.", "Hello, Kompanions! Today, I want to show you my rocket."],
    s1_b: ["Elle est au bout de la cour. Pour y aller, il me faut trois flèches.", "It's at the end of the yard. To get there, I need three arrows."],
    s2_a: ["Mais attention : les flèches doivent être dans le bon ordre !", "But careful: the arrows must be in the right order!"],
    s2_b: ["C'est comme les jours de la semaine. Lundi, mardi, mercredi… Toujours dans le même ordre.", "It's like the days of the week. Monday, Tuesday, Wednesday… Always in the same order."],
    s3_a: ["Oh, regardez ! Des étoiles sont tombées de ma fusée. Une, deux, trois, quatre, cinq !", "Oh, look! Stars fell from my rocket. One, two, three, four, five!"],
    s3_b: ["Kompagnon, aide-moi à choisir mes flèches, et à les ranger dans le bon ordre !", "Kompanion, help me choose my arrows, and put them in the right order!"],
    // Les devinettes
    q1_q: ["Quel programme de trois flèches m'amène à la fusée ?", "Which program with three arrows takes me to the rocket?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Trois flèches à droite : je reste en bas, et je vais trop loin !", "Three right arrows: I stay at the bottom, and I go too far!"],
    q1_hc: ["Deux flèches en haut : je monte trop haut ! Essaie encore.", "Two up arrows: I go up too high! Try again."],
    q1_good: ["Bravo ! À droite, en haut, à droite. Trois flèches, dans le bon ordre !", "Well done! Right, up, right. Three arrows, in the right order!"],
    q2_q: ["Compte les étoiles avec moi, en anglais. One, two, three… Combien d'étoiles ?", "Count the stars with me. One, two, three… How many stars?"],
    q2_oa: ["Three, trois ?", "Three?"],
    q2_ob: ["Four, quatre ?", "Four?"],
    q2_oc: ["Five, cinq ?", "Five?"],
    q2_ha: ["Recompte avec ton doigt : one, two, three… et encore une !", "Count again with your finger: one, two, three… and one more!"],
    q2_hc: ["Presque ! Recompte avec ton doigt : one, two, three, four.", "Nearly! Count again with your finger: one, two, three, four."],
    q2_good: ["Yes ! Four, quatre étoiles. Répète avec moi : one, two, three, four, five !", "Yes! Four stars. Say it with me: one, two, three, four, five!"],
    def_1: ["Une séquence, ce sont des flèches les unes après les autres.", "A sequence is arrows one after the other."],
    def_2: ["Le robot fait la première flèche, puis la deuxième, puis la troisième. Si on change l'ordre, le chemin change !", "The robot does the first arrow, then the second, then the third. If we change the order, the path changes!"],
    def_3: ["Répète avec moi : une flèche, puis une autre, dans le bon ordre !", "Say it with me: one arrow, then another, in the right order!"],
    def_4: ["Allez, en route pour la fusée !", "Come on, off we go to the rocket!"],
    // Écran des défis
    hub_done: ["Les trois étoiles brillent sur la fusée ! Appuie sur le bouton pour aller jusqu'à elle.", "The three stars shine on the rocket! Press the button to go to it."],
    ok_1: ["Bravo ! Une étoile brille sur la fusée !", "Well done! A star shines on the rocket!"],
    ok_2: ["Bravo ! Deux étoiles brillent !", "Well done! Two stars are shining!"],
    ok_3: ["Bravo ! Trois étoiles brillent !", "Well done! Three stars are shining!"],
    p_next: ["Encore un ! Trouve le chemin de la fusée.", "Another one! Find the way to the rocket."],
    p_win: ["Pile poil ! Je suis à la fusée !", "Spot on! I'm at the rocket!"],
    p_rock: ["Aïe ! Un gros caillou ! Je ne peux pas passer dessus. Change l'ordre de tes flèches !", "Ouch! A big stone! I can't go over it. Change the order of your arrows!"],
    p_out: ["Oups ! Je suis sorti de la cour. Essaie encore !", "Oops! I went out of the yard. Try again!"],
    p_miss: ["Oups ! Je ne suis pas à la fusée. Regarde où je suis, et change tes flèches !", "Oops! I'm not at the rocket. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis à la fusée, mais j'ai oublié l'étoile !", "I'm at the rocket, but I forgot the star!"],
    m_next: ["Encore un ! Quelle flèche manque au milieu ?", "Another one! Which arrow is missing in the middle?"],
    m_win: ["Pile poil ! Les trois flèches sont dans le bon ordre !", "Spot on! The three arrows are in the right order!"],
    m_miss: ["Ce n'est pas la bonne flèche. Suis les flèches avec ton doigt, et essaie une autre !", "That's not the right arrow. Follow the arrows with your finger, and try another one!"],
    d1_intro: ["Défi numéro un ! Mon programme a trois flèches. Mais il en manque une !", "Challenge number one! My program has three arrows. But one is missing!"],
    d1_rule: ["Suis les flèches avec ton doigt. Puis touche la flèche qui manque.", "Follow the arrows with your finger. Then tap the missing arrow."],
    d1_end: ["Bravo ! Tu sais compléter une séquence !", "Well done! You can complete a sequence!"],
    d2_intro: ["Défi numéro deux ! Cette fois, c'est toi qui choisis les trois flèches.", "Challenge number two! This time, you choose the three arrows."],
    d2_rule: ["Trois flèches, pas une de plus ! Range-les dans le bon ordre, puis appuie sur Go.", "Three arrows, not one more! Put them in the right order, then press Go."],
    d2_end: ["Génial ! Trois flèches, et j'arrive pile à la fusée !", "Great! Three arrows, and I land right on the rocket!"],
    d3_intro: ["Dernier défi ! Oh, un gros caillou est sur le chemin.", "Last challenge! Oh, a big stone is on the way."],
    d3_rule: ["Je ne peux pas marcher sur le caillou. Choisis bien l'ordre de tes flèches pour passer à côté !", "I can't walk on the stone. Choose the order of your arrows carefully to go around it!"],
    d3_end: ["Bravo ! Le bon ordre, ça change tout !", "Well done! The right order makes all the difference!"],
    t_1: ["Ma fusée est tout près ! Il reste une étoile à ramasser.", "My rocket is very close! There is one star left to pick up."],
    t_code: ["Ramasse l'étoile, évite le caillou, et va à la fusée. Écris tout le chemin, puis appuie sur Go !", "Pick up the star, avoid the stone, and go to the rocket. Write the whole way, then press Go!"],
    t_rock: ["Aïe ! Le caillou ! Change l'ordre de tes flèches !", "Ouch! The stone! Change the order of your arrows!"],
    t_out: ["Oups ! Je suis sorti de la cour. Change tes flèches !", "Oops! I went out of the yard. Change your arrows!"],
    t_miss: ["Je ne suis pas à la fusée. Regarde où je suis, et change tes flèches !", "I'm not at the rocket. Look where I am, and change your arrows!"],
    t_forgot: ["Je suis à la fusée, mais j'ai oublié l'étoile !", "I'm at the rocket, but I forgot the star!"],
    t_win: ["Pile poil ! Voici ma fusée ! Toutes les étoiles sont revenues.", "Spot on! Here is my rocket! All the stars are back."],
    t_final: ["Merci, Kompagnon ! Grâce à tes flèches bien rangées, toute la classe a vu ma fusée !", "Thank you, Kompanion! Thanks to your well-ordered arrows, the whole class saw my rocket!"],
    end_p: ["Bravo, Kompagnon ! Tu sais ranger des flèches dans le bon ordre !", "Well done, Kompanion! You can put arrows in the right order!"],
    // Écrans
    ui_title: ["Trois flèches\npour la fusée", "Three arrows\nfor the rocket"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["LES NOMBRES (2/2)", "NUMBERS (2/2)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["three", "three"],
    ui_q2b: ["four", "four"],
    ui_q2c: ["five", "five"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["Une **séquence**, ce sont des flèches **les unes après les autres**, dans le **bon ordre**.", "A **sequence** is arrows **one after the other**, in the **right order**."],
    ui_algo_btn: ["En route pour la fusée", "Off to the rocket"],
    ui_hub_h: ["LA FUSÉE", "THE ROCKET"],
    ui_hub_note: ["Chaque défi réussi allume une étoile sur la fusée.", "Each challenge won lights up a star on the rocket."],
    ui_lv1: ["Étoile 1", "Star 1"],
    ui_lv2: ["Étoile 2", "Star 2"],
    ui_lv3: ["Étoile 3", "Star 3"],
    ui_d1_t: ["Défi 1 · La flèche du milieu", "Challenge 1 · The middle arrow"],
    ui_d1_s: ["Compléter la séquence", "Complete the sequence"],
    ui_d2_t: ["Défi 2 · Trois flèches", "Challenge 2 · Three arrows"],
    ui_d2_s: ["Choisir et ranger 3 flèches", "Choose and order 3 arrows"],
    ui_d3_t: ["Défi 3 · Le caillou", "Challenge 3 · The stone"],
    ui_d3_s: ["Le bon ordre pour passer", "The right order to get past"],
    ui_done_btn: ["Aller à la fusée", "Go to the rocket"],
    ui_d1_h: ["DÉFI 1 · LA FLÈCHE DU MILIEU", "CHALLENGE 1 · THE MIDDLE ARROW"],
    ui_d2_h: ["DÉFI 2 · TROIS FLÈCHES", "CHALLENGE 2 · THREE ARROWS"],
    ui_d3_h: ["DÉFI 3 · LE CAILLOU", "CHALLENGE 3 · THE STONE"],
    ui_s4_h: ["EN ROUTE POUR LA FUSÉE", "OFF TO THE ROCKET"],
    ui_b_q1: ["Devinette : trois flèches dans l'ordre", "Riddle: three arrows in order"],
    ui_b_q2: ["Nombres : four, quatre", "Numbers: four"],
    ui_b_d1: ["Défi 1 : la flèche du milieu", "Challenge 1: the middle arrow"],
    ui_b_d2: ["Défi 2 : trois flèches", "Challenge 2: three arrows"],
    ui_b_d3: ["Défi 3 : le caillou", "Challenge 3: the stone"],
    ui_b_trip: ["En route pour la fusée", "Off to the rocket"],
  },
})
/* @@CODE */
const bigNum = n => `<svg viewBox="0 0 40 40" style="width:60px;display:block" aria-hidden="true"><text x="20" y="33" text-anchor="middle" font-family="Press Start 2P, monospace" font-size="28" fill="#ffd23f" stroke="#120a2e" stroke-width="1">${n}</text></svg>`;
const star = w => `<span style="width:${w}px;display:block">${PIX.star}</span>`;
function fuseeSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <g stroke="#120a2e" stroke-width="4">
      <path d="M85 8 L118 56 L52 56 Z" fill="#ff5a4a"/>
      <rect x="52" y="56" width="66" height="130" fill="#ffffff"/>
      <path d="M52 140 L22 196 L52 196 Z" fill="#ff5a4a"/>
      <path d="M118 140 L148 196 L118 196 Z" fill="#ff5a4a"/>
      <rect x="62" y="186" width="46" height="12" fill="#8a8aa8"/>
    </g>
    ${[[85,78],[85,112],[85,146]].map(([x,y], i) => `<path d="M${x} ${y-14} l5 9 h10 l-8 6 l3 11 l-10 -6 l-10 6 l3 -11 l-8 -6 h10 z" fill="${done > i ? '#ffd23f' : C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/>`).join('')}
    ${done >= 3 ? '<path d="M70 202 h30 l-6 14 h-5 l-4 10 l-4 -10 h-5 z" fill="#ffd23f" stroke="#ff8a2a" stroke-width="2"/>' : ''}`);
}
function cour(put, ground){
  put(ground('#3a9a4a', '#7ad86a'));
  put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:82%;top:40%;width:7%">`);
}
const CFG = {
  item: 'star', goalImg: 'fusee',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); cour(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '12%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        const arr = ['R','U','R'];
        for (let i = 0; i < 3; i++){ await wait(300, my); put(`<span class="actor pop" style="left:${36 + i*9}%;top:10%;width:7%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg(arr[i])}</span></span>`); beep(600 + i*100, 80); }
        await talk('s1_b', my);
      },
      async my => {
        [...(LANG === 'en' ? 'MTWTFSS' : 'LMMJVSD')].forEach((j, i) => setTimeout(() => { put(`<div class="sbub pop" style="left:${20 + i*9}%;top:30%">${j}</div>`); beep(500 + i*60, 60); }, i*220));
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        clear('sky'); cour(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:12%;top:22%;width:14%">`);
        [[34,62],[46,74],[58,60],[66,78],[74,66]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.star}</span>`); beep(900 + i*120, 80); }, i*450));
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); cour(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:12%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => miniBoard(4, 3, {start:[0,2], goal:[2,1], path:['R','R','R'], grass:true})},
      {id:'q1_ob', text:'ui_q1b', pic:() => miniBoard(4, 3, {start:[0,2], goal:[2,1], path:['R','U','R'], grass:true})},
      {id:'q1_oc', text:'ui_q1c', pic:() => miniBoard(4, 3, {start:[0,2], goal:[2,1], path:['U','U','R'], grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:16px">${star(48)}${star(48)}${star(48)}${star(48)}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => bigNum(3)}, {id:'q2_ob', text:'ui_q2b', pic:() => bigNum(4)}, {id:'q2_oc', text:'ui_q2c', pic:() => bigNum(5)}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span class="card start">GO</span>${['R','U','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>→</b></div><div class="dp">${miniBoard(3, 2, {start:[0,1], goal:[2,0], path:['R','U','R'], noProg:true, grass:true})}</div>`,
  hub: {svg: fuseeSvg},
  defis: [
    {type:'missing', pts:4, puzzles:[
      {W:4, H:3, start:[0,2], goal:[2,1], prog:['R',null,'R']},
      {W:4, H:3, start:[0,0], goal:[1,2], prog:['D',null,'R']},
      {W:4, H:3, start:[3,2], goal:[1,1], prog:[null,'L','U']}]},
    {type:'free', pts:4, compte:true, puzzles:[
      {W:3, H:3, start:[0,2], goal:[2,1], maxp:3},
      {W:3, H:3, start:[2,0], goal:[1,2], maxp:3},
      {W:3, H:3, start:[0,1], goal:[2,0], items:[[1,0]], maxp:3}]},
    {type:'free', pts:3, puzzles:[
      {W:3, H:3, start:[0,2], goal:[2,1], rocks:[[1,2]], maxp:4},
      {W:3, H:3, start:[0,0], goal:[1,2], rocks:[[0,1]], maxp:4}]},
  ],
  fin: {W:4, H:3, start:[0,2], goal:[3,0], items:[[1,1]], rocks:[[1,2]], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
