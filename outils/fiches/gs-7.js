/* KeyQuest 7 Maternelle · Oups, une flèche de trop !
   Programme : Bug — une instruction qui fait rater la cible ; trouver la flèche qui ne va pas et la retirer.
   Liens : maths (comparer deux petites quantités : plus, moins, autant), anglais (yes / no), monde (sur le trottoir : traverser en sécurité).
   Histoire : le Professeur va chercher des croissants pour la classe, de l'autre côté de la rue. Il marche sur le trottoir
   et traverse au passage piéton. Mais ses programmes ont une flèche de trop : il dépasse la cible !
   Défis 1 et 3 : type 'wrong' avec extra:true (le choix « Enlever »). Défi 2 : autant de flèches que de cases (compte).
   Obstacle : un plot orange (défi 3 et défi final). */
({
  niveau: 'gs', n: 7, moteur: 'cp',
  titre: "Oups, une flèche de trop !",
  carte: {
    resume: ["Le Professeur va chercher des croissants pour la classe, de l'autre côté de la rue. Mais ses programmes ont une flèche de trop ! Trouve-la et enlève-la, puis traverse au passage piéton.",
             "The Professor is going to get croissants for the class, across the street. But his programs have one arrow too many! Find it and remove it, then cross at the zebra crossing."],
    objectif: "Repérer la flèche de trop qui fait rater la cible, et la retirer pour réparer le programme.",
    notions: ["Un bug : le programme ne fait pas ce qu'on veut", "Une flèche de trop fait dépasser la cible", "Enlever une flèche pour réparer", "Plus, moins, autant de flèches que de cases", "Traverser la rue en sécurité, au passage piéton"],
    competences: ["Suivre un programme avec le doigt pour trouver le bug", "Toucher la flèche de trop et l'enlever", "Mettre autant de flèches que de cases", "Comparer le nombre de flèches et le nombre de cases", "Passer à côté d'un plot", "Répondre « yes » ou « no »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Ce matin, je vais chercher des croissants pour toute la classe.", "Hello, Kompanions! This morning, I'm going to get croissants for the whole class."],
    s1_b: ["La boulangerie est de l'autre côté de la rue. Je marche sur le trottoir, et je traverse au passage piéton.", "The bakery is across the street. I walk on the pavement, and I cross at the zebra crossing."],
    s2_a: ["J'attends le petit bonhomme vert. Vert : je traverse !", "I wait for the little green man. Green: I cross!"],
    s2_b: ["Oups ! Mon robot est allé trop loin. Il a dépassé le trottoir !", "Oops! My robot went too far. It went past the pavement!"],
    s3_a: ["Regarde mon programme. Il y a une flèche de trop ! C'est un bug.", "Look at my program. There's one arrow too many! It's a bug."],
    s3_b: ["Kompagnon, aide-moi à trouver les flèches de trop, et à les enlever !", "Kompanion, help me find the extra arrows, and remove them!"],
    // Les devinettes
    q1_q: ["Je dois avancer de deux cases. Mon programme a trois flèches. J'ai plus de flèches que de cases, moins, ou autant ?", "I must move two squares. My program has three arrows. Do I have more arrows than squares, fewer, or the same?"],
    q1_oa: ["Plus ?", "More?"],
    q1_ob: ["Moins ?", "Fewer?"],
    q1_oc: ["Autant ?", "The same?"],
    q1_hb: ["Compte bien : trois flèches, deux cases. Trois, c'est plus que deux !", "Count carefully: three arrows, two squares. Three is more than two!"],
    q1_hc: ["Autant, ce serait deux flèches pour deux cases. Ici, il y a trois flèches !", "The same would be two arrows for two squares. Here, there are three arrows!"],
    q1_good: ["Bravo ! Trois flèches, c'est plus que deux cases. Il y a une flèche de trop : je vais trop loin !", "Well done! Three arrows is more than two squares. There's one arrow too many: I go too far!"],
    q2_q: ["Le petit bonhomme est rouge. Est-ce que je traverse ? Yes or no ?", "The little man is red. Do I cross? Yes or no?"],
    q2_oa: ["Yes ?", "Yes?"],
    q2_ob: ["No ?", "No?"],
    q2_ha: ["Attention ! Rouge, on s'arrête. On attend le petit bonhomme vert.", "Careful! Red means stop. We wait for the little green man."],
    q2_good: ["No ! Rouge, je ne traverse pas. J'attends le vert. Répète avec moi : yes, no !", "No! Red, I don't cross. I wait for green. Say it with me: yes, no!"],
    def_1: ["Un bug, c'est quand le programme ne fait pas ce qu'on veut.", "A bug is when the program doesn't do what we want."],
    def_2: ["Parfois, il y a une flèche de trop. Le robot va trop loin, et il rate la cible.", "Sometimes, there's one arrow too many. The robot goes too far, and it misses the target."],
    def_3: ["Répète avec moi : une flèche de trop, je l'enlève !", "Say it with me: one arrow too many, I take it away!"],
    def_4: ["Allez, chassons les bugs !", "Come on, let's hunt the bugs!"],
    // Écran des défis
    hub_done: ["Les trois croissants sont dans le sac ! Appuie sur le bouton pour traverser la rue.", "The three croissants are in the bag! Press the button to cross the street."],
    ok_1: ["Bravo ! Un croissant dans le sac !", "Well done! One croissant in the bag!"],
    ok_2: ["Bravo ! Deux croissants dans le sac !", "Well done! Two croissants in the bag!"],
    ok_3: ["Bravo ! Trois croissants dans le sac !", "Well done! Three croissants in the bag!"],
    p_next: ["Encore un ! Autant de flèches que de cases.", "Another one! As many arrows as squares."],
    p_win: ["Pile poil ! Pas une flèche de trop !", "Spot on! Not one arrow too many!"],
    p_rock: ["Aïe ! Un plot ! Je ne peux pas passer dessus. Passe à côté !", "Ouch! A cone! I can't go over it. Go around it!"],
    p_out: ["Oups ! Je suis sorti du trottoir. Essaie encore !", "Oops! I went off the pavement. Try again!"],
    p_miss: ["Oups ! Je ne suis pas sur la cible. Compte les cases, et essaie encore !", "Oops! I'm not on the target. Count the squares, and try again!"],
    p_forgot: ["Je suis arrivé, mais j'ai oublié un croissant !", "I'm there, but I forgot a croissant!"],
    w_next: ["Encore un ! Trouve la flèche de trop, et enlève-la.", "Another one! Find the extra arrow, and remove it."],
    w_win: ["Pile poil ! Bug réparé, je m'arrête au bon endroit !", "Spot on! Bug fixed, I stop in the right place!"],
    w_miss: ["Ce n'est pas encore ça. Regarde où je m'arrête. Touche une flèche, puis choisis Enlever !", "Not quite. Look where I stop. Tap an arrow, then choose Remove!"],
    d1_intro: ["Défi numéro un ! Sur le trottoir, mon robot va trop loin. Il y a une flèche de trop !", "Challenge number one! On the pavement, my robot goes too far. There's one arrow too many!"],
    d1_rule: ["Compte les cases, puis compte les flèches. Touche une flèche, puis choisis Enlever.", "Count the squares, then count the arrows. Tap an arrow, then choose Remove."],
    d1_end: ["Bravo ! Tu sais enlever la flèche de trop !", "Well done! You can remove the extra arrow!"],
    d2_intro: ["Défi numéro deux ! Cette fois, c'est toi qui écris le programme.", "Challenge number two! This time, you write the program."],
    d2_rule: ["Mets autant de flèches que de cases. Pas une de plus ! Puis appuie sur Go.", "Put as many arrows as squares. Not one more! Then press Go."],
    d2_end: ["Génial ! Autant de flèches que de cases : pile poil !", "Great! As many arrows as squares: spot on!"],
    d3_intro: ["Dernier défi ! Mon robot tourne, et il y a des plots. Mais encore une flèche de trop !", "Last challenge! My robot turns, and there are cones. But again one arrow too many!"],
    d3_rule: ["Suis le programme avec ton doigt. Trouve la flèche qui me fait rater la cible, et enlève-la.", "Follow the program with your finger. Find the arrow that makes me miss the target, and remove it."],
    d3_end: ["Bravo ! Même dans les virages, tu trouves le bug !", "Well done! Even in the turns, you find the bug!"],
    t_1: ["J'ai les croissants ! Maintenant, je traverse au passage piéton pour rentrer à l'école.", "I have the croissants! Now, I cross at the zebra crossing to go back to school."],
    t_code: ["Ramasse le dernier croissant, évite les plots, et va jusqu'au passage piéton. Pas une flèche de trop ! Puis appuie sur Go.", "Pick up the last croissant, avoid the cones, and go to the zebra crossing. Not one arrow too many! Then press Go."],
    t_out: ["Oups ! Je suis sorti du trottoir. Change tes flèches !", "Oops! I went off the pavement. Change your arrows!"],
    t_miss: ["Je ne suis pas au passage piéton. Une flèche de trop, ou pas assez ? Regarde où je suis !", "I'm not at the zebra crossing. One arrow too many, or not enough? Look where I am!"],
    t_forgot: ["Je suis au passage piéton, mais j'ai oublié le croissant !", "I'm at the zebra crossing, but I forgot the croissant!"],
    t_rock: ["Aïe ! Un plot ! Passe à côté.", "Ouch! A cone! Go around it."],
    t_win: ["Pile poil ! Le bonhomme est vert : je traverse !", "Spot on! The little man is green: I cross!"],
    t_final: ["Merci, Kompagnon ! Grâce à toi, les croissants sont arrivés à l'école. Bon appétit, les Kompagnons !", "Thank you, Kompanion! Thanks to you, the croissants got to school. Enjoy, Kompanions!"],
    end_p: ["Bravo, Kompagnon ! Une flèche de trop ? Tu sais la trouver et l'enlever !", "Well done, Kompanion! One arrow too many? You can find it and remove it!"],
    // Écrans
    ui_title: ["Oups, une flèche\nde trop !", "Oops, one arrow\ntoo many!"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["L'ANGLAIS (2/2)", "ENGLISH (2/2)"],
    ui_q1a: ["Plus", "More"],
    ui_q1b: ["Moins", "Fewer"],
    ui_q1c: ["Autant", "Same"],
    ui_q2a: ["Yes", "Yes"],
    ui_q2b: ["No", "No"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["Une **flèche de trop** fait rater la cible. Je l'**enlève** !", "**One arrow too many** makes me miss the target. I **remove** it!"],
    ui_algo_btn: ["Chasser les bugs", "Hunt the bugs"],
    ui_hub_h: ["LE SAC DE CROISSANTS", "THE BAG OF CROISSANTS"],
    ui_hub_note: ["Chaque défi réussi met un croissant dans le sac.", "Each challenge won puts a croissant in the bag."],
    ui_lv1: ["Croissant 1", "Croissant 1"],
    ui_lv2: ["Croissant 2", "Croissant 2"],
    ui_lv3: ["Croissant 3", "Croissant 3"],
    ui_d1_t: ["Défi 1 · Trop loin !", "Challenge 1 · Too far!"],
    ui_d1_s: ["Enlever la flèche de trop", "Remove the extra arrow"],
    ui_d2_t: ["Défi 2 · Juste assez", "Challenge 2 · Just enough"],
    ui_d2_s: ["Autant de flèches que de cases", "As many arrows as squares"],
    ui_d3_t: ["Défi 3 · Les plots", "Challenge 3 · The cones"],
    ui_d3_s: ["Trouver le bug dans les virages", "Find the bug in the turns"],
    ui_done_btn: ["Traverser la rue", "Cross the street"],
    ui_d1_h: ["DÉFI 1 · TROP LOIN !", "CHALLENGE 1 · TOO FAR!"],
    ui_d2_h: ["DÉFI 2 · JUSTE ASSEZ", "CHALLENGE 2 · JUST ENOUGH"],
    ui_d3_h: ["DÉFI 3 · LES PLOTS", "CHALLENGE 3 · THE CONES"],
    ui_s4_h: ["LE PASSAGE PIÉTON", "THE ZEBRA CROSSING"],
    ui_b_q1: ["Devinette : plus, moins, autant", "Riddle: more, fewer, the same"],
    ui_b_q2: ["Anglais : yes, no", "English: yes, no"],
    ui_b_d1: ["Défi 1 : trop loin", "Challenge 1: too far"],
    ui_b_d2: ["Défi 2 : juste assez", "Challenge 2: just enough"],
    ui_b_d3: ["Défi 3 : les plots", "Challenge 3: the cones"],
    ui_b_trip: ["Le passage piéton", "The zebra crossing"],
  },
})
/* @@CODE */
PIX.croissant = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 11 L4 7 L7 5 L9 5 L12 7 L14 11 L12 12 L10 9 L8 8 L6 9 L4 12 Z" fill="#e0a050" stroke="#120a2e" stroke-width="1"/><path d="M6 6h1v3h-1zM9 6h1v3h-1z" fill="#a86a2a"/></svg>`;
PIX.pieton = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="16" height="16" fill="#3a3a4a"/><rect x="1" y="2" width="14" height="2" fill="#ffffff"/><rect x="1" y="7" width="14" height="2" fill="#ffffff"/><rect x="1" y="12" width="14" height="2" fill="#ffffff"/></svg>`;
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 2h2l4 11h-10z" fill="#ff8a2a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="7" width="6" height="2" fill="#ffffff"/><rect x="2" y="13" width="12" height="2" fill="#ff8a2a" stroke="#120a2e" stroke-width="1"/></svg>`;
const feuSvg = vert => `<svg viewBox="0 0 16 24" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="1" width="10" height="20" fill="#2a2a3a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="3" width="6" height="7" fill="${vert ? '#4a2a2a' : '#ff3a3a'}"/><rect x="5" y="12" width="6" height="7" fill="${vert ? '#3ac46a' : '#1a3a2a'}"/><rect x="7" y="${vert ? 13 : 4}" width="2" height="2" fill="#ffffff"/><rect x="7" y="${vert ? 15 : 6}" width="2" height="3" fill="#ffffff"/><rect x="7" y="22" width="2" height="2" fill="#8a8aa8"/></svg>`;
const bigSign = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:34px;color:${c}">${t}</span>`;
function sacSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M20 90 L150 90 L140 220 L30 220 Z" fill="#fff4d6" stroke="#120a2e" stroke-width="4"/>
    <path d="M55 90 Q85 40 115 90" fill="none" stroke="#120a2e" stroke-width="4"/>
    ${[[42,120],[85,150],[42,180]].map(([x,y], i) => `<g transform="translate(${x},${y - 20}) scale(2.6)" ${done > i ? '' : 'opacity="0.25"'}>${PIX.croissant.replace(/<\/?svg[^>]*>/g, '')}</g><rect x="${x + 50}" y="${y - 6}" width="10" height="10" fill="${C(i)}" stroke="#120a2e" stroke-width="2"/>`).join('')}`);
}
function rue(put, ground){
  put(ground('#8a8aa8', '#b8b8d0'));
  put(`<span class="actor" style="left:0;top:66%;width:100%;height:14%;background:#3a3a4a"></span>`);
  [0,1,2,3,4].forEach(i => put(`<span class="actor" style="left:44%;top:${67 + i*2.6}%;width:12%;height:1.4%;background:#ffffff"></span>`));
  put(`<span class="actor" style="left:74%;top:26%;width:12%">${PIX.boulangerie}</span>`);
  put(`<span class="actor" style="left:60%;top:30%;width:3%">${feuSvg(false)}</span>`);
}
PIX.boulangerie = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="5" width="12" height="10" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><path d="M1 5h14v-2h-14z" fill="#ff8a2a" stroke="#120a2e" stroke-width="1"/><rect x="3" y="7" width="5" height="4" fill="#7ff7ff" stroke="#120a2e" stroke-width="0.8"/><path d="M4 9h3v1h-3z" fill="#c8843a"/><rect x="10" y="8" width="3" height="7" fill="#c8843a" stroke="#120a2e" stroke-width="0.8"/></svg>`;
const CFG = {
  item: 'croissant', goalPix: 'boulangerie',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); rue(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '14%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        const f = put(`<span class="actor" style="left:60%;top:30%;width:3%">${feuSvg(true)}</span>`); beep(900, 120);
        await talk('s2_a', my);
        const t = put(`<img class="actor" src="${A.tete}" alt="La tête du Professeur" style="left:44%;top:84%;width:5%">`);
        for (let k = 1; k <= 3; k++){ await wait(500, my); t.style.top = (84 - k*12) + '%'; beep(500 + k*60, 80); }
        await wait(300, my); t.style.top = '40%'; t.classList.add('shake'); buzz();
        put(`<div class="sbub big pop" style="left:50%;top:20%">OUPS !</div>`);
        await talk('s2_b', my);
        f.remove();
      },
      async my => {
        clear('sky'); rue(put, ground);
        const arr = ['U','U','U'];
        const cards = arr.map((d, i) => put(`<span class="actor pop" style="left:${32 + i*10}%;top:10%;width:7%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg(d)}</span></span>`));
        await wait(600, my);
        cards[2].classList.add('shake'); beep(200, 200, 'square');
        await talk('s3_a', my);
        cards[2].style.opacity = '0.2'; beep(900, 90);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); rue(put, ground); put(`<span class="actor" style="left:60%;top:30%;width:3%">${feuSvg(true)}</span>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:14%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good', auto:2000,
      before:() => `<div class="row" style="justify-content:center"><span style="width:220px;display:block">${miniBoard(4, 1, {start:[0,0], goal:[2,0], goalPix:'boulangerie', path:['R','R','R']})}</span></div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => bigSign('3 &gt; 2')}, {id:'q1_ob', text:'ui_q1b', pic:() => bigSign('3 &lt; 2')}, {id:'q1_oc', text:'ui_q1c', pic:() => bigSign('3 = 2')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center"><span style="width:44px;display:block">${feuSvg(false)}</span></div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => bigSign('✓', '#3ac46a')}, {id:'q2_ob', text:'ui_q2b', pic:() => bigSign('✗', '#ff3a3a')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span class="card start">GO</span><span class="card">${arrowSvg('R')}</span><span class="card">${arrowSvg('R')}</span><span class="card" style="opacity:.35">${arrowSvg('R')}</span><b>✕</b></div><div class="dp">${miniBoard(3, 1, {start:[0,0], goal:[2,0], goalPix:'boulangerie', path:['R','R'], noProg:true})}</div>`,
  hub: {svg: sacSvg},
  defis: [
    {type:'wrong', pts:4, puzzles:[
      {W:4, H:3, start:[0,1], goal:[2,1], prog:['R','R','R'], extra:true},
      {W:3, H:3, start:[1,0], goal:[1,2], prog:['D','D','D'], extra:true},
      {W:4, H:3, start:[0,2], goal:[2,1], prog:['R','R','U','R'], extra:true}]},
    {type:'free', pts:4, compte:true, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,2], maxp:3},
      {W:3, H:3, start:[0,0], goal:[2,1], maxp:3},
      {W:4, H:3, start:[0,1], goal:[2,0], items:[[1,1]], maxp:3}]},
    {type:'wrong', pts:3, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,1], rocks:[[2,2]], prog:['R','U','U','R','R'], extra:true},
      {W:4, H:3, start:[0,0], goal:[2,2], rocks:[[1,1]], prog:['R','R','D','D','D'], extra:true}]},
  ],
  fin: {W:4, H:3, start:[0,2], goal:[3,0], goalPix:'pieton', items:[[2,2]], rocks:[[3,1],[1,1]], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
