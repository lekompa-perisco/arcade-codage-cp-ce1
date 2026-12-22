/* KeyQuest 5 Maternelle · Le collier du Professeur
   Programme : Motifs — un motif qui se répète (rouge, bleu, rouge, bleu…) : le début d'un algorithme ; continuer un motif répétitif.
   Liens : maths (motifs organisés : trouver ce qui vient après), anglais (colours : red, blue, yellow), monde (l'automne : les couleurs des feuilles).
   Histoire : c'est l'automne ; le fil du collier du Professeur casse et les perles tombent dans les feuilles de la cour.
   Le motif est dans les devinettes, le décor (feuilles et perles alternées) et les trajets en escalier (à droite, en haut…) ;
   les défis restent des trajets. Obstacle : un tas de feuilles (au défi 3). */
({
  niveau: 'gs', n: 5, moteur: 'cp',
  titre: "Le collier du Professeur",
  carte: {
    resume: ["C'est l'automne ! Le collier du Professeur a cassé, et ses perles sont tombées dans les feuilles. Trouve ce qui vient après dans les motifs, et suis les chemins en escalier pour rapporter les perles.",
             "It's autumn! The Professor's necklace broke, and its beads fell into the leaves. Find what comes next in the patterns, and follow the staircase paths to bring the beads back."],
    objectif: "Reconnaître et continuer un motif qui se répète, dans des couleurs et dans des flèches.",
    notions: ["Un motif : une suite qui se répète", "Trouver ce qui vient après", "Un motif de flèches : à droite, en haut, à droite, en haut (l'escalier)", "Un motif, c'est le début d'un algorithme", "Les couleurs de l'automne"],
    competences: ["Continuer un motif de couleurs", "Continuer un motif de flèches", "Compléter un programme en escalier", "Écrire un trajet qui ramasse des perles en escalier", "Contourner un tas de feuilles", "Dire « red, blue, yellow »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! C'est l'automne. Regardez les feuilles : rouges, jaunes, orange !", "Hello, Kompanions! It's autumn. Look at the leaves: red, yellow, orange!"],
    s1_b: ["J'ai mis mon beau collier. Une perle rouge, une perle bleue, une perle rouge, une perle bleue…", "I'm wearing my lovely necklace. A red bead, a blue bead, a red bead, a blue bead…"],
    s2_a: ["Oh non ! Le fil a cassé ! Les perles sont tombées dans les feuilles.", "Oh no! The string broke! The beads fell into the leaves."],
    s2_b: ["Mon collier avait un motif : rouge, bleu, rouge, bleu. Ça se répète !", "My necklace had a pattern: red, blue, red, blue. It repeats!"],
    s3_a: ["Mes flèches aussi font un motif : à droite, en haut, à droite, en haut. Comme un escalier !", "My arrows make a pattern too: right, up, right, up. Like a staircase!"],
    s3_b: ["Kompagnon, aide-moi à retrouver mes perles, et à les rapporter jusqu'au fil !", "Kompanion, help me find my beads, and bring them back to the string!"],
    // Les devinettes
    q1_q: ["Mes flèches font un motif. À droite, en haut, à droite, en haut, à droite… Quelle flèche vient après ?", "My arrows make a pattern. Right, up, right, up, right… Which arrow comes next?"],
    q1_oa: ["À droite ?", "Right?"],
    q1_ob: ["En haut ?", "Up?"],
    q1_oc: ["En bas ?", "Down?"],
    q1_ha: ["Regarde bien : après à droite, il y a toujours en haut !", "Look carefully: after right, there is always up!"],
    q1_hc: ["La flèche en bas n'est pas dans le motif. Écoute : à droite, en haut, à droite, en haut…", "The down arrow is not in the pattern. Listen: right, up, right, up…"],
    q1_good: ["Bravo ! À droite, en haut, à droite, en haut… Le motif recommence. Je monte comme dans un escalier !", "Well done! Right, up, right, up… The pattern starts again. I go up like on a staircase!"],
    q2_q: ["Mon collier fait un motif. Red, blue, yellow, red, blue… Quelle perle vient après ?", "My necklace makes a pattern. Red, blue, yellow, red, blue… Which bead comes next?"],
    q2_oa: ["Red ?", "Red?"],
    q2_ob: ["Blue ?", "Blue?"],
    q2_oc: ["Yellow ?", "Yellow?"],
    q2_ha: ["Non ! Après red et blue, il y a yellow. Écoute : red, blue, yellow…", "No! After red and blue comes yellow. Listen: red, blue, yellow…"],
    q2_hb: ["Blue, c'est la perle d'avant ! Après blue, quelle couleur vient ?", "Blue is the bead before! After blue, which colour comes?"],
    q2_good: ["Yes ! Yellow, jaune ! Red, blue, yellow : rouge, bleu, jaune. Répète avec moi : red, blue, yellow !", "Yes! Yellow! Red, blue, yellow. Say it with me: red, blue, yellow!"],
    def_1: ["Un motif, c'est quelque chose qui se répète. Rouge, bleu, rouge, bleu…", "A pattern is something that repeats. Red, blue, red, blue…"],
    def_2: ["Quand je connais le motif, je sais ce qui vient après. C'est le début d'un algorithme !", "When I know the pattern, I know what comes next. It's the start of an algorithm!"],
    def_3: ["Répète avec moi : ça se répète, c'est un motif !", "Say it with me: it repeats, it's a pattern!"],
    def_4: ["Allez, retrouvons mes perles !", "Come on, let's find my beads!"],
    // Écran des défis
    hub_done: ["Les trois perles sont sur le fil ! Appuie sur le bouton pour finir le collier.", "The three beads are on the string! Press the button to finish the necklace."],
    ok_1: ["Bravo ! Une perle rouge est sur le fil !", "Well done! A red bead is on the string!"],
    ok_2: ["Bravo ! Une perle bleue est sur le fil !", "Well done! A blue bead is on the string!"],
    ok_3: ["Bravo ! Une perle jaune est sur le fil !", "Well done! A yellow bead is on the string!"],
    p_next: ["Encore un ! Ramasse les perles, puis va jusqu'au fil.", "Another one! Pick up the beads, then go to the string."],
    p_win: ["Pile poil ! Les perles sont sur le fil !", "Spot on! The beads are on the string!"],
    p_rock: ["Aïe ! Un gros tas de feuilles ! Je ne peux pas passer dedans. Passe à côté !", "Ouch! A big pile of leaves! I can't go through it. Go around it!"],
    p_out: ["Oups ! Je suis sorti de la cour. Essaie encore !", "Oops! I went out of the yard. Try again!"],
    p_miss: ["Oups ! Je ne suis pas sur le fil. Regarde où je suis, et change tes flèches !", "Oops! I'm not on the string. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis sur le fil, mais j'ai oublié une perle !", "I'm on the string, but I forgot a bead!"],
    m_next: ["Encore un ! Écoute le motif. Quelle flèche manque ?", "Another one! Listen to the pattern. Which arrow is missing?"],
    m_win: ["Pile poil ! Le motif est complet !", "Spot on! The pattern is complete!"],
    m_miss: ["Ce n'est pas la bonne flèche. Dis le motif tout haut, et essaie encore !", "That's not the right arrow. Say the pattern out loud, and try again!"],
    d1_intro: ["Défi numéro un ! Mes programmes font un motif en escalier. Mais il manque une flèche !", "Challenge number one! My programs make a staircase pattern. But one arrow is missing!"],
    d1_rule: ["Dis le motif avec moi, flèche par flèche. Puis touche la flèche qui manque.", "Say the pattern with me, arrow by arrow. Then tap the missing arrow."],
    d1_end: ["Bravo ! Tu sais continuer un motif de flèches !", "Well done! You can continue an arrow pattern!"],
    d2_intro: ["Défi numéro deux ! Les perles sont tombées en escalier.", "Challenge number two! The beads fell like a staircase."],
    d2_rule: ["Monte l'escalier pour ramasser les perles. Puis va jusqu'au fil, et appuie sur Go !", "Climb the staircase to pick up the beads. Then go to the string, and press Go!"],
    d2_end: ["Génial ! Tu as monté l'escalier de perles !", "Great! You climbed the bead staircase!"],
    d3_intro: ["Dernier défi ! Le vent a fait un gros tas de feuilles.", "Last challenge! The wind made a big pile of leaves."],
    d3_rule: ["Je ne peux pas passer dans le tas de feuilles. Ramasse la perle, passe à côté du tas, et va jusqu'au fil.", "I can't go through the pile of leaves. Pick up the bead, go around the pile, and go to the string."],
    d3_end: ["Bravo ! Même avec les feuilles, tu trouves le chemin !", "Well done! Even with the leaves, you find the way!"],
    t_1: ["Pour finir mon collier, il reste trois perles. Elles font un grand escalier !", "To finish my necklace, there are three beads left. They make a big staircase!"],
    t_code: ["Ramasse les trois perles, puis va jusqu'au fil. Écris tout le chemin. Pense au motif ! Puis appuie sur Go.", "Pick up the three beads, then go to the string. Write the whole way. Think of the pattern! Then press Go."],
    t_out: ["Oups ! Je suis sorti de la cour. Change tes flèches !", "Oops! I went out of the yard. Change your arrows!"],
    t_miss: ["Je ne suis pas sur le fil. Regarde où je suis, et change tes flèches !", "I'm not on the string. Look where I am, and change your arrows!"],
    t_forgot: ["Je suis sur le fil, mais il manque une perle ! Passe par les trois.", "I'm on the string, but a bead is missing! Go over all three."],
    t_win: ["Pile poil ! Mon collier est réparé : rouge, bleu, jaune, rouge, bleu, jaune !", "Spot on! My necklace is fixed: red, blue, yellow, red, blue, yellow!"],
    t_final: ["Merci, Kompagnon ! Mon collier est encore plus beau qu'avant, avec son joli motif !", "Thank you, Kompanion! My necklace is even nicer than before, with its pretty pattern!"],
    end_p: ["Bravo, Kompagnon ! Tu sais trouver ce qui vient après dans un motif !", "Well done, Kompanion! You know what comes next in a pattern!"],
    // Écrans
    ui_title: ["Le collier\ndu Professeur", "The Professor's\nnecklace"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["L'ANGLAIS (2/2)", "ENGLISH (2/2)"],
    ui_q1a: ["À droite", "Right"],
    ui_q1b: ["En haut", "Up"],
    ui_q1c: ["En bas", "Down"],
    ui_q2a: ["red", "red"],
    ui_q2b: ["blue", "blue"],
    ui_q2c: ["yellow", "yellow"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["Un **motif**, c'est une suite qui **se répète** : rouge, bleu, rouge, bleu…", "A **pattern** is a sequence that **repeats**: red, blue, red, blue…"],
    ui_algo_btn: ["Retrouver les perles", "Find the beads"],
    ui_hub_h: ["LE COLLIER", "THE NECKLACE"],
    ui_hub_note: ["Chaque défi réussi remet une perle sur le fil.", "Each challenge won puts a bead back on the string."],
    ui_lv1: ["Perle 1", "Bead 1"],
    ui_lv2: ["Perle 2", "Bead 2"],
    ui_lv3: ["Perle 3", "Bead 3"],
    ui_d1_t: ["Défi 1 · Le motif des flèches", "Challenge 1 · The arrow pattern"],
    ui_d1_s: ["Trouver la flèche qui manque", "Find the missing arrow"],
    ui_d2_t: ["Défi 2 · L'escalier de perles", "Challenge 2 · The bead staircase"],
    ui_d2_s: ["Ramasser les perles", "Pick up the beads"],
    ui_d3_t: ["Défi 3 · Le tas de feuilles", "Challenge 3 · The pile of leaves"],
    ui_d3_s: ["Passer à côté des feuilles", "Go around the leaves"],
    ui_done_btn: ["Finir le collier", "Finish the necklace"],
    ui_d1_h: ["DÉFI 1 · LE MOTIF DES FLÈCHES", "CHALLENGE 1 · THE ARROW PATTERN"],
    ui_d2_h: ["DÉFI 2 · L'ESCALIER DE PERLES", "CHALLENGE 2 · THE BEAD STAIRCASE"],
    ui_d3_h: ["DÉFI 3 · LE TAS DE FEUILLES", "CHALLENGE 3 · THE PILE OF LEAVES"],
    ui_s4_h: ["LE GRAND COLLIER", "THE BIG NECKLACE"],
    ui_b_q1: ["Devinette : le motif des flèches", "Riddle: the arrow pattern"],
    ui_b_q2: ["Anglais : red, blue, yellow", "English: red, blue, yellow"],
    ui_b_d1: ["Défi 1 : le motif des flèches", "Challenge 1: the arrow pattern"],
    ui_b_d2: ["Défi 2 : l'escalier de perles", "Challenge 2: the bead staircase"],
    ui_b_d3: ["Défi 3 : le tas de feuilles", "Challenge 3: the pile of leaves"],
    ui_b_trip: ["Le grand collier", "The big necklace"],
  },
})
/* @@CODE */
const perleSvg = c => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 3h6v1h2v2h1v4h-1v2h-2v1h-6v-1h-2v-2h-1v-4h1v-2h2z" fill="${c}" stroke="#120a2e" stroke-width="1"/><rect x="7" y="7" width="2" height="2" fill="#120a2e"/><rect x="4" y="5" width="2" height="1" fill="#ffffff"/></svg>`;
const feuilleSvg = c => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 1l2 3 3-1-1 3 3 2-3 1 1 3-3-1-2 3-2-3-3 1 1-3-3-1 3-2-1-3 3 1z" fill="${c}" stroke="#120a2e" stroke-width="1"/><path d="M8 6v9" stroke="#5a3a1a" stroke-width="1"/></svg>`;
const ROUGE = '#ff5a4a', BLEU = '#4fa8ff', JAUNE = '#ffd23f';
PIX.perle = perleSvg('#d05ae0');
PIX.fil = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 4 Q8 16 13 4" fill="none" stroke="#fff4b8" stroke-width="1.5"/><rect x="4" y="7" width="3" height="3" fill="${ROUGE}" stroke="#120a2e" stroke-width="0.8"/><rect x="9" y="7" width="3" height="3" fill="${BLEU}" stroke="#120a2e" stroke-width="0.8"/><rect x="2" y="2" width="2" height="2" fill="#ffd23f"/><rect x="12" y="2" width="2" height="2" fill="#ffd23f"/></svg>`;
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 14 L4 8 L7 5 L10 6 L13 9 L14 14 Z" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><path d="M4 11h3v1h-3zM8 8h3v1h-3zM9 12h3v1h-3z" fill="${ROUGE}"/><path d="M6 9h2v1h-2zM10 10h2v1h-2z" fill="${JAUNE}"/></svg>`;
const arrowCard = d => `<span class="card" style="width:64px;height:64px;display:grid;place-items:center">${arrowSvg(d)}</span>`;
const perle = (c, w=52) => `<span style="width:${w}px;display:block">${perleSvg(c)}</span>`;
const motifFeuilles = (put, y) => [ROUGE, JAUNE, ROUGE, JAUNE, ROUGE, JAUNE, ROUGE].forEach((c, i) => put(`<span class="actor" style="left:${4 + i*13}%;top:${y + (i % 2) * 4}%;width:5%">${feuilleSvg(c)}</span>`));
function collierSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M20 30 Q85 260 150 30" fill="none" stroke="#fff4b8" stroke-width="4"/>
    ${[[42,120,ROUGE],[85,160,BLEU],[128,120,JAUNE]].map(([x,y,c], i) => `<circle cx="${x}" cy="${y}" r="18" fill="${done > i ? c : '#3a2f80'}" stroke="#120a2e" stroke-width="4" ${done > i ? '' : 'stroke-dasharray="6 5"'}/><rect x="${x-4}" y="${y-4}" width="8" height="8" fill="${C(i)}"/>`).join('')}
    ${[[30,80,BLEU],[140,80,ROUGE]].map(([x,y,c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="#120a2e" stroke-width="3"/>`).join('')}`);
}
function cour(put, ground){
  put(ground('#b8742a', '#e0a050'));
  motifFeuilles(put, 4);
  put(`<span class="actor" style="left:84%;top:54%;width:8%">${PIX.fil}</span>`);
}
const CFG = {
  item: 'perle', goalPix: 'fil',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); cour(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '36%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        [ROUGE, BLEU, ROUGE, BLEU, ROUGE].forEach((c, i) => put(`<span class="actor pop collier" style="left:${38 + i*2}%;top:${36 + (i === 2 ? 2 : i % 2)}%;width:2%">${perleSvg(c)}</span>`));
        await talk('s1_b', my);
      },
      async my => {
        put(`<div class="sbub big pop" style="left:50%;top:14%">CLAC !</div>`); buzz();
        document.querySelectorAll('.layers .collier').forEach((e, i) => setTimeout(() => { e.style.left = (14 + i*16) + '%'; e.style.top = (70 + (i % 2) * 10) + '%'; beep(900 - i*90, 70); }, 150 + i*180));
        await wait(1200, my);
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        clear('sky'); cour(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:22%;width:14%">`);
        const arr = ['R','U','R','U','R','U'];
        for (let i = 0; i < arr.length; i++){ await wait(280, my); put(`<span class="actor pop" style="left:${30 + i*8}%;top:${70 - Math.ceil(i/2)*12 + (i % 2 ? 0 : 0)}%;width:6%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg(arr[i])}</span></span>`); beep(500 + i*90, 70); }
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); cour(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:36%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => `<div class="dp" style="justify-content:center">${['R','U','R','U','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card empty missing">?</span></div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => arrowCard('R')}, {id:'q1_ob', text:'ui_q1b', pic:() => arrowCard('U')}, {id:'q1_oc', text:'ui_q1c', pic:() => arrowCard('D')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_ha', 'q2_hb', null], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:8px;align-items:center">${[ROUGE, BLEU, JAUNE, ROUGE, BLEU].map(c => perle(c, 40)).join('')}<span class="card empty missing" style="width:40px;height:40px;display:grid;place-items:center">?</span></div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => perle(ROUGE)}, {id:'q2_ob', text:'ui_q2b', pic:() => perle(BLEU)}, {id:'q2_oc', text:'ui_q2c', pic:() => perle(JAUNE)}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${[ROUGE, BLEU, ROUGE, BLEU].map(c => perle(c, 34)).join('')}</div><div class="dp">${['R','U','R','U'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div>`,
  hub: {svg: collierSvg},
  defis: [
    {type:'missing', pts:4, puzzles:[
      {W:4, H:3, start:[0,2], goal:[2,0], prog:['R','U','R',null]},
      {W:3, H:3, start:[0,0], goal:[2,2], prog:['R','D',null,'D']},
      {W:4, H:3, start:[3,2], goal:[1,0], prog:['L','U','L',null]}]},
    {type:'free', pts:4, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], items:[[1,1],[2,0]], maxp:5},
      {W:4, H:3, start:[0,0], goal:[3,2], items:[[1,1],[2,2]], maxp:5}]},
    {type:'free', pts:3, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], items:[[1,1]], rocks:[[2,1]], maxp:5},
      {W:4, H:3, start:[0,0], goal:[3,2], items:[[2,1]], rocks:[[1,0]], maxp:5}]},
  ],
  fin: {W:4, H:4, start:[0,3], goal:[2,0], items:[[0,2],[1,1],[2,1]], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
