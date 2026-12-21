/* KeyQuest 4 CE2 · La grotte de Lascaux
   Programme : Blocs · Parcours — suivre un parcours imposé avec des blocs (points de passage obligatoires).
   Liens : maths (mesurer des longueurs : cm, m), anglais (animals : horse, bison, deer), monde (l'art des grottes).
   Fil rouge CE2 : la Préhistoire. Oko emmène le Professeur dans la grotte de Lascaux ; les points de passage sont les torches à allumer. */
({
  niveau: 'ce2', n: 4, moteur: 'cp',
  titre: "La grotte de Lascaux",
  carte: {
    resume: ["Oko emmène le Professeur dans la grotte de Lascaux, où des artistes peignent des chevaux, des bisons et des cerfs. Dans le noir, il faut suivre un parcours imposé : passer par chaque torche pour l'allumer, puis aller jusqu'au mur peint.",
             "Oko takes the Professor into the Lascaux cave, where artists paint horses, bison and deer. In the dark, you must follow a set route: go through every torch to light it, then go to the painted wall."],
    objectif: "Programmer en blocs un parcours imposé qui passe par des points de passage obligatoires.",
    notions: ["Un parcours imposé : un chemin avec des points de passage obligatoires", "Découper un long trajet en petites étapes (d'un point de passage au suivant)", "Un programme doit passer par tous les points de passage avant l'arrivée", "L'art des grottes : Lascaux, les animaux peints", "Mesurer des longueurs : le mètre et le centimètre"],
    competences: ["Écrire un programme qui passe par des cases imposées", "Découper un trajet en étapes", "Retrouver le bloc qui manque dans un parcours", "Éviter les obstacles sans oublier un point de passage", "Convertir des mètres en centimètres (2 m = 200 cm)", "Nommer des animaux en anglais : horse, bison, deer"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Aujourd'hui, Oko m'emmène dans un endroit secret : une grande grotte, à Lascaux.", "Hello, Kompanions! Today, Oko is taking me to a secret place: a big cave, at Lascaux."],
    s1_b: ["Ici, des artistes peignent sur les murs de la grotte : des chevaux, des bisons, des cerfs. Ce sont les plus belles peintures de la Préhistoire !", "Here, artists paint on the walls of the cave: horses, bison, deer. They are the most beautiful paintings of Prehistory!"],
    s2_a: ["Mais au fond de la grotte, il fait tout noir, et le sol est plein de rochers. Les artistes ne voient plus rien !", "But deep in the cave, it's pitch dark, and the floor is full of rocks. The artists can't see a thing!"],
    s2_b: ["Pour peindre, il faut suivre un parcours imposé : passer par chaque torche pour l'allumer, puis aller jusqu'au mur.", "To paint, we must follow a set route: go through every torch to light it, then go to the wall."],
    s3_a: ["Un parcours imposé, c'est un chemin avec des points de passage obligatoires. Mon programme doit passer par toutes les torches, sans en oublier une.", "A set route is a path with places you must go through. My program must go through every torch, without missing one."],
    s3_b: ["Astuce : va d'abord à la première torche, puis à la suivante, puis au mur. Kompagnon, aide-moi à éclairer la grotte !", "Tip: go to the first torch first, then to the next one, then to the wall. Kompanion, help me light up the cave!"],
    // Les devinettes
    q1_q: ["Il faut passer par les deux torches, puis aller au mur peint. Quel programme suit bien ce parcours imposé ?", "We must go through both torches, then go to the painted wall. Which program follows this set route?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A arrive bien au mur, mais il ne passe pas par la première torche ! Suis-le avec ton doigt.", "Program A does reach the wall, but it doesn't go through the first torch! Follow it with your finger."],
    q1_hc: ["Le programme C allume la première torche, mais il passe à côté de la deuxième ! Regarde bien la fin.", "Program C lights the first torch, but it goes past the second one! Look carefully at the end."],
    q1_good: ["Bravo ! Le programme B passe par la première torche, puis par la deuxième, puis arrive au mur. Parcours respecté !", "Well done! Program B goes through the first torch, then the second one, then reaches the wall. Route followed!"],
    q2_q: ["Sur le mur, le grand cheval peint mesure deux mètres de long. Combien de centimètres est-ce que ça fait ?", "On the wall, the big painted horse is two metres long. How many centimetres is that?"],
    q2_oa: ["Vingt centimètres ?", "Twenty centimetres?"],
    q2_ob: ["Deux cents centimètres ?", "Two hundred centimetres?"],
    q2_oc: ["Deux mille centimètres ?", "Two thousand centimetres?"],
    q2_ha: ["Non ! Vingt centimètres, c'est à peine la longueur de ta main. Un mètre, c'est déjà cent centimètres !", "No! Twenty centimetres is barely as long as your hand. One metre is already a hundred centimetres!"],
    q2_hc: ["Trop ! Un mètre, c'est cent centimètres. Alors deux mètres, c'est deux fois cent.", "Too much! One metre is a hundred centimetres. So two metres is two times a hundred."],
    q2_good: ["Exactement ! Un mètre, c'est cent centimètres. Deux mètres, c'est deux cents centimètres. Un très grand cheval !", "Exactly! One metre is a hundred centimetres. Two metres is two hundred centimetres. A very big horse!"],
    q3_q: ["Oko montre un animal sur le mur et dit : « Look, a bison! » Lequel est le bison ?", "Oko points at an animal on the wall and says: “Look, a bison!” Which one is the bison?"],
    q3_oa: ["Celui-ci ?", "This one?"],
    q3_ob: ["Celui-là ?", "That one?"],
    q3_oc: ["Ou celui-ci ?", "Or this one?"],
    q3_ha: ["Non ! Celui-ci, c'est un cheval. En anglais : « a horse ».", "No! This one is a horse. In English: “a horse”."],
    q3_hc: ["Non ! Celui-ci a de grands bois sur la tête : c'est un cerf. En anglais : « a deer ».", "No! This one has big antlers on its head: it's a deer."],
    q3_good: ["Yes ! Le bison, avec sa grosse bosse. Répète avec moi : a horse, a bison, a deer !", "Yes! The bison, with its big hump. Say it with me: a horse, a bison, a deer!"],
    q4_q: ["Avec quoi les artistes de Lascaux peignaient-ils leurs animaux ?", "What did the Lascaux artists use to paint their animals?"],
    q4_oa: ["Avec des feutres ?", "With felt-tip pens?"],
    q4_ob: ["Avec de la terre colorée et du charbon de bois ?", "With coloured earth and charcoal?"],
    q4_oc: ["Avec de la peinture en tube ?", "With paint from a tube?"],
    q4_ha: ["Non ! Les feutres n'existaient pas il y a si longtemps. Ils utilisaient ce qu'ils trouvaient dans la nature.", "No! Felt-tip pens didn't exist so long ago. They used what they found in nature."],
    q4_hc: ["Non ! Les tubes de peinture sont bien plus récents. Regarde autour de toi dans la grotte : de la terre, du charbon…", "No! Paint tubes are much more recent. Look around you in the cave: earth, charcoal…"],
    q4_good: ["Bravo ! Ils écrasaient de la terre rouge et jaune, l'ocre, et du charbon de bois pour le noir. Avec leurs doigts, des pinceaux, ou en soufflant !", "Well done! They crushed red and yellow earth, called ochre, and charcoal for black. With their fingers, brushes, or by blowing!"],
    // Le mot du jour
    def_1: ["Un parcours imposé, c'est un chemin avec des points de passage obligatoires.", "A set route is a path with places you must go through."],
    def_2: ["Pour l'écrire, je le découpe en étapes : du départ à la première torche, puis à la suivante, et enfin jusqu'à l'arrivée.", "To write it, I cut it into steps: from the start to the first torch, then to the next one, and finally to the end."],
    def_3: ["Répète avec moi : étape par étape, je passe partout, et j'arrive au bout !", "Say it with me: step by step, I go everywhere, and I reach the end!"],
    def_4: ["Allez, allumons les torches de la grotte !", "Come on, let's light the torches in the cave!"],
    // Écran des défis
    hub_done: ["La grande peinture est finie ! Appuie sur le bouton pour aller jusqu'au fond de la grotte.", "The big painting is finished! Press the button to go to the very end of the cave."],
    ok_1: ["Bravo ! Voilà le cheval peint !", "Well done! Here's the painted horse!"],
    ok_2: ["Bravo ! Voilà le bison peint !", "Well done! Here's the painted bison!"],
    ok_3: ["Bravo ! Voilà le cerf peint ! La peinture est finie.", "Well done! Here's the painted deer! The painting is finished."],
    d1_intro: ["Défi numéro un ! Deux torches sont éteintes dans la grotte.", "Challenge number one! Two torches are out in the cave."],
    d1_rule: ["Écris un programme en blocs qui passe par les deux torches, puis arrive au mur peint. Évite les rochers !", "Write a program in blocks that goes through both torches, then reaches the painted wall. Avoid the rocks!"],
    d1_end: ["Bravo ! Tu as suivi tous les parcours !", "Well done! You followed every route!"],
    d2_intro: ["Défi numéro deux ! Ces parcours sont presque écrits, mais un bloc a disparu dans le noir.", "Challenge number two! These routes are nearly written, but a block has disappeared in the dark."],
    d2_rule: ["Suis les blocs avec ton doigt, de torche en torche. Puis choisis le bloc qui manque.", "Follow the blocks with your finger, from torch to torch. Then choose the missing block."],
    d2_end: ["Génial ! Même dans le noir, tu trouves le bon bloc !", "Great! Even in the dark, you find the right block!"],
    d3_intro: ["Dernier défi ! Le fond de la grotte : trois torches, et beaucoup de rochers.", "Last challenge! The back of the cave: three torches, and lots of rocks."],
    d3_rule: ["Découpe le parcours en étapes : la première torche, la deuxième, la troisième, puis le mur.", "Cut the route into steps: the first torch, the second, the third, then the wall."],
    d3_end: ["Bravo ! Tu es un vrai guide de la grotte !", "Well done! You're a real cave guide!"],
    p_next: ["Encore un ! Passe par toutes les torches, puis va au mur.", "Another one! Go through all the torches, then go to the wall."],
    p_win: ["Pile poil ! Toutes les torches sont allumées !", "Spot on! All the torches are lit!"],
    p_rock: ["Aïe ! Un rocher dans le noir ! Change tes blocs pour le contourner.", "Ouch! A rock in the dark! Change your blocks to go around it."],
    p_out: ["Oups ! J'ai foncé dans la paroi de la grotte. Change tes blocs, et réessaie !", "Oops! I bumped into the cave wall. Change your blocks, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé au mur peint. Regarde où je suis, et change tes blocs !", "Oops! I didn't reach the painted wall. Look where I am, and change your blocks!"],
    p_forgot: ["Je suis au mur, mais une torche est restée éteinte ! Le parcours doit passer par toutes les torches.", "I'm at the wall, but one torch is still out! The route must go through every torch."],
    m_next: ["Encore un ! Quel bloc manque dans ce parcours ?", "Another one! Which block is missing from this route?"],
    m_win: ["Pile poil ! Le parcours est complet !", "Spot on! The route is complete!"],
    m_miss: ["Ce n'est pas le bon bloc : je ne suis pas le parcours. Essaie un autre bloc !", "That's not the right block: I'm not following the route. Try another block!"],
    // Défi final
    t_1: ["Tout au fond de la grotte, il y a la plus grande salle. Pour l'éclairer, il faut allumer trois torches, puis aller jusqu'au mur.", "At the very back of the cave, there's the biggest room. To light it up, we must light three torches, then go to the wall."],
    t_code: ["Écris tout le parcours en blocs, torche après torche. Attention aux rochers ! Puis appuie sur le bouton Go.", "Write the whole route in blocks, torch after torch. Watch out for the rocks! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Change ton programme pour le contourner.", "Ouch! A rock! Change your program to go around it."],
    t_out: ["Oups ! J'ai foncé dans la paroi. Change ton programme !", "Oops! I bumped into the wall of the cave. Change your program!"],
    t_miss: ["Je ne suis pas arrivé au mur. Regarde où je suis, et change ton programme !", "I didn't reach the wall. Look where I am, and change your program!"],
    t_forgot: ["Je suis au mur, mais une torche est éteinte ! Passe par les trois.", "I'm at the wall, but one torch is out! Go through all three."],
    t_win: ["Pile poil ! La grande salle est toute éclairée !", "Spot on! The big room is all lit up!"],
    t_final: ["Regardez ces chevaux, ces bisons et ces cerfs ! Grâce à toi, les artistes peuvent peindre. Et dans des milliers d'années, des enfants viendront les admirer. Merci, Kompagnon !", "Look at these horses, bison and deer! Thanks to you, the artists can paint. And thousands of years from now, children will come to admire them. Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais programmer un parcours imposé, étape par étape !", "Well done, Kompanion! You can program a set route, step by step!"],
    // Écrans
    ui_title: ["La grotte\nde Lascaux", "The Lascaux\ncave"],
    ui_helpprof: ["Éclairer la grotte", "Light up the cave"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["L'ART DES GROTTES (4/4)", "CAVE ART (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["20 cm", "20 cm"],
    ui_q2b: ["200 cm", "200 cm"],
    ui_q2c: ["2 000 cm", "2,000 cm"],
    ui_q3a: ["Animal A", "Animal A"],
    ui_q3b: ["Animal B", "Animal B"],
    ui_q3c: ["Animal C", "Animal C"],
    ui_q4a: ["Des feutres", "Felt-tip pens"],
    ui_q4b: ["Terre et charbon", "Earth and charcoal"],
    ui_q4c: ["Peinture en tube", "Paint tubes"],
    ui_algo_w: ["PARCOURS", "ROUTE"],
    ui_algo_d: ["Un **parcours imposé**, c'est un chemin avec des **points de passage** obligatoires. Je l'écris **étape par étape**.", "A **set route** is a path with **places you must go through**. I write it **step by step**."],
    ui_algo_btn: ["Allumer les torches", "Light the torches"],
    ui_hub_h: ["LE MUR PEINT", "THE PAINTED WALL"],
    ui_hub_note: ["Chaque défi réussi fait apparaître un animal sur le mur.", "Each challenge won makes an animal appear on the wall."],
    ui_lv1: ["Cheval", "Horse"],
    ui_lv2: ["Bison", "Bison"],
    ui_lv3: ["Cerf", "Deer"],
    ui_d1_t: ["Défi 1 · Deux torches", "Challenge 1 · Two torches"],
    ui_d1_s: ["Un parcours imposé", "A set route"],
    ui_d2_t: ["Défi 2 · Le bloc dans le noir", "Challenge 2 · The block in the dark"],
    ui_d2_s: ["Retrouver le bloc qui manque", "Find the missing block"],
    ui_d3_t: ["Défi 3 · Le fond de la grotte", "Challenge 3 · The back of the cave"],
    ui_d3_s: ["Trois torches, étape par étape", "Three torches, step by step"],
    ui_done_btn: ["La grande salle", "The big room"],
    ui_d1_h: ["DÉFI 1 · DEUX TORCHES", "CHALLENGE 1 · TWO TORCHES"],
    ui_d2_h: ["DÉFI 2 · LE BLOC DANS LE NOIR", "CHALLENGE 2 · THE BLOCK IN THE DARK"],
    ui_d3_h: ["DÉFI 3 · LE FOND DE LA GROTTE", "CHALLENGE 3 · THE BACK OF THE CAVE"],
    ui_s4_h: ["LA GRANDE SALLE", "THE BIG ROOM"],
    ui_b_q1: ["Devinette : le parcours imposé", "Riddle: the set route"],
    ui_b_q2: ["Maths : 2 m = 200 cm", "Maths: 2 m = 200 cm"],
    ui_b_q3: ["Anglais : a bison", "English: a bison"],
    ui_b_q4: ["Art : terre et charbon", "Art: earth and charcoal"],
    ui_b_d1: ["Défi 1 : deux torches", "Challenge 1: two torches"],
    ui_b_d2: ["Défi 2 : le bloc dans le noir", "Challenge 2: the block in the dark"],
    ui_b_d3: ["Défi 3 : le fond de la grotte", "Challenge 3: the back of the cave"],
    ui_b_trip: ["La grande salle", "The big room"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
PIX.torche = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 8h2v7H7z" fill="#8a5420" stroke="#120a2e" stroke-width=".8"/><path d="M6 7h4v2H6z" fill="#5a3a1a"/><path d="M8 1l3 3v2l-1 1H6L5 6V4z" fill="#ff9a3c" stroke="#120a2e" stroke-width=".8"/><path d="M8 3l1 2-1 1-1-1z" fill="#ffd23f"/></svg>`;
PIX.paroi = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 15V4l3-3h8l3 3v11z" fill="#d9b88a" stroke="#120a2e" stroke-width="1"/><path d="M4 8h6v3H4zM10 7h2v2h-2zM4 11h1v2H4zM9 11h1v2H9z" fill="#8f3520"/><rect x="11" y="6" width="1" height="1" fill="#120a2e"/></svg>`;
/* les animaux des grottes (pixel, couleurs d'ocre) */
const BETE = {
  cheval: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 6h8v5H3zM11 4h2v1h1v3h-2v1h-1zM12 2h1v2h-1zM3 11h1v4H3zM10 11h1v4h-1zM2 6h1v4H2z" fill="#a8582a" stroke="#120a2e" stroke-width=".6"/><path d="M10 3h1v4h-1z" fill="#3a1a0a"/></svg>`,
  bison: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 7h8v5H4zM5 4h5v3H5zM12 7h2v4h-2zM4 12h1v3H4zM10 12h1v3h-1z" fill="#3a2414" stroke="#120a2e" stroke-width=".6"/><path d="M13 6h1v1h-1zM14 7h1v1h-1z" fill="#fff4d6"/><path d="M6 9h4v2H6z" fill="#8f3520"/></svg>`,
  cerf: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 8h7v4H3zM10 6h2v3h-2zM11 5h2v2h-2zM3 12h1v3H3zM9 12h1v3H9z" fill="#c8843a" stroke="#120a2e" stroke-width=".6"/><path d="M11 1v4M13 1v4M10 2h2M12 2h2" stroke="#5a3a1a" stroke-width="1"/></svg>`,
};
const bete = (k, w=64) => `<span style="width:${w}px;display:block">${BETE[k]}</span>`;
function murSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  const zone = (i, x, y, k) => `<rect x="${x}" y="${y}" width="60" height="56" fill="${C0(i)}" opacity="${done > i ? 0 : .35}"/>${done > i ? `<g transform="translate(${x},${y - 2}) scale(3.75)">${BETE[k].replace(/<\/?svg[^>]*>/g, '')}</g>` : ''}<rect x="${x}" y="${y}" width="60" height="56" fill="none" stroke="#120a2e" stroke-width="3" ${dash(i)}/>`;
  let C0;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => { C0 = C; return `
    <path d="M6 230V40l30-30h100l24 30v190z" fill="#d9b88a" stroke="#120a2e" stroke-width="4"/>
    <path d="M20 200h30M90 210h40M30 30h20" stroke="#b89060" stroke-width="4"/>
    ${zone(0, 20, 30, 'cheval')}${zone(1, 86, 80, 'bison')}${zone(2, 26, 140, 'cerf')}`; });
}
const grotte = (put, ground) => {
  put(ground('#4a3424', '#6a4a30'));
  put(`<div class="actor" style="left:0;top:0;width:100%;height:16%;background:#2a1a10;border-bottom:4px solid #120a2e"></div>`);
  put(`<span class="actor" style="left:80%;top:30%;width:14%">${PIX.paroi}</span>`);
};
const CFG = {
  item: 'torche', goalPix: 'paroi', mots: true, blocs: [],
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#4f8a3a', '#6aa84a'));
        put(`<div class="actor" style="left:60%;top:20%;width:34%;height:50%;background:#7a6a5a;border:4px solid #120a2e;border-radius:40% 40% 0 0"></div>`);
        put(`<div class="actor" style="left:70%;top:42%;width:14%;height:28%;background:#120a2e;border-radius:50% 50% 0 0"></div>`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '30%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        clear('sky night'); grotte(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:20%;top:22%;width:14%">`);
        ['cheval','bison','cerf'].forEach((k, i) => setTimeout(() => { put(`<span class="actor pop" style="left:${40 + i*14}%;top:${18 + (i % 2)*8}%;width:9%">${BETE[k]}</span>`); beep(600 + i*150, 80); }, i*500));
        await talk('s1_b', my);
      },
      async my => {
        clear('sky night'); grotte(put, ground);
        put(`<div class="actor" style="left:0;top:0;width:100%;height:100%;background:#000;opacity:.55"></div>`);
        put(`<img class="actor shake" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:20%;top:22%;width:14%">`);
        put(`<div class="sbub big pop" style="left:42%;top:10%">${UE('ui_i_oups')}</div>`); buzz();
        await talk('s2_a', my);
        [[36,66],[52,58],[66,68]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:5%">${PIX.torche}</span>`); beep(900 + i*120, 70); }, i*450));
        await talk('s2_b', my);
      },
      async my => {
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky night'); grotte(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:20%;top:22%;width:14%">`); [[36,66],[52,58],[66,68]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:5%">${PIX.torche}</span>`)); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(5, 3, {start:[0,2], goal:[4,0], goalPix:'paroi', items:[[1,1],[3,0]], item:'torche', grass:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => BL(['U','U','R','R','R','R'])},
            {id:'q1_ob', text:'ui_q1b', pic:() => BL(['R','U','R','U','R','R'])},
            {id:'q1_oc', text:'ui_q1c', pic:() => BL(['R','U','R','R','R','U'])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;align-items:center;gap:10px">${bete('cheval', 90)}${big('2 m')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('20')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('200')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('2000')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:1, hints:['q3_ha', null, 'q3_hc'], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('« Look, a bison! »', 'var(--cyan)')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => bete('cheval')}, {id:'q3_ob', text:'ui_q3b', pic:() => bete('bison')}, {id:'q3_oc', text:'ui_q3c', pic:() => bete('cerf')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:1, hints:['q4_ha', null, 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="width:56px"><path d="M3 13l8-8 2 2-8 8H3z" fill="#4fa8ff" stroke="#120a2e" stroke-width="1"/><path d="M11 5l2-2 2 2-2 2z" fill="#2a6fd6" stroke="#120a2e" stroke-width="1"/><path d="M3 13l-1 2 2-1z" fill="#120a2e"/></svg>`}, {id:'q4_ob', text:'ui_q4b', pic:() => `<span style="display:flex;gap:6px"><span style="width:28px;height:28px;background:#b4472a;border:3px solid #120a2e"></span><span style="width:28px;height:28px;background:#e0a030;border:3px solid #120a2e"></span><span style="width:28px;height:28px;background:#1a1a1a;border:3px solid #120a2e"></span></span>`}, {id:'q4_oc', text:'ui_q4c', pic:() => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="width:56px"><path d="M3 4h8l3 2v4l-3 2H3z" fill="#d8d0f0" stroke="#120a2e" stroke-width="1"/><path d="M14 7h1v2h-1z" fill="#120a2e"/><path d="M4 6h6v4H4z" fill="#ff5a8a"/></svg>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'paroi', items:[[1,2],[2,0]], item:'torche', path:['R','U','U','R','R'], grass:true, noProg:true})}</div><div class="dp"><b>=</b></div><div class="dp">${BL(['R','U','U','R','R'])}</div>`,
  hub: {svg: murSvg},
  defis: [
    {type:'free', pts:3, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[0,1],[3,2]], rocks:[[1,2],[2,0]], maxp:12},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[4,0],[4,3]], rocks:[[2,1],[3,2]], maxp:12},
      {W:6, H:5, start:[0,4], goal:[5,0], items:[[2,4],[2,0]], rocks:[[1,2],[3,1],[4,3]], maxp:14}]},
    {type:'missing', pts:2, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[2,3],[2,0]], rocks:[[1,1],[3,1]], prog:['R','R','U',null,'U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[3,0],[3,3]], rocks:[[1,1],[4,1],[2,2]], prog:['R','R','R','D',null,'D','R','R']},
      {W:7, H:5, start:[6,4], goal:[0,0], items:[[4,2],[1,3]], rocks:[[5,3],[3,3],[2,1],[0,2]], prog:['L','L','U','U','L','L',null,'L','U','U','U','L']}]},
    {type:'free', pts:2, puzzles:[
      {W:7, H:5, start:[0,4], goal:[6,0], items:[[1,1],[4,4],[5,1]], rocks:[[2,2],[3,0],[4,2],[1,3]], maxp:18},
      {W:7, H:6, start:[0,0], goal:[6,5], items:[[3,1],[1,4],[5,3]], rocks:[[2,0],[2,2],[4,2],[3,4],[5,5]], maxp:20}]},
  ],
  fin: {W:8, H:5, start:[0,4], goal:[7,0], items:[[2,1],[5,3],[6,0]], rocks:[[1,2],[3,1],[4,3],[6,2],[2,4]], maxp:20},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
