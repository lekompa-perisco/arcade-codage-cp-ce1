/* KeyQuest 1 Maternelle · Le Professeur arrive à l'école
   Programme : Repérage — avancer d'une case sur un quadrillage, puis d'une autre ; déplacer le robot de 1 à 3 cases.
   Liens : maths (compter les cases jusqu'à 5), anglais (Hello ! / Goodbye !), monde (la classe, la cour, le préau).
   Histoire des 8 KeyQuests : le Professeur Pile Poil arrive à l'école maternelle (1), range la classe (2), joue dans la cour (3),
   repart vers sa fusée (4), retrouve son collier dans les feuilles d'automne (5), visite le quartier (6), traverse la rue (7),
   et trouve la case étoile à la tombée de la nuit (8). Sa tête est le petit robot qui marche sur le plateau. */
({
  niveau: 'gs', n: 1, moteur: 'cp',
  titre: "Le Professeur arrive à l'école",
  carte: {
    resume: ["La fusée du Professeur Pile Poil atterrit dans la cour de ton école ! Guide sa tête-robot case par case, avec des flèches, jusqu'à la porte de la classe.",
             "Professor Pile Poil's rocket lands in your school yard! Guide his robot head square by square, with arrows, to the classroom door."],
    objectif: "Déplacer le robot de 1 à 3 cases jusqu'à une cible, en comprenant qu'une flèche fait avancer d'une case.",
    notions: ["Une flèche = un déplacement d'une case", "Avancer d'une case, puis d'une autre", "Le bouton Go lance le programme", "Compter les cases jusqu'à 5", "Se repérer dans l'école : la classe, la cour, le préau"],
    competences: ["Toucher une flèche pour l'ajouter au programme", "Lancer le programme avec le bouton Go", "Compter les cases jusqu'à la cible", "Mettre autant de flèches que de cases", "Choisir la flèche qui manque", "Dire « Hello ! » et « Goodbye ! »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Je suis le Professeur Pile Poil.", "Hello, Kompanions! I am Professor Pile Poil."],
    s1_b: ["Ma fusée vient d'atterrir dans la cour de votre école !", "My rocket just landed in your school yard!"],
    s2_a: ["Ici, c'est la cour. Là, c'est le préau. Et là-bas, c'est la classe.", "This is the yard. That is the covered play area. And over there is the classroom."],
    s2_b: ["Je veux entrer dans la classe. Mais je ne connais pas le chemin !", "I want to go into the classroom. But I don't know the way!"],
    s3_a: ["Regarde : ma tête est un petit robot. À chaque flèche, elle avance d'une case.", "Look: my head is a little robot. For each arrow, it moves one square."],
    s3_b: ["Kompagnon, aide-moi à aller jusqu'à la porte de la classe !", "Kompanion, help me get to the classroom door!"],
    // Les devinettes
    q1_q: ["Je veux aller pile sur la porte. Quel programme est le bon ?", "I want to land right on the door. Which program is the right one?"],
    q1_oa: ["Une flèche ?", "One arrow?"],
    q1_ob: ["Deux flèches ?", "Two arrows?"],
    q1_oc: ["Trois flèches ?", "Three arrows?"],
    q1_ha: ["Avec une flèche, j'avance d'une seule case. La porte est plus loin !", "With one arrow, I move just one square. The door is further away!"],
    q1_hb: ["Deux cases, ce n'est pas assez. Compte les cases avec ton doigt !", "Two squares is not enough. Count the squares with your finger!"],
    q1_good: ["Bravo ! Un, deux, trois. Trois cases, trois flèches. J'arrive pile sur la porte !", "Well done! One, two, three. Three squares, three arrows. I land right on the door!"],
    q2_q: ["Le matin, j'arrive à l'école. En anglais, pour dire bonjour, je dis…", "In the morning, I arrive at school. In English, to say hi, I say…"],
    q2_oa: ["Hello ?", "Hello?"],
    q2_ob: ["Goodbye ?", "Goodbye?"],
    q2_hb: ["Non ! Goodbye, c'est au revoir. On le dit le soir, quand on part.", "No! We say goodbye in the evening, when we leave."],
    q2_good: ["Yes ! Hello, c'est bonjour. Répète avec moi : hello !", "Yes! Hello! Say it with me: hello!"],
    def_1: ["Une flèche, c'est un ordre pour le robot.", "An arrow is an order for the robot."],
    def_2: ["À chaque flèche, il avance d'une case. Une case, puis une autre.", "For each arrow, it moves one square. One square, then another."],
    def_3: ["Répète avec moi : une flèche, une case !", "Say it with me: one arrow, one square!"],
    def_4: ["Allez, guide-moi jusqu'à la classe !", "Come on, guide me to the classroom!"],
    // Écran des défis
    hub_done: ["Toutes les fenêtres sont allumées ! Appuie sur le bouton pour entrer dans la classe.", "All the windows are lit! Press the button to go into the classroom."],
    ok_1: ["Bravo ! Une fenêtre de l'école s'allume !", "Well done! A school window lights up!"],
    ok_2: ["Bravo ! Une deuxième fenêtre s'allume !", "Well done! A second window lights up!"],
    ok_3: ["Bravo ! La troisième fenêtre s'allume !", "Well done! The third window lights up!"],
    p_next: ["Encore un ! Va jusqu'à la porte.", "Another one! Go to the door."],
    p_win: ["Pile poil ! Je suis sur la porte !", "Spot on! I'm on the door!"],
    p_out: ["Oups ! Je suis sorti du chemin. Essaie encore !", "Oops! I went off the path. Try again!"],
    p_miss: ["Oups ! Je ne suis pas sur la porte. Compte les cases, et essaie encore !", "Oops! I'm not on the door. Count the squares, and try again!"],
    m_next: ["Encore un ! Quelle flèche manque ?", "Another one! Which arrow is missing?"],
    m_win: ["Pile poil ! C'était la bonne flèche !", "Spot on! That was the right arrow!"],
    m_miss: ["Ce n'est pas la bonne flèche. Regarde où est la porte, et essaie une autre !", "That's not the right arrow. Look where the door is, and try another one!"],
    d1_intro: ["Défi numéro un ! Je veux aller tout droit jusqu'à la porte.", "Challenge number one! I want to go straight to the door."],
    d1_rule: ["Touche une flèche : elle va dans le programme. Une flèche, une case. Puis appuie sur le bouton vert : Go !", "Tap an arrow: it goes into the program. One arrow, one square. Then press the green button: Go!"],
    d1_end: ["Bravo ! Tu sais me faire avancer tout droit !", "Well done! You can make me go straight ahead!"],
    d2_intro: ["Défi numéro deux ! Dans mon programme, il manque une flèche.", "Challenge number two! An arrow is missing in my program."],
    d2_rule: ["Regarde où est la porte. Puis touche la flèche qui manque.", "Look where the door is. Then tap the missing arrow."],
    d2_end: ["Génial ! Tu trouves toujours la bonne flèche !", "Great! You always find the right arrow!"],
    d3_intro: ["Dernier défi ! Cette fois, la porte n'est pas tout droit.", "Last challenge! This time, the door is not straight ahead."],
    d3_rule: ["J'avance, puis je tourne. Choisis les flèches, puis appuie sur Go !", "I move, then I turn. Choose the arrows, then press Go!"],
    d3_end: ["Bravo ! Tu sais me faire avancer d'une case, puis d'une autre !", "Well done! You can make me move one square, then another!"],
    t_1: ["Ça y est ! Voilà la porte de la classe.", "Here it is! There's the classroom door."],
    t_code: ["Écris tout le chemin avec les flèches. Puis appuie sur Go !", "Write the whole way with the arrows. Then press Go!"],
    t_out: ["Oups ! Je suis sorti du chemin. Change tes flèches !", "Oops! I went off the path. Change your arrows!"],
    t_miss: ["Je ne suis pas sur la porte. Regarde où je suis, et change tes flèches !", "I'm not on the door. Look where I am, and change your arrows!"],
    t_win: ["Pile poil ! J'entre dans la classe !", "Spot on! I'm going into the classroom!"],
    t_final: ["Merci, Kompagnon ! Grâce à toi, je connais le chemin de la classe. Hello, l'école !", "Thank you, Kompanion! Thanks to you, I know the way to the classroom. Hello, school!"],
    end_p: ["Bravo, Kompagnon ! Une flèche, une case : tu sais guider mon robot !", "Well done, Kompanion! One arrow, one square: you can guide my robot!"],
    // Écrans
    ui_title: ["Le Professeur\narrive à l'école", "The Professor\ncomes to school"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["L'ANGLAIS (2/2)", "ENGLISH (2/2)"],
    ui_q1a: ["1 flèche", "1 arrow"],
    ui_q1b: ["2 flèches", "2 arrows"],
    ui_q1c: ["3 flèches", "3 arrows"],
    ui_q2a: ["Hello", "Hello"],
    ui_q2b: ["Goodbye", "Goodbye"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["Une **flèche** = une **case**.", "One **arrow** = one **square**."],
    ui_algo_btn: ["Guider le Professeur", "Guide the Professor"],
    ui_hub_h: ["L'ÉCOLE", "THE SCHOOL"],
    ui_hub_note: ["Chaque défi réussi allume une fenêtre.", "Each challenge won lights up a window."],
    ui_lv1: ["Fenêtre 1", "Window 1"],
    ui_lv2: ["Fenêtre 2", "Window 2"],
    ui_lv3: ["Fenêtre 3", "Window 3"],
    ui_d1_t: ["Défi 1 · Tout droit", "Challenge 1 · Straight ahead"],
    ui_d1_s: ["Avancer jusqu'à la porte", "Go to the door"],
    ui_d2_t: ["Défi 2 · La flèche qui manque", "Challenge 2 · The missing arrow"],
    ui_d2_s: ["Trouver la bonne flèche", "Find the right arrow"],
    ui_d3_t: ["Défi 3 · Le virage", "Challenge 3 · The turn"],
    ui_d3_s: ["Avancer, puis tourner", "Move, then turn"],
    ui_done_btn: ["Entrer dans la classe", "Go into the classroom"],
    ui_d1_h: ["DÉFI 1 · TOUT DROIT", "CHALLENGE 1 · STRAIGHT AHEAD"],
    ui_d2_h: ["DÉFI 2 · LA FLÈCHE QUI MANQUE", "CHALLENGE 2 · THE MISSING ARROW"],
    ui_d3_h: ["DÉFI 3 · LE VIRAGE", "CHALLENGE 3 · THE TURN"],
    ui_s4_h: ["LA PORTE DE LA CLASSE", "THE CLASSROOM DOOR"],
    ui_b_q1: ["Devinette : trois cases, trois flèches", "Riddle: three squares, three arrows"],
    ui_b_q2: ["Anglais : hello", "English: hello"],
    ui_b_d1: ["Défi 1 : tout droit", "Challenge 1: straight ahead"],
    ui_b_d2: ["Défi 2 : la flèche qui manque", "Challenge 2: the missing arrow"],
    ui_b_d3: ["Défi 3 : le virage", "Challenge 3: the turn"],
    ui_b_trip: ["La porte de la classe", "The classroom door"],
  },
})
/* @@CODE */
PIX.porte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="1" width="10" height="15" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="3" width="6" height="4" fill="#7ff7ff" stroke="#120a2e" stroke-width="1"/><rect x="5" y="9" width="6" height="5" fill="#a86a2a"/><rect x="10" y="10" width="2" height="2" fill="#ffd23f"/></svg>`;
PIX.ecole = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 7 L8 2 L15 7 Z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="7" width="12" height="8" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><rect x="7" y="10" width="2" height="5" fill="#c8843a"/><rect x="3" y="9" width="3" height="2" fill="#7ff7ff"/><rect x="10" y="9" width="3" height="2" fill="#7ff7ff"/><rect x="7" y="4" width="2" height="2" fill="#ffd23f"/></svg>`;
PIX.preau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 6 L8 2 L16 6 Z" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="2" y="6" width="2" height="9" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="12" y="6" width="2" height="9" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/></svg>`;
PIX.soleil = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 0h2v3h-2zM7 13h2v3h-2zM0 7h3v2h-3zM13 7h3v2h-3z" fill="#ffd23f"/><rect x="4" y="4" width="8" height="8" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="5" y="5" width="3" height="2" fill="#fff4b8"/></svg>`;
PIX.nuit = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 2h5v1h-3v1h-1v8h1v1h3v1h-5v-1h-2v-2h-1v-6h1v-2h2z" fill="#fff4b8" stroke="#120a2e" stroke-width="1"/><rect x="12" y="4" width="1" height="1" fill="#ffffff"/><rect x="13" y="10" width="1" height="1" fill="#ffffff"/></svg>`;
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const duo = (a, b) => `<span style="display:flex;gap:8px;align-items:center"><span style="width:52px;display:block">${a}</span><span style="width:52px;display:block">${b}</span></span>`;
const teteImg = `<img src="${A.tete}" alt="" style="width:52px;height:auto">`;
function ecoleSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <g stroke="#120a2e" stroke-width="4">
      <path d="M10 80 L85 20 L160 80 Z" fill="#ff5a4a"/>
      <rect x="20" y="80" width="130" height="130" fill="#fff4d6"/>
      ${[[32,100],[100,100],[66,150]].map(([x,y], i) => `<rect x="${x}" y="${y}" width="38" height="30" fill="${done > i ? '#ffd23f' : '#3a2f80'}" ${done > i ? '' : 'stroke-dasharray="6 5"'}/><rect x="${x+2}" y="${y+2}" width="8" height="8" fill="${C(i)}" stroke="none"/>`).join('')}
      <rect x="20" y="150" width="34" height="60" fill="#c8843a"/>
    </g>
    <rect x="80" y="40" width="10" height="10" fill="#ffd23f" stroke="#120a2e" stroke-width="3"/>`);
}
function decor(put, ground){
  put(ground('#3a9a4a', '#7ad86a'));
  put(`<span class="actor" style="left:70%;top:20%;width:20%">${PIX.ecole}</span>`);
  put(`<span class="actor" style="left:46%;top:36%;width:12%">${PIX.preau}</span>`);
  put(`<span class="actor" style="left:6%;top:6%;width:7%">${PIX.soleil}</span>`);
}
const CFG = {
  item: 'star', goalPix: 'porte',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#3a9a4a', '#7ad86a'));
        put(`<span class="actor" style="left:6%;top:6%;width:7%">${PIX.soleil}</span>`);
        const f = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:22%;top:-30%;width:7%">`);
        await wait(100, my); f.style.top = '44%'; for (let k = 0; k < 5; k++) setTimeout(() => beep(300 + k*80, 90, 'square'), k*180);
        await wait(1100, my);
        const p = put(`<img class="actor pop" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:32%;top:22%;width:14%">`);
        await wait(400, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        put(`<span class="actor pop" style="left:70%;top:20%;width:20%">${PIX.ecole}</span>`); beep(700, 80);
        await wait(400, my);
        put(`<span class="actor pop" style="left:50%;top:36%;width:12%">${PIX.preau}</span>`); beep(800, 80);
        await talk('s2_a', my);
        put(`<div class="sbub big pop" style="left:34%;top:8%">?</div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky'); decor(put, ground);
        put(`<span class="actor pop" style="left:86%;top:52%;width:6%">${PIX.porte}</span>`);
        const t = put(`<img class="actor" src="${A.tete}" alt="La tête du Professeur" style="left:20%;top:58%;width:6%">`);
        for (let k = 1; k <= 3; k++){ await wait(600, my); t.style.left = (20 + k*18) + '%'; beep(500 + k*60, 80); }
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); decor(put, ground); put(`<img class="actor" src="${A.fusee}" alt="" style="left:22%;top:44%;width:7%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:32%;top:22%;width:14%">`); put(`<span class="actor" style="left:86%;top:52%;width:6%">${PIX.porte}</span>`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => miniBoard(4, 3, {start:[0,1], goal:[3,1], goalPix:'porte', path:['R'], grass:true})},
      {id:'q1_ob', text:'ui_q1b', pic:() => miniBoard(4, 3, {start:[0,1], goal:[3,1], goalPix:'porte', path:['R','R'], grass:true})},
      {id:'q1_oc', text:'ui_q1c', pic:() => miniBoard(4, 3, {start:[0,1], goal:[3,1], goalPix:'porte', path:['R','R','R'], grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:14px"><span style="width:60px;display:block">${PIX.ecole}</span>${teteImg}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => duo(PIX.soleil, PIX.ecole)}, {id:'q2_ob', text:'ui_q2b', pic:() => duo(PIX.nuit, PIX.ecole)}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span class="card">${arrowSvg('R')}</span></div><div class="dp"><b>=</b></div><div class="dp">${miniBoard(2, 1, {start:[0,0], path:['R'], noProg:true, grass:true})}</div>`,
  hub: {svg: ecoleSvg},
  defis: [
    {type:'free', pts:4, puzzles:[
      {W:3, H:3, start:[0,1], goal:[2,1], maxp:4},
      {W:4, H:3, start:[0,1], goal:[3,1], maxp:5},
      {W:3, H:3, start:[1,0], goal:[1,2], maxp:4}]},
    {type:'missing', pts:4, puzzles:[
      {W:4, H:3, start:[0,1], goal:[3,1], prog:['R',null,'R']},
      {W:3, H:3, start:[0,0], goal:[0,2], prog:['D',null]},
      {W:4, H:3, start:[3,1], goal:[0,1], prog:['L','L',null]}]},
    {type:'free', pts:3, puzzles:[
      {W:3, H:3, start:[0,2], goal:[1,1], maxp:4},
      {W:4, H:3, start:[0,0], goal:[2,1], maxp:5}]},
  ],
  fin: {W:4, H:3, start:[0,2], goal:[3,1], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
