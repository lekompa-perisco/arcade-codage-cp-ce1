/* KeyQuest 8 Maternelle · Jusqu'à la case étoile
   Programme : Séquence — organiser 4 à 5 instructions simples (avancer, tourner) jusqu'à une case cible ; écrire un trajet de 5 flèches sans se tromper.
   Liens : maths (décomposer les nombres jusqu'à 5 : 3 et 2, 4 et 1), anglais (star, moon, sun), monde (le jour et la nuit).
   Histoire : fin de la première période. Le soleil se couche sur l'école ; la nuit tombe. Pour rentrer voir sa fusée,
   le Professeur doit aller jusqu'à la case étoile, en ramassant les petites lunes qui éclairent le chemin.
   Programmes de 5 flèches (3 et 2, 4 et 1) ; obstacles : des nuages (défi 3 et défi final). */
({
  niveau: 'gs', n: 8, moteur: 'cp',
  titre: "Jusqu'à la case étoile",
  carte: {
    resume: ["La nuit tombe sur l'école ! Pour retrouver sa fusée, le Professeur doit aller jusqu'à la case étoile. Écris des chemins de cinq flèches, sans te tromper, et ramasse les petites lunes.",
             "Night is falling on the school! To get back to his rocket, the Professor must reach the star square. Write paths of five arrows, without a mistake, and pick up the little moons."],
    objectif: "Organiser 4 à 5 flèches (avancer, tourner) pour écrire sans erreur un trajet jusqu'à la case cible.",
    notions: ["Un trajet de cinq flèches, dans le bon ordre", "Avancer, puis tourner", "Cinq, c'est trois et deux, ou quatre et un", "Compter les flèches avant d'appuyer sur Go", "Le jour et la nuit : le soleil, la lune, les étoiles"],
    competences: ["Écrire un trajet de cinq flèches sans se tromper", "Retrouver la flèche qui manque dans un programme de cinq flèches", "Décomposer cinq en trois et deux, quatre et un", "Ramasser des objets en évitant des nuages", "Vérifier son programme avant de le lancer", "Dire « star, moon, sun »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Regardez le ciel : le soleil se couche sur l'école.", "Hello, Kompanions! Look at the sky: the sun is setting over the school."],
    s1_b: ["Le jour s'en va. Voilà la nuit, avec la lune et les étoiles !", "The day is going away. Here comes the night, with the moon and the stars!"],
    s2_a: ["Ma fusée m'attend sur la case étoile. Mais il fait noir. Je ne vois plus le chemin !", "My rocket is waiting for me on the star square. But it's dark. I can't see the way!"],
    s2_b: ["Heureusement, des petites lunes brillent par terre. Elles éclairent le chemin.", "Luckily, little moons are shining on the ground. They light up the way."],
    s3_a: ["Pour aller à l'étoile, il me faut cinq flèches. Trois à droite, et deux en haut. Trois et deux, ça fait cinq !", "To reach the star, I need five arrows. Three to the right, and two up. Three and two make five!"],
    s3_b: ["Kompagnon, aide-moi à écrire mes chemins de cinq flèches, sans te tromper !", "Kompanion, help me write my five-arrow paths, without a mistake!"],
    // Les devinettes
    q1_q: ["Pour aller à l'étoile : trois flèches à droite, puis deux flèches en haut. Combien de flèches en tout ?", "To reach the star: three arrows to the right, then two arrows up. How many arrows in all?"],
    q1_oa: ["Quatre ?", "Four?"],
    q1_ob: ["Cinq ?", "Five?"],
    q1_oc: ["Six ?", "Six?"],
    q1_ha: ["Pas tout à fait ! Compte avec ton doigt : un, deux, trois… et encore deux.", "Not quite! Count with your finger: one, two, three… and two more."],
    q1_hc: ["C'est trop ! Trois, et encore deux : compte bien les flèches.", "That's too many! Three, and two more: count the arrows carefully."],
    q1_good: ["Bravo ! Trois et deux, ça fait cinq. Cinq flèches pour aller à l'étoile !", "Well done! Three and two make five. Five arrows to reach the star!"],
    q2_q: ["La nuit, dans le ciel, je vois la lune. En anglais, la lune, c'est…", "At night, in the sky, I see the moon. In English, it's the…"],
    q2_oa: ["Sun ?", "Sun?"],
    q2_ob: ["Star ?", "Star?"],
    q2_oc: ["Moon ?", "Moon?"],
    q2_ha: ["Non ! Sun, c'est le soleil. On le voit le jour.", "No! The sun is what we see in the day."],
    q2_hb: ["Non ! Star, c'est l'étoile. Cherche la lune !", "No! A star is little and twinkly. Look for the moon!"],
    q2_good: ["Yes ! Moon, la lune. Répète avec moi : star, moon, sun !", "Yes! The moon. Say it with me: star, moon, sun!"],
    def_1: ["Un trajet, ce sont des flèches rangées dans l'ordre : j'avance, puis je tourne.", "A path is arrows put in order: I move forward, then I turn."],
    def_2: ["Avant d'appuyer sur Go, je compte mes flèches. Cinq, c'est trois et deux, ou quatre et un.", "Before I press Go, I count my arrows. Five is three and two, or four and one."],
    def_3: ["Répète avec moi : je compte, je vérifie, et Go !", "Say it with me: I count, I check, and Go!"],
    def_4: ["Allez, en route vers la case étoile !", "Come on, off to the star square!"],
    // Écran des défis
    hub_done: ["Les trois étoiles brillent dans le ciel ! Appuie sur le bouton pour aller jusqu'à la case étoile.", "The three stars are shining in the sky! Press the button to go to the star square."],
    ok_1: ["Bravo ! Une étoile s'allume dans le ciel !", "Well done! A star lights up in the sky!"],
    ok_2: ["Bravo ! Une deuxième étoile s'allume !", "Well done! A second star lights up!"],
    ok_3: ["Bravo ! La troisième étoile s'allume !", "Well done! The third star lights up!"],
    p_next: ["Encore un ! Compte tes flèches, puis appuie sur Go.", "Another one! Count your arrows, then press Go."],
    p_win: ["Pile poil ! Je suis sur l'étoile !", "Spot on! I'm on the star!"],
    p_rock: ["Aïe ! Un gros nuage ! Je ne vois rien dedans. Passe à côté !", "Ouch! A big cloud! I can't see anything in it. Go around it!"],
    p_out: ["Oups ! Je suis sorti du ciel. Essaie encore !", "Oops! I went out of the sky. Try again!"],
    p_miss: ["Oups ! Je ne suis pas sur l'étoile. Compte tes flèches, et essaie encore !", "Oops! I'm not on the star. Count your arrows, and try again!"],
    p_forgot: ["Je suis sur l'étoile, mais j'ai oublié une petite lune !", "I'm on the star, but I forgot a little moon!"],
    m_next: ["Encore un ! Cinq flèches, mais une manque. Laquelle ?", "Another one! Five arrows, but one is missing. Which one?"],
    m_win: ["Pile poil ! Les cinq flèches sont là !", "Spot on! All five arrows are there!"],
    m_miss: ["Ce n'est pas la bonne flèche. Suis le chemin avec ton doigt, et essaie encore !", "That's not the right arrow. Follow the path with your finger, and try again!"],
    d1_intro: ["Défi numéro un ! Mes programmes ont cinq flèches. Mais il en manque une !", "Challenge number one! My programs have five arrows. But one is missing!"],
    d1_rule: ["Suis le programme avec ton doigt jusqu'au trou. Puis touche la flèche qui manque.", "Follow the program with your finger up to the gap. Then tap the missing arrow."],
    d1_end: ["Bravo ! Tu sais compléter un programme de cinq flèches !", "Well done! You can complete a five-arrow program!"],
    d2_intro: ["Défi numéro deux ! À toi d'écrire les cinq flèches. Trois et deux, ou quatre et un !", "Challenge number two! Your turn to write the five arrows. Three and two, or four and one!"],
    d2_rule: ["Compte les cases jusqu'à l'étoile. Écris cinq flèches, pas une de plus. Puis appuie sur Go !", "Count the squares to the star. Write five arrows, not one more. Then press Go!"],
    d2_end: ["Génial ! Cinq flèches, sans te tromper !", "Great! Five arrows, without a mistake!"],
    d3_intro: ["Dernier défi ! Des nuages cachent le ciel. Et il faut ramasser une petite lune.", "Last challenge! Clouds are hiding the sky. And you must pick up a little moon."],
    d3_rule: ["Je ne peux pas passer dans les nuages. Ramasse la lune, passe à côté des nuages, et va jusqu'à l'étoile.", "I can't go through the clouds. Pick up the moon, go around the clouds, and go to the star."],
    d3_end: ["Bravo ! Même dans les nuages, tu trouves l'étoile !", "Well done! Even in the clouds, you find the star!"],
    t_1: ["Voilà la grande case étoile ! Ma fusée est juste à côté.", "Here is the big star square! My rocket is right next to it."],
    t_code: ["Ramasse les deux petites lunes, évite les nuages, et va jusqu'à l'étoile. Compte tes flèches, puis appuie sur Go !", "Pick up the two little moons, avoid the clouds, and go to the star. Count your arrows, then press Go!"],
    t_out: ["Oups ! Je suis sorti du ciel. Change tes flèches !", "Oops! I went out of the sky. Change your arrows!"],
    t_miss: ["Je ne suis pas sur l'étoile. Regarde où je suis, et change tes flèches !", "I'm not on the star. Look where I am, and change your arrows!"],
    t_forgot: ["Je suis sur l'étoile, mais il manque une petite lune ! Passe par les deux.", "I'm on the star, but a little moon is missing! Go over both."],
    t_rock: ["Aïe ! Un nuage ! Passe à côté.", "Ouch! A cloud! Go around it."],
    t_win: ["Pile poil ! Je suis sur la case étoile. Ma fusée s'allume !", "Spot on! I'm on the star square. My rocket lights up!"],
    t_final: ["Merci, Kompagnon ! Tu m'as guidé dans l'école, dans la cour, dans le quartier, et jusqu'aux étoiles. Bonne nuit, et à très bientôt !", "Thank you, Kompanion! You guided me in the school, in the yard, in the neighbourhood, and up to the stars. Good night, and see you very soon!"],
    end_p: ["Bravo, Kompagnon ! Tu sais écrire un trajet de cinq flèches, sans te tromper !", "Well done, Kompanion! You can write a five-arrow path, without a mistake!"],
    // Écrans
    ui_title: ["Jusqu'à la\ncase étoile", "To the\nstar square"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/2)", "THE RIDDLE (1/2)"],
    ui_q_h2: ["L'ANGLAIS (2/2)", "ENGLISH (2/2)"],
    ui_q1a: ["4", "4"],
    ui_q1b: ["5", "5"],
    ui_q1c: ["6", "6"],
    ui_q2a: ["sun", "sun"],
    ui_q2b: ["star", "star"],
    ui_q2c: ["moon", "moon"],
    ui_algo_h: ["LE PROFESSEUR T'EXPLIQUE", "THE PROFESSOR EXPLAINS"],
    ui_algo_d: ["Je **range** mes flèches, je les **compte**, puis **Go** !", "I **put** my arrows in order, I **count** them, then **Go**!"],
    ui_algo_btn: ["Aller vers l'étoile", "Go to the star"],
    ui_hub_h: ["LE CIEL DE NUIT", "THE NIGHT SKY"],
    ui_hub_note: ["Chaque défi réussi allume une étoile.", "Each challenge won lights up a star."],
    ui_lv1: ["Étoile 1", "Star 1"],
    ui_lv2: ["Étoile 2", "Star 2"],
    ui_lv3: ["Étoile 3", "Star 3"],
    ui_d1_t: ["Défi 1 · La flèche qui manque", "Challenge 1 · The missing arrow"],
    ui_d1_s: ["Compléter cinq flèches", "Complete five arrows"],
    ui_d2_t: ["Défi 2 · Cinq flèches", "Challenge 2 · Five arrows"],
    ui_d2_s: ["Trois et deux, quatre et un", "Three and two, four and one"],
    ui_d3_t: ["Défi 3 · Les nuages", "Challenge 3 · The clouds"],
    ui_d3_s: ["Ramasser la lune", "Pick up the moon"],
    ui_done_btn: ["Aller à la case étoile", "Go to the star square"],
    ui_d1_h: ["DÉFI 1 · LA FLÈCHE QUI MANQUE", "CHALLENGE 1 · THE MISSING ARROW"],
    ui_d2_h: ["DÉFI 2 · CINQ FLÈCHES", "CHALLENGE 2 · FIVE ARROWS"],
    ui_d3_h: ["DÉFI 3 · LES NUAGES", "CHALLENGE 3 · THE CLOUDS"],
    ui_s4_h: ["LA CASE ÉTOILE", "THE STAR SQUARE"],
    ui_b_q1: ["Devinette : trois et deux, cinq", "Riddle: three and two make five"],
    ui_b_q2: ["Anglais : star, moon, sun", "English: star, moon, sun"],
    ui_b_d1: ["Défi 1 : la flèche qui manque", "Challenge 1: the missing arrow"],
    ui_b_d2: ["Défi 2 : cinq flèches", "Challenge 2: five arrows"],
    ui_b_d3: ["Défi 3 : les nuages", "Challenge 3: the clouds"],
    ui_b_trip: ["La case étoile", "The star square"],
  },
})
/* @@CODE */
PIX.lune = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 2h5v1h-3v1h-1v8h1v1h3v1h-5v-1h-2v-2h-1v-6h1v-2h2z" fill="#fff4b8" stroke="#120a2e" stroke-width="1"/><rect x="5" y="6" width="1" height="1" fill="#e0c060"/><rect x="6" y="10" width="1" height="1" fill="#e0c060"/></svg>`;
PIX.etoile = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="16" height="16" fill="#3a2f80"/><path d="M8 1 L10 6 L15 6 L11 9 L13 15 L8 11 L3 15 L5 9 L1 6 L6 6 Z" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="7" y="6" width="2" height="2" fill="#fff4b8"/></svg>`;
PIX.soleil = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 0h2v3h-2zM7 13h2v3h-2zM0 7h3v2h-3zM13 7h3v2h-3z" fill="#ffd23f"/><rect x="4" y="4" width="8" height="8" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="5" y="5" width="3" height="2" fill="#fff4b8"/></svg>`;
PIX.ecole = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 7 L8 2 L15 7 Z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="7" width="12" height="8" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><rect x="7" y="10" width="2" height="5" fill="#c8843a"/><rect x="3" y="9" width="3" height="2" fill="#ffd23f"/><rect x="10" y="9" width="3" height="2" fill="#ffd23f"/></svg>`;
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 12h11v-3h-1v-2h-2v-2h-4v2h-2v1h-2v2h-1v2z" fill="#d8d8f0" stroke="#120a2e" stroke-width="1"/><rect x="6" y="6" width="3" height="1" fill="#ffffff"/></svg>`;
const bigNum = n => `<svg viewBox="0 0 40 40" style="width:60px;display:block" aria-hidden="true"><text x="20" y="33" text-anchor="middle" font-family="Press Start 2P, monospace" font-size="28" fill="#ffd23f" stroke="#120a2e" stroke-width="1">${n}</text></svg>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
function cielSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="6" y="6" width="148" height="218" fill="#1a1450" stroke="#120a2e" stroke-width="4"/>
    <path d="M112 30 a22 22 0 1 0 22 30 a18 18 0 1 1 -22 -30 z" fill="#fff4b8" stroke="#120a2e" stroke-width="3"/>
    ${[[40,70],[90,120],[50,170]].map(([x,y], i) => `<path d="M${x} ${y-18} l6 12 h13 l-10 8 l4 14 l-13 -8 l-13 8 l4 -14 l-10 -8 h13 z" fill="${done > i ? '#ffd23f' : '#3a2f80'}" stroke="${done > i ? '#120a2e' : C(i)}" stroke-width="3" ${done > i ? '' : 'stroke-dasharray="5 4"'}/>`).join('')}
    <rect x="96" y="176" width="44" height="40" fill="#fff4d6" stroke="#120a2e" stroke-width="3"/><path d="M90 176 L118 156 L146 176 Z" fill="#ff5a4a" stroke="#120a2e" stroke-width="3"/>`);
}
function nuit(put, ground){
  put(ground('#2a5a3a', '#3a7a4a'));
  put(`<span class="actor" style="left:72%;top:26%;width:16%">${PIX.ecole}</span>`);
  put(`<span class="actor" style="left:80%;top:6%;width:7%">${PIX.lune}</span>`);
  [[10,8],[24,16],[40,6],[56,14],[66,4]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:3%">${PIX.star}</span>`));
}
const CFG = {
  item: 'lune', goalPix: 'etoile',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#3a9a4a', '#7ad86a'));
        put(`<span class="actor" style="left:72%;top:26%;width:16%">${PIX.ecole}</span>`);
        const s = put(`<span class="actor" style="left:12%;top:8%;width:9%">${PIX.soleil}</span>`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '34%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        s.style.top = '70%'; for (let k = 0; k < 4; k++) setTimeout(() => beep(700 - k*90, 120), k*250);
        await wait(1200, my);
        clear('sky night'); nuit(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:34%;top:22%;width:14%">`);
        await talk('s1_b', my);
      },
      async my => {
        put(`<div class="sbub big pop" style="left:44%;top:12%">?</div>`);
        await talk('s2_a', my);
        [[20,80],[34,72],[48,82],[60,74]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:4%">${PIX.lune}</span>`); beep(900 + i*100, 80); }, i*350));
        await wait(1400, my);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky night'); nuit(put, ground);
        const arr = ['R','R','R','U','U'];
        for (let i = 0; i < arr.length; i++){ await wait(300, my); put(`<span class="actor pop" style="left:${14 + i*9}%;top:84%;width:7%"><span class="card" style="display:grid;place-items:center;width:100%;aspect-ratio:1">${arrowSvg(arr[i])}</span></span>`); beep(500 + i*90, 80); }
        put(`<span class="actor pop" style="left:60%;top:44%;width:7%">${PIX.etoile}</span>`);
        const t = put(`<img class="actor" src="${A.tete}" alt="La tête du Professeur" style="left:24%;top:66%;width:6%">`);
        for (let k = 1; k <= 3; k++){ await wait(450, my); t.style.left = (24 + k*12) + '%'; beep(500 + k*60, 80); }
        for (let k = 1; k <= 2; k++){ await wait(450, my); t.style.top = (66 - k*11) + '%'; beep(800 + k*60, 80); }
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky night'); nuit(put, ground); put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:58%;top:40%;width:7%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => `<div class="row" style="justify-content:center"><span style="width:240px;display:block">${miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'etoile', path:['R','R','R','U','U']})}</span></div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => bigNum(4)}, {id:'q1_ob', text:'ui_q1b', pic:() => bigNum(5)}, {id:'q1_oc', text:'ui_q1c', pic:() => bigNum(6)}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_ha', 'q2_hb', null], good:'q2_good',
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => ico('soleil')}, {id:'q2_ob', text:'ui_q2b', pic:() => ico('star')}, {id:'q2_oc', text:'ui_q2c', pic:() => ico('lune')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp"><span class="card start">GO</span>${['R','R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<b>+</b>${['U','U'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>3 + 2 = 5</b></div>`,
  hub: {svg: cielSvg},
  defis: [
    {type:'missing', pts:4, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], prog:['R','R','R','U',null]},
      {W:4, H:3, start:[0,0], goal:[3,2], prog:['D','D',null,'R','R']},
      {W:4, H:3, start:[3,2], goal:[0,0], prog:['U','L',null,'L','U']}]},
    {type:'free', pts:4, compte:true, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], maxp:5},
      {W:5, H:3, start:[0,1], goal:[4,0], maxp:5},
      {W:4, H:3, start:[3,0], goal:[0,2], maxp:5}]},
    {type:'free', pts:3, puzzles:[
      {W:4, H:3, start:[0,2], goal:[3,0], items:[[0,0]], rocks:[[2,1]], maxp:5},
      {W:4, H:3, start:[0,0], goal:[3,2], items:[[2,2]], rocks:[[1,0],[3,1]], maxp:5}]},
  ],
  fin: {W:4, H:3, start:[0,2], goal:[3,0], items:[[0,1],[2,0]], rocks:[[1,2],[3,1]], maxp:5},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],4], ['ui_b_d3',['d3'],3], ['ui_b_trip',['trip'],5]],
};
