/* KeyQuest 5 CE1 · Le plus court chemin
   Programme : Séquences · Challenge — optimiser : faire pareil avec moins d'instructions.
   Liens : maths (comparer et ranger les nombres jusqu'à 1 000), anglais (long / short), monde (près, loin : les distances).
   Tour de France du Professeur : Lyon, ses deux fleuves et ses traboules, Inès la coursière à vélo. */
({
  niveau: 'ce1', n: 5, moteur: 'cp',
  titre: "Le plus court chemin",
  carte: {
    resume: ["À Lyon, Inès la coursière à vélo doit livrer trois colis très vite. Enlève les cartes en trop, trouve les traboules, et écris le programme le plus court !",
             "In Lyon, Inès the bike courier must deliver three parcels very fast. Remove the extra cards, find the secret passages, and write the shortest program!"],
    objectif: "Optimiser un programme : atteindre le même but avec le moins d'instructions possible.",
    notions: ["Optimiser : faire la même chose avec moins de cartes", "Le plus court chemin : pas de détour", "Une carte en trop fait rater l'arrivée", "Le compteur de blocs", "Comparer et ranger les nombres jusqu'à 1 000", "Près, loin : les distances"],
    competences: ["Repérer et enlever une carte en trop", "Écrire un trajet avec un nombre de cartes limité", "Choisir le meilleur ordre pour ramasser plusieurs objets", "Comparer des programmes selon leur longueur", "Comparer 305, 350 et 530", "Dire « It's long, it's short »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me voici à Lyon, une grande ville où deux fleuves se rencontrent : le Rhône et la Saône.", "Hello, Kompanions! Here I am in Lyon, a big city where two rivers meet: the Rhône and the Saône.", "", "Scène 1 · Lyon"],
    s1_b: ["Je vous présente Inès. Elle est coursière à vélo : elle livre des colis dans toute la ville, le plus vite possible.", "Meet Inès. She's a bike courier: she delivers parcels all over the city, as fast as she can.", "", "Scène 1 · la coursière"],
    s2_a: ["Aujourd'hui, Inès a trois colis à livrer, et très peu de temps ! Pas question de faire des détours.", "Today, Inès has three parcels to deliver, and very little time! No detours allowed.", "", "Scène 2 · pressée"],
    s2_b: ["Son secret, ce sont les traboules : des passages qui traversent les immeubles. Ce sont des raccourcis !", "Her secret is the traboules: passages that go right through the buildings. They're shortcuts!", "", "Scène 2 · les traboules"],
    s3_a: ["Un bon programmeur aussi cherche le plus court chemin : il fait la même chose, avec moins de cartes. On dit qu'il optimise !", "A good programmer also looks for the shortest path: doing the same thing, with fewer cards. We say he optimises!", "", "Scène 3 · optimiser"],
    s3_b: ["Kompagnon, aide Inès à trouver les chemins les plus courts !", "Kompanion, help Inès find the shortest paths!", "", "Scène 3 · appel à l'aide"],
    // Les devinettes
    q1_q: ["Ces trois programmes arrivent tous chez le client. Lequel est le plus court ?", "These three programs all reach the customer. Which one is the shortest?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A arrive bien, mais il fait un détour. Compte ses cartes !", "Program A gets there, but it takes a detour. Count its cards!"],
    q1_hc: ["Le programme C monte et descend sans arrêt : il a neuf cartes ! Essaie encore.", "Program C keeps going up and down: it has nine cards! Try again."],
    q1_good: ["Bravo ! Le programme B n'a que cinq cartes. C'est le plus court chemin !", "Well done! Program B has only five cards. It's the shortest path!"],
    q2_q: ["Trois rues mènent à la gare. Trois cent cinquante mètres, cinq cent trente mètres, ou trois cent cinq mètres. Laquelle est la plus courte ?", "Three streets lead to the station. Three hundred and fifty metres, five hundred and thirty metres, or three hundred and five metres. Which one is the shortest?"],
    q2_oa: ["Trois cent cinquante mètres ?", "Three hundred and fifty metres?"],
    q2_ob: ["Cinq cent trente mètres ?", "Five hundred and thirty metres?"],
    q2_oc: ["Trois cent cinq mètres ?", "Three hundred and five metres?"],
    q2_ha: ["Presque ! Les deux commencent par trois cents. Regarde les dizaines : cinq dizaines, c'est plus que zéro dizaine.", "Nearly! Both start with three hundred. Look at the tens: five tens is more than zero tens."],
    q2_hb: ["Cinq cents, c'est plus que trois cents. Cette rue est la plus longue !", "Five hundred is more than three hundred. That street is the longest!"],
    q2_good: ["Bravo ! Trois cent cinq est le plus petit nombre : trois centaines, zéro dizaine, cinq unités.", "Well done! Three hundred and five is the smallest number: three hundreds, zero tens, five ones."],
    q3_q: ["Ce chemin n'a que deux cases. Comment le dit-on en anglais ?", "This path has only two squares. How do we say it in English?"],
    q3_oa: ["It's short ?", "It's short?"],
    q3_ob: ["It's long ?", "It's long?"],
    q3_oc: ["It's tall ?", "It's tall?"],
    q3_hb: ["Non ! « It's long », c'est pour un chemin avec beaucoup de cases.", "No! It's long is for a path with lots of squares."],
    q3_hc: ["Non ! « Tall », ça veut dire grand, comme un immeuble ou une girafe.", "No! Tall is for something high, like a building or a giraffe."],
    q3_good: ["Yes ! « It's short », c'est court. Répète avec moi : long, short !", "Yes! It's short. Say it with me: long, short!"],
    q4_q: ["Pour aller à la boulangerie, juste à côté, je marche. Pour aller très loin, à l'autre bout du monde, je prends…", "To go to the bakery, right next door, I walk. To go very far, to the other side of the world, I take…"],
    q4_oa: ["L'avion ?", "The plane?"],
    q4_ob: ["Le vélo ?", "The bike?"],
    q4_oc: ["La trottinette ?", "The scooter?"],
    q4_hb: ["Le vélo, c'est parfait pour la ville, mais l'autre bout du monde, c'est beaucoup trop loin !", "The bike is perfect for the city, but the other side of the world is much too far!"],
    q4_hc: ["La trottinette, c'est pour aller tout près. Là, c'est très, très loin !", "The scooter is for going nearby. This is very, very far!"],
    q4_good: ["Bravo ! Quand c'est près, je marche ou je roule à vélo. Quand c'est très loin, je prends l'avion.", "Well done! When it's near, I walk or ride a bike. When it's very far, I take the plane."],
    def_1: ["Optimiser, c'est faire exactement la même chose, mais avec moins de cartes.", "To optimise is to do exactly the same thing, but with fewer cards."],
    def_2: ["Le compteur montre combien de cartes j'utilise. Si je fais un détour, j'en utilise trop !", "The counter shows how many cards I use. If I take a detour, I use too many!"],
    def_3: ["Répète avec moi : pas de détour, le chemin le plus court. J'optimise !", "Say it with me: no detour, the shortest path. I optimise!"],
    def_4: ["Allez, livrons les colis d'Inès, sans perdre une seconde !", "Come on, let's deliver Inès's parcels, without wasting a second!"],
    // Écran des défis
    hub_done: ["Les trois colis sont prêts ! Appuie sur le bouton pour la livraison express.", "All three parcels are ready! Press the button for the express delivery."],
    ok_1: ["Bravo ! Voilà le premier colis !", "Well done! Here's the first parcel!"],
    ok_2: ["Bravo ! Voilà le deuxième colis !", "Well done! Here's the second parcel!"],
    ok_3: ["Bravo ! Voilà le troisième colis !", "Well done! Here's the third parcel!"],
    p_next: ["Encore un ! Regarde le compteur : tu as juste assez de cartes pour le plus court chemin.", "Another one! Look at the counter: you have just enough cards for the shortest path."],
    p_win: ["Pile poil ! Le plus court chemin, sans un seul détour !", "Spot on! The shortest path, without a single detour!"],
    p_rock: ["Aïe ! Un immeuble ! Je ne peux pas passer à travers. Cherche la traboule !", "Ouch! A building! I can't go through it. Look for the secret passage!"],
    p_out: ["Oups ! Je suis sorti de la ville. Change tes flèches, et réessaie !", "Oops! I went out of the city. Change your arrows, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé chez le client. Regarde où je suis, et change tes flèches !", "Oops! I didn't reach the customer. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis chez le client, mais j'ai oublié un colis en chemin ! Cherche le meilleur ordre.", "I'm at the customer's, but I forgot a parcel on the way! Look for the best order."],
    w_next: ["Encore un ! Trouve la carte en trop, et enlève-la.", "Another one! Find the extra card, and remove it."],
    w_win: ["Pile poil ! Une carte de moins, et j'arrive pile au bon endroit !", "Spot on! One card fewer, and I arrive right in the right place!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt, et cherche la carte qui ne sert à rien !", "Not quite. Follow the program with your finger, and look for the card that's no use!"],
    d1_intro: ["Défi numéro un ! Inès a mis une carte de trop dans chaque programme.", "Challenge number one! Inès put one card too many in each program."],
    d1_rule: ["Suis le programme avec ton doigt. Touche la carte en trop, puis appuie sur Enlever.", "Follow the program with your finger. Tap the extra card, then press Remove."],
    d1_end: ["Bravo ! Des programmes plus courts, et qui marchent !", "Well done! Shorter programs, and they work!"],
    d2_intro: ["Défi numéro deux ! Cette fois, tu as juste assez de cartes pour le plus court chemin.", "Challenge number two! This time, you have just enough cards for the shortest path."],
    d2_rule: ["Regarde le compteur de blocs. Pas de détour : cherche le raccourci, et passe par la traboule !", "Look at the block counter. No detours: find the shortcut, and go through the secret passage!"],
    d2_end: ["Génial ! Tu trouves toujours le raccourci !", "Great! You always find the shortcut!"],
    d3_intro: ["Dernier défi ! Il faut ramasser deux colis, avec le moins de cartes possible.", "Last challenge! You must pick up two parcels, with as few cards as possible."],
    d3_rule: ["Réfléchis bien : quel colis ramasser en premier ? Le bon ordre, c'est le chemin le plus court !", "Think carefully: which parcel should you pick up first? The right order is the shortest path!"],
    d3_end: ["Bravo ! Tu es une vraie coursière programmeuse, un vrai coursier programmeur !", "Well done! You're a real programmer courier!"],
    t_1: ["Pour la livraison express, il faut ramasser trois colis, puis aller chez le client, avec le moins de cartes possible.", "For the express delivery, we must pick up three parcels, then go to the customer, with as few cards as possible."],
    t_code: ["Écris le programme le plus court. Regarde le compteur, et cherche les traboules ! Puis appuie sur le bouton Go.", "Write the shortest program. Look at the counter, and look for the secret passages! Then press the Go button."],
    t_rock: ["Aïe ! Un immeuble ! Cherche la traboule pour passer, et change ton programme !", "Ouch! A building! Look for the secret passage, and change your program!"],
    t_out: ["Oups ! Je suis sorti de la ville. Change ton programme !", "Oops! I went out of the city. Change your program!"],
    t_miss: ["Je ne suis pas arrivé chez le client. Regarde où je suis, et change ton programme !", "I didn't reach the customer. Look where I am, and change your program!"],
    t_forgot: ["Je suis chez le client, mais il manque un colis ! Passe par les trois, dans le meilleur ordre.", "I'm at the customer's, but a parcel is missing! Go through all three, in the best order."],
    t_win: ["Pile poil ! Livraison express réussie !", "Spot on! Express delivery done!"],
    t_final: ["Grâce à toi, Inès a livré tous ses colis à l'heure. Et sans un seul détour ! Merci, Kompagnon !", "Thanks to you, Inès delivered all her parcels on time. And without a single detour! Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais optimiser : faire la même chose avec moins de cartes !", "Well done, Kompanion! You can optimise: do the same thing with fewer cards!"],
    // Écrans
    ui_title: ["Le plus court\nchemin", "The shortest\npath"],
    ui_helpprof: ["Aider Inès", "Help Inès"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["PRÈS, LOIN (4/4)", "NEAR, FAR (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["350 m", "350 m"],
    ui_q2b: ["530 m", "530 m"],
    ui_q2c: ["305 m", "305 m"],
    ui_q3a: ["It's short", "It's short"],
    ui_q3b: ["It's long", "It's long"],
    ui_q3c: ["It's tall", "It's tall"],
    ui_q4a: ["L'avion", "The plane"],
    ui_q4b: ["Le vélo", "The bike"],
    ui_q4c: ["La trottinette", "The scooter"],
    ui_algo_w: ["OPTIMISER", "OPTIMISE"],
    ui_algo_d: ["**Optimiser**, c'est faire **la même chose** avec **moins de cartes** : le plus court chemin, sans détour.", "To **optimise** is to do **the same thing** with **fewer cards**: the shortest path, no detours."],
    ui_algo_btn: ["Livrer les colis", "Deliver the parcels"],
    ui_hub_h: ["LE VÉLO D'INÈS", "INÈS'S BIKE"],
    ui_hub_note: ["Chaque défi réussi rapporte un colis.", "Each challenge won gives you a parcel."],
    ui_lv1: ["Colis 1", "Parcel 1"],
    ui_lv2: ["Colis 2", "Parcel 2"],
    ui_lv3: ["Colis 3", "Parcel 3"],
    ui_d1_t: ["Défi 1 · La carte en trop", "Challenge 1 · The extra card"],
    ui_d1_s: ["Enlever ce qui ne sert à rien", "Remove what's no use"],
    ui_d2_t: ["Défi 2 · Le raccourci", "Challenge 2 · The shortcut"],
    ui_d2_s: ["Juste assez de cartes", "Just enough cards"],
    ui_d3_t: ["Défi 3 · La tournée express", "Challenge 3 · The express round"],
    ui_d3_s: ["Le meilleur ordre", "The best order"],
    ui_done_btn: ["La livraison express", "The express delivery"],
    ui_d1_h: ["DÉFI 1 · LA CARTE EN TROP", "CHALLENGE 1 · THE EXTRA CARD"],
    ui_d2_h: ["DÉFI 2 · LE RACCOURCI", "CHALLENGE 2 · THE SHORTCUT"],
    ui_d3_h: ["DÉFI 3 · LA TOURNÉE EXPRESS", "CHALLENGE 3 · THE EXPRESS ROUND"],
    ui_s4_h: ["LA LIVRAISON EXPRESS", "THE EXPRESS DELIVERY"],
    ui_b_q1: ["Devinette : le programme le plus court", "Riddle: the shortest program"],
    ui_b_q2: ["Maths : 305, 350, 530", "Maths: 305, 350, 530"],
    ui_b_q3: ["Anglais : long, short", "English: long, short"],
    ui_b_q4: ["Près, loin : les distances", "Near, far: distances"],
    ui_b_d1: ["Défi 1 : la carte en trop", "Challenge 1: the extra card"],
    ui_b_d2: ["Défi 2 : le raccourci", "Challenge 2: the shortcut"],
    ui_b_d3: ["Défi 3 : la tournée express", "Challenge 3: the express round"],
    ui_b_trip: ["La livraison express", "The express delivery"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:24px;color:${c}">${t}</span>`;
PIX.colis = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="4" width="12" height="10" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="4" width="12" height="3" fill="#e0a45a" stroke="#120a2e" stroke-width="1"/><rect x="7" y="4" width="2" height="10" fill="#fff4b8"/></svg>`;
// à Lyon, les obstacles sont des immeubles (on passe par les traboules)
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="12" height="15" fill="#e8a070" stroke="#120a2e" stroke-width="1"/><rect x="2" y="1" width="12" height="2" fill="#b85a3a"/><g fill="#7ff7ff" stroke="#120a2e" stroke-width="0.6"><rect x="4" y="5" width="2" height="2"/><rect x="10" y="5" width="2" height="2"/><rect x="4" y="9" width="2" height="2"/><rect x="10" y="9" width="2" height="2"/></g><rect x="7" y="12" width="2" height="4" fill="#4a4470"/></svg>`;
const VELO = `<svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true"><circle cx="5" cy="11" r="4" fill="none" stroke="#120a2e" stroke-width="1.6"/><circle cx="19" cy="11" r="4" fill="none" stroke="#120a2e" stroke-width="1.6"/><path d="M5 11 L10 5 H17 L19 11 M10 5 L12 11 L17 5 M9 3 H12 M16 2 H19" stroke="#ff5a4a" stroke-width="1.6" fill="none"/></svg>`;
const ic = (svg, w=48) => `<span style="width:${w}px;display:block">${svg}</span>`;
const immeubles = () => [[4,16,26],[16,12,30],[30,14,22],[70,14,28],[84,12,24]].map(([x,w,h]) => `<span class="actor" style="left:${x}%;top:${62-h}%;width:${w}%;height:${h}%;background:#e8a070;border:3px solid #120a2e;box-shadow:inset 0 6px 0 #b85a3a"></span>`).join('');
function veloSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#3a2f80" stroke="#120a2e" stroke-width="4"/>
    <circle cx="44" cy="186" r="22" fill="none" stroke="#ffffff" stroke-width="5"/><circle cx="124" cy="186" r="22" fill="none" stroke="#ffffff" stroke-width="5"/>
    <path d="M44 186 L72 140 H112 L124 186 M72 140 L84 186 L112 140" stroke="#ff5a4a" stroke-width="5" fill="none"/>
    ${[0,1,2].map(i => `<g stroke="#120a2e" stroke-width="3" ${done > i ? '' : 'stroke-dasharray="5 4"'}><rect x="${50 + (i%2)*16}" y="${96 - i*36}" width="58" height="36" fill="${C(i)}"/><rect x="${76 + (i%2)*16}" y="${96 - i*36}" width="6" height="36" fill="#fff4b8"/></g>`).join('')}`);
}
const CFG = {
  item: 'colis', goalPix: 'maison',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(immeubles()); put(ground('#4fa8ff', '#7ff7ff'));
        const v = put(`<span class="actor" style="left:110%;top:50%;width:10%;transition:left 2.2s ease-out">${VELO}</span>`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '22%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my);
        v.style.left = '58%'; for (let k = 0; k < 3; k++) setTimeout(() => beep(1200, 50, 'square'), 1800 + k*120);
        await talk('s1_b', my);
      },
      async my => {
        [[46,40],[52,32],[58,24]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:5%">${PIX.colis}</span>`); beep(700 + i*120, 80); }, i*350));
        await talk('s2_a', my);
        const t = put(`<span class="actor pop" style="left:22%;top:44%;width:6%;height:18%;background:#120a2e;border:3px solid #ffd23f"></span>`);
        beep(900, 120, 'sine');
        await talk('s2_b', my);
      },
      async my => {
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(immeubles()); put(ground('#4fa8ff', '#7ff7ff')); put(`<span class="actor" style="left:58%;top:50%;width:10%">${VELO}</span>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:22%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', opts:[
      {id:'q1_oa', text:'ui_q1a', pic:() => miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'maison', path:['U','U','R','R','D','R','U'], grass:true})},
      {id:'q1_ob', text:'ui_q1b', pic:() => miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'maison', path:['R','R','R','U','U'], grass:true})},
      {id:'q1_oc', text:'ui_q1c', pic:() => miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'maison', path:['U','U','R','D','D','R','U','U','R'], grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_ha', 'q2_hb', null], good:'q2_good',
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('350')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('530')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('305')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:0, hints:[null, 'q3_hb', 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(3, 1, {start:[0,0], goal:[2,0], goalPix:'maison', path:['R','R'], grass:true, noProg:true})}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => miniBoard(3, 1, {start:[0,0], path:['R','R'], noProg:true})},
            {id:'q3_ob', text:'ui_q3b', pic:() => miniBoard(7, 1, {start:[0,0], path:['R','R','R','R','R','R'], noProg:true})},
            {id:'q3_oc', text:'ui_q3c', pic:() => ic(PIX.rock, 40)}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => big('✈️')}, {id:'q4_ob', text:'ui_q4b', pic:() => ic(VELO, 64)}, {id:'q4_oc', text:'ui_q4c', pic:() => big('🛴')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  // un détour (7 cartes) → le plus court chemin (5 cartes)
  defPics: () => `<div class="dp">${['U','U','R','R','D','R','U'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}</div><div class="dp"><b>→</b></div><div class="dp">${['R','R','R','U','U'].map(d => `<span class="card ok">${arrowSvg(d)}</span>`).join('')}</div>`,
  hub: {svg: veloSvg},
  defis: [
    {type:'wrong', pts:3, puzzles:[
      {W:6, H:3, start:[0,1], goal:[5,1], rocks:[[3,0],[3,2]], extra:true, prog:['R','R','R','R','R','R']},
      {W:6, H:4, start:[0,3], goal:[5,0], rocks:[[2,1],[2,2],[2,3]], extra:true, prog:['U','U','U','U','R','R','R','R','R']},
      {W:7, H:4, start:[0,0], goal:[6,3], rocks:[[3,0],[3,1],[3,3]], extra:true, prog:['D','D','R','R','R','U','R','R','R','D']}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], rocks:[[1,1],[2,2],[3,1]], maxp:7},
      {W:6, H:5, start:[0,0], goal:[5,0], rocks:[[3,0],[3,2],[3,3],[3,4]], maxp:7},
      {W:7, H:5, start:[0,4], goal:[6,0], rocks:[[1,2],[2,2],[4,2],[5,2],[3,0],[3,4]], maxp:10}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:7, H:5, start:[0,2], goal:[6,2], items:[[2,0],[4,4]], rocks:[[3,1],[3,2],[3,3]], maxp:14},
      {W:8, H:5, start:[0,0], goal:[7,4], items:[[1,3],[6,1]], rocks:[[3,0],[3,1],[3,2],[3,4],[5,2],[5,3],[5,4]], maxp:15}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,0], items:[[1,1],[4,4],[6,2]], rocks:[[2,0],[2,1],[2,3],[2,4],[5,1],[5,2],[5,3],[5,5],[3,4]], maxp:18, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
