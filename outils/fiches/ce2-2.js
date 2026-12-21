/* KeyQuest 2 CE2 · Le bon programme
   Programme : Blocs — retrouver le programme qui correspond à un déplacement observé.
   Liens : maths (nombres jusqu'à 10 000), anglais (How do you feel?), monde (lire un plan : le plan du campement d'Oko).
   Fil rouge CE2 : la Préhistoire. Les objets du plateau sont des traces de pas : le programme doit passer dessus. */
({
  niveau: 'ce2', n: 2, moteur: 'cp',
  titre: "Le bon programme",
  carte: {
    resume: ["Le vent a déchiré le plan du campement d'Oko ! Pour retrouver les morceaux, suis les traces de pas des chasseurs : trouve le programme qui fait exactement le même trajet, répare les blocs faux, puis écris le tien.",
             "The wind has torn the map of Oko's camp! To find the pieces, follow the hunters' footprints: find the program that makes exactly the same path, fix the wrong blocks, then write your own."],
    objectif: "Retrouver le programme en blocs qui correspond à un trajet observé.",
    notions: ["Un programme : une suite de blocs suivie dans l'ordre", "Deux programmes peuvent arriver au même endroit par des chemins différents", "Le bon programme fait exactement le trajet observé", "Lire un plan grâce à sa légende", "Les nombres jusqu'à 10 000"],
    competences: ["Comparer un trajet observé et un programme en blocs", "Compléter un programme pour qu'il suive des traces", "Trouver et réparer le bloc faux d'un programme", "Écrire un programme qui passe par des cases imposées", "Écrire un nombre à quatre chiffres (2 500)", "Dire comment on se sent : « I'm happy, I'm sad, I'm tired »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Me revoici dans la Préhistoire, avec mon amie Oko. Sa famille vit dans un campement de tentes, près de la rivière.", "Hello, Kompanions! I'm back in Prehistory, with my friend Oko. Her family lives in a camp of tents, near the river."],
    s1_b: ["Regardez : Oko a dessiné le plan du campement sur une peau de cerf. Les tentes, la rivière, la forêt : tout y est !", "Look: Oko has drawn a map of the camp on a deer skin. The tents, the river, the forest: it's all there!"],
    s2_a: ["Oh non ! Un coup de vent ! Le plan s'est déchiré en trois morceaux, et ils se sont envolés.", "Oh no! A gust of wind! The map has torn into three pieces, and they've blown away."],
    s2_b: ["Heureusement, les chasseurs laissent des traces de pas dans la boue. En suivant les traces, on retrouvera les morceaux !", "Luckily, the hunters leave footprints in the mud. If we follow the footprints, we'll find the pieces!"],
    s3_a: ["Mais attention : pour suivre des traces, il faut le bon programme. Il doit faire exactement le même chemin, case par case.", "But careful: to follow footprints, you need the right program. It must make exactly the same path, square by square."],
    s3_b: ["Kompagnon, aide-moi à trouver les bons programmes, et à recoller le plan d'Oko !", "Kompanion, help me find the right programs, and put Oko's map back together!"],
    // Les devinettes
    q1_q: ["Les cases jaunes montrent le trajet des chasseurs. Quel programme fait exactement ce trajet ?", "The yellow squares show the hunters' path. Which program makes exactly this path?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Pas tout à fait : avec le programme A, je m'arrête une case trop bas. Compte les blocs « aller en haut » !", "Not quite: with program A, I stop one square too low. Count the “go up” blocks!"],
    q1_hb: ["Le programme B arrive bien à la tente, mais pas par le même chemin ! Compare avec les cases jaunes.", "Program B does reach the tent, but not by the same path! Compare with the yellow squares."],
    q1_good: ["Bravo ! En haut, deux fois à droite, deux fois en haut, deux fois à droite : exactement le trajet des chasseurs !", "Well done! Up, right twice, up twice, right twice: exactly the hunters' path!"],
    q2_q: ["Sur le plan, il est écrit que la rivière est à deux mille cinq cents pas du campement. Comment écrit-on ce nombre ?", "On the map, it says the river is two thousand five hundred steps from the camp. How do you write this number?"],
    q2_oa: ["Deux cent cinquante ?", "Two hundred and fifty?"],
    q2_ob: ["Deux mille cinq cents ?", "Two thousand five hundred?"],
    q2_oc: ["Vingt mille cinq cents ?", "Twenty thousand five hundred?"],
    q2_ha: ["Non ! Deux cent cinquante, c'est beaucoup moins. Pour écrire deux mille, il faut quatre chiffres.", "No! Two hundred and fifty is much less. To write two thousand, you need four digits."],
    q2_hc: ["Presque ! Mais vingt mille, c'est beaucoup trop. Deux mille cinq cents s'écrit avec quatre chiffres.", "Nearly! But twenty thousand is far too much. Two thousand five hundred is written with four digits."],
    q2_good: ["Bravo ! Deux mille cinq cents : un deux pour les milliers, un cinq pour les centaines, et deux zéros.", "Well done! Two thousand five hundred: a two for the thousands, a five for the hundreds, and two zeros."],
    q3_q: ["Je demande à Oko : « How do you feel? » Elle sourit et répond : « I'm happy! » Comment se sent Oko ?", "I ask Oko: “How do you feel?” She smiles and answers: “I'm happy!” How does Oko feel?"],
    q3_oa: ["Contente ?", "Happy?"],
    q3_ob: ["Triste ?", "Sad?"],
    q3_oc: ["Fatiguée ?", "Tired?"],
    q3_hb: ["Non ! Triste, en anglais, c'est « sad ». Oko a dit « happy ».", "No! That face is “sad”. Oko said “happy”."],
    q3_hc: ["Non ! Fatiguée, en anglais, c'est « tired ». Oko a dit « happy ».", "No! That face is “tired”. Oko said “happy”."],
    q3_good: ["Yes ! « I'm happy », ça veut dire « je suis content ». Et toi, how do you feel ? Répète avec moi : I'm happy !", "Yes! “I'm happy” means she feels good. And you, how do you feel? Say it with me: I'm happy!"],
    q4_q: ["Sur le plan d'Oko, il y a une légende dans un coin. À quoi sert la légende d'un plan ?", "On Oko's map, there's a key in one corner. What is the key of a map for?"],
    q4_oa: ["À décorer le plan ?", "To decorate the map?"],
    q4_ob: ["À donner l'heure ?", "To tell the time?"],
    q4_oc: ["À expliquer ce que veulent dire les dessins ?", "To explain what the little drawings mean?"],
    q4_ha: ["Non ! La légende n'est pas là pour faire joli. Elle aide à lire le plan.", "No! The key isn't there to look pretty. It helps you read the map."],
    q4_hb: ["Non ! Un plan ne donne pas l'heure. Regarde les petits dessins dans le coin.", "No! A map doesn't tell the time. Look at the little drawings in the corner."],
    q4_good: ["Bravo ! La légende explique les dessins : un triangle, c'est une tente ; un trait bleu, c'est la rivière.", "Well done! The key explains the drawings: a triangle is a tent; a blue line is the river."],
    // Le mot du jour
    def_1: ["Un programme, c'est une suite de blocs que la machine suit, un par un, dans l'ordre.", "A program is a list of blocks that the machine follows, one by one, in order."],
    def_2: ["Deux programmes peuvent arriver au même endroit par des chemins différents. Le bon programme fait exactement le trajet voulu.", "Two programs can reach the same place by different paths. The right program makes exactly the path you want."],
    def_3: ["Répète avec moi : je suis les blocs, case par case. Même trajet, bon programme !", "Say it with me: I follow the blocks, square by square. Same path, right program!"],
    def_4: ["Allez, suivons les traces des chasseurs !", "Come on, let's follow the hunters' footprints!"],
    // Écran des défis
    hub_done: ["Les trois morceaux du plan sont retrouvés ! Appuie sur le bouton pour rentrer au campement.", "All three pieces of the map are found! Press the button to go back to the camp."],
    ok_1: ["Bravo ! Voilà le premier morceau du plan !", "Well done! Here's the first piece of the map!"],
    ok_2: ["Bravo ! Voilà le deuxième morceau du plan !", "Well done! Here's the second piece of the map!"],
    ok_3: ["Bravo ! Voilà le troisième morceau ! Le plan est complet.", "Well done! Here's the third piece! The map is complete."],
    d1_intro: ["Défi numéro un ! Ces programmes suivent les traces de pas, mais il manque un bloc.", "Challenge number one! These programs follow the footprints, but a block is missing."],
    d1_rule: ["Les traces montrent le chemin. Choisis le bloc qui manque pour passer sur toutes les traces, jusqu'à la tente.", "The footprints show the way. Choose the missing block to go over all the footprints, to the tent."],
    d1_end: ["Bravo ! Tu as suivi toutes les traces !", "Well done! You followed all the footprints!"],
    d2_intro: ["Défi numéro deux ! Ces programmes ne suivent pas les traces : un bloc est faux.", "Challenge number two! These programs don't follow the footprints: one block is wrong."],
    d2_rule: ["Suis le programme avec ton doigt. Touche le bloc faux, puis choisis le bon bloc à sa place.", "Follow the program with your finger. Tap the wrong block, then choose the right block in its place."],
    d2_end: ["Génial ! Tu sais repérer le bloc qui ne va pas !", "Great! You can spot the block that's wrong!"],
    d3_intro: ["Dernier défi ! Cette fois, c'est toi qui écris tout le programme.", "Last challenge! This time, you write the whole program."],
    d3_rule: ["Passe sur toutes les traces de pas, évite les rochers, et arrive à la tente !", "Go over all the footprints, avoid the rocks, and get to the tent!"],
    d3_end: ["Bravo ! Tu es un vrai pisteur programmeur !", "Well done! You're a real tracker programmer!"],
    p_next: ["Encore un ! Suis les traces jusqu'à la tente.", "Another one! Follow the footprints to the tent."],
    p_win: ["Pile poil ! Le programme suit toutes les traces !", "Spot on! The program follows all the footprints!"],
    p_rock: ["Aïe ! Un rocher ! Je ne peux pas passer dessus. Change tes blocs pour le contourner !", "Ouch! A rock! I can't go over it. Change your blocks to go around it!"],
    p_out: ["Oups ! Je suis sorti du campement. Change tes blocs, et réessaie !", "Oops! I went out of the camp. Change your blocks, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la tente. Regarde où je suis, et change tes blocs !", "Oops! I didn't reach the tent. Look where I am, and change your blocks!"],
    p_forgot: ["Je suis à la tente, mais j'ai sauté une trace de pas ! Passe sur toutes les traces.", "I'm at the tent, but I skipped a footprint! Go over all the footprints."],
    m_next: ["Encore un ! Quel bloc manque pour suivre les traces ?", "Another one! Which block is missing to follow the footprints?"],
    m_win: ["Pile poil ! Le programme suit les traces !", "Spot on! The program follows the footprints!"],
    m_miss: ["Ce n'est pas le bon bloc : je ne suis pas les traces. Essaie un autre bloc !", "That's not the right block: I'm not following the footprints. Try another block!"],
    w_next: ["Encore un ! Trouve le bloc faux, et répare-le.", "Another one! Find the wrong block, and fix it."],
    w_win: ["Pile poil ! Le bloc est réparé, je suis les traces !", "Spot on! The block is fixed, I'm following the footprints!"],
    w_miss: ["Ce n'est pas encore ça. Suis les blocs avec ton doigt, regarde où je m'arrête, puis essaie une autre réparation !", "Not quite. Follow the blocks with your finger, look where I stop, then try another fix!"],
    // Défi final
    t_1: ["Le plan est réparé ! Pour le rendre à la maman d'Oko, il faut passer sur les trois dernières traces, puis aller à sa tente.", "The map is fixed! To give it back to Oko's mum, we must go over the last three footprints, then go to her tent."],
    t_code: ["Écris tout le programme en blocs. Attention aux rochers ! Puis appuie sur le bouton Go.", "Write the whole program in blocks. Watch out for the rocks! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Je ne peux pas passer dessus. Change ton programme !", "Ouch! A rock! I can't go over it. Change your program!"],
    t_out: ["Oups ! Je suis sorti du campement. Change ton programme !", "Oops! I went out of the camp. Change your program!"],
    t_miss: ["Je ne suis pas arrivé à la tente. Regarde où je suis, et change ton programme !", "I didn't reach the tent. Look where I am, and change your program!"],
    t_forgot: ["Je suis à la tente, mais j'ai sauté une trace ! Passe sur les trois.", "I'm at the tent, but I skipped a footprint! Go over all three."],
    t_win: ["Pile poil ! Le plan est rendu !", "Spot on! The map is back home!"],
    t_final: ["Grâce à toi, le plan du campement est comme neuf. Oko et sa famille te disent merci, Kompagnon !", "Thanks to you, the camp map is as good as new. Oko and her family say thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais retrouver le programme qui fait un trajet, et réparer celui qui se trompe !", "Well done, Kompanion! You can find the program that makes a path, and fix the one that goes wrong!"],
    // Écrans
    ui_title: ["Le bon\nprogramme", "The right\nprogram"],
    ui_helpprof: ["Aider le Professeur", "Help the Professor"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["LE PLAN (4/4)", "THE MAP (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["250", "250"],
    ui_q2b: ["2 500", "2,500"],
    ui_q2c: ["20 500", "20,500"],
    ui_q3a: ["Contente", "Happy"],
    ui_q3b: ["Triste", "Sad"],
    ui_q3c: ["Fatiguée", "Tired"],
    ui_q4a: ["Décorer", "To decorate"],
    ui_q4b: ["Donner l'heure", "To tell the time"],
    ui_q4c: ["Expliquer les dessins", "To explain the drawings"],
    ui_algo_w: ["PROGRAMME", "PROGRAM"],
    ui_algo_d: ["Un **programme**, c'est une **suite de blocs** suivie **dans l'ordre**. Le **bon programme** fait **exactement** le trajet voulu.", "A **program** is a **list of blocks** followed **in order**. The **right program** makes **exactly** the path you want."],
    ui_algo_btn: ["Suivre les traces", "Follow the footprints"],
    ui_hub_h: ["LE PLAN D'OKO", "OKO'S MAP"],
    ui_hub_note: ["Chaque défi réussi rapporte un morceau du plan.", "Each challenge won gives you a piece of the map."],
    ui_lv1: ["Morceau 1", "Piece 1"],
    ui_lv2: ["Morceau 2", "Piece 2"],
    ui_lv3: ["Morceau 3", "Piece 3"],
    ui_d1_t: ["Défi 1 · Sur les traces", "Challenge 1 · On the trail"],
    ui_d1_s: ["Le bloc qui manque", "The missing block"],
    ui_d2_t: ["Défi 2 · Le mauvais bloc", "Challenge 2 · The wrong block"],
    ui_d2_s: ["Trouver et réparer le bloc faux", "Find and fix the wrong block"],
    ui_d3_t: ["Défi 3 · Le pisteur", "Challenge 3 · The tracker"],
    ui_d3_s: ["Écrire le programme des traces", "Write the footprints program"],
    ui_done_btn: ["Retour au campement", "Back to the camp"],
    ui_d1_h: ["DÉFI 1 · SUR LES TRACES", "CHALLENGE 1 · ON THE TRAIL"],
    ui_d2_h: ["DÉFI 2 · LE MAUVAIS BLOC", "CHALLENGE 2 · THE WRONG BLOCK"],
    ui_d3_h: ["DÉFI 3 · LE PISTEUR", "CHALLENGE 3 · THE TRACKER"],
    ui_s4_h: ["RETOUR AU CAMPEMENT", "BACK TO THE CAMP"],
    ui_b_q1: ["Devinette : le bon programme", "Riddle: the right program"],
    ui_b_q2: ["Maths : 2 500", "Maths: 2,500"],
    ui_b_q3: ["Anglais : I'm happy", "English: I'm happy"],
    ui_b_q4: ["Plan : la légende", "Map: the key"],
    ui_b_d1: ["Défi 1 : sur les traces", "Challenge 1: on the trail"],
    ui_b_d2: ["Défi 2 : le mauvais bloc", "Challenge 2: the wrong block"],
    ui_b_d3: ["Défi 3 : le pisteur", "Challenge 3: the tracker"],
    ui_b_trip: ["Retour au campement", "Back to the camp"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
PIX.empreinte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 6h4l1 2v4l-1 2H6l-1-2V8z" fill="#8a5420" stroke="#120a2e" stroke-width="1"/><path d="M4 3h2v2H4zM7 2h2v2H7zM10 3h2v2h-2z" fill="#8a5420" stroke="#120a2e" stroke-width=".8"/></svg>`;
PIX.tente = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 2l7 13H1z" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><path d="M8 8l3 7H5z" fill="#120a2e"/><path d="M6 1l2 2 2-2" stroke="#6a4a2a" stroke-width="1" fill="none"/><path d="M4 12h2M10 10h2" stroke="#8a5420" stroke-width="1"/></svg>`;
const visage = m => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="width:60px"><rect x="2" y="2" width="12" height="12" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/>${m === 'tired' ? '<path d="M4 7h3M9 7h3" stroke="#120a2e" stroke-width="1"/><path d="M6 11h4" stroke="#120a2e" stroke-width="1"/>' : '<rect x="5" y="5" width="2" height="2" fill="#120a2e"/><rect x="9" y="5" width="2" height="2" fill="#120a2e"/>'}${m === 'happy' ? '<path d="M4 9h1v1h6V9h1v2H4z" fill="#120a2e"/>' : m === 'sad' ? '<path d="M4 12h1v-1h6v1h1v-2H4z" fill="#120a2e"/><rect x="11" y="7" width="1" height="2" fill="#4fa8ff"/>' : ''}</svg>`;
const horloge = h => { const a = (h % 12) * 30 * Math.PI / 180; return `<svg viewBox="0 0 40 40" aria-hidden="true" style="width:60px"><circle cx="20" cy="20" r="17" fill="#fff4b8" stroke="#120a2e" stroke-width="3"/><path d="M20 20V7" stroke="#120a2e" stroke-width="2"/><path d="M20 20L${(20 + 9*Math.sin(a)).toFixed(1)} ${(20 - 9*Math.cos(a)).toFixed(1)}" stroke="#120a2e" stroke-width="3.5"/></svg>`; };
/* petit plan avec sa légende */
const planMini = () => `<svg viewBox="0 0 60 40" aria-hidden="true" style="width:110px" shape-rendering="crispEdges"><rect x="1" y="1" width="58" height="38" fill="#e8c890" stroke="#120a2e" stroke-width="2"/><path d="M4 30h20l6-8h10" stroke="#4fa8ff" stroke-width="3" fill="none"/><path d="M10 18l4-7 4 7z M20 16l4-7 4 7z" fill="#c8843a" stroke="#120a2e"/><rect x="40" y="4" width="17" height="20" fill="#fff4b8" stroke="#120a2e"/><path d="M43 12l2-4 2 4z" fill="#c8843a"/><path d="M49 10h6" stroke="#120a2e"/><path d="M43 18h4" stroke="#4fa8ff" stroke-width="2"/><path d="M49 18h6" stroke="#120a2e"/></svg>`;
function planSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M20 20h40v190H24l-8-20 6-30-6-40 6-40z" fill="${C(0)}" stroke="#120a2e" stroke-width="4" ${dash(0)}/>
    <path d="M60 20h45v190H60z" fill="${C(1)}" stroke="#120a2e" stroke-width="4" ${dash(1)}/>
    <path d="M105 20h40l8 30-6 40 6 40-6 40 4 40h-46z" fill="${C(2)}" stroke="#120a2e" stroke-width="4" ${dash(2)}/>
    <path d="M24 170h40l20-30h40l25-20" stroke="#2a6fd6" stroke-width="6" fill="none" opacity=".8"/>
    <path d="M35 90l12-24 12 24z M80 70l12-24 12 24z M118 100l12-24 12 24z" fill="#8a5420" stroke="#120a2e" stroke-width="3"/>`);
}
const camp = (put, ground) => {
  put(ground('#4f8a3a', '#6aa84a'));
  put(`<div class="actor" style="left:0;top:86%;width:100%;height:6%;background:#2a6fd6;box-shadow:inset 0 3px 0 #7ff7ff"></div>`);
  [[62,34],[76,40],[88,32]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:9%">${PIX.tente}</span>`));
};
const CFG = {
  item: 'empreinte', goalPix: 'tente', mots: true, blocs: [],
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); camp(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '24%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        put(`<div class="actor pop" id="planpeau" style="left:40%;top:10%;width:16%;transition:all 1s">${planMini()}</div>`);
        beep(900, 90);
        await talk('s1_b', my);
      },
      async my => {
        const pl = document.getElementById('planpeau'); if (pl) pl.remove();
        put(`<div class="sbub big pop" style="left:40%;top:6%">${UE('ui_i_oups')}</div>`);
        [[8,10],[50,4],[86,12]].forEach(([x,y], i) => { const e = put(`<div class="actor" style="left:44%;top:14%;width:5%;height:9%;background:#e8c890;border:3px solid #120a2e;transition:all 1.2s">`); setTimeout(() => { e.style.left = x + '%'; e.style.top = y + '%'; e.style.transform = `rotate(${(i - 1) * 40}deg)`; }, 80 + i*200); });
        buzz();
        await wait(900, my);
        await talk('s2_a', my);
        [[30,70],[38,74],[46,70],[54,74]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:3.5%">${PIX.empreinte}</span>`); beep(600 + i*80, 60); }, i*350));
        await talk('s2_b', my);
      },
      async my => {
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); camp(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:24%;top:22%;width:14%">`); [[30,70],[38,74],[46,70],[54,74]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:3.5%">${PIX.empreinte}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(5, 4, {start:[0,3], goal:[4,0], goalPix:'tente', path:['U','R','R','U','U','R','R'], grass:true, noProg:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => BL(['U','R','R','U','R','R'])},
            {id:'q1_ob', text:'ui_q1b', pic:() => BL(['U','R','U','R','U','R','R'])},
            {id:'q1_oc', text:'ui_q1c', pic:() => BL(['U','R','R','U','U','R','R'])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('250')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('2500')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('20500')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:0, hints:[null, 'q3_hb', 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('« I\'m happy! »', 'var(--cyan)')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => visage('happy')}, {id:'q3_ob', text:'ui_q3b', pic:() => visage('sad')}, {id:'q3_oc', text:'ui_q3c', pic:() => visage('tired')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:2, hints:['q4_ha', 'q4_hb', null], good:'q4_good',
      before:() => `<div class="row" style="justify-content:center">${planMini()}</div>`,
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => ico('star')}, {id:'q4_ob', text:'ui_q4b', pic:() => horloge(3)}, {id:'q4_oc', text:'ui_q4c', pic:() => ico('tente')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${miniBoard(3, 3, {start:[0,2], goal:[2,0], goalPix:'tente', path:['U','U','R','R'], grass:true, noProg:true})}</div><div class="dp"><b>=</b></div><div class="dp">${['U','U','R','R'].map(d => `<span class="card w">${cardInner(toNode(d))}</span>`).join('')}</div>`,
  hub: {svg: planSvg},
  defis: [
    {type:'missing', pts:3, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[1,1],[3,0]], prog:['U','U',null,'R','U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[2,2],[4,3]], rocks:[[1,1]], prog:['R','R','D','D',null,'D','R','R']},
      {W:6, H:5, start:[5,4], goal:[0,0], items:[[3,2],[1,0]], rocks:[[4,3],[2,1]], prog:['U','U','L','L',null,'U','L','L','L']}]},
    {type:'wrong', pts:2, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[2,1]], rocks:[[1,2]], prog:['R','R','U','L','U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[3,1]], rocks:[[2,2],[4,1]], prog:['R','R','R','D','D','R','R','U']},
      {W:6, H:5, start:[0,4], goal:[5,0], items:[[2,2],[4,1]], rocks:[[1,2],[3,1],[4,3]], prog:['R','R','U','U','U','R','U','U','R']}]},
    {type:'free', pts:2, puzzles:[
      {W:6, H:5, start:[0,4], goal:[5,0], items:[[1,1],[4,3]], rocks:[[2,2],[3,0]], maxp:14},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[2,3],[5,1]], rocks:[[1,2],[3,1],[4,3],[5,3]], maxp:16}]},
  ],
  fin: {W:7, H:5, start:[6,4], goal:[0,0], items:[[4,1],[1,3],[3,3]], rocks:[[2,1],[5,2],[2,3]], maxp:18},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
