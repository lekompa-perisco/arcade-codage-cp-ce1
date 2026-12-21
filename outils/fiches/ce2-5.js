/* KeyQuest 5 CE2 · Répète pour gagner du temps
   Programme : Boucles — la boucle « répète N fois » en blocs ; raccourcir un programme avec une boucle.
   Liens : maths (révision des tables de multiplication), anglais (What's the time, Mr Wolf?), monde (le Néolithique : les premiers villages).
   Fil rouge CE2 : la machine du Professeur avance de quelques milliers d'années : la famille d'Oko construit un village. */
({
  niveau: 'ce2', n: 5, moteur: 'cp',
  titre: "Répète pour gagner du temps",
  carte: {
    resume: ["La machine du Professeur avance de quelques milliers d'années : la famille d'Oko construit le premier village ! Les chemins sont très longs. Découvre la boucle « répéter » : avec elle, tu écris de longs trajets avec très peu de blocs.",
             "The Professor's machine jumps a few thousand years ahead: Oko's family is building the first village! The paths are very long. Discover the “repeat” loop: with it, you write long paths with very few blocks."],
    objectif: "Raccourcir un programme en blocs avec la boucle « répéter N fois » (jusqu'à 9 tours).",
    notions: ["Une boucle répète des blocs plusieurs fois", "Répéter 6 fois « aller à droite » = 6 blocs « aller à droite »", "Une boucle se compte : 1 bloc « répéter » + les blocs qu'elle contient", "Le Néolithique : les premiers villages", "Les tables de multiplication"],
    competences: ["Repérer des blocs qui se répètent dans un trajet", "Remplacer une suite de blocs identiques par une boucle", "Choisir le bon nombre de tours", "Écrire un trajet avec moins de blocs grâce aux boucles", "Calculer avec les tables (6 × 4)", "Dire l'heure en anglais : « It's three o'clock »"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Aujourd'hui, ma machine à remonter le temps avance de quelques milliers d'années. Regardez : la famille d'Oko ne part plus chasser au loin. Elle s'installe !", "Hello, Kompanions! Today, my time machine jumps a few thousand years ahead. Look: Oko's family doesn't go far away to hunt any more. They're settling down!"],
    s1_b: ["C'est le Néolithique. On construit des maisons en bois et en terre, les unes à côté des autres. C'est le premier village !", "It's the Neolithic. People build houses of wood and earth, side by side. It's the first village!"],
    s2_a: ["Mais pour construire, il faut porter les poteaux depuis la forêt. Et les chemins sont très, très longs ! Regardez mon programme : aller à droite, aller à droite, aller à droite…", "But to build, we must carry the posts from the forest. And the paths are very, very long! Look at my program: go right, go right, go right…"],
    s2_b: ["Je n'ai plus de place pour écrire tous ces blocs ! Il me faut une idée pour gagner du temps.", "I've run out of space to write all these blocks! I need an idea to save time."],
    s3_a: ["Voici un bloc magique : la boucle « répéter ». Répéter six fois « aller à droite », c'est comme six blocs « aller à droite ». Deux blocs au lieu de six !", "Here's a magic block: the “repeat” loop. Repeat six times “go right” is like six “go right” blocks. Two blocks instead of six!"],
    s3_b: ["Kompagnon, aide-moi à écrire les chemins du village avec des boucles, et à construire la première maison !", "Kompanion, help me write the village paths with loops, and build the first house!"],
    // Les devinettes
    q1_q: ["Pour aller jusqu'à la maison, il faut avancer six fois à droite. Quel programme fait ce trajet avec le moins de blocs ?", "To get to the house, we must go right six times. Which program makes this path with the fewest blocks?"],
    q1_oa: ["Le programme A ?", "Program A?"],
    q1_ob: ["Le programme B ?", "Program B?"],
    q1_oc: ["Le programme C ?", "Program C?"],
    q1_ha: ["Le programme A arrive bien à la maison, mais il a six blocs ! Il y a plus court.", "Program A does reach the house, but it has six blocks! There's a shorter one."],
    q1_hc: ["Attention ! Le programme C ne fait que trois tours : je m'arrête au milieu du chemin.", "Careful! Program C only does three turns: I stop halfway."],
    q1_good: ["Bravo ! Répéter six fois « aller à droite » : seulement deux blocs pour avancer de six cases !", "Well done! Repeat six times “go right”: only two blocks to move six squares!"],
    q2_q: ["Chaque maison du village a six poteaux. Il y a quatre maisons. Combien faut-il de poteaux en tout ?", "Each house in the village has six posts. There are four houses. How many posts do we need altogether?"],
    q2_oa: ["Dix poteaux ?", "Ten posts?"],
    q2_ob: ["Vingt-quatre poteaux ?", "Twenty-four posts?"],
    q2_oc: ["Quarante-six poteaux ?", "Forty-six posts?"],
    q2_ha: ["Non ! Six plus quatre, ça fait dix. Mais il y a quatre fois six poteaux : quatre maisons de six poteaux.", "No! Six plus four makes ten. But there are four times six posts: four houses with six posts each."],
    q2_hc: ["Non ! Il ne faut pas coller les chiffres. Compte six, douze, dix-huit… pour quatre maisons.", "No! Don't just put the digits together. Count six, twelve, eighteen… for four houses."],
    q2_good: ["Bravo ! Quatre fois six, vingt-quatre. Six, douze, dix-huit, vingt-quatre : c'est comme une boucle de quatre tours !", "Well done! Four times six, twenty-four. Six, twelve, eighteen, twenty-four: it's like a loop with four turns!"],
    q3_q: ["Au village, les enfants jouent à « What's the time, Mr Wolf? ». Le loup répond : « It's three o'clock! » Quelle horloge montre cette heure ?", "In the village, the children play “What's the time, Mr Wolf?”. The wolf answers: “It's three o'clock!” Which clock shows this time?"],
    q3_oa: ["Celle-ci ?", "This one?"],
    q3_ob: ["Celle-là ?", "That one?"],
    q3_oc: ["Ou celle-ci ?", "Or this one?"],
    q3_ha: ["Non ! Cette horloge montre huit heures : « eight o'clock ».", "No! This clock shows “eight o'clock”."],
    q3_hb: ["Non ! Cette horloge montre midi : « twelve o'clock ».", "No! This clock shows “twelve o'clock”."],
    q3_good: ["Yes ! « Three o'clock », c'est trois heures. Répète avec moi : What's the time, Mr Wolf ? It's three o'clock !", "Yes! The little hand points to three. Say it with me: What's the time, Mr Wolf? It's three o'clock!"],
    q4_q: ["Au Néolithique, la famille d'Oko s'installe pour de bon. Qu'est-ce qu'elle construit ?", "In the Neolithic, Oko's family settles down for good. What do they build?"],
    q4_oa: ["Des tentes, qu'on démonte à chaque saison ?", "Tents, taken down every season?"],
    q4_ob: ["Des maisons, les unes à côté des autres, en village ?", "Houses, side by side, in a village?"],
    q4_oc: ["Un château fort, avec des tours ?", "A castle, with towers?"],
    q4_ha: ["Avant, oui ! Mais maintenant, la famille d'Oko ne bouge plus. Elle construit pour rester.", "Before, yes! But now, Oko's family doesn't move any more. They build to stay."],
    q4_hc: ["Ha ha ! Les châteaux forts, ce sera bien plus tard, au Moyen Âge !", "Ha ha! Castles will come much later, in the Middle Ages!"],
    q4_good: ["Bravo ! Au Néolithique, on construit des maisons en bois et en terre, les unes à côté des autres : ce sont les premiers villages.", "Well done! In the Neolithic, people build houses of wood and earth, side by side: these are the first villages."],
    // Le mot du jour
    def_1: ["Une boucle, c'est un bloc qui répète d'autres blocs plusieurs fois.", "A loop is a block that repeats other blocks several times."],
    def_2: ["Au lieu d'écrire six fois « aller à droite », j'écris : répéter six fois, « aller à droite ». Deux blocs au lieu de six !", "Instead of writing “go right” six times, I write: repeat six times, “go right”. Two blocks instead of six!"],
    def_3: ["Pour faire une boucle, appuie sur Répète, mets les blocs dedans, puis appuie sur Fin de boucle. Touche le nombre pour changer le nombre de tours.", "To make a loop, press Repeat, put the blocks inside, then press End loop. Tap the number to change the number of turns."],
    def_4: ["Répète avec moi : une boucle, ça répète, et ça fait gagner du temps ! Allez, au travail !", "Say it with me: a loop repeats, and it saves time! Come on, let's get to work!"],
    // Écran des défis
    hub_done: ["La maison est construite ! Appuie sur le bouton pour faire le tour du village.", "The house is built! Press the button to go round the village."],
    ok_1: ["Bravo ! Les poteaux sont plantés !", "Well done! The posts are up!"],
    ok_2: ["Bravo ! Les murs sont montés !", "Well done! The walls are up!"],
    ok_3: ["Bravo ! Le toit est posé ! La maison est finie.", "Well done! The roof is on! The house is finished."],
    d1_intro: ["Défi numéro un ! Les chemins du village sont très longs, et tu as très peu de blocs.", "Challenge number one! The village paths are very long, and you have very few blocks."],
    d1_rule: ["Regarde le compteur de blocs : il faut une boucle ! Appuie sur Répète, mets un bloc dedans, appuie sur Fin de boucle, et choisis le nombre de tours.", "Look at the block counter: you need a loop! Press Repeat, put a block inside, press End loop, and choose the number of turns."],
    d1_end: ["Bravo ! Avec la boucle, tu vas très loin avec très peu de blocs !", "Well done! With the loop, you go very far with very few blocks!"],
    d2_intro: ["Défi numéro deux ! Ces programmes ont des boucles, mais un bloc est tombé.", "Challenge number two! These programs have loops, but a block has fallen out."],
    d2_rule: ["Compte les tours de chaque boucle avec ton doigt, case par case. Puis choisis le bloc qui manque.", "Count the turns of each loop with your finger, square by square. Then choose the missing block."],
    d2_end: ["Génial ! Tu sais lire un programme avec des boucles !", "Great! You can read a program with loops!"],
    d3_intro: ["Dernier défi ! Il faut aussi passer par les poteaux, et tu as toujours très peu de blocs.", "Last challenge! You must also go through the posts, and you still have very few blocks."],
    d3_rule: ["Utilise une boucle pour chaque longue ligne droite. Passe par les poteaux, et arrive à la maison !", "Use a loop for each long straight line. Go through the posts, and get to the house!"],
    d3_end: ["Bravo ! Tu es un vrai bâtisseur programmeur !", "Well done! You're a real builder programmer!"],
    p_next: ["Encore un ! Pense à la boucle.", "Another one! Remember the loop."],
    p_win: ["Pile poil ! La boucle m'a fait gagner du temps !", "Spot on! The loop saved me time!"],
    p_rock: ["Aïe ! Un rocher ! Change tes blocs, ou le nombre de tours de ta boucle.", "Ouch! A rock! Change your blocks, or the number of turns in your loop."],
    p_out: ["Oups ! Je suis sorti du village. Ta boucle a peut-être trop de tours !", "Oops! I went out of the village. Maybe your loop has too many turns!"],
    p_miss: ["Oups ! Je ne suis pas arrivé à la maison. Compte les cases, et vérifie le nombre de tours !", "Oops! I didn't reach the house. Count the squares, and check the number of turns!"],
    p_forgot: ["Je suis à la maison, mais j'ai oublié un poteau en chemin !", "I'm at the house, but I forgot a post on the way!"],
    m_next: ["Encore un ! Quel bloc manque ?", "Another one! Which block is missing?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas le bon bloc. Compte bien les tours de la boucle, et essaie un autre bloc !", "That's not the right block. Count the loop's turns carefully, and try another block!"],
    // Défi final
    t_1: ["Pour finir, faisons le tour du village : il faut passer par deux poteaux, puis aller jusqu'à la grande maison.", "To finish, let's go round the village: we must go through two posts, then go to the big house."],
    t_code: ["Tu n'as pas assez de blocs pour tout écrire : utilise des boucles ! Puis appuie sur le bouton Go.", "You don't have enough blocks to write everything: use loops! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Change ton programme.", "Ouch! A rock! Change your program."],
    t_out: ["Oups ! Je suis sorti du village. Vérifie le nombre de tours de tes boucles !", "Oops! I went out of the village. Check the number of turns in your loops!"],
    t_miss: ["Je ne suis pas arrivé à la maison. Compte les cases, et change tes boucles !", "I didn't reach the house. Count the squares, and change your loops!"],
    t_forgot: ["Je suis à la maison, mais il manque un poteau ! Passe par les deux.", "I'm at the house, but a post is missing! Go through both."],
    t_win: ["Pile poil ! Le tour du village est fini !", "Spot on! We've been all round the village!"],
    t_final: ["Le premier village est construit ! La famille d'Oko a une vraie maison. Et toi, tu sais gagner du temps avec les boucles. Merci, Kompagnon !", "The first village is built! Oko's family has a real house. And you know how to save time with loops. Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais utiliser la boucle « répéter » pour écrire de longs trajets avec très peu de blocs !", "Well done, Kompanion! You can use the “repeat” loop to write long paths with very few blocks!"],
    // Écrans
    ui_title: ["Répète pour\ngagner du temps", "Repeat to\nsave time"],
    ui_helpprof: ["Construire le village", "Build the village"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["L'HISTOIRE (4/4)", "HISTORY (4/4)"],
    ui_q1a: ["Programme A", "Program A"],
    ui_q1b: ["Programme B", "Program B"],
    ui_q1c: ["Programme C", "Program C"],
    ui_q2a: ["10", "10"],
    ui_q2b: ["24", "24"],
    ui_q2c: ["46", "46"],
    ui_q3a: ["Horloge A", "Clock A"],
    ui_q3b: ["Horloge B", "Clock B"],
    ui_q3c: ["Horloge C", "Clock C"],
    ui_q4a: ["Des tentes", "Tents"],
    ui_q4b: ["Un village", "A village"],
    ui_q4c: ["Un château fort", "A castle"],
    ui_algo_w: ["BOUCLE", "LOOP"],
    ui_algo_d: ["Une **boucle** **répète** des blocs plusieurs fois. **Répéter ×6** « aller à droite » : **6 pas** avec seulement **2 blocs** !", "A **loop** **repeats** blocks several times. **Repeat ×6** “go right”: **6 steps** with only **2 blocks**!"],
    ui_algo_btn: ["Construire avec des boucles", "Build with loops"],
    ui_hub_h: ["LA MAISON", "THE HOUSE"],
    ui_hub_note: ["Chaque défi réussi construit un morceau de la maison.", "Each challenge won builds a piece of the house."],
    ui_lv1: ["Poteaux", "Posts"],
    ui_lv2: ["Murs", "Walls"],
    ui_lv3: ["Toit", "Roof"],
    ui_d1_t: ["Défi 1 · Les longs chemins", "Challenge 1 · The long paths"],
    ui_d1_s: ["Avancer loin avec une boucle", "Go far with a loop"],
    ui_d2_t: ["Défi 2 · Le bloc tombé", "Challenge 2 · The fallen block"],
    ui_d2_s: ["Lire un programme avec des boucles", "Read a program with loops"],
    ui_d3_t: ["Défi 3 · Les poteaux", "Challenge 3 · The posts"],
    ui_d3_s: ["Des boucles et des poteaux", "Loops and posts"],
    ui_done_btn: ["Le tour du village", "Round the village"],
    ui_d1_h: ["DÉFI 1 · LES LONGS CHEMINS", "CHALLENGE 1 · THE LONG PATHS"],
    ui_d2_h: ["DÉFI 2 · LE BLOC TOMBÉ", "CHALLENGE 2 · THE FALLEN BLOCK"],
    ui_d3_h: ["DÉFI 3 · LES POTEAUX", "CHALLENGE 3 · THE POSTS"],
    ui_s4_h: ["LE TOUR DU VILLAGE", "ROUND THE VILLAGE"],
    ui_b_q1: ["Devinette : la boucle la plus courte", "Riddle: the shortest loop"],
    ui_b_q2: ["Maths : 4 × 6 = 24", "Maths: 4 × 6 = 24"],
    ui_b_q3: ["Anglais : three o'clock", "English: three o'clock"],
    ui_b_q4: ["Histoire : le premier village", "History: the first village"],
    ui_b_d1: ["Défi 1 : les longs chemins", "Challenge 1: the long paths"],
    ui_b_d2: ["Défi 2 : le bloc tombé", "Challenge 2: the fallen block"],
    ui_b_d3: ["Défi 3 : les poteaux", "Challenge 3: the posts"],
    ui_b_trip: ["Le tour du village", "Round the village"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
PIX.poteau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 2h4v13H6z" fill="#a8743a" stroke="#120a2e" stroke-width="1"/><path d="M7 4h1v3H7zM8 9h1v3H8z" fill="#6a4a2a"/><path d="M6 2l2-1 2 1" fill="#d9a868" stroke="#120a2e" stroke-width=".6"/></svg>`;
PIX.hutte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 8l7-6 7 6z" fill="#e0c060" stroke="#120a2e" stroke-width="1"/><path d="M3 8h10v7H3z" fill="#c8a070" stroke="#120a2e" stroke-width="1"/><path d="M7 11h2v4H7z" fill="#120a2e"/><path d="M4 9h1v5H4zM11 9h1v5h-1z" fill="#8a5420"/></svg>`;
const horloge = h => { const a = (h % 12) * 30 * Math.PI / 180; return `<svg viewBox="0 0 40 40" aria-hidden="true" style="width:64px"><circle cx="20" cy="20" r="17" fill="#fff4b8" stroke="#120a2e" stroke-width="3"/><path d="M20 20V7" stroke="#120a2e" stroke-width="2"/><path d="M20 20L${(20 + 9*Math.sin(a)).toFixed(1)} ${(20 - 9*Math.cos(a)).toFixed(1)}" stroke="#120a2e" stroke-width="3.5"/></svg>`; };
function maisonSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M10 220h150" stroke="#4f8a3a" stroke-width="8"/>
    <path d="M30 120h110v96H30z" fill="${C(1)}" stroke="#120a2e" stroke-width="4" ${dash(1)}/>
    <path d="M72 160h26v56H72z" fill="#120a2e"/>
    ${[30, 62, 104, 136].map(x => `<rect x="${x - 4}" y="110" width="12" height="108" fill="${C(0)}" stroke="#120a2e" stroke-width="3" ${dash(0)}/>`).join('')}
    <path d="M10 124L85 40l75 84z" fill="${C(2)}" stroke="#120a2e" stroke-width="4" ${dash(2)}/>
    <path d="M40 104h90M58 84h54" stroke="#120a2e" stroke-width="2" opacity=".4"/>`);
}
const village = (put, ground) => {
  put(ground('#5a8a3a', '#7aaa4a'));
  [[56,34],[70,30],[84,36]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:11%">${PIX.hutte}</span>`));
};
const CFG = {
  item: 'poteau', goalPix: 'hutte', mots: true, blocs: ['loop'], repMax: 9,
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); put(ground('#5a8a3a', '#7aaa4a'));
        put(`<img class="actor" src="${A.fusee}" alt="La machine à remonter le temps" style="left:4%;top:44%;width:7%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '22%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        await talk('s1_a', my);
        [[56,34],[70,30],[84,36]].forEach(([x,y], i) => setTimeout(() => { put(`<span class="actor pop" style="left:${x}%;top:${y}%;width:11%">${PIX.hutte}</span>`); beep(600 + i*150, 80); }, i*500));
        await talk('s1_b', my);
      },
      async my => {
        clear('sky'); village(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:24%;top:6%;width:70%">${BL(['R','R','R','R','R','R','R','R','R','R'])}</div>`);
        await talk('s2_a', my);
        put(`<div class="sbub big pop" style="left:44%;top:36%">${UE('ui_i_oups')}</div>`); buzz();
        await talk('s2_b', my);
      },
      async my => {
        clear('sky'); village(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:30%;top:8%">${BL([{rep:6, body:['R']}])}</div>`); jingle();
        await talk('s3_a', my); await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); village(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center">${miniBoard(7, 1, {start:[0,0], goal:[6,0], goalPix:'hutte', path:['R','R','R','R','R','R'], grass:true, noProg:true})}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => BL(['R','R','R','R','R','R'])},
            {id:'q1_ob', text:'ui_q1b', pic:() => BL([{rep:6, body:['R']}])},
            {id:'q1_oc', text:'ui_q1c', pic:() => BL([{rep:3, body:['R']}])}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center;gap:12px">${[0,1,2,3].map(() => `<span style="display:flex;flex-direction:column;align-items:center"><span style="width:40px">${PIX.hutte}</span><span style="display:flex">${[0,1,2,3,4,5].map(() => `<span style="width:8px">${PIX.poteau}</span>`).join('')}</span></span>`).join('')}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('10')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('24')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('46')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:2, hints:['q3_ha', 'q3_hb', null], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('« It\'s three o\'clock! »', 'var(--cyan)')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => horloge(8)}, {id:'q3_ob', text:'ui_q3b', pic:() => horloge(12)}, {id:'q3_oc', text:'ui_q3c', pic:() => horloge(3)}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:1, hints:['q4_ha', null, 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => `<span style="width:56px;display:block"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 2l7 13H1z" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><path d="M8 8l3 7H5z" fill="#120a2e"/></svg></span>`},
            {id:'q4_ob', text:'ui_q4b', pic:() => `<span style="display:flex;gap:2px">${ico('hutte', 34)}${ico('hutte', 34)}${ico('hutte', 34)}</span>`},
            {id:'q4_oc', text:'ui_q4c', pic:() => `<span style="width:56px;display:block"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 5h3v2h2V5h4v2h2V5h3v10H1z" fill="#8f9bc4" stroke="#120a2e" stroke-width="1"/><path d="M6 10h4v5H6z" fill="#120a2e"/></svg></span>`}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${BL(['R','R','R','R','R','R'])}</div><div class="dp"><b>=</b></div><div class="dp">${BL([{rep:6, body:['R']}])}</div>`,
  hub: {svg: maisonSvg},
  defis: [
    {type:'free', pts:3, compte:true, puzzles:[
      {W:8, H:3, start:[0,1], goal:[7,1], rocks:[[3,0],[5,2]], maxp:3},
      {W:8, H:6, start:[0,5], goal:[7,0], rocks:[[2,3],[4,1],[5,4]], maxp:5},
      {W:8, H:5, start:[0,0], goal:[7,4], rocks:[[2,1],[3,2],[5,3],[6,1]], maxp:5}]},
    {type:'missing', pts:2, puzzles:[
      {W:8, H:4, start:[0,3], goal:[7,0], rocks:[[3,1],[5,0]], prog:[{rep:6, body:['R']}, null, 'U', 'U', 'R']},
      {W:8, H:5, start:[0,0], goal:[7,4], rocks:[[3,1],[5,2]], prog:[null, {rep:4, body:['D']}, {rep:6, body:['R']}]},
      {W:8, H:6, start:[7,5], goal:[0,0], rocks:[[5,3],[4,1],[1,2]], prog:[{rep:4, body:['L']}, null, {rep:5, body:['U']}, 'L', 'L']}]},
    {type:'free', pts:2, compte:true, puzzles:[
      {W:8, H:5, start:[0,4], goal:[7,0], items:[[4,4],[7,2]], rocks:[[1,3],[2,2],[3,1],[5,2]], maxp:5},
      {W:8, H:6, start:[0,5], goal:[6,0], items:[[2,3]], rocks:[[1,5],[3,5],[5,4],[6,3]], maxp:5}]},
  ],
  fin: {W:8, H:6, start:[0,0], goal:[7,5], items:[[0,3],[5,5]], rocks:[[1,1],[2,2],[3,3],[4,4],[6,1]], maxp:6, compte:true},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
