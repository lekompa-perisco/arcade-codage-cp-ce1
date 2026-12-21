/* KeyQuest 4 CE1 · 15 instructions, 4 virages
   Programme : Séquences — un programme long : jusqu'à 15 instructions dont 4 virages.
   Liens : maths (additionner trois nombres), anglais (How's the weather? It's sunny.), monde (la météo et les saisons).
   Tour de France du Professeur : les Pyrénées, l'observatoire du Pic du Midi, Margaux la météorologue. */
({
  niveau: 'ce1', n: 4, moteur: 'cp',
  titre: "15 instructions, 4 virages",
  carte: {
    resume: ["Dans les Pyrénées, le vent a emporté les instruments de Margaux, la météorologue. Pour remonter le chemin de montagne, écris de longs programmes pleins de virages, sans te tromper !",
             "In the Pyrenees, the wind blew away the instruments of Margaux, the weather forecaster. To climb back up the mountain path, write long programs full of turns, without making a mistake!"],
    objectif: "Écrire et relire un programme long (jusqu'à 15 instructions dont 4 virages) sans se tromper.",
    notions: ["Un programme long : jusqu'à 15 instructions", "Un virage : la flèche change de direction", "Compter les cases de chaque ligne droite", "Additionner trois nombres", "La météo et les quatre saisons"],
    competences: ["Compter les virages d'un trajet", "Compléter un long programme auquel il manque une carte", "Trouver et réparer le mauvais virage d'un programme", "Écrire un trajet de 15 cartes avec 4 virages", "Additionner trois nombres (3 + 4 + 3)", "Dire « How's the weather? It's sunny. »", "Ranger les saisons dans l'ordre"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me voici dans les Pyrénées, de très hautes montagnes au sud de la France. Tout là-haut, c'est l'observatoire du Pic du Midi.", "Hello, Kompanions! Here I am in the Pyrenees, very high mountains in the south of France. Way up there is the Pic du Midi observatory.", "", "Scène 1 · les Pyrénées"],
    s1_b: ["Je vous présente Margaux. Elle est météorologue : elle observe le ciel pour savoir s'il va faire beau, pleuvoir ou neiger.", "Meet Margaux. She's a weather forecaster: she watches the sky to know if it will be sunny, rainy or snowy.", "", "Scène 1 · la météorologue"],
    s2_a: ["Oh non ! Un grand coup de vent ! Il a emporté les trois instruments de Margaux, tout en bas de la montagne.", "Oh no! A big gust of wind! It blew Margaux's three instruments all the way down the mountain.", "", "Scène 2 · la tempête"],
    s2_b: ["Le thermomètre dit s'il fait chaud ou froid. La girouette montre d'où vient le vent. Et le pluviomètre mesure la pluie.", "The thermometer tells if it's hot or cold. The weather vane shows where the wind comes from. And the rain gauge measures the rain.", "", "Scène 2 · les instruments"],
    s3_a: ["Pour remonter, le chemin de montagne fait des virages : à droite, en haut, encore à droite… Les programmes vont être très longs !", "To climb back up, the mountain path has lots of turns: right, up, right again… The programs will be very long!", "", "Scène 3 · les virages"],
    s3_b: ["Kompagnon, aide-moi à écrire de longs programmes, sans te tromper dans les virages !", "Kompanion, help me write long programs, without getting the turns wrong!", "", "Scène 3 · appel à l'aide"],
    // Les devinettes
    q1_q: ["Regarde ce chemin de montagne. Combien de virages fait-il ?", "Look at this mountain path. How many turns does it have?"],
    q1_oa: ["Deux virages ?", "Two turns?"],
    q1_ob: ["Quatre virages ?", "Four turns?"],
    q1_oc: ["Neuf virages ?", "Nine turns?"],
    q1_ha: ["Pas tout à fait ! Suis les flèches avec ton doigt, et compte chaque fois que la direction change.", "Not quite! Follow the arrows with your finger, and count each time the direction changes."],
    q1_hc: ["Neuf, c'est le nombre de cartes ! Un virage, c'est seulement quand la flèche change de direction.", "Nine is the number of cards! A turn is only when the arrow changes direction."],
    q1_good: ["Bravo ! Droite, puis haut, puis droite, puis haut, puis droite : quatre virages !", "Well done! Right, then up, then right, then up, then right: four turns!"],
    q2_q: ["Margaux compte les nuages. Trois le matin, quatre à midi, et trois le soir. Combien de nuages en tout ?", "Margaux counts the clouds. Three in the morning, four at noon, and three in the evening. How many clouds altogether?"],
    q2_oa: ["Dix nuages ?", "Ten clouds?"],
    q2_ob: ["Sept nuages ?", "Seven clouds?"],
    q2_oc: ["Douze nuages ?", "Twelve clouds?"],
    q2_hb: ["Sept, c'est trois plus quatre. Tu as oublié les nuages du soir !", "Seven is three plus four. You forgot the evening clouds!"],
    q2_hc: ["Un peu trop ! Recompte : trois, plus quatre, plus trois.", "A bit too many! Count again: three, plus four, plus three."],
    q2_good: ["Exactement ! Trois plus quatre, sept. Sept plus trois, dix nuages !", "Exactly! Three plus four is seven. Seven plus three is ten clouds!"],
    q3_q: ["Margaux demande en anglais : How's the weather ? Aujourd'hui, le soleil brille. Que répond-on ?", "Margaux asks: How's the weather? Today, the sun is shining. What do we answer?"],
    q3_oa: ["It's sunny ?", "It's sunny?"],
    q3_ob: ["It's rainy ?", "It's rainy?"],
    q3_oc: ["It's snowy ?", "It's snowy?"],
    q3_hb: ["Non ! « It's rainy », ça veut dire qu'il pleut. Regarde le ciel !", "No! It's rainy means it's raining. Look at the sky!"],
    q3_hc: ["Non ! « It's snowy », ça veut dire qu'il neige. Regarde le ciel !", "No! It's snowy means it's snowing. Look at the sky!"],
    q3_good: ["Yes ! « It's sunny », il fait soleil. Répète avec moi : How's the weather ? It's sunny !", "Yes! It's sunny. Say it with me: How's the weather? It's sunny!"],
    q4_q: ["Sur la montagne, il neige beaucoup en hiver. Quelle saison vient juste après l'hiver ?", "On the mountain, it snows a lot in winter. Which season comes right after winter?"],
    q4_oa: ["Le printemps ?", "Spring?"],
    q4_ob: ["L'été ?", "Summer?"],
    q4_oc: ["L'automne ?", "Autumn?"],
    q4_hb: ["Pas encore ! L'été, c'est plus tard, quand il fait très chaud. Avant, les fleurs poussent…", "Not yet! Summer comes later, when it's very hot. Before that, the flowers grow…"],
    q4_hc: ["Non, l'automne vient avant l'hiver, quand les feuilles tombent. Essaie encore !", "No, autumn comes before winter, when the leaves fall. Try again!"],
    q4_good: ["Bravo ! Après l'hiver, c'est le printemps. Puis l'été, puis l'automne, et de nouveau l'hiver !", "Well done! After winter comes spring. Then summer, then autumn, and winter again!"],
    def_1: ["Un virage, c'est quand le chemin change de direction. Par exemple, je vais à droite, puis je monte.", "A turn is when the path changes direction. For example, I go right, then I go up."],
    def_2: ["Dans un long programme, je compte les cases de chaque ligne droite, et je fais bien attention à chaque virage.", "In a long program, I count the squares of each straight line, and I pay close attention to each turn."],
    def_3: ["Répète avec moi : ligne droite, je compte les cases. La flèche change, c'est un virage !", "Say it with me: straight line, I count the squares. The arrow changes, it's a turn!"],
    def_4: ["Allez, remontons le chemin de montagne !", "Come on, let's climb back up the mountain path!"],
    // Écran des défis
    hub_done: ["Les trois instruments sont retrouvés ! Appuie sur le bouton pour la grande montée.", "All three instruments are found! Press the button for the big climb."],
    ok_1: ["Bravo ! Voilà le thermomètre !", "Well done! Here's the thermometer!"],
    ok_2: ["Bravo ! Voilà la girouette !", "Well done! Here's the weather vane!"],
    ok_3: ["Bravo ! Voilà le pluviomètre !", "Well done! Here's the rain gauge!"],
    p_next: ["Encore un ! Écris tout le chemin, ramasse l'instrument, et monte à l'observatoire.", "Another one! Write the whole path, pick up the instrument, and go up to the observatory."],
    p_win: ["Pile poil ! Pas un seul virage raté !", "Spot on! Not a single turn missed!"],
    p_rock: ["Aïe ! Un rocher de la montagne ! Je ne peux pas passer dessus. Regarde bien tes virages !", "Ouch! A mountain rock! I can't go over it. Look carefully at your turns!"],
    p_out: ["Oups ! Je suis sorti du chemin. Compte bien les cases de chaque ligne droite !", "Oops! I went off the path. Count the squares of each straight line carefully!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à l'observatoire. Regarde où je suis, et change tes flèches !", "Oops! I didn't reach the observatory. Look where I am, and change your arrows!"],
    p_forgot: ["Je suis à l'observatoire, mais j'ai oublié l'instrument en chemin !", "I'm at the observatory, but I forgot the instrument on the way!"],
    m_next: ["Encore un ! Quelle carte manque dans ce long programme ?", "Another one! Which card is missing from this long program?"],
    m_win: ["Pile poil ! Le virage est retrouvé, je monte sans me perdre !", "Spot on! The turn is found, I climb without getting lost!"],
    m_miss: ["Ce n'est pas la bonne carte : je ne suis pas arrivé au bon endroit. Essaie une autre flèche !", "That's not the right card: I didn't get to the right place. Try another arrow!"],
    w_next: ["Encore un ! Trouve le mauvais virage, et répare-le.", "Another one! Find the wrong turn, and fix it."],
    w_win: ["Pile poil ! Le virage est réparé, je reste sur le chemin !", "Spot on! The turn is fixed, I stay on the path!"],
    w_miss: ["Ce n'est pas encore ça. Suis le programme avec ton doigt, regarde où je m'arrête, puis essaie une autre réparation !", "Not quite. Follow the program with your finger, look where I stop, then try another fix!"],
    d1_intro: ["Défi numéro un ! Le chemin est long, et il manque une carte dans le programme.", "Challenge number one! The path is long, and a card is missing from the program."],
    d1_rule: ["Suis le programme avec ton doigt. Regarde bien les virages, puis touche la carte qui manque.", "Follow the program with your finger. Look carefully at the turns, then tap the missing card."],
    d1_end: ["Bravo ! Tu as retrouvé trois virages oubliés !", "Well done! You found three forgotten turns!"],
    d2_intro: ["Défi numéro deux ! Ces programmes ont jusqu'à quinze cartes, et un virage est faux.", "Challenge number two! These programs have up to fifteen cards, and one turn is wrong."],
    d2_rule: ["Suis le programme avec ton doigt. Touche la carte fausse, puis choisis la bonne flèche.", "Follow the program with your finger. Tap the wrong card, then choose the right arrow."],
    d2_end: ["Génial ! Même dans un programme de quinze cartes, tu trouves le bug !", "Great! Even in a fifteen-card program, you find the bug!"],
    d3_intro: ["Dernier défi ! Cette fois, c'est toi qui écris tout le chemin de montagne.", "Last challenge! This time, you write the whole mountain path."],
    d3_rule: ["Compte les cases de chaque ligne droite, attention aux quatre virages, et ramasse l'instrument !", "Count the squares of each straight line, watch out for the four turns, and pick up the instrument!"],
    d3_end: ["Bravo ! Tu sais écrire un programme de quinze cartes sans te tromper !", "Well done! You can write a fifteen-card program without a mistake!"],
    t_1: ["Pour la grande montée, ramassons les deux derniers capteurs de Margaux, puis arrivons à l'observatoire, tout en haut.", "For the big climb, let's pick up Margaux's last two sensors, then reach the observatory, right at the top."],
    t_code: ["Écris tout le programme : il est très long, avec beaucoup de virages ! Puis appuie sur le bouton Go.", "Write the whole program: it's very long, with lots of turns! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Je ne peux pas passer dessus. Regarde bien tes virages, et change ton programme !", "Ouch! A rock! I can't go over it. Look carefully at your turns, and change your program!"],
    t_out: ["Oups ! Je suis sorti du chemin. Change ton programme !", "Oops! I went off the path. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à l'observatoire. Regarde où je suis, et change ton programme !", "I didn't reach the observatory. Look where I am, and change your program!"],
    t_forgot: ["Je suis à l'observatoire, mais il manque un capteur ! Passe par les deux.", "I'm at the observatory, but a sensor is missing! Go through both."],
    t_win: ["Pile poil ! Tout en haut de la montagne !", "Spot on! Right at the top of the mountain!"],
    t_final: ["Margaux peut de nouveau observer le ciel. Demain, grand soleil sur les Pyrénées ! Merci, Kompagnon montagnard !", "Margaux can watch the sky again. Tomorrow, bright sunshine over the Pyrenees! Thank you, mountain Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais écrire de longs programmes, avec des virages, sans te tromper !", "Well done, Kompanion! You can write long programs, with turns, without making a mistake!"],
    // Écrans
    ui_title: ["15 instructions,\n4 virages", "15 instructions,\n4 turns"],
    ui_helpprof: ["Aider Margaux", "Help Margaux"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["LES SAISONS (4/4)", "THE SEASONS (4/4)"],
    ui_q1a: ["2 virages", "2 turns"],
    ui_q1b: ["4 virages", "4 turns"],
    ui_q1c: ["9 virages", "9 turns"],
    ui_q2a: ["10", "10"],
    ui_q2b: ["7", "7"],
    ui_q2c: ["12", "12"],
    ui_q3a: ["It's sunny", "It's sunny"],
    ui_q3b: ["It's rainy", "It's rainy"],
    ui_q3c: ["It's snowy", "It's snowy"],
    ui_q4a: ["Le printemps", "Spring"],
    ui_q4b: ["L'été", "Summer"],
    ui_q4c: ["L'automne", "Autumn"],
    ui_algo_w: ["VIRAGE", "TURN"],
    ui_algo_d: ["Un **virage**, c'est quand la flèche **change de direction**. Dans un long programme, je **compte** les cases de chaque ligne droite.", "A **turn** is when the arrow **changes direction**. In a long program, I **count** the squares of each straight line."],
    ui_algo_btn: ["Remonter la montagne", "Climb the mountain"],
    ui_hub_h: ["LA STATION MÉTÉO", "THE WEATHER STATION"],
    ui_hub_note: ["Chaque défi réussi rapporte un instrument.", "Each challenge won gives you an instrument."],
    ui_lv1: ["Thermomètre", "Thermometer"],
    ui_lv2: ["Girouette", "Wind vane"],
    ui_lv3: ["Pluviomètre", "Rain gauge"],
    ui_d1_t: ["Défi 1 · Le virage oublié", "Challenge 1 · The forgotten turn"],
    ui_d1_s: ["Une carte manque", "A card is missing"],
    ui_d2_t: ["Défi 2 · Le mauvais virage", "Challenge 2 · The wrong turn"],
    ui_d2_s: ["Réparer un programme de 15 cartes", "Fix a 15-card program"],
    ui_d3_t: ["Défi 3 · Les lacets", "Challenge 3 · The hairpin bends"],
    ui_d3_s: ["Écrire tout le chemin", "Write the whole path"],
    ui_done_btn: ["La grande montée", "The big climb"],
    ui_d1_h: ["DÉFI 1 · LE VIRAGE OUBLIÉ", "CHALLENGE 1 · THE FORGOTTEN TURN"],
    ui_d2_h: ["DÉFI 2 · LE MAUVAIS VIRAGE", "CHALLENGE 2 · THE WRONG TURN"],
    ui_d3_h: ["DÉFI 3 · LES LACETS", "CHALLENGE 3 · THE HAIRPIN BENDS"],
    ui_s4_h: ["LA GRANDE MONTÉE", "THE BIG CLIMB"],
    ui_b_q1: ["Devinette : compter les virages", "Riddle: counting the turns"],
    ui_b_q2: ["Maths : 3 + 4 + 3", "Maths: 3 + 4 + 3"],
    ui_b_q3: ["Anglais : It's sunny", "English: It's sunny"],
    ui_b_q4: ["Saisons : après l'hiver", "Seasons: after winter"],
    ui_b_d1: ["Défi 1 : le virage oublié", "Challenge 1: the forgotten turn"],
    ui_b_d2: ["Défi 2 : le mauvais virage", "Challenge 2: the wrong turn"],
    ui_b_d3: ["Défi 3 : les lacets", "Challenge 3: the hairpin bends"],
    ui_b_trip: ["La grande montée", "The big climb"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:24px;color:${c}">${t}</span>`;
PIX.thermo = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="6" y="1" width="4" height="10" fill="#ffffff" stroke="#120a2e" stroke-width="1"/><rect x="7" y="5" width="2" height="7" fill="#ff5a4a"/><rect x="4" y="10" width="8" height="5" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="11" width="2" height="2" fill="#ff9a8c"/></svg>`;
PIX.observatoire = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 8 Q8 1 13 8 Z" fill="#cfc6ff" stroke="#120a2e" stroke-width="1"/><rect x="7" y="3" width="2" height="5" fill="#120a2e"/><rect x="2" y="8" width="12" height="7" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/><rect x="7" y="11" width="2" height="4" fill="#4a4470"/><rect x="4" y="10" width="2" height="2" fill="#7ff7ff"/><rect x="10" y="10" width="2" height="2" fill="#7ff7ff"/></svg>`;
const SOLEIL = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 0v3M8 13v3M0 8h3M13 8h3M2 2l2 2M12 12l2 2M14 2l-2 2M4 12l-2 2" stroke="#ffd23f" stroke-width="1.5"/><rect x="4" y="4" width="8" height="8" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/></svg>`;
const NUAGE = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 9h1v-2h2v-2h4v2h2v1h1v1h1v3h-12v-2z" fill="#ffffff" stroke="#120a2e" stroke-width="1"/></svg>`;
const PLUIE = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 7h1v-2h2v-2h4v2h2v1h1v1h1v3h-12v-2z" fill="#cfc6ff" stroke="#120a2e" stroke-width="1"/><path d="M4 12v2M8 12v3M12 12v2" stroke="#4fa8ff" stroke-width="1.5"/></svg>`;
const FLOCON = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 1v14M1 8h14M3 3l10 10M13 3l-10 10" stroke="#ffffff" stroke-width="1.6"/><rect x="6" y="6" width="4" height="4" fill="#7ff7ff"/></svg>`;
const ic = (svg, w=48) => `<span style="width:${w}px;display:block">${svg}</span>`;
const montagnes = () => `<svg class="actor" viewBox="0 0 100 40" preserveAspectRatio="none" style="left:0;top:30%;width:100%;height:40%"><path d="M0 40 L22 6 L40 30 L62 0 L84 26 L100 12 L100 40 Z" fill="#6a6290" stroke="#120a2e" stroke-width="0.8"/><path d="M17 14 L22 6 L27 14 Z M56 9 L62 0 L68 9 Z" fill="#ffffff"/></svg>`;
function stationSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <rect x="10" y="10" width="150" height="210" fill="#2a5fb0" stroke="#120a2e" stroke-width="4"/>
    <path d="M10 220 L60 120 L90 170 L120 110 L160 190 L160 220 Z" fill="#6a6290" stroke="#120a2e" stroke-width="3"/>
    <g stroke="#120a2e" stroke-width="3" ${done > 0 ? '' : 'stroke-dasharray="5 4"'}><rect x="30" y="24" width="14" height="60" fill="#ffffff"/><rect x="24" y="78" width="26" height="22" fill="${C(0)}"/></g>
    <g stroke="#120a2e" stroke-width="3" ${done > 1 ? '' : 'stroke-dasharray="5 4"'}><rect x="82" y="40" width="6" height="60" fill="#cfc6ff"/><path d="M60 34 H112 L120 40 L112 46 H60 Z" fill="${C(1)}"/></g>
    <g stroke="#120a2e" stroke-width="3" ${done > 2 ? '' : 'stroke-dasharray="5 4"'}><path d="M120 60 H150 L144 110 H126 Z" fill="${C(2)}"/><rect x="128" y="90" width="14" height="14" fill="#4fa8ff"/></g>`);
}
const CFG = {
  item: 'thermo', goalPix: 'observatoire',
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(montagnes()); put(ground('#3a9a4a', '#7ad86a'));
        put(`<span class="actor" style="left:58%;top:22%;width:7%">${PIX.observatoire}</span>`);
        put(`<span class="actor" style="left:84%;top:6%;width:7%">${SOLEIL}</span>`);
        put(`<img class="actor" src="${A.tete}" alt="Margaux" style="left:56%;top:46%;width:9%;filter:hue-rotate(120deg) drop-shadow(3px 3px 0 #120a2e)">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '26%'; beep(500,100);
        await wait(1000, my); p.classList.add('bob');
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        [[10,8],[34,4],[70,10]].forEach(([x,y], i) => setTimeout(() => { const n = put(`<span class="actor" style="left:${x}%;top:${y}%;width:9%;transition:left 2s linear">${NUAGE}</span>`); setTimeout(() => n.style.left = (x + 12) + '%', 60); }, i*300));
        const pr = document.querySelector('.layers .actor[alt="Le Professeur Pile Poil"]');
        pr && pr.classList.add('shake'); setTimeout(() => pr && pr.classList.remove('shake'), 600);
        [[14,66],[44,74],[80,64]].forEach(([x,y], i) => { const e = put(`<span class="actor" style="left:60%;top:40%;width:4%;transition:all 1.2s ease-in">${PIX.thermo}</span>`); setTimeout(() => { e.style.left = x + '%'; e.style.top = y + '%'; }, 200 + i*250); });
        for (let k = 0; k < 6; k++) setTimeout(() => beep(300 + k*60, 90, 'sawtooth'), k*90);
        await wait(800, my);
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); put(montagnes()); put(ground('#3a9a4a', '#7ad86a')); put(`<span class="actor" style="left:58%;top:22%;width:7%">${PIX.observatoire}</span>`); put(`<span class="actor" style="left:84%;top:6%;width:7%">${SOLEIL}</span>`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:26%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(6, 3, {start:[0,2], goal:[5,0], goalPix:'observatoire', path:['R','R','U','R','R','U','R'], grass:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => big('2')}, {id:'q1_ob', text:'ui_q1b', pic:() => big('4')}, {id:'q1_oc', text:'ui_q1c', pic:() => big('9')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">${[3,4,3].map(n => `<span class="row" style="gap:2px;padding:4px;border:3px solid var(--cyan)">${Array(n).fill(ic(NUAGE, 28)).join('')}</span>`).join('<b style="font-family:var(--f-pixel);color:var(--cream)">+</b>')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('10')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('7')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('12')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:0, hints:[null, 'q3_hb', 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${ic(SOLEIL, 64)}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => ic(SOLEIL)}, {id:'q3_ob', text:'ui_q3b', pic:() => ic(PLUIE)}, {id:'q3_oc', text:'ui_q3c', pic:() => `<span style="width:48px;display:block;background:#2a5fb0">${FLOCON}</span>`}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:0, hints:[null, 'q4_hb', 'q4_hc'], good:'q4_good',
      before:() => `<div class="row" style="justify-content:center">${big('❄️ → ?')}</div>`,
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => big('🌷')}, {id:'q4_ob', text:'ui_q4b', pic:() => big('☀️')}, {id:'q4_oc', text:'ui_q4c', pic:() => big('🍂')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  // une ligne droite (même flèche), puis un virage (la flèche change)
  defPics: () => `<div class="dp">${['R','R','R'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card ok">${arrowSvg('U')}</span>${['U'].map(d => `<span class="card">${arrowSvg(d)}</span>`).join('')}<span class="card ok">${arrowSvg('R')}</span></div>`,
  hub: {svg: stationSvg},
  defis: [
    {type:'missing', pts:3, puzzles:[
      {W:7, H:4, start:[0,3], goal:[6,0], rocks:[[3,2],[5,1]], prog:['R','R','U','U',null,'R','U','R','R']},
      {W:7, H:5, start:[0,4], goal:[6,4], rocks:[[2,4],[3,4],[3,3]], prog:['R','U','U','U','R','R','R',null,'D','D','R','R']},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[4,1]], rocks:[[1,2],[2,2],[4,3],[5,3]], prog:['D','D','D','R','R','R',null,'U','R','R','R','D','D','D']}]},
    {type:'wrong', pts:2, puzzles:[
      {W:7, H:5, start:[0,4], goal:[6,0], rocks:[[3,3],[5,1],[1,2],[3,1]], prog:['R','R','U','U','R','R','R','U','R','R']},
      {W:7, H:5, start:[0,0], goal:[5,4], rocks:[[1,1],[2,1],[3,1],[3,3],[4,3]], prog:['R','R','R','R','D','D','R','L','D','D','R','R','R']},
      {W:8, H:6, start:[0,5], goal:[7,3], rocks:[[4,1],[4,2],[4,3],[1,3],[6,4],[2,0]], prog:['R','R','R','U','U','U','U','R','R','R','D','D','D','R','R']}]},
    {type:'free', pts:2, puzzles:[
      {W:7, H:5, start:[0,4], goal:[6,4], items:[[3,2]], rocks:[[2,4],[2,3],[4,1],[4,2],[4,3]], maxp:12},
      {W:7, H:4, start:[0,3], goal:[6,0], items:[[3,2]], rocks:[[2,1],[2,2],[2,3],[5,0],[5,1],[5,2]], maxp:15}]},
  ],
  fin: {W:8, H:6, start:[0,5], goal:[7,0], items:[[3,2],[6,2]], rocks:[[2,2],[2,3],[2,4],[2,5],[5,0],[5,1],[5,2],[5,3]], maxp:20},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
