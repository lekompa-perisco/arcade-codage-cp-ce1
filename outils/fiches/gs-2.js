/* KeyQuest 2 Maternelle · Devant, derrière, à côté
   Programme : Repérage — les 4 flèches (haut, bas, gauche, droite) ; choisir la bonne flèche pour aller vers un objet.
   Liens : maths (se situer : devant, derrière, entre, à côté), anglais (up / down), monde (le plan de la classe : chaque chose à sa place).
   Histoire : le Professeur entre dans la classe ; un coup de vent fait tomber les crayons partout. Il faut les ramasser
   et les ranger dans la boîte. */
({
  niveau: 'gs', n: 2, moteur: 'cp',
  titre: "Devant, derrière, à côté",
  carte: {
    resume: ["Un coup de vent a fait tomber les crayons partout dans la classe ! Avec les quatre flèches, guide le Professeur vers chaque crayon, puis jusqu'à la boîte de rangement.",
             "A gust of wind knocked the pencils all over the classroom! With the four arrows, guide the Professor to each pencil, then to the tidy-up box."],
    objectif: "Connaître les 4 flèches et choisir la bonne flèche pour aller vers un objet.",
    notions: ["Les 4 flèches : en haut, en bas, à gauche, à droite", "Choisir la flèche qui va vers l'objet", "Passer par un objet avant d'arriver", "Se situer : devant, derrière, entre, à côté", "Le plan de la classe : chaque chose à sa place"],
    competences: ["Nommer les 4 directions", "Choisir la flèche qui mène à un objet proche", "Compléter un programme avec la flèche qui manque", "Écrire un petit trajet qui passe par un crayon", "Dire où est un objet : devant, derrière, à côté", "Dire « up » et « down »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me voilà dans votre classe.", "Hello, Kompanions! Here I am in your classroom."],
    s1_b: ["Dans une classe, chaque chose a sa place. Les livres, les jeux, les crayons.", "In a classroom, everything has its place. The books, the games, the pencils."],
    s2_a: ["Oh non ! Un coup de vent ! Les crayons sont tombés partout.", "Oh no! A gust of wind! The pencils fell everywhere."],
    s2_b: ["Un crayon est devant la table. Un autre est derrière. Et un autre est à côté du tableau !", "One pencil is in front of the table. Another one is behind it. And another one is next to the board!"],
    s3_a: ["Mon robot connaît quatre flèches : en haut, en bas, à gauche, à droite.", "My robot knows four arrows: up, down, left, right."],
    s3_b: ["Kompagnon, aide-moi à ramasser les crayons et à les ranger dans la boîte !", "Kompanion, help me pick up the pencils and put them in the box!"],
    // Les devinettes
    q1_q: ["Le crayon est juste au-dessus de moi. Quelle flèche me mène au crayon ?", "The pencil is just above me. Which arrow takes me to the pencil?"],
    q1_oa: ["La flèche en haut ?", "The up arrow?"],
    q1_ob: ["La flèche en bas ?", "The down arrow?"],
    q1_oc: ["La flèche à droite ?", "The right arrow?"],
    q1_hb: ["La flèche en bas me fait descendre. Le crayon est en haut !", "The down arrow makes me go down. The pencil is up!"],
    q1_hc: ["La flèche à droite me fait aller sur le côté. Le crayon est en haut !", "The right arrow takes me to the side. The pencil is up!"],
    q1_good: ["Bravo ! La flèche en haut me fait monter. Je ramasse le crayon !", "Well done! The up arrow makes me go up. I pick up the pencil!"],
    q2_q: ["Ma flèche monte tout en haut. En anglais, en haut, c'est…", "My arrow goes all the way up. Which word is it?"],
    q2_oa: ["Up ?", "Up?"],
    q2_ob: ["Down ?", "Down?"],
    q2_hb: ["Non ! Down, c'est en bas. Ma flèche va en haut !", "No! Down is for going down. My arrow goes up!"],
    q2_good: ["Yes ! Up, c'est en haut. Et down, c'est en bas. Répète avec moi : up, down !", "Yes! Up! And the other way is down. Say it with me: up, down!"],
    def_1: ["Mon robot a quatre flèches.", "My robot has four arrows."],
    def_2: ["En haut, en bas, à gauche, à droite. Chaque flèche va vers un côté.", "Up, down, left, right. Each arrow goes one way."],
    def_3: ["Répète avec moi : en haut, en bas, à gauche, à droite !", "Say it with me: up, down, left, right!"],
    def_4: ["Allez, rangeons la classe !", "Come on, let's tidy up the classroom!"],
    // Écran des défis
    hub_done: ["L'étagère est bien rangée ! Appuie sur le bouton pour le grand rangement.", "The shelf is all tidy! Press the button for the big tidy-up."],
    ok_1: ["Bravo ! Une boîte est rangée sur l'étagère !", "Well done! A box is on the shelf!"],
    ok_2: ["Bravo ! Une deuxième boîte est rangée !", "Well done! A second box is on the shelf!"],
    ok_3: ["Bravo ! La troisième boîte est rangée !", "Well done! The third box is on the shelf!"],
    p_next: ["Encore un ! Ramasse le crayon, puis va à la boîte.", "Another one! Pick up the pencil, then go to the box."],
    p_win: ["Pile poil ! Le crayon est rangé !", "Spot on! The pencil is put away!"],
    p_out: ["Oups ! Je suis sorti de la classe. Essaie encore !", "Oops! I went out of the classroom. Try again!"],
    p_miss: ["Oups ! Je ne suis pas sur la boîte. Regarde où je suis, et change tes flèches !", "Oops! I'm not on the box. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis sur la boîte, mais j'ai oublié le crayon en chemin !", "I'm on the box, but I forgot the pencil on the way!"],
    m_next: ["Encore un ! Où est la boîte ? Touche la flèche qui manque.", "Another one! Where is the box? Tap the missing arrow."],
    m_win: ["Pile poil ! C'était la bonne flèche !", "Spot on! That was the right arrow!"],
    m_miss: ["Ce n'est pas la bonne flèche. La boîte est en haut, en bas, à gauche ou à droite ? Essaie encore !", "That's not the right arrow. Is the box up, down, left or right? Try again!"],
    d1_intro: ["Défi numéro un ! Dans mon programme, il manque une flèche.", "Challenge number one! An arrow is missing in my program."],
    d1_rule: ["Suis les flèches avec ton doigt. Puis cherche la boîte : en haut, en bas, à gauche ou à droite ? Touche la bonne flèche.", "Follow the arrows with your finger. Then look for the box: up, down, left or right? Tap the right arrow."],
    d1_end: ["Bravo ! Tu connais les quatre flèches !", "Well done! You know the four arrows!"],
    d2_intro: ["Défi numéro deux ! Un crayon est par terre.", "Challenge number two! A pencil is on the floor."],
    d2_rule: ["Passe sur le crayon pour le ramasser. Puis va jusqu'à la boîte. Et appuie sur Go !", "Go over the pencil to pick it up. Then go to the box. And press Go!"],
    d2_end: ["Génial ! Tous les crayons sont rangés !", "Great! All the pencils are put away!"],
    d3_intro: ["Dernier défi ! Les crayons sont plus loin dans la classe.", "Last challenge! The pencils are further away in the classroom."],
    d3_rule: ["Ramasse le crayon, puis va à la boîte. Choisis bien chaque flèche !", "Pick up the pencil, then go to the box. Choose each arrow carefully!"],
    d3_end: ["Bravo ! Tu sais te repérer dans toute la classe !", "Well done! You can find your way all around the classroom!"],
    t_1: ["Pour le grand rangement, il reste deux crayons. Un en haut, et un à droite.", "For the big tidy-up, there are two pencils left. One up, and one to the right."],
    t_code: ["Ramasse les deux crayons, puis va jusqu'à la boîte. Écris tout le chemin, puis appuie sur Go !", "Pick up both pencils, then go to the box. Write the whole way, then press Go!"],
    t_out: ["Oups ! Je suis sorti de la classe. Change tes flèches !", "Oops! I went out of the classroom. Change your arrows!"],
    t_miss: ["Je ne suis pas sur la boîte. Regarde où je suis, et change tes flèches !", "I'm not on the box. Look where I am, and change your arrows!"],
    t_forgot: ["Je suis sur la boîte, mais il manque un crayon ! Passe par les deux.", "I'm on the box, but a pencil is missing! Go over both of them."],
    t_win: ["Pile poil ! Tous les crayons sont dans la boîte !", "Spot on! All the pencils are in the box!"],
    t_final: ["Merci, Kompagnon ! La classe est bien rangée. Chaque chose est à sa place !", "Thank you, Kompanion! The classroom is tidy. Everything is in its place!"],
    end_p: ["Bravo, Kompagnon ! En haut, en bas, à gauche, à droite : tu connais les quatre flèches !", "Well done, Kompanion! Up, down, left, right: you know the four arrows!"],
    // Écrans
    ui_title: ["Devant, derrière,\nà côté", "In front, behind,\nnext to"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["L'ANGLAIS (2/2)", "ENGLISH (2/2)"],
    ui_q1a: ["En haut", "Up"],
    ui_q1b: ["En bas", "Down"],
    ui_q1c: ["À droite", "Right"],
    ui_q2a: ["Up", "Up"],
    ui_q2b: ["Down", "Down"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["**En haut**, **en bas**, **à gauche**, **à droite** : chaque flèche va vers un côté.", "**Up**, **down**, **left**, **right**: each arrow goes one way."],
    ui_algo_btn: ["Ranger la classe", "Tidy up the classroom"],
    ui_hub_h: ["L'ÉTAGÈRE", "THE SHELF"],
    ui_hub_note: ["Chaque défi réussi range une boîte sur l'étagère.", "Each challenge won puts a box on the shelf."],
    ui_lv1: ["Boîte 1", "Box 1"],
    ui_lv2: ["Boîte 2", "Box 2"],
    ui_lv3: ["Boîte 3", "Box 3"],
    ui_d1_t: ["Défi 1 · La bonne flèche", "Challenge 1 · The right arrow"],
    ui_d1_s: ["Trouver la flèche qui manque", "Find the missing arrow"],
    ui_d2_t: ["Défi 2 · Le crayon", "Challenge 2 · The pencil"],
    ui_d2_s: ["Ramasser le crayon", "Pick up the pencil"],
    ui_d3_t: ["Défi 3 · Le plan de la classe", "Challenge 3 · The classroom map"],
    ui_d3_s: ["Un plus long chemin", "A longer way"],
    ui_done_btn: ["Le grand rangement", "The big tidy-up"],
    ui_d1_h: ["DÉFI 1 · LA BONNE FLÈCHE", "CHALLENGE 1 · THE RIGHT ARROW"],
    ui_d2_h: ["DÉFI 2 · LE CRAYON", "CHALLENGE 2 · THE PENCIL"],
    ui_d3_h: ["DÉFI 3 · LE PLAN DE LA CLASSE", "CHALLENGE 3 · THE CLASSROOM MAP"],
    ui_s4_h: ["LE GRAND RANGEMENT", "THE BIG TIDY-UP"],
    ui_b_q1: ["Devinette : la flèche en haut", "Riddle: the up arrow"],
    ui_b_q2: ["Anglais : up, down", "English: up, down"],
    ui_b_d1: ["Défi 1 : la bonne flèche", "Challenge 1: the right arrow"],
    ui_b_d2: ["Défi 2 : le crayon", "Challenge 2: the pencil"],
    ui_b_d3: ["Défi 3 : le plan de la classe", "Challenge 3: the classroom map"],
    ui_b_trip: ["Le grand rangement", "The big tidy-up"],
  },
})
/* @@CODE */
PIX.crayon = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 13l1-3 7-7 2 2-7 7z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><path d="M3 13l1-3 2 2z" fill="#fff4b8"/><path d="M11 3l2 2 1-1-2-2z" fill="#ff9ad0"/></svg>`;
PIX.boite = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="6" width="14" height="9" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="0" y="4" width="16" height="3" fill="#1f4fbf" stroke="#120a2e" stroke-width="1"/><rect x="6" y="9" width="4" height="2" fill="#fff4b8"/></svg>`;
PIX.table = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="5" width="14" height="3" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="8" width="2" height="7" fill="#a86a2a" stroke="#120a2e" stroke-width="1"/><rect x="12" y="8" width="2" height="7" fill="#a86a2a" stroke="#120a2e" stroke-width="1"/></svg>`;
PIX.tableau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="2" width="14" height="10" fill="#2e6a3a" stroke="#8a5420" stroke-width="1.5"/><path d="M3 5h5M3 8h8" stroke="#ffffff" stroke-width="1"/><rect x="6" y="12" width="4" height="3" fill="#8a5420"/></svg>`;
const teteImg = `<img src="${A.tete}" alt="" style="width:52px;height:auto">`;
const arrowCard = d => `<span class="card" style="width:64px;height:64px;display:grid;place-items:center">${arrowSvg(d)}</span>`;
function etagereSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <g stroke="#120a2e" stroke-width="4">
      <rect x="18" y="14" width="134" height="200" fill="#a86a2a"/>
      ${[0,1,2].map(i => `<rect x="26" y="${22 + i*64}" width="118" height="54" fill="#5a3a1a"/>
        <rect x="52" y="${34 + i*64}" width="66" height="42" fill="${done > i ? C(i) : '#3a2f80'}" ${done > i ? '' : 'stroke-dasharray="6 5"'}/>
        ${done > i ? `<rect x="76" y="${48 + i*64}" width="18" height="10" fill="#fff4b8"/>` : ''}`).join('')}
    </g>`);
}
function classe(put, ground){
  put(ground('#c8843a', '#e0a860'));
  put(`<span class="actor" style="left:60%;top:8%;width:22%">${PIX.tableau}</span>`);
  put(`<span class="actor" style="left:50%;top:48%;width:16%">${PIX.table}</span>`);
  put(`<span class="actor" style="left:84%;top:58%;width:8%">${PIX.boite}</span>`);
}
const CFG = {
  item: 'crayon', goalPix: 'boite',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky lab'); classe(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '22%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        put(`<div class="sbub big pop" style="left:30%;top:6%">FFFOUUU !</div>`);
        for (let k = 0; k < 6; k++) setTimeout(() => beep(900 - k*100, 90, 'sine'), k*120);
        [[48,44],[56,82],[80,30]].forEach(([x,y], i) => { const c = put(`<span class="actor" style="left:58%;top:50%;width:4%">${PIX.crayon}</span>`); setTimeout(() => { c.style.left = x + '%'; c.style.top = y + '%'; }, 120 + i*200); });
        const pr = document.querySelector('.layers .actor[alt="Le Professeur Pile Poil"]');
        if (pr){ pr.classList.add('shake'); setTimeout(() => pr.classList.remove('shake'), 500); }
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        const t = put(`<img class="actor pop" src="${A.tete}" alt="La tête du Professeur" style="left:40%;top:30%;width:7%">`);
        const arr = [['U',40,6],['D',40,58],['L',26,32],['R',54,32]];
        for (const [d, x, y] of arr){ await wait(350, my); put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:7%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg(d)}</span></span>`); beep(600, 70); }
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky lab'); classe(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:22%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good', auto:2000,
      before:() => miniBoard(3, 3, {start:[1,1], items:[[1,0]], item:'crayon', grass:false}),
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => arrowCard('U')}, {id:'q1_ob', text:'ui_q1b', pic:() => arrowCard('D')}, {id:'q1_oc', text:'ui_q1c', pic:() => arrowCard('R')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:14px">${teteImg}${arrowCard('U')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => arrowCard('U')}, {id:'q2_ob', text:'ui_q2b', pic:() => arrowCard('D')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${['U','D','L','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div>`,
  hub: {svg: etagereSvg},
  defis: [
    {type:'missing', pts:4, puzzles:[
      {W:3, H:3, start:[0,2], goal:[1,1], prog:['R',null]},
      {W:3, H:3, start:[2,0], goal:[1,1], prog:[null,'L']},
      {W:3, H:3, start:[2,2], goal:[0,1], prog:['U',null,'L']}]},
    {type:'free', pts:4, puzzles:[
      {W:3, H:3, start:[0,2], goal:[2,0], items:[[0,0]], maxp:5},
      {W:3, H:3, start:[2,2], goal:[0,0], items:[[0,2]], maxp:5}]},
    {type:'free', pts:3, puzzles:[
      {W:4, H:3, start:[3,2], goal:[0,0], items:[[3,0]], maxp:5},
      {W:4, H:3, start:[0,1], goal:[3,1], items:[[1,0]], maxp:5}]},
  ],
  fin: {W:3, H:3, start:[0,1], goal:[2,2], items:[[0,0],[2,0]], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
