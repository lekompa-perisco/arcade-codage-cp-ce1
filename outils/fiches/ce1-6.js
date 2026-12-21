/* KeyQuest 6 CE1 · La boîte à goûter
   Programme : Séquences · Items — une action « ramasser » dans un trajet.
   Liens : maths (la table de 2), anglais (Food : I like… / I don't like…), monde (une alimentation équilibrée).
   Tour de France du Professeur : un marché de Provence, Rose la marchande de fruits et légumes. */
({
  niveau: 'ce1', n: 6, moteur: 'cp',
  titre: "La boîte à goûter",
  carte: {
    resume: ["Au marché de Provence, le Professeur prépare une boîte à goûter équilibrée. Utilise la nouvelle carte « ramasser » pour prendre les bons fruits, et passe à côté des bonbons !",
             "At a market in Provence, the Professor is making a healthy snack box. Use the new pick-up card to take the good fruit, and walk past the sweets!"],
    objectif: "Utiliser une action « ramasser » au bon moment dans un trajet.",
    notions: ["Une action : le robot ne bouge pas, il agit", "La carte ramasser, seulement quand on est sur l'objet", "Bug : ramasser au mauvais endroit, ou oublier de ramasser", "La table de 2", "Un goûter équilibré : un fruit, un laitage, du pain"],
    competences: ["Placer la carte ramasser pile sur la case de l'objet", "Retrouver la carte oubliée (une flèche ou ramasser)", "Repérer et réparer une carte mal placée", "Écrire un trajet qui ramasse deux ou trois objets", "Compter de 2 en 2 (4 × 2 = 8)", "Dire « I like… / I don't like… »", "Choisir un goûter équilibré"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me voici en Provence, dans le sud de la France. Ça sent bon la lavande ! Aujourd'hui, c'est jour de marché.", "Hello, Kompanions! Here I am in Provence, in the south of France. It smells of lavender! Today is market day.", "", "Scène 1 · la Provence"],
    s1_b: ["Je vous présente Rose. Elle vend des fruits et des légumes. Ses abricots et ses pêches ont poussé ici, au soleil.", "Meet Rose. She sells fruit and vegetables. Her apricots and peaches grew right here, in the sun.", "", "Scène 1 · la marchande"],
    s2_a: ["J'ai une mission : préparer une boîte à goûter pour les Kompagnons. Un goûter équilibré : un fruit, un laitage et du pain.", "I have a mission: to make a snack box for the Kompanions. A healthy snack: some fruit, some dairy and some bread.", "", "Scène 2 · la mission"],
    s2_b: ["Mais attention, il y a aussi des bonbons partout ! Ceux-là, on ne les met pas dans la boîte : on passe à côté.", "But watch out, there are sweets everywhere too! We don't put those in the box: we walk past them.", "", "Scène 2 · les bonbons"],
    s3_a: ["Pour mettre un fruit dans mon panier, marcher dessus ne suffit pas. Il faut une nouvelle carte : la carte ramasser !", "To put a fruit in my basket, walking on it is not enough. We need a new card: the pick-up card!", "", "Scène 3 · ramasser"],
    s3_b: ["Kompagnon, aide-moi à ramasser les bons aliments pour remplir la boîte à goûter !", "Kompanion, help me pick up the good food to fill the snack box!", "", "Scène 3 · appel à l'aide"],
    // Les devinettes
    q1_q: ["Je suis passé sur l'abricot, mais il n'est pas dans mon panier ! Pourquoi ?", "I walked over the apricot, but it's not in my basket! Why?"],
    q1_oa: ["J'ai oublié la carte ramasser ?", "I forgot the pick-up card?"],
    q1_ob: ["L'abricot est trop lourd ?", "The apricot is too heavy?"],
    q1_oc: ["J'ai marché trop vite ?", "I walked too fast?"],
    q1_hb: ["Ha ha ! Un abricot, ce n'est pas lourd du tout. Regarde le programme : il manque une carte !", "Ha ha! An apricot isn't heavy at all. Look at the program: a card is missing!"],
    q1_hc: ["Non, la vitesse ne compte pas. Regarde bien le programme : il manque une carte !", "No, speed doesn't matter. Look carefully at the program: a card is missing!"],
    q1_good: ["Exactement ! Passer sur l'abricot ne suffit pas : il faut la carte ramasser, pile sur sa case.", "Exactly! Walking over the apricot is not enough: we need the pick-up card, right on its square."],
    q2_q: ["Je mets deux abricots dans chaque boîte à goûter. J'ai quatre boîtes. Combien d'abricots en tout ?", "I put two apricots in each snack box. I have four boxes. How many apricots altogether?"],
    q2_oa: ["Huit abricots ?", "Eight apricots?"],
    q2_ob: ["Six abricots ?", "Six apricots?"],
    q2_oc: ["Dix abricots ?", "Ten apricots?"],
    q2_hb: ["Compte bien de deux en deux : deux, quatre, six… Et la quatrième boîte ?", "Count in twos carefully: two, four, six… And the fourth box?"],
    q2_hc: ["Dix, ce serait pour cinq boîtes. Compte de deux en deux, une fois par boîte.", "Ten would be for five boxes. Count in twos, once for each box."],
    q2_good: ["Bravo ! Deux, quatre, six, huit. Quatre fois deux, ça fait huit !", "Well done! Two, four, six, eight. Four times two makes eight!"],
    q3_q: ["Rose goûte un citron. Beurk, c'est trop acide ! Que dit-elle en anglais ?", "Rose tastes a lemon. Yuck, it's too sour! What does she say?"],
    q3_oa: ["I like lemons ?", "I like lemons?"],
    q3_ob: ["I don't like lemons ?", "I don't like lemons?"],
    q3_oc: ["I am a lemon ?", "I am a lemon?"],
    q3_ha: ["Non ! « I like », ça veut dire j'aime. Mais regarde, Rose fait la grimace !", "No! I like means she loves it. But look, Rose is pulling a face!"],
    q3_hc: ["Ha ha ! « I am a lemon », ça veut dire je suis un citron !", "Ha ha! I am a lemon means she is a lemon!"],
    q3_good: ["Yes ! « I don't like lemons », je n'aime pas les citrons. Répète avec moi : I like apples. I don't like lemons !", "Yes! I don't like lemons. Say it with me: I like apples. I don't like lemons!"],
    q4_q: ["Quel goûter est le plus équilibré ?", "Which snack is the healthiest?"],
    q4_oa: ["Une pomme, un yaourt et du pain ?", "An apple, a yoghurt and some bread?"],
    q4_ob: ["Des bonbons et un soda ?", "Sweets and a fizzy drink?"],
    q4_oc: ["Trois gâteaux au chocolat ?", "Three chocolate cakes?"],
    q4_hb: ["Les bonbons et le soda, c'est plein de sucre ! C'est pour les jours de fête, pas pour tous les jours.", "Sweets and fizzy drinks are full of sugar! They're for party days, not for every day."],
    q4_hc: ["Trois gâteaux, c'est beaucoup trop de sucre ! Et il manque un fruit.", "Three cakes is far too much sugar! And there's no fruit."],
    q4_good: ["Bravo ! Un fruit, un laitage et du pain : c'est un goûter équilibré, qui donne de l'énergie.", "Well done! Some fruit, some dairy and some bread: that's a healthy snack, it gives you energy."],
    def_1: ["Ramasser, c'est une action : je ne bouge pas, je prends l'aliment qui est sur ma case.", "Picking up is an action: I don't move, I take the food that's on my square."],
    def_2: ["Je mets la carte ramasser seulement quand je suis pile sur l'aliment. Sinon, il n'y a rien à prendre !", "I use the pick-up card only when I'm right on the food. Otherwise, there's nothing to take!"],
    def_3: ["Répète avec moi : je marche jusqu'au fruit, et je ramasse !", "Say it with me: I walk to the fruit, and I pick it up!"],
    def_4: ["Allez, remplissons la boîte à goûter !", "Come on, let's fill the snack box!"],
    // Écran des défis
    hub_done: ["La boîte à goûter est pleine ! Appuie sur le bouton pour le grand marché.", "The snack box is full! Press the button for the big market."],
    ok_1: ["Bravo ! Voilà le fruit pour la boîte à goûter !", "Well done! Here's the fruit for the snack box!"],
    ok_2: ["Bravo ! Voilà le laitage pour la boîte à goûter !", "Well done! Here's the dairy for the snack box!"],
    ok_3: ["Bravo ! Voilà le pain pour la boîte à goûter !", "Well done! Here's the bread for the snack box!"],
    p_next: ["Encore un ! Ramasse les fruits avec la carte ramasser, puis va jusqu'à la boîte.", "Another one! Pick up the fruit with the pick-up card, then go to the box."],
    p_win: ["Pile poil ! Les fruits sont dans la boîte !", "Spot on! The fruit is in the box!"],
    p_rock: ["Stop ! Des bonbons ! Pas de bonbons dans la boîte à goûter : passe à côté.", "Stop! Sweets! No sweets in the snack box: walk past them."],
    p_out: ["Oups ! Je suis sorti du marché. Change tes cartes, et réessaie !", "Oops! I went out of the market. Change your cards, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la boîte. Regarde où je suis, et change tes cartes !", "Oops! I didn't reach the box. Look where I am, and change your cards!"],
    p_forgot: ["Je suis à la boîte, mais il manque un fruit ! As-tu mis la carte ramasser pile sur sa case ?", "I'm at the box, but a fruit is missing! Did you put the pick-up card right on its square?"],
    p_nopick: ["Il n'y a rien à ramasser ici ! Mets la carte ramasser seulement quand je suis pile sur le fruit.", "There's nothing to pick up here! Use the pick-up card only when I'm right on the fruit."],
    m_next: ["Encore un ! Quelle carte manque : une flèche, ou ramasser ?", "Another one! Which card is missing: an arrow, or pick up?"],
    m_win: ["Pile poil ! La carte est retrouvée, le fruit est dans le panier !", "Spot on! The card is found, the fruit is in the basket!"],
    m_miss: ["Ce n'est pas la bonne carte. Regarde où je suis quand il manque la carte, et essaie encore !", "That's not the right card. Look where I am when the card is missing, and try again!"],
    w_next: ["Encore un ! Trouve la carte fausse, et répare-la.", "Another one! Find the wrong card, and fix it."],
    w_win: ["Pile poil ! Bug réparé, le fruit est dans le panier !", "Spot on! Bug fixed, the fruit is in the basket!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt : où dois-je ramasser ?", "Not quite. Follow the program with your finger: where should I pick up?"],
    d1_intro: ["Défi numéro un ! Dans ces programmes, il manque une carte. Parfois une flèche, parfois la carte ramasser !", "Challenge number one! In these programs, a card is missing. Sometimes an arrow, sometimes the pick-up card!"],
    d1_rule: ["Suis le programme avec ton doigt. Quand je suis sur un fruit, il faut ramasser ! Touche la carte qui manque.", "Follow the program with your finger. When I'm on a fruit, I must pick it up! Tap the missing card."],
    d1_end: ["Bravo ! Tu sais quand il faut ramasser !", "Well done! You know when to pick up!"],
    d2_intro: ["Défi numéro deux ! Une carte est fausse : je ramasse au mauvais endroit, ou je me trompe de chemin.", "Challenge number two! One card is wrong: I pick up in the wrong place, or I take the wrong path."],
    d2_rule: ["Suis le programme avec ton doigt. Touche la carte fausse, puis choisis la bonne carte.", "Follow the program with your finger. Tap the wrong card, then choose the right card."],
    d2_end: ["Génial ! Plus aucun bug dans le panier !", "Great! No more bugs in the basket!"],
    d3_intro: ["Dernier défi ! Cette fois, c'est toi qui écris tout le programme, avec les flèches et la carte ramasser.", "Last challenge! This time, you write the whole program, with the arrows and the pick-up card."],
    d3_rule: ["Ramasse les deux fruits, passe à côté des bonbons, et va jusqu'à la boîte à goûter !", "Pick up both fruits, walk past the sweets, and go to the snack box!"],
    d3_end: ["Bravo ! Tu es un vrai chef du goûter !", "Well done! You're a real snack chef!"],
    t_1: ["Pour le grand marché, il faut ramasser trois fruits, puis aller jusqu'à la boîte à goûter.", "For the big market, we must pick up three fruits, then go to the snack box."],
    t_code: ["Écris tout le programme, sans oublier la carte ramasser. Attention aux bonbons ! Puis appuie sur le bouton Go.", "Write the whole program, without forgetting the pick-up card. Watch out for the sweets! Then press the Go button."],
    t_rock: ["Stop ! Des bonbons ! On passe à côté. Change ton programme !", "Stop! Sweets! We walk past them. Change your program!"],
    t_out: ["Oups ! Je suis sorti du marché. Change ton programme !", "Oops! I went out of the market. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à la boîte à goûter. Regarde où je suis, et change ton programme !", "I didn't reach the snack box. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la boîte, mais il manque un fruit ! Mets bien la carte ramasser sur les trois fruits.", "I'm at the box, but a fruit is missing! Put the pick-up card on all three fruits."],
    t_nopick: ["Il n'y a rien à ramasser ici ! Mets la carte ramasser juste quand je suis sur un fruit.", "There's nothing to pick up here! Use the pick-up card just when I'm on a fruit."],
    t_win: ["Pile poil ! La boîte à goûter est prête !", "Spot on! The snack box is ready!"],
    t_final: ["Un fruit, un laitage, du pain, et pas de bonbons : voilà un goûter équilibré ! Merci, Kompagnon gourmand !", "Some fruit, some dairy, some bread, and no sweets: that's a healthy snack! Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais utiliser la carte ramasser, pile au bon endroit !", "Well done, Kompanion! You can use the pick-up card, right in the right place!"],
    // Écrans
    ui_title: ["La boîte\nà goûter", "The snack\nbox"],
    ui_helpprof: ["Préparer le goûter", "Make the snack"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["BIEN MANGER (4/4)", "HEALTHY EATING (4/4)"],
    ui_q1a: ["Pas de carte ramasser", "No pick-up card"],
    ui_q1b: ["Trop lourd", "Too heavy"],
    ui_q1c: ["Trop vite", "Too fast"],
    ui_q2a: ["8", "8"],
    ui_q2b: ["6", "6"],
    ui_q2c: ["10", "10"],
    ui_q3a: ["I like lemons!", "I like lemons!"],
    ui_q3b: ["I don't like lemons!", "I don't like lemons!"],
    ui_q3c: ["I am a lemon!", "I am a lemon!"],
    ui_q4a: ["Pomme, yaourt, pain", "Apple, yoghurt, bread"],
    ui_q4b: ["Bonbons, soda", "Sweets, fizzy drink"],
    ui_q4c: ["3 gâteaux", "3 cakes"],
    ui_algo_w: ["RAMASSER", "PICK UP"],
    ui_algo_d: ["**Ramasser**, c'est une **action** : le robot **ne bouge pas**, il **prend** l'objet qui est **sur sa case**.", "To **pick up** is an **action**: the robot **doesn't move**, it **takes** the object **on its square**."],
    ui_algo_btn: ["Remplir la boîte", "Fill the box"],
    ui_hub_h: ["LA BOÎTE À GOÛTER", "THE SNACK BOX"],
    ui_hub_note: ["Chaque défi réussi remplit une case de la boîte.", "Each challenge won fills one part of the box."],
    ui_lv1: ["Le fruit", "Fruit"],
    ui_lv2: ["Le laitage", "Dairy"],
    ui_lv3: ["Le pain", "Bread"],
    ui_d1_t: ["Défi 1 · La carte oubliée", "Challenge 1 · The forgotten card"],
    ui_d1_s: ["Flèche ou ramasser ?", "Arrow or pick up?"],
    ui_d2_t: ["Défi 2 · Le panier vide", "Challenge 2 · The empty basket"],
    ui_d2_s: ["Réparer la carte fausse", "Fix the wrong card"],
    ui_d3_t: ["Défi 3 · Au marché", "Challenge 3 · At the market"],
    ui_d3_s: ["Écrire tout le programme", "Write the whole program"],
    ui_done_btn: ["Le grand marché", "The big market"],
    ui_d1_h: ["DÉFI 1 · LA CARTE OUBLIÉE", "CHALLENGE 1 · THE FORGOTTEN CARD"],
    ui_d2_h: ["DÉFI 2 · LE PANIER VIDE", "CHALLENGE 2 · THE EMPTY BASKET"],
    ui_d3_h: ["DÉFI 3 · AU MARCHÉ", "CHALLENGE 3 · AT THE MARKET"],
    ui_s4_h: ["LE GRAND MARCHÉ", "THE BIG MARKET"],
    ui_b_q1: ["Devinette : la carte ramasser", "Riddle: the pick-up card"],
    ui_b_q2: ["Maths : 4 fois 2", "Maths: 4 times 2"],
    ui_b_q3: ["Anglais : I don't like", "English: I don't like"],
    ui_b_q4: ["Bien manger : le goûter équilibré", "Healthy eating: a balanced snack"],
    ui_b_d1: ["Défi 1 : la carte oubliée", "Challenge 1: the forgotten card"],
    ui_b_d2: ["Défi 2 : le panier vide", "Challenge 2: the empty basket"],
    ui_b_d3: ["Défi 3 : au marché", "Challenge 3: at the market"],
    ui_b_trip: ["Le grand marché", "The big market"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:24px;color:${c}">${t}</span>`;
PIX.abricot = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="7" y="1" width="2" height="3" fill="#6a3a1a"/><path d="M9 2h4v2h-4z" fill="#5fd35a" stroke="#120a2e" stroke-width="0.6"/><path d="M5 4h6v1h2v2h1v5h-1v2h-2v1h-6v-1h-2v-2h-1v-5h1v-2h2z" fill="#ff9a3c" stroke="#120a2e" stroke-width="1"/><rect x="5" y="6" width="2" height="2" fill="#ffd28a"/></svg>`;
PIX.boite = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="5" y="2" width="6" height="2" fill="none" stroke="#120a2e" stroke-width="1.2"/><rect x="1" y="4" width="14" height="10" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><rect x="1" y="4" width="14" height="3" fill="#7ff7ff" stroke="#120a2e" stroke-width="1"/><rect x="6" y="9" width="4" height="2" fill="#ffd23f"/></svg>`;
// au marché, les obstacles sont des bonbons : on ne les met pas dans la boîte, on passe à côté
PIX.rock = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 5l3 3-3 3z M15 5l-3 3 3 3z" fill="#ff5ac8" stroke="#120a2e" stroke-width="0.8"/><rect x="4" y="4" width="8" height="8" fill="#ff5ac8" stroke="#120a2e" stroke-width="1"/><path d="M5 5l6 6M8 4l4 4M4 8l4 4" stroke="#ffffff" stroke-width="1"/></svg>`;
const ic = (svg, w=48) => `<span style="width:${w}px;display:block">${svg}</span>`;
const etals = () => [8, 40, 72].map((x, i) => `<span class="actor" style="left:${x}%;top:46%;width:20%;height:16%;background:${['#ff9a3c','#5fd35a','#ff5a4a'][i]};border:3px solid #120a2e"></span><span class="actor" style="left:${x - 1}%;top:36%;width:22%;height:10%;background:repeating-linear-gradient(90deg,#ffffff 0 12px,#ff5a4a 12px 24px);border:3px solid #120a2e"></span>`).join('');
function boiteSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="16" y="30" width="138" height="180" fill="#4fa8ff" stroke="#120a2e" stroke-width="4"/>
    <rect x="60" y="14" width="50" height="16" fill="none" stroke="#120a2e" stroke-width="5"/>
    ${[0,1,2].map(i => `<rect x="28" y="${42 + i*56}" width="114" height="46" fill="${C(i)}" stroke="#120a2e" stroke-width="3" ${done > i ? '' : 'stroke-dasharray="5 4"'}/>`).join('')}
    ${done > 0 ? `<circle cx="85" cy="65" r="15" fill="#ff9a3c" stroke="#120a2e" stroke-width="3"/>` : ''}
    ${done > 1 ? `<rect x="70" y="106" width="30" height="34" fill="#ffffff" stroke="#120a2e" stroke-width="3"/><rect x="70" y="106" width="30" height="8" fill="#ff5ac8"/>` : ''}
    ${done > 2 ? `<path d="M48 186 Q85 150 122 186 Z" fill="#e0a45a" stroke="#120a2e" stroke-width="3"/>` : ''}`);
}
const CFG = {
  item: 'abricot', goalPix: 'boite', blocs: ['pick'],
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#b98ad8', '#d8b8f0')); put(etals());
        [[12,40],[46,40],[78,40]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:4%">${PIX.abricot}</span>`));
        put(`<img class="actor" src="${A.tete}" alt="Rose" style="left:44%;top:22%;width:9%;filter:hue-rotate(300deg) drop-shadow(3px 3px 0 #120a2e)">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '22%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        put(`<span class="actor pop" style="left:64%;top:6%;width:9%">${PIX.boite}</span>`); beep(880, 100);
        await talk('s2_a', my);
        [[30,70],[56,76],[86,68]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:4%">${PIX.rock}</span>`); beep(1400 - i*200, 60, 'square'); }, i*300));
        await talk('s2_b', my);
      },
      async my => {
        put(`<span class="actor pop" style="left:40%;top:4%;width:8%;background:#ff9a3c;border:3px solid #120a2e;padding:6px">${PICK_ICON}</span>`); beep(700, 80); setTimeout(() => beep(990, 80), 100);
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(ground('#b98ad8', '#d8b8f0')); put(etals()); put(`<span class="actor" style="left:64%;top:6%;width:9%">${PIX.boite}</span>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:22%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(4, 1, {start:[0,0], goal:[3,0], goalPix:'boite', items:[[1,0]], item:'abricot', path:['R','R','R'], grass:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => `<span class="dp"><span class="card" style="background:#ff9a3c">${PICK_ICON}</span></span>`},
            {id:'q1_ob', text:'ui_q1b', pic:() => big('🏋️')},
            {id:'q1_oc', text:'ui_q1c', pic:() => big('💨')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">${Array(4).fill(`<span class="row" style="gap:2px;padding:4px;border:3px solid var(--cyan);background:#1f4fbf">${ic(PIX.abricot, 26)}${ic(PIX.abricot, 26)}</span>`).join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('8')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('6')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('10')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('🍋 😖')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('😋')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('😖')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('🍋')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => big('🍎🥛🍞')}, {id:'q4_ob', text:'ui_q4b', pic:() => big('🍬🥤')}, {id:'q4_oc', text:'ui_q4c', pic:() => big('🍰🍰🍰')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  // je marche jusqu'au fruit (flèches), puis je ramasse (la carte ramasser)
  defPics: () => `<div class="dp">${['R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card ok" style="background:#ff9a3c">${PICK_ICON}</span></div><div class="dp"><b>→</b></div><div class="dp"><span style="width:40px;display:block">${PIX.abricot}</span><b>→</b><span style="width:44px;display:block">${PIX.boite}</span></div>`,
  hub: {svg: boiteSvg},
  defis: [
    {type:'missing', pts:3, puzzles:[
      {W:5, H:3, start:[0,1], goal:[4,1], items:[[2,1]], rocks:[[2,0],[3,2]], prog:['R','R',null,'R','R']},
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,3],[4,1]], rocks:[[3,2],[1,1]], prog:['R','R','P','U',null,'R','R','P','U','R']},
      {W:6, H:5, start:[0,0], goal:[5,4], items:[[0,3],[3,2]], rocks:[[1,2],[2,2],[4,2],[1,4]], prog:['D','D','D','P','R','R','R','U',null,'D','D','R','R']}]},
    {type:'wrong', pts:2, puzzles:[
      {W:5, H:3, start:[0,2], goal:[4,0], items:[[2,2]], rocks:[[1,0],[3,1]], prog:['R','R','R','U','U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[3,2]], rocks:[[1,1],[4,1]], prog:['D','D','R','R','P','P','D','R','R']},
      {W:7, H:5, start:[0,4], goal:[6,0], items:[[2,4],[4,1]], rocks:[[3,2],[3,3],[5,1]], prog:['R','R','P','U','U','R','R','R','P','U','R','R']}]},
    {type:'free', pts:2, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,3],[3,1]], rocks:[[1,2],[4,2],[4,1]], maxp:14},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[1,3],[5,1]], rocks:[[2,1],[2,2],[4,3],[4,4],[5,2]], maxp:18}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,0], items:[[2,4],[3,1],[6,3]], rocks:[[1,3],[2,3],[4,1],[4,2],[5,4],[6,4],[6,1]], maxp:22},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
