/* KeyQuest 6 CP · Les outils du Professeur
   Programme : Séquences · Items — récupérer un item avec un bloc particulier (« ramasser »). Mot : ITEM.
   Liens : maths (dénombrer les objets ramassés jusqu'à 20), anglais (fruits : I like / I don't like), monde (les outils et les métiers). */
({
  niveau: 'cp', n: 6, moteur: 'cp',
  titre: "Les outils du Professeur",
  carte: {
    resume: ["Avant de partir pour Mars, le Professeur doit réparer sa fusée… mais ses outils ont roulé dans la cour ! Découvre le bloc « ramasser » pour récupérer chaque outil.",
             "Before leaving for Mars, the Professor must fix his rocket… but his tools have rolled across the playground! Discover the « pick up » block to get each tool back."],
    objectif: "Découvrir un nouveau bloc d'action : le bloc « ramasser », pour récupérer un item.",
    notions: ["Un item : un objet à ramasser sur le chemin", "Le bloc « ramasser » : une action, pas un déplacement", "Ramasser seulement quand on est sur la case de l'objet", "Chaque métier a ses outils", "Dénombrer une collection jusqu'à 20"],
    competences: ["Placer le bloc « ramasser » au bon endroit dans un programme", "Compléter un programme auquel il manque une flèche ou le bloc « ramasser »", "Trouver et réparer une carte fausse", "Écrire un trajet qui ramasse deux objets en évitant les obstacles", "Dénombrer 17 objets (une dizaine et sept)", "Dire « I like bananas »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Mon réservoir est plein. Avant de partir pour Mars, je dois vérifier ma fusée.", "Hello, Kompanions! My tank is full. Before I leave for Mars, I must check my rocket."],
    s1_b: ["Pour réparer, il faut des outils. Chaque métier a ses outils : le jardinier a un râteau, le cuisinier a une louche, et moi, le mécanicien de l'espace, j'ai un marteau !", "To fix things, you need tools. Every job has its tools: the gardener has a rake, the cook has a ladle, and me, the space mechanic, I have a hammer!"],
    s2_a: ["Oh non ! Ma boîte à outils s'est ouverte. Mes outils ont roulé partout dans la cour !", "Oh no! My toolbox fell open. My tools rolled all over the playground!"],
    s2_b: ["Cette fois, je ne les prends pas en passant. Pour ramasser un outil, il faut un nouveau bloc : le bloc ramasser. On dirait un petit panier !", "This time, I don't pick them up just by walking past. To pick up a tool, we need a new block: the pick-up block. It looks like a little basket!"],
    s3_a: ["Quand je suis sur la case de l'outil, tu mets le bloc ramasser, et hop, je le prends ! Kompagnon, aide-moi à retrouver mes outils.", "When I'm on the tool's square, you add the pick-up block, and hop, I take it! Kompanion, help me find my tools."],
    // Les devinettes
    q1_q: ["Je dois ramasser le marteau. Quel programme le ramasse, puis m'amène à la fusée ?", "I must pick up the hammer. Which program picks it up, then takes me to the rocket?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A passe sur le marteau, mais il n'a pas de bloc ramasser. Je ne le prends pas ! Essaie encore.", "Program A goes over the hammer, but it has no pick-up block. I don't take it! Try again."],
    q1_hc: ["Le programme C ramasse trop tôt : il n'y a rien sur cette case. Essaie encore !", "Program C picks up too early: there's nothing on that square. Try again!"],
    q1_good: ["Bravo ! Le programme B s'arrête sur le marteau, le ramasse, puis repart vers la fusée.", "Well done! Program B stops on the hammer, picks it up, then goes on to the rocket."],
    q2_q: ["J'ai rangé mes outils : une boîte de dix, et encore quelques-uns. Combien d'outils en tout ?", "I put my tools away: a box of ten, and a few more. How many tools altogether?"],
    q2_oa: ["Sept ?", "Seven?"],
    q2_ob: ["Quinze ?", "Fifteen?"],
    q2_oc: ["Dix-sept ?", "Seventeen?"],
    q2_ha: ["Attention, tu as oublié la boîte de dix ! Dix, et encore sept, ça fait combien ?", "Careful, you forgot the box of ten! Ten, and seven more, make how many?"],
    q2_hb: ["Presque ! Après la boîte de dix, compte un par un : onze, douze, treize…", "Nearly! After the box of ten, count one by one: eleven, twelve, thirteen…"],
    q2_good: ["Exactement ! Une dizaine et sept unités, ça fait dix-sept outils.", "Exactly! One ten and seven ones make seventeen tools."],
    q3_q: ["Pendant la pause, je mange un fruit. Je dis : « I like bananas ! » Quel fruit est-ce que j'aime ?", "During the break, I eat some fruit. I say: I like bananas! Which fruit do I like?"],
    q3_oa: ["Apples ?", "Apples?"],
    q3_ob: ["Bananas ?", "Bananas?"],
    q3_oc: ["Strawberries ?", "Strawberries?"],
    q3_ha: ["Non ! « Apples », ce sont des pommes. Écoute bien : bananas !", "No! Those are apples. Listen carefully: bananas!"],
    q3_hc: ["Non ! « Strawberries », ce sont des fraises. Écoute bien : bananas !", "No! Those are strawberries. Listen carefully: bananas!"],
    q3_good: ["Yes ! « I like bananas », ça veut dire : j'aime les bananes. Et quand on n'aime pas, on dit : I don't like. Répète avec moi : I like bananas !", "Yes! I like bananas. And when you don't like something, you say: I don't like. Say it with me: I like bananas!"],
    // Le mot du jour
    def_1: ["Un item, c'est un objet que je peux ramasser en chemin, comme mes outils.", "An item is an object I can pick up on the way, like my tools."],
    def_2: ["Pour le prendre, je vais sur sa case, puis tu mets le bloc ramasser : le petit panier.", "To take it, I go to its square, then you add the pick-up block: the little basket."],
    def_3: ["Répète avec moi : je vais sur l'item, et je le ramasse !", "Say it with me: I go to the item, and I pick it up!"],
    def_4: ["Allez, retrouvons mes outils !", "Come on, let's find my tools!"],
    // Écran des défis
    hub_done: ["Ma boîte à outils est presque complète ! Appuie sur le bouton pour réparer la fusée.", "My toolbox is almost full! Press the button to fix the rocket."],
    ok_1: ["Bravo ! Voilà le premier outil dans la boîte !", "Well done! Here's the first tool in the box!"],
    ok_2: ["Bravo ! Voilà le deuxième outil dans la boîte !", "Well done! Here's the second tool in the box!"],
    ok_3: ["Bravo ! Voilà le troisième outil dans la boîte !", "Well done! Here's the third tool in the box!"],
    p_next: ["Encore un ! Va ramasser l'outil, puis va à la fusée.", "Another one! Go and pick up the tool, then go to the rocket."],
    p_win: ["Pile poil ! Outil ramassé, et me voilà à la fusée !", "Spot on! Tool picked up, and here I am at the rocket!"],
    p_rock: ["Aïe ! Un gros caillou ! Je ne peux pas passer dessus. Contourne-le !", "Ouch! A big stone! I can't go over it. Go around it!"],
    p_out: ["Oups ! Je suis sorti de la cour. Change tes cartes, et réessaie !", "Oops! I went out of the playground. Change your cards, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la fusée. Regarde où je suis, et change tes cartes !", "Oops! I didn't reach the rocket. Look where I am, and change your cards!"],
    p_forgot: ["Je suis à la fusée, mais je n'ai pas l'outil ! As-tu mis le bloc ramasser sur sa case ?", "I'm at the rocket, but I don't have the tool! Did you put the pick-up block on its square?"],
    p_nopick: ["Il n'y a pas d'outil ici ! Mets le panier juste quand je suis sur l'outil.", "There's no tool here! Put the basket just when I'm on the tool."],
    m_next: ["Encore un ! Quelle carte manque : une flèche, ou le panier ?", "Another one! Which card is missing: an arrow, or the basket?"],
    m_win: ["Pile poil ! J'ai mon outil, et je suis à la fusée !", "Spot on! I've got my tool, and I'm at the rocket!"],
    m_miss: ["Ce n'est pas la bonne carte. Regarde où je suis : suis-je sur l'outil ? Essaie une autre carte !", "That's not the right card. Look where I am: am I on the tool? Try another card!"],
    w_next: ["Encore un ! Trouve la carte fausse, et répare-la.", "Another one! Find the wrong card, and fix it."],
    w_win: ["Pile poil ! Bug réparé, l'outil est ramassé !", "Spot on! Bug fixed, the tool is picked up!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt : où dois-je ramasser l'outil ?", "Not quite. Follow the program with your finger: where should I pick up the tool?"],
    d1_intro: ["Défi numéro un ! Dans ces programmes, il manque une carte.", "Challenge number one! In these programs, one card is missing."],
    d1_rule: ["C'est peut-être une flèche, ou peut-être le bloc ramasser. Trouve la bonne carte !", "Maybe it's an arrow, or maybe it's the pick-up block. Find the right card!"],
    d1_end: ["Bravo ! Tu sais quand il faut ramasser !", "Well done! You know when to pick things up!"],
    d2_intro: ["Défi numéro deux ! Ces programmes ont un bug : une carte est fausse.", "Challenge number two! These programs have a bug: one card is wrong."],
    d2_rule: ["Suis le programme avec ton doigt. Touche la carte fausse, puis choisis la bonne : une flèche, ou le panier.", "Follow the program with your finger. Tap the wrong card, then choose the right one: an arrow, or the basket."],
    d2_end: ["Génial ! Tu répares les programmes, même avec le nouveau bloc !", "Great! You fix programs, even with the new block!"],
    d3_intro: ["Dernier défi ! Cette fois, c'est toi qui écris tout le programme.", "Last challenge! This time, you write the whole program."],
    d3_rule: ["Va sur l'outil, mets le bloc ramasser, puis va jusqu'à la fusée !", "Go to the tool, add the pick-up block, then go to the rocket!"],
    d3_end: ["Bravo ! Tu es un vrai mécanicien de l'espace !", "Well done! You're a real space mechanic!"],
    t_1: ["Il reste deux outils dans la cour. Ramasse-les, puis va à la fusée pour la réparer.", "There are two tools left in the playground. Pick them up, then go to the rocket to fix it."],
    t_code: ["Écris tout le programme, sans oublier le bloc ramasser. Attention aux trois cailloux ! Puis appuie sur le bouton Go.", "Write the whole program, without forgetting the pick-up block. Watch out for the three stones! Then press the Go button."],
    t_rock: ["Aïe ! Un gros caillou ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A big stone! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti de la cour. Change ton programme !", "Oops! I went out of the playground. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à la fusée. Regarde où je suis, et change ton programme !", "I didn't reach the rocket. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la fusée, mais il manque un outil ! As-tu mis deux blocs ramasser ?", "I'm at the rocket, but a tool is missing! Did you add two pick-up blocks?"],
    t_nopick: ["Il n'y a pas d'outil ici ! Mets le bloc ramasser juste quand je suis sur l'outil.", "There's no tool here! Put the pick-up block just when I'm on the tool."],
    t_win: ["Pile poil ! Toc, toc, toc… ma fusée est réparée !", "Spot on! Tap, tap, tap… my rocket is fixed!"],
    t_final: ["Grâce à toi, ma fusée est prête. Prochaine étape : Mars, la planète rouge !", "Thanks to you, my rocket is ready. Next stop: Mars, the red planet!"],
    end_p: ["Bravo, Kompagnon ! Tu sais utiliser le bloc ramasser pour prendre un item au bon endroit !", "Well done, Kompanion! You can use the pick-up block to take an item in the right place!"],
    // Écrans
    ui_title: ["Les outils\ndu Professeur", "The Professor's\ntools"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/3)", "THE RIDDLE (1/3)"],
    ui_q_h2: ["LES MATHS (2/3)", "MATHS (2/3)"],
    ui_q_h3: ["L'ANGLAIS (3/3)", "ENGLISH (3/3)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["7", "7"],
    ui_q2b: ["15", "15"],
    ui_q2c: ["17", "17"],
    ui_q3a: ["apples", "apples"],
    ui_q3b: ["bananas", "bananas"],
    ui_q3c: ["strawberries", "strawberries"],
    ui_pick: ["Quelle carte manque ?", "Which card is missing?"],
    ui_algo_w: ["ITEM", "ITEM"],
    ui_algo_d: ["Un **item**, c'est un **objet** à ramasser. Je vais sur sa case, puis je mets le bloc **ramasser**.", "An **item** is an **object** to pick up. I go to its square, then I add the **pick-up** block."],
    ui_algo_btn: ["Retrouver les outils", "Find the tools"],
    ui_hub_h: ["LA BOÎTE À OUTILS", "THE TOOLBOX"],
    ui_hub_note: ["Chaque défi réussi remet un outil dans la boîte.", "Each challenge won puts a tool back in the box."],
    ui_lv1: ["Outil 1", "Tool 1"],
    ui_lv2: ["Outil 2", "Tool 2"],
    ui_lv3: ["Outil 3", "Tool 3"],
    ui_d1_t: ["Défi 1 · La carte oubliée", "Challenge 1 · The forgotten card"],
    ui_d1_s: ["Une flèche ou le panier ?", "An arrow or the basket?"],
    ui_d2_t: ["Défi 2 · La carte fausse", "Challenge 2 · The wrong card"],
    ui_d2_s: ["Trouver et réparer le bug", "Find and fix the bug"],
    ui_d3_t: ["Défi 3 · Le mécanicien", "Challenge 3 · The mechanic"],
    ui_d3_s: ["Écrire tout le programme", "Write the whole program"],
    ui_done_btn: ["Réparer la fusée", "Fix the rocket"],
    ui_d1_h: ["DÉFI 1 · LA CARTE OUBLIÉE", "CHALLENGE 1 · THE FORGOTTEN CARD"],
    ui_d2_h: ["DÉFI 2 · LA CARTE FAUSSE", "CHALLENGE 2 · THE WRONG CARD"],
    ui_d3_h: ["DÉFI 3 · LE MÉCANICIEN", "CHALLENGE 3 · THE MECHANIC"],
    ui_s4_h: ["LA GRANDE RÉPARATION", "THE BIG REPAIR"],
    ui_b_q1: ["Devinette : ramasser le marteau", "Riddle: pick up the hammer"],
    ui_b_q2: ["Maths : dix-sept outils", "Maths: seventeen tools"],
    ui_b_q3: ["Anglais : I like bananas", "English: I like bananas"],
    ui_b_d1: ["Défi 1 : la carte oubliée", "Challenge 1: the forgotten card"],
    ui_b_d2: ["Défi 2 : la carte fausse", "Challenge 2: the wrong card"],
    ui_b_d3: ["Défi 3 : le mécanicien", "Challenge 3: the mechanic"],
    ui_b_trip: ["La grande réparation", "The big repair"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
PIX.outil = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="7" y="5" width="2" height="10" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="2" width="12" height="4" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="3" y="3" width="4" height="1" fill="#cfc6ff"/></svg>`;
const FRUIT = {
  apple: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="7" y="1" width="2" height="3" fill="#8a5420"/><rect x="9" y="2" width="3" height="2" fill="#5fd35a"/><path d="M4 4h3v1h2v-1h3v1h1v2h1v4h-1v2h-1v1h-2v1h-4v-1h-2v-1h-1v-2h-1v-4h1v-2h1z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="4" y="6" width="2" height="2" fill="#ffb0a8"/></svg>`,
  banana: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M13 2h1v4h-1v3h-1v2h-2v1h-2v1h-4v-1h-2v-1h2v-1h3v-1h2v-2h2v-2h1v-3z" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><rect x="13" y="1" width="1" height="2" fill="#8a5420"/></svg>`,
  strawberry: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 5h10v3h-1v2h-1v2h-1v2h-4v-2h-1v-2h-1v-2h-1z" fill="#ff3d5a" stroke="#120a2e" stroke-width="1"/><path d="M4 3h2v-1h4v1h2v2h-8z" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/><rect x="6" y="7" width="1" height="1" fill="#fff4b8"/><rect x="9" y="8" width="1" height="1" fill="#fff4b8"/><rect x="7" y="10" width="1" height="1" fill="#fff4b8"/></svg>`,
};
const BOITE = `<svg viewBox="0 0 40 24" shape-rendering="crispEdges" aria-hidden="true"><rect x="14" y="1" width="12" height="5" fill="none" stroke="#120a2e" stroke-width="2"/><rect x="2" y="6" width="36" height="16" fill="#ff5a4a" stroke="#120a2e" stroke-width="2"/><rect x="2" y="11" width="36" height="2" fill="#120a2e"/></svg>`;
/* petit programme de devinette, avec le bloc ramasser */
const miniCard = n => n === 'P' ? `<span class="card"><span class="pk" style="width:20px">${PICK_ICON}</span></span>` : `<span class="card">${arrowSvg(n)}</span>`;
const quizBoard = (o, prog) => `<span class="mbx">${miniBoard(5, 3, Object.assign({path:prog.filter(d => d !== 'P'), noProg:true, grass:true, item:'outil'}, o))}<span class="mprog"><span class="card start">GO</span>${prog.map(miniCard).join('')}</span></span>`;
const QB = {start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[1,0],[3,2]]};
const COUR = ['#c9a66b', '#e0c48a'];
function boiteSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="50" y="70" width="60" height="24" fill="none" stroke="#120a2e" stroke-width="8"/>
    <rect x="16" y="90" width="128" height="120" fill="#ff5a4a" stroke="#120a2e" stroke-width="4"/>
    <rect x="16" y="126" width="128" height="6" fill="#120a2e"/>
    ${[0,1,2].map(i => `<g transform="translate(${30 + i*38},146)"><rect x="0" y="0" width="30" height="50" fill="${done > i ? '#2a1f5c' : '#1a1440'}" stroke="#120a2e" stroke-width="2"/>
      <rect x="12" y="16" width="6" height="30" fill="${C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/><rect x="4" y="6" width="22" height="12" fill="${C(i)}" stroke="#120a2e" stroke-width="2" ${done > i ? '' : 'stroke-dasharray="4 3"'}/></g>`).join('')}`);
}
const CFG = {
  item: 'outil', goalImg: 'fusee', blocs: ['pick'],
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground(...COUR));
        put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:64%;top:40%;width:8%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '28%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        put(`<div class="actor pop" style="left:44%;top:62%;width:10%" data-boite="1">${BOITE}</div>`); beep(700, 80);
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        const b = document.querySelector('.layers [data-boite]');
        b && b.classList.add('shake'); buzz();
        put(`<div class="sbub big pop" style="left:46%;top:44%">BOUM !</div>`);
        [[10,74],[30,82],[60,80],[84,72]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.outil}</span>`); beep(600 - i*60, 70); }, 300 + i*300));
        await wait(1600, my);
        await talk('s2_a', my);
        put(`<span class="actor pop" style="left:76%;top:10%;width:9%;background:var(--cream);border:4px solid var(--ink);padding:1%">${PICK_ICON}</span>`); jingle();
        await talk('s2_b', my);
      },
      async my => {
        await talk('s3_a', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(ground(...COUR)); put(`<img class="actor" src="${A.fusee}" alt="" style="left:64%;top:40%;width:8%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:28%;top:22%;width:14%">`); put(`<div class="actor" style="left:44%;top:62%;width:10%">${BOITE}</div>`); put(`<span class="actor" style="left:76%;top:10%;width:9%;background:var(--cream);border:4px solid var(--ink);padding:1%">${PICK_ICON}</span>`); [[10,74],[30,82],[60,80],[84,72]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:3.5%">${PIX.outil}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000, opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => quizBoard(QB, ['R','R','R','R'])},
      {id:'q1_ob', text:'ui_q1b', pic:() => quizBoard(QB, ['R','R','P','R','R'])},
      {id:'q1_oc', text:'ui_q1c', pic:() => quizBoard(QB, ['R','P','R','R','R'])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_ha', 'q2_hb', null], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:14px;flex-wrap:wrap"><span style="display:grid;grid-template-columns:repeat(5,22px);gap:3px;padding:6px;border:3px solid var(--yellow)">${Array(10).fill('<span style="width:22px;display:block">' + PIX.outil + '</span>').join('')}</span><b style="font-family:var(--f-pixel);color:var(--cream)">+</b><span style="display:grid;grid-template-columns:repeat(4,26px);gap:3px">${Array(7).fill('<span style="width:26px;display:block">' + PIX.outil + '</span>').join('')}</span></div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('7')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('15')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('17')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => `<span style="width:56px;display:block">${FRUIT.apple}</span>`}, {id:'q3_ob', text:'ui_q3b', pic:() => `<span style="width:56px;display:block">${FRUIT.banana}</span>`}, {id:'q3_oc', text:'ui_q3c', pic:() => `<span style="width:56px;display:block">${FRUIT.strawberry}</span>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${['R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card" style="background:#fff4b8"><span style="width:30px;display:block">${PIX.outil}</span></span></div><div class="dp"><b>→</b></div><div class="dp"><span class="card ok"><span class="pk" style="width:30px">${PICK_ICON}</span></span></div>`,
  hub: {svg: boiteSvg},
  defis: [
    {type:'missing', pts:4, puzzles:[
      {W:5, H:3, start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[2,0],[3,2]], prog:['R','R',null,'R','R']},
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[2,3]], rocks:[[1,1],[3,2]], prog:['R','R','P','U',null,'U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[1,2],[4,1]], rocks:[[2,1],[3,3]], prog:['D','D','R','P','R','R','R','U',null,'R','D','D']}]},
    {type:'wrong', pts:3, puzzles:[
      {W:5, H:3, start:[0,2], goal:[4,0], items:[[2,2]], rocks:[[1,1],[3,1]], prog:['R','R','R','U','U','R','R']},
      {W:6, H:3, start:[0,0], goal:[5,2], items:[[3,0]], rocks:[[2,1],[4,1]], prog:['R','R','R','P','R','R','D','U']},
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[1,1],[4,2]], rocks:[[2,2],[3,0]], prog:['U','U','R','P','R','R','R','D','D','R','U','U']}]},
    {type:'free', pts:2, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[2,2]], rocks:[[1,2],[3,1]], maxp:12},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[2,2],[4,1]], rocks:[[1,1],[3,2],[5,1]], maxp:14}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[[3,4],[2,1]], rocks:[[1,3],[3,2],[5,1]], maxp:18},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_d1',['d1'],4], ['ui_b_d2',['d2'],3], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
