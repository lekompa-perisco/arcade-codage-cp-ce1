/* KeyQuest 3 CE2 · Le bloc qui cloche
   Programme : Blocs · Debug — trouver le bloc faux dans un programme, et le corriger.
   Liens : maths (l'addition posée), anglais (numbers to one hundred), monde (la Préhistoire : les chasseurs-cueilleurs).
   Fil rouge CE2 : la Préhistoire. Oko et son grand frère Tak partent à la cueillette ; les programmes du Professeur ont un bloc faux. */
({
  niveau: 'ce2', n: 3, moteur: 'cp',
  titre: "Le bloc qui cloche",
  carte: {
    resume: ["Oko et son frère Tak partent à la cueillette, avec les programmes du Professeur. Mais dans chaque programme, un bloc cloche ! Trouve le bloc faux, répare-le, et remplis le panier de noisettes, de baies et de champignons.",
             "Oko and her brother Tak go gathering food, with the Professor's programs. But in each program, one block is wrong! Find the wrong block, fix it, and fill the basket with hazelnuts, berries and mushrooms."],
    objectif: "Trouver le bloc faux d'un programme en blocs et le corriger (remplacer ou enlever un bloc).",
    notions: ["Un bug : un bloc faux qui empêche d'arriver au bon endroit", "Déboguer : suivre le programme bloc par bloc pour trouver l'erreur", "Réparer un bloc : le remplacer, ou enlever un bloc de trop", "Les chasseurs-cueilleurs de la Préhistoire", "L'addition posée"],
    competences: ["Suivre un programme en blocs case par case", "Repérer le bloc qui fait sortir du bon chemin", "Remplacer un bloc faux par le bon bloc", "Enlever un bloc de trop", "Poser et calculer une addition (124 + 35)", "Comprendre un nombre en anglais jusqu'à cent (seventy-five)"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Ce matin, Oko et son grand frère Tak partent chercher à manger. Ici, il n'y a pas de magasin, et pas encore de champs !", "Hello, Kompanions! This morning, Oko and her big brother Tak are going to look for food. Here, there are no shops, and no fields yet!"],
    s1_b: ["Leur famille chasse les animaux, pêche dans la rivière, et cueille des fruits, des noisettes et des champignons. Ce sont des chasseurs-cueilleurs.", "Their family hunts animals, fishes in the river, and picks fruit, hazelnuts and mushrooms. They are hunter-gatherers."],
    s2_a: ["Pour les aider, j'ai écrit trois programmes en blocs : un pour les noisettes, un pour les baies, un pour les champignons.", "To help them, I wrote three programs in blocks: one for the hazelnuts, one for the berries, one for the mushrooms."],
    s2_b: ["Oh non ! Tak revient le panier vide. Il s'est perdu ! Dans chaque programme, il y a un bloc qui cloche.", "Oh no! Tak comes back with an empty basket. He got lost! In each program, there's a block that's wrong."],
    s3_a: ["Quand un programme se trompe, on ne recommence pas tout. On le suit bloc par bloc, on trouve le bloc faux, et on le répare. C'est déboguer !", "When a program goes wrong, we don't start all over again. We follow it block by block, find the wrong block, and fix it. That's debugging!"],
    s3_b: ["Kompagnon, aide-moi à trouver les blocs qui clochent, et à remplir le panier d'Oko !", "Kompanion, help me find the wrong blocks, and fill Oko's basket!"],
    // Les devinettes
    q1_q: ["Les cases jaunes montrent le bon chemin jusqu'au panier. Mais dans mon programme, un bloc cloche. Lequel ?", "The yellow squares show the right way to the basket. But in my program, one block is wrong. Which one?"],
    q1_oa: ["Le bloc deux, aller en haut ?", "Block two, go up?"],
    q1_ob: ["Le bloc trois, aller en bas ?", "Block three, go down?"],
    q1_oc: ["Le bloc quatre, aller à droite ?", "Block four, go right?"],
    q1_ha: ["Non ! Le bloc deux est juste : sur le chemin jaune, on monte bien. Continue à suivre les blocs.", "No! Block two is right: on the yellow path, we do go up. Keep following the blocks."],
    q1_hc: ["Non ! Le bloc quatre est juste : on va bien à droite. Regarde le bloc d'avant.", "No! Block four is right: we do go right. Look at the block before it."],
    q1_good: ["Bravo ! Le chemin monte deux fois, mais le bloc trois dit « aller en bas ». C'est lui, le bloc qui cloche !", "Well done! The path goes up twice, but block three says “go down”. That's the wrong block!"],
    q2_q: ["Oko a cueilli cent vingt-quatre noisettes, et Tak trente-cinq. Combien de noisettes en tout ? Pose l'addition !", "Oko picked a hundred and twenty-four hazelnuts, and Tak thirty-five. How many hazelnuts altogether? Set out the sum!"],
    q2_oa: ["Cent cinquante-neuf ?", "A hundred and fifty-nine?"],
    q2_ob: ["Quatre cent soixante-quatorze ?", "Four hundred and seventy-four?"],
    q2_oc: ["Cent soixante-neuf ?", "A hundred and sixty-nine?"],
    q2_hb: ["Attention ! Quand on pose l'addition, les unités vont sous les unités, et les dizaines sous les dizaines. Le cinq de trente-cinq va sous le quatre.", "Careful! When you set out the sum, ones go under ones, and tens under tens. The five of thirty-five goes under the four."],
    q2_hc: ["Presque ! Recompte les dizaines : deux dizaines plus trois dizaines, ça fait cinq dizaines.", "Nearly! Count the tens again: two tens plus three tens makes five tens."],
    q2_good: ["Bravo ! Quatre plus cinq, neuf. Deux plus trois, cinq. Et une centaine. Cent cinquante-neuf noisettes !", "Well done! Four plus five, nine. Two plus three, five. And one hundred. A hundred and fifty-nine hazelnuts!"],
    q3_q: ["Tak a appris un mot anglais avec moi. Il compte les baies et dit : « seventy-five ». Combien y a-t-il de baies ?", "Tak learned some English with me. He counts the berries and says: “seventy-five”. How many berries are there?"],
    q3_oa: ["Cinquante-sept ?", "Fifty-seven?"],
    q3_ob: ["Dix-sept ?", "Seventeen?"],
    q3_oc: ["Soixante-quinze ?", "Seventy-five?"],
    q3_ha: ["Non ! Cinquante-sept, c'est « fifty-seven ». Écoute bien : « seventy », c'est soixante-dix.", "No! That's “fifty-seven”. Listen carefully: “seventy” comes first."],
    q3_hb: ["Non ! Dix-sept, c'est « seventeen ». Tak a dit « seventy-five ».", "No! That's “seventeen”. Tak said “seventy-five”."],
    q3_good: ["Yes ! « Seventy », c'est soixante-dix, et « five », c'est cinq : soixante-quinze. Répète avec moi : seventy-five !", "Yes! “Seventy” and “five” make seventy-five. Say it with me: seventy-five!"],
    q4_q: ["Oko et sa famille sont des chasseurs-cueilleurs. Comment trouvent-ils leur nourriture ?", "Oko and her family are hunter-gatherers. How do they find their food?"],
    q4_oa: ["Ils l'achètent au marché ?", "They buy it at the market?"],
    q4_ob: ["Ils chassent, pêchent et cueillent dans la nature ?", "They hunt, fish and pick food in nature?"],
    q4_oc: ["Ils la font pousser dans leurs champs ?", "They grow it in their fields?"],
    q4_ha: ["Non ! Il n'y a pas encore de marché, ni d'argent. Tout vient de la nature.", "No! There's no market yet, and no money. Everything comes from nature."],
    q4_hc: ["Pas encore ! Les champs, ce sera plus tard, au Néolithique. Nous le verrons bientôt.", "Not yet! Fields will come later, in the Neolithic. We'll see that soon."],
    q4_good: ["Bravo ! Les chasseurs-cueilleurs chassent, pêchent et cueillent. Et quand il n'y a plus rien, ils partent plus loin.", "Well done! Hunter-gatherers hunt, fish and gather food. And when there's nothing left, they move on."],
    // Le mot du jour
    def_1: ["Un bug, c'est une erreur dans un programme. Souvent, c'est un seul bloc qui cloche.", "A bug is a mistake in a program. Often, it's just one block that's wrong."],
    def_2: ["Pour le trouver, je suis le programme bloc par bloc, avec mon doigt. Le premier bloc qui m'écarte du chemin, c'est le bloc faux.", "To find it, I follow the program block by block, with my finger. The first block that takes me off the path is the wrong block."],
    def_3: ["Répète avec moi : je suis les blocs, je trouve le bloc faux, je le répare. Je débogue !", "Say it with me: I follow the blocks, I find the wrong block, I fix it. I debug!"],
    def_4: ["Allez, réparons les programmes de Tak !", "Come on, let's fix Tak's programs!"],
    // Écran des défis
    hub_done: ["Le panier est plein ! Appuie sur le bouton pour la grande cueillette.", "The basket is full! Press the button for the big gathering trip."],
    ok_1: ["Bravo ! Voilà les noisettes !", "Well done! Here are the hazelnuts!"],
    ok_2: ["Bravo ! Voilà les baies !", "Well done! Here are the berries!"],
    ok_3: ["Bravo ! Voilà les champignons ! Le panier est plein.", "Well done! Here are the mushrooms! The basket is full."],
    d1_intro: ["Défi numéro un ! Dans ces programmes, un bloc cloche.", "Challenge number one! In these programs, one block is wrong."],
    d1_rule: ["Suis les blocs avec ton doigt. Touche le bloc faux, puis choisis le bon bloc à sa place.", "Follow the blocks with your finger. Tap the wrong block, then choose the right block in its place."],
    d1_end: ["Bravo ! Tu trouves les blocs qui clochent !", "Well done! You find the wrong blocks!"],
    d2_intro: ["Défi numéro deux ! Cette fois, Tak a ajouté un bloc de trop.", "Challenge number two! This time, Tak added one block too many."],
    d2_rule: ["Trouve le bloc en trop, touche-le, puis appuie sur Enlever. Parfois, il faut le remplacer : regarde bien !", "Find the extra block, tap it, then press Remove. Sometimes you need to replace it: look carefully!"],
    d2_end: ["Génial ! Un bloc en moins, et le programme marche !", "Great! One block less, and the program works!"],
    d3_intro: ["Dernier défi ! Maintenant, écris toi-même les programmes de cueillette, sans bug.", "Last challenge! Now, write the gathering programs yourself, with no bugs."],
    d3_rule: ["Passe par toutes les baies, évite les rochers, et arrive au panier. Si ça rate, cherche le bloc qui cloche !", "Go through all the berries, avoid the rocks, and get to the basket. If it goes wrong, look for the wrong block!"],
    d3_end: ["Bravo ! Tu es un vrai cueilleur programmeur !", "Well done! You're a real gatherer programmer!"],
    p_next: ["Encore un ! Ramasse les baies, puis va au panier.", "Another one! Pick up the berries, then go to the basket."],
    p_win: ["Pile poil ! Pas un seul bug !", "Spot on! Not a single bug!"],
    p_rock: ["Aïe ! Un rocher ! Trouve le bloc qui m'envoie dessus, et change-le !", "Ouch! A rock! Find the block that sends me onto it, and change it!"],
    p_out: ["Oups ! Je suis sorti de la forêt. Quel bloc cloche ? Change-le, et réessaie !", "Oops! I went out of the forest. Which block is wrong? Change it, and try again!"],
    p_miss: ["Oups ! Je ne suis pas arrivé au panier. Regarde où je suis, et trouve le bloc qui cloche !", "Oops! I didn't reach the basket. Look where I am, and find the wrong block!"],
    p_forgot: ["Je suis au panier, mais j'ai oublié des baies en chemin !", "I'm at the basket, but I forgot some berries on the way!"],
    m_next: ["Encore un ! Quel bloc manque ?", "Another one! Which block is missing?"],
    m_win: ["Pile poil ! Le programme est complet !", "Spot on! The program is complete!"],
    m_miss: ["Ce n'est pas le bon bloc. Essaie un autre bloc !", "That's not the right block. Try another block!"],
    w_next: ["Encore un ! Trouve le bloc qui cloche, et répare-le.", "Another one! Find the wrong block, and fix it."],
    w_win: ["Pile poil ! Le bug est réparé, Tak trouve son chemin !", "Spot on! The bug is fixed, Tak finds his way!"],
    w_miss: ["Ce n'est pas encore ça. Suis les blocs avec ton doigt, regarde où je m'arrête, puis essaie une autre réparation !", "Not quite. Follow the blocks with your finger, look where I stop, then try another fix!"],
    // Défi final
    t_1: ["Pour la grande cueillette, il faut ramasser trois baies dans la forêt, puis rapporter tout au panier.", "For the big gathering trip, we must pick up three berries in the forest, then bring everything back to the basket."],
    t_code: ["Écris tout le programme en blocs. Attention aux rochers ! Puis appuie sur le bouton Go.", "Write the whole program in blocks. Watch out for the rocks! Then press the Go button."],
    t_rock: ["Aïe ! Un rocher ! Trouve le bloc qui cloche, et change ton programme !", "Ouch! A rock! Find the wrong block, and change your program!"],
    t_out: ["Oups ! Je suis sorti de la forêt. Change ton programme !", "Oops! I went out of the forest. Change your program!"],
    t_miss: ["Je ne suis pas arrivé au panier. Regarde où je suis, et change ton programme !", "I didn't reach the basket. Look where I am, and change your program!"],
    t_forgot: ["Je suis au panier, mais il manque une baie ! Passe par les trois.", "I'm at the basket, but a berry is missing! Go through all three."],
    t_win: ["Pile poil ! Le panier déborde !", "Spot on! The basket is overflowing!"],
    t_final: ["Grâce à toi, la famille d'Oko a de quoi manger ce soir. Et Tak sait maintenant déboguer ses programmes. Merci, Kompagnon !", "Thanks to you, Oko's family has enough to eat tonight. And Tak now knows how to debug his programs. Thank you, Kompanion!"],
    end_p: ["Bravo, Kompagnon ! Tu sais trouver le bloc qui cloche, le remplacer ou l'enlever !", "Well done, Kompanion! You can find the wrong block, replace it or remove it!"],
    // Écrans
    ui_title: ["Le bloc\nqui cloche", "The wrong\nblock"],
    ui_helpprof: ["Aider Tak", "Help Tak"],
    ui_q_h1: ["LA DEVINETTE (1/4)", "THE RIDDLE (1/4)"],
    ui_q_h2: ["LES MATHS (2/4)", "MATHS (2/4)"],
    ui_q_h3: ["L'ANGLAIS (3/4)", "ENGLISH (3/4)"],
    ui_q_h4: ["L'HISTOIRE (4/4)", "HISTORY (4/4)"],
    ui_q1a: ["Bloc 2", "Block 2"],
    ui_q1b: ["Bloc 3", "Block 3"],
    ui_q1c: ["Bloc 4", "Block 4"],
    ui_q2a: ["159", "159"],
    ui_q2b: ["474", "474"],
    ui_q2c: ["169", "169"],
    ui_q3a: ["57", "57"],
    ui_q3b: ["17", "17"],
    ui_q3c: ["75", "75"],
    ui_q4a: ["Au marché", "At the market"],
    ui_q4b: ["Chasse et cueillette", "Hunting and gathering"],
    ui_q4c: ["Dans les champs", "In the fields"],
    ui_algo_w: ["BUG", "BUG"],
    ui_algo_d: ["Un **bug**, c'est une **erreur** dans un programme. Pour **déboguer**, je suis les blocs **un par un** et je **répare** le bloc faux.", "A **bug** is a **mistake** in a program. To **debug**, I follow the blocks **one by one** and **fix** the wrong block."],
    ui_algo_btn: ["Trouver les bugs", "Find the bugs"],
    ui_hub_h: ["LE PANIER D'OKO", "OKO'S BASKET"],
    ui_hub_note: ["Chaque défi réussi remplit un peu le panier.", "Each challenge won fills the basket a little more."],
    ui_lv1: ["Noisettes", "Hazelnuts"],
    ui_lv2: ["Baies", "Berries"],
    ui_lv3: ["Champignons", "Mushrooms"],
    ui_d1_t: ["Défi 1 · Le bloc faux", "Challenge 1 · The wrong block"],
    ui_d1_s: ["Trouver et remplacer le bloc faux", "Find and replace the wrong block"],
    ui_d2_t: ["Défi 2 · Le bloc en trop", "Challenge 2 · The extra block"],
    ui_d2_s: ["Enlever ou remplacer un bloc", "Remove or replace a block"],
    ui_d3_t: ["Défi 3 · Sans bug", "Challenge 3 · No bugs"],
    ui_d3_s: ["Écrire un programme de cueillette", "Write a gathering program"],
    ui_done_btn: ["La grande cueillette", "The big gathering trip"],
    ui_d1_h: ["DÉFI 1 · LE BLOC FAUX", "CHALLENGE 1 · THE WRONG BLOCK"],
    ui_d2_h: ["DÉFI 2 · LE BLOC EN TROP", "CHALLENGE 2 · THE EXTRA BLOCK"],
    ui_d3_h: ["DÉFI 3 · SANS BUG", "CHALLENGE 3 · NO BUGS"],
    ui_s4_h: ["LA GRANDE CUEILLETTE", "THE BIG GATHERING TRIP"],
    ui_b_q1: ["Devinette : le bloc qui cloche", "Riddle: the wrong block"],
    ui_b_q2: ["Maths : 124 + 35", "Maths: 124 + 35"],
    ui_b_q3: ["Anglais : seventy-five", "English: seventy-five"],
    ui_b_q4: ["Histoire : les chasseurs-cueilleurs", "History: hunter-gatherers"],
    ui_b_d1: ["Défi 1 : le bloc faux", "Challenge 1: the wrong block"],
    ui_b_d2: ["Défi 2 : le bloc en trop", "Challenge 2: the extra block"],
    ui_b_d3: ["Défi 3 : sans bug", "Challenge 3: no bugs"],
    ui_b_trip: ["La grande cueillette", "The big gathering trip"],
  },
})
/* @@CODE */
const big = (t, c='var(--yellow)') => `<span style="font-family:var(--f-pixel);font-size:26px;color:${c}">${t}</span>`;
const ico = (k, w=56) => `<span style="width:${w}px;display:block">${PIX[k]}</span>`;
/* un programme en blocs (comme sur les plateaux), pour les devinettes */
const bc = d => `<span class="card w" style="height:38px;cursor:default">${cardInner(toNode(d))}</span>`;
const BL = p => `<span style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center;max-width:300px">${p.map(x => typeof x === 'object' ? `<span class="loopgrp"><span class="card loop" style="height:38px;cursor:default">${LOOP_ICON}<span class="bw">${UE('ui_bl_rep')}</span><b class="lx">×${x.rep}</b></span>${x.body.map(bc).join('')}</span>` : bc(x)).join('')}</span>`;
PIX.baie = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 2v3M8 4h3" stroke="#3f8f4a" stroke-width="1.4"/><rect x="3" y="6" width="5" height="5" fill="#c0306a" stroke="#120a2e" stroke-width="1"/><rect x="8" y="7" width="5" height="5" fill="#c0306a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="10" width="5" height="5" fill="#c0306a" stroke="#120a2e" stroke-width="1"/><rect x="4" y="7" width="1" height="1" fill="#ff9ac0"/><rect x="9" y="8" width="1" height="1" fill="#ff9ac0"/></svg>`;
PIX.panier = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 7V4h1V3h6v1h1v3" stroke="#8a5420" stroke-width="1.4" fill="none"/><path d="M1 7h14l-2 8H3z" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><path d="M3 10h10M4 13h8M6 7v8M10 7v8" stroke="#8a5420" stroke-width=".8"/></svg>`;
PIX.noisette = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 3h6v2H5z" fill="#6aa84a" stroke="#120a2e" stroke-width="1"/><path d="M4 6h8v5l-2 3H6l-2-3z" fill="#b07a3a" stroke="#120a2e" stroke-width="1"/><rect x="6" y="7" width="1" height="3" fill="#d9a868"/></svg>`;
PIX.champi = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 8V6l3-3h6l3 3v2z" fill="#d9643a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="5" width="2" height="2" fill="#fff4d6"/><rect x="10" y="5" width="1" height="1" fill="#fff4d6"/><path d="M6 8h4v6H6z" fill="#fff4d6" stroke="#120a2e" stroke-width="1"/></svg>`;
PIX.epi = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 4v11" stroke="#8a6a2a" stroke-width="1.4"/><path d="M6 2h2v2H6zM8 3h2v2H8zM6 5h2v2H6zM8 6h2v2H8zM6 8h2v2H6zM8 9h2v2H8z" fill="#f0c040" stroke="#120a2e" stroke-width=".6"/><path d="M2 15h12" stroke="#8a5420" stroke-width="1.4"/></svg>`;
PIX.arbre = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 9V5l2-3h6l2 3v4l-2 2H5z" fill="#3f8f4a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="4" width="2" height="2" fill="#6ac85a"/><rect x="7" y="11" width="2" height="4" fill="#8a5420" stroke="#120a2e" stroke-width=".8"/></svg>`;
/* l'addition posée */
const addition = () => `<svg viewBox="0 0 90 70" style="height:90px" aria-hidden="true"><g font-family="Press Start 2P, monospace" font-size="12" fill="#fff4d6" text-anchor="end"><text x="80" y="18">124</text><text x="80" y="38">35</text><text x="20" y="38">+</text></g><path d="M14 46h70" stroke="#ffd23f" stroke-width="3"/><text x="80" y="64" font-family="Press Start 2P, monospace" font-size="12" fill="#ffd23f" text-anchor="end">?</text></svg>`;
function panierSvg(done){
  const dash = i => done > i ? '' : 'stroke-dasharray="6 4"';
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3'], C => `
    <path d="M40 90V60h10V50h60v10h10v30" stroke="#8a5420" stroke-width="8" fill="none"/>
    <circle cx="50" cy="90" r="20" fill="${C(0)}" stroke="#120a2e" stroke-width="4" ${dash(0)}/>
    <circle cx="82" cy="84" r="20" fill="${C(1)}" stroke="#120a2e" stroke-width="4" ${dash(1)}/>
    <circle cx="114" cy="90" r="20" fill="${C(2)}" stroke="#120a2e" stroke-width="4" ${dash(2)}/>
    <path d="M14 100h132l-16 110H30z" fill="#c8843a" stroke="#120a2e" stroke-width="4"/>
    <path d="M24 140h112M30 180h100M56 100v110M104 100v110" stroke="#8a5420" stroke-width="4"/>`);
}
const foret = (put, ground) => {
  put(ground('#3f7a32', '#5a9a44'));
  [[4,30],[18,26],[70,28],[86,32]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:11%">${PIX.arbre}</span>`));
};
const CFG = {
  item: 'baie', goalPix: 'panier', mots: true, blocs: [],
  intro: {
    subtitles: false,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky'); foret(put, ground);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-20%;top:22%;width:14%">`);
        await wait(100, my); p.style.left = '30%'; beep(500,100);
        await wait(900, my); p.classList.add('bob');
        put(`<span class="actor pop" style="left:50%;top:62%;width:7%">${PIX.panier}</span>`);
        await talk('s1_a', my);
        ['noisette','baie','champi'].forEach((k, i) => setTimeout(() => { put(`<span class="actor pop" style="left:${44 + i*9}%;top:12%;width:6%">${PIX[k]}</span>`); beep(700 + i*150, 80); }, i*500));
        await talk('s1_b', my);
      },
      async my => {
        clear('sky'); foret(put, ground);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`);
        put(`<div class="actor pop" style="left:48%;top:8%">${BL(['R','U','U','R'])}</div>`); beep(800, 80);
        await talk('s2_a', my);
        put(`<span class="actor pop shake" style="left:56%;top:62%;width:7%">${PIX.panier}</span>`);
        put(`<div class="sbub big pop" style="left:44%;top:30%">${UE('ui_i_oups')}</div>`); buzz();
        await talk('s2_b', my);
      },
      async my => {
        put(`<div class="actor pop" style="left:48%;top:8%">${BL(['R','D','U','R'])}</div>`);
        await wait(400, my); beep(300, 120);
        await talk('s3_a', my);
        put(`<div class="actor pop" style="left:48%;top:8%">${BL(['R','U','U','R'])}</div>`); jingle();
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear('sky'); foret(put, ground); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`); put(`<span class="actor" style="left:56%;top:62%;width:7%">${PIX.panier}</span>`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => `<div class="row" style="justify-content:center;gap:14px;flex-wrap:wrap">${miniBoard(4, 3, {start:[0,2], goal:[3,0], goalPix:'panier', path:['R','U','U','R','R'], grass:true, noProg:true})}${BL(['R','U','D','R','R'])}</div>`,
      opts:[{id:'q1_oa', text:'ui_q1a', pic:() => bc('U')}, {id:'q1_ob', text:'ui_q1b', pic:() => bc('D')}, {id:'q1_oc', text:'ui_q1c', pic:() => bc('R')}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => `<div class="row" style="justify-content:center">${addition()}</div>`,
      opts:[{id:'q2_oa', text:'ui_q2a', pic:() => big('159')}, {id:'q2_ob', text:'ui_q2b', pic:() => big('474')}, {id:'q2_oc', text:'ui_q2c', pic:() => big('169')}]},
    {title:'ui_q_h3', q:'q3_q', key:'q3', correct:2, hints:['q3_ha', 'q3_hb', null], good:'q3_good',
      before:() => `<div class="row" style="justify-content:center">${big('« seventy-five »', 'var(--cyan)')}</div>`,
      opts:[{id:'q3_oa', text:'ui_q3a', pic:() => big('57')}, {id:'q3_ob', text:'ui_q3b', pic:() => big('17')}, {id:'q3_oc', text:'ui_q3c', pic:() => big('75')}]},
    {title:'ui_q_h4', q:'q4_q', key:'q4', correct:1, hints:['q4_ha', null, 'q4_hc'], good:'q4_good',
      opts:[{id:'q4_oa', text:'ui_q4a', pic:() => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="width:56px"><path d="M5 2h6l3 3v6l-3 3H5l-3-3V5z" fill="#ffd23f" stroke="#120a2e" stroke-width="1"/><path d="M6 5h4v1H7v1h3v1H7v1h3v1H7v1h3v1H6z" fill="#b08a10"/></svg>`}, {id:'q4_ob', text:'ui_q4b', pic:() => ico('baie')}, {id:'q4_oc', text:'ui_q4c', pic:() => ico('epi')}]},
  ],
  defLines: ['def_1','def_2','def_3','def_4'],
  defPics: () => `<div class="dp">${BL(['R','D','R'])}</div><div class="dp"><b>→</b></div><div class="dp">${BL(['R','U','R'])}</div>`,
  hub: {svg: panierSvg},
  defis: [
    {type:'wrong', pts:3, puzzles:[
      {W:5, H:4, start:[0,3], goal:[4,0], items:[[2,1]], rocks:[[1,2]], prog:['R','L','U','U','U','R','R']},
      {W:6, H:4, start:[0,0], goal:[5,3], items:[[3,1]], rocks:[[1,1],[4,2]], prog:['R','R','R','U','R','R','D','D']},
      {W:6, H:5, start:[0,4], goal:[5,0], items:[[1,2],[4,1]], rocks:[[2,3],[3,1],[1,0]], prog:['U','U','R','R','R','D','U','U','R']}]},
    {type:'wrong', pts:2, puzzles:[
      {W:6, H:4, start:[0,3], goal:[5,0], items:[[2,2]], rocks:[[1,2],[4,1]], prog:['R','R','U','U','U','U','R','R','R'], extra:true},
      {W:7, H:5, start:[0,0], goal:[6,4], items:[[3,2],[5,4]], rocks:[[1,1],[4,1],[2,3],[4,3]], prog:['R','R','D','D','D','R','R','R','D','D','R'], extra:true}]},
    {type:'free', pts:2, puzzles:[
      {W:6, H:5, start:[0,0], goal:[5,4], items:[[2,1],[4,3]], rocks:[[1,2],[3,0],[3,3]], maxp:14},
      {W:7, H:5, start:[6,4], goal:[0,0], items:[[5,1],[2,3]], rocks:[[4,2],[1,1],[3,3]], maxp:16}]},
  ],
  fin: {W:7, H:5, start:[0,4], goal:[6,0], items:[[1,1],[4,3],[5,0]], rocks:[[2,2],[3,0],[5,2],[1,3]], maxp:18},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_q3',['q3'],2], ['ui_b_q4',['q4'],2], ['ui_b_d1',['d1'],3], ['ui_b_d2',['d2'],2], ['ui_b_d3',['d3'],2], ['ui_b_trip',['trip'],5]],
};
