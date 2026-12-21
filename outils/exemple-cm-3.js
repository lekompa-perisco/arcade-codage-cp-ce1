/* EXEMPLE : la KeyQuest CM1 3 « Le grand examen des Savants », réécrite en fiche (moteur cm).
   Ne pas mettre ce fichier dans outils/fiches/ : il remplacerait la vraie séance cm/seance-3.
   Vérifier : node outils/creer-keyquest.mjs --verifier outils/exemple-cm-3.js */
({
 "niveau": "cm",
 "n": 3,
 "moteur": "cm",
 "titre": "Le grand examen des Savants",
 "carte": {
  "resume": [
   "(exemple) Le résumé de la KeyQuest pour l'enfant.",
   "(example) The KeyQuest summary for the child."
  ],
  "objectif": "(exemple) Une phrase pour l'adulte.",
  "notions": [
   "…"
  ],
  "competences": [
   "…"
  ]
 },
 "textes": {
  "s1_a": [
   "Bravo les Kompagnons ! Nous voilà près de Saturne et de ses magnifiques anneaux.",
   "Well done, Kompanions! Here we are near Saturn and its beautiful rings."
  ],
  "s1_b": [
   "Et là-bas, tout au bout… ma planète, la planète des Savants ! Nous y sommes presque !",
   "And over there, right at the end… my planet, the Planet of the Scientists! We're nearly there!"
  ],
  "s2_a": [
   "« Halte, Professeur ! Pour atterrir chez nous, ton programme doit réussir le grand examen des Savants : quatre épreuves ! »",
   "“Stop, Professor! To land on our planet, your program must pass the Scientists' big exam: four tests!”"
  ],
  "s2_b": [
   "« Si tes Terriens réussissent, nous reconnaîtrons que ce sont de vrais programmeurs. Et nous ne nous moquerons plus jamais d'eux. »",
   "“If your Earthlings pass, we will admit they are real programmers. And we will never make fun of them again.”"
  ],
  "s3_a": [
   "Un examen ? Pas de problème : j'ai avec moi les meilleurs programmeurs de la Terre ! Kompagnon, on révise tout : boucles, conditions, variables et débogage. C'est parti !",
   "An exam? No problem: I've got the best programmers on Earth with me! Kompanion, let's revise everything: loops, conditions, variables and debugging. Here we go!"
  ],
  "q1_q": [
   "Première question des Savants : regarde ce programme, avec une boucle dans une boucle. Où arrive la fusée ?",
   "The Scientists' first question: look at this program, with a loop inside a loop. Where does the rocket end up?"
  ],
  "q1_oa": [
   "Tout droit, six cases à droite ?",
   "Straight ahead, six squares to the right?"
  ],
  "q1_ob": [
   "Trois cases à droite, puis une en bas ?",
   "Three squares to the right, then one down?"
  ],
  "q1_oc": [
   "Deux marches : trois à droite, une en bas, deux fois ?",
   "Two steps: three right, one down, twice?"
  ],
  "q1_ha": [
   "Regarde bien : il y a aussi une flèche descendre dans la grande boucle.",
   "Look carefully: there's also a down arrow in the big loop."
  ],
  "q1_good": [
   "Bravo ! La petite boucle fait trois pas à droite, puis on descend. Et la grande boucle répète tout ça deux fois.",
   "Well done! The little loop takes three steps to the right, then we go down. And the big loop repeats all that twice."
  ],
  "q2_q": [
   "Deuxième question des Savants : que vaut carburant à la fin de ce programme ?",
   "The Scientists' second question: what is fuel at the end of this program?"
  ],
  "q2_oa": [
   "Un ?",
   "One?"
  ],
  "q2_ob": [
   "Sept ?",
   "Seven?"
  ],
  "q2_oc": [
   "Deux ?",
   "Two?"
  ],
  "q2_ha": [
   "Carburant vaut deux. Deux, est-ce plus petit que trois ? Alors la condition est-elle vraie ?",
   "Fuel is two. Is two smaller than three? So is the condition true?"
  ],
  "q2_hc": [
   "Le programme ne s'arrête pas après la première ligne : il y a encore la condition !",
   "The program doesn't stop after the first line: there's still the condition!"
  ],
  "q2_good": [
   "Exactement ! Deux est plus petit que trois : la condition est vraie, on ajoute cinq. Deux plus cinq, sept !",
   "Exactly! Two is smaller than three: the condition is true, so we add five. Two plus five, seven!"
  ],
  "def_1": [
   "Avant les épreuves, une dernière révision de nos trois outils.",
   "Before the tests, one last revision of our three tools."
  ],
  "def_2": [
   "La boucle répète des instructions, même une autre boucle.",
   "The loop repeats instructions, even another loop."
  ],
  "def_3": [
   "La condition fait choisir le programme : si c'est vrai, alors ceci, sinon cela.",
   "The condition makes the program choose: if it's true, then this, else that."
  ],
  "def_4": [
   "La variable garde une valeur qui change. Allez, Kompagnon : place au grand examen !",
   "The variable keeps a value that changes. Come on, Kompanion: time for the big exam!"
  ],
  "q1_hb": [
   "La grande boucle répète tout son contenu deux fois, pas une seule !",
   "The big loop repeats everything inside it twice, not just once!"
  ],
  "hub_0": [
   "Quatre épreuves pour gagner les quatre étoiles des Savants. Appuie sur le bouton vert pour la première épreuve !",
   "Four tests to win the Scientists' four stars. Press the green button for the first test!"
  ],
  "hub_1": [
   "Première étoile gagnée ! Au tour de l'épreuve des conditions.",
   "First star won! Now for the conditions test."
  ],
  "hub_2": [
   "Deuxième étoile ! Au tour de l'épreuve des variables.",
   "Second star! Now for the variables test."
  ],
  "hub_3": [
   "Troisième étoile ! Dernière épreuve : la chasse aux bugs.",
   "Third star! Last test: the bug hunt."
  ],
  "hub_done": [
   "Quatre étoiles ! Tu as réussi l'examen. Appuie sur le bouton pour atterrir sur la planète des Savants.",
   "Four stars! You passed the exam. Press the button to land on the Planet of the Scientists."
  ],
  "ok_1": [
   "Bravo ! Les Savants te donnent l'étoile des boucles.",
   "Well done! The Scientists give you the loops star."
  ],
  "ok_2": [
   "Bravo ! Voici l'étoile des conditions.",
   "Well done! Here's the conditions star."
  ],
  "ok_3": [
   "Bravo ! Voici l'étoile des variables.",
   "Well done! Here's the variables star."
  ],
  "ok_4": [
   "Bravo ! L'étoile du débogage : tu as réussi tout l'examen !",
   "Well done! The debugging star: you passed the whole exam!"
  ],
  "d1_intro": [
   "Épreuve des boucles ! Le programme des Savants fait quinze déplacements. Beaucoup trop long !",
   "The loops test! The Scientists' program makes fifteen moves. Far too long!"
  ],
  "d1_ruleA": [
   "Trouve le morceau qui se répète. Remplis la petite boucle monter, la petite boucle droite, puis combien de fois tout le morceau.",
   "Find the chunk that repeats. Fill in the little up loop, the little right loop, then how many times the whole chunk."
  ],
  "d1_badA": [
   "Raté ! Cherche le morceau qui revient plusieurs fois dans le programme trop long.",
   "Oops! Look for the chunk that comes back several times in the long program."
  ],
  "d1_goodA": [
   "Pile poil ! Quinze flèches en trois lignes !",
   "Spot on! Fifteen arrows in three lines!"
  ],
  "d1_introB": [
   "Deuxième partie : des rochers barrent la route. Il faut sauter par-dessus, encore et encore.",
   "Part two: rocks are blocking the way. You have to jump over them, again and again."
  ],
  "d1_ruleB": [
   "Choisis les quatre flèches d'un saut, puis le nombre de sauts.",
   "Choose the four arrows of one jump, then the number of jumps."
  ],
  "d1_badB": [
   "Raté ! Regarde un seul saut au-dessus d'un rocher : quelles quatre flèches le font ?",
   "Oops! Look at just one jump over a rock: which four arrows make it?"
  ],
  "d1_wall": [
   "Bonk ! La fusée a touché un rocher. Change les flèches de ta boucle.",
   "Bonk! The rocket hit a rock. Change the arrows in your loop."
  ],
  "d1_goodB": [
   "Génial ! Quatre flèches répétées trois fois : douze déplacements en une seule boucle !",
   "Brilliant! Four arrows repeated three times: twelve moves in a single loop!"
  ],
  "d2_intro": [
   "Épreuve des conditions ! Cette fois, c'est toi qui choisis aussi combien de tours fait la boucle.",
   "The conditions test! This time, you also choose how many turns the loop makes."
  ],
  "d2_rule": [
   "Complète la condition, et le nombre de tours. Le programme est testé dans les trois couloirs !",
   "Complete the condition, and the number of turns. The program is tested in all three lanes!"
  ],
  "d2_boom": [
   "BOUM ! La fusée a avancé dans un astéroïde. Quand un astéroïde est devant, que doit-elle faire ?",
   "BOOM! The rocket moved into an asteroid. When there's an asteroid in front, what should it do?"
  ],
  "d2_stuck": [
   "La fusée ne s'est pas arrêtée sur la planète dans un des couloirs. Vérifie ta condition, et compte bien les tours : chaque case et chaque tir comptent pour un tour.",
   "In one of the lanes, the rocket didn't stop on the planet. Check your condition, and count the turns carefully: each square and each shot counts as one turn."
  ],
  "d2_goodA": [
   "Pile poil ! Sept cases plus deux tirs : il fallait neuf tours. Et ta condition marche partout !",
   "Spot on! Seven squares plus two shots: it needed nine turns. And your condition works everywhere!"
  ],
  "d2_introB": [
   "C'est toi le robot, pour la dernière fois ! Les Savants posent des questions pièges.",
   "You're the robot, for the last time! The Scientists are asking trick questions."
  ],
  "d2b_q1": [
   "La variable carburant vaut cinq. Que fait la fusée ?",
   "The fuel variable is five. What does the rocket do?"
  ],
  "d2b_q2": [
   "Carburant vaut quatre, et il n'y a rien devant. Après ce programme, que vaut carburant ?",
   "Fuel is four, and there's nothing in front. After this program, what is fuel?"
  ],
  "d2b_q3": [
   "Il y a deux astéroïdes devant. Combien de fois la fusée avance-t-elle ?",
   "There are two asteroids in front. How many times does the rocket move forward?"
  ],
  "d2b_h1a": [
   "Cinq, est-ce plus petit que trois ? Alors la condition est vraie ou fausse ?",
   "Is five smaller than three? So is the condition true or false?"
  ],
  "d2b_h1c": [
   "Il y a un sinon : quand la condition est fausse, la fusée fait ce qui est écrit après sinon.",
   "There's an else: when the condition is false, the rocket does what's written after else."
  ],
  "d2b_h2a": [
   "Il n'y a rien devant : la fusée fait le sinon. Regarde bien les deux lignes du sinon.",
   "There's nothing in front: the rocket does the else. Look carefully at the two lines of the else."
  ],
  "d2b_h3": [
   "Tour un : il y a un astéroïde juste devant. Tour deux : qu'y a-t-il devant, maintenant ?",
   "Turn one: there's an asteroid right in front. Turn two: what's in front now?"
  ],
  "d2b_g1": [
   "Oui ! Cinq n'est pas plus petit que trois : la condition est fausse, la fusée avance.",
   "Yes! Five is not smaller than three: the condition is false, so the rocket moves forward."
  ],
  "d2b_g2": [
   "Bravo ! La fusée avance et enlève un : quatre moins un, trois.",
   "Well done! The rocket moves forward and takes away one: four minus one, three."
  ],
  "d2b_g3": [
   "Exactement ! Au premier tour elle tire, au deuxième elle avance. Une seule fois !",
   "Exactly! On the first turn it fires, on the second it moves forward. Just once!"
  ],
  "d2b_h2c": [
   "Ajouter moins un, ça enlève un, ça n'ajoute pas !",
   "Adding minus one takes one away, it doesn't add!"
  ],
  "d3_intro": [
   "Épreuve des variables ! Suis la boîte carburant dans les programmes des Savants.",
   "The variables test! Follow the fuel box through the Scientists' programs."
  ],
  "d3_rule": [
   "Mettre remplace le nombre, ajouter le change. Attention aux boucles ! Que vaut carburant à la fin ?",
   "Set replaces the number, add changes it. Watch out for loops! What is fuel at the end?"
  ],
  "d3_q2": [
   "Deuxième programme : que vaut carburant à la fin ?",
   "Second program: what is fuel at the end?"
  ],
  "d3_q3": [
   "Dernier programme, avec une boucle dans une boucle. Que vaut carburant à la fin ?",
   "Last program, with a loop inside a loop. What is fuel at the end?"
  ],
  "d3_introB": [
   "Maintenant, va jusqu'à la tour de contrôle. Tu as six de carburant, et chaque case en coûte un.",
   "Now, go to the control tower. You have six fuel, and each square costs one."
  ],
  "d3_ruleB": [
   "Deux stations ajoutent cinq chacune, et des astéroïdes bloquent certaines cases. Trouve le bon chemin, puis décolle.",
   "Two stations add five each, and asteroids block some squares. Find the right path, then take off."
  ],
  "d3_panne": [
   "Panne sèche ! La variable carburant est tombée à zéro. Il faut passer par les deux stations.",
   "Out of fuel! The fuel variable dropped to zero. You need to go through both stations."
  ],
  "d3_miss": [
   "La fusée ne s'est pas arrêtée sur la tour de contrôle. Corrige ton programme.",
   "The rocket didn't stop on the control tower. Fix your program."
  ],
  "d3_goodB": [
   "Pile poil ! Tu as géré la variable carburant comme un vrai pilote.",
   "Spot on! You managed the fuel variable like a real pilot."
  ],
  "d4_intro": [
   "Dernière épreuve : les Savants ont caché un bug dans trois programmes. Lance chaque programme, puis touche la ligne qui a le bug.",
   "Last test: the Scientists hid a bug in three programs. Run each program, then tap the line with the bug."
  ],
  "d4_b1": [
   "Programme numéro un : la fusée doit arriver sur la planète sans tomber en panne. Appuie sur Lancer.",
   "Program number one: the rocket must reach the planet without running out of fuel. Press Run."
  ],
  "d4_b2": [
   "Programme numéro deux : la fusée doit arriver sur la planète en évitant les astéroïdes. Appuie sur Lancer.",
   "Program number two: the rocket must reach the planet while avoiding the asteroids. Press Run."
  ],
  "d4_b3": [
   "Programme numéro trois : la fusée doit avancer et tirer au bon moment. Appuie sur Lancer.",
   "Program number three: the rocket must move forward and fire at the right moment. Press Run."
  ],
  "d4_ok1": [
   "Pile poil ! Sept cases à parcourir : il fallait sept de carburant au départ.",
   "Spot on! Seven squares to travel: it needed seven fuel at the start."
  ],
  "d4_ok2": [
   "Bravo ! Sept cases plus deux tirs : neuf tours de boucle.",
   "Well done! Seven squares plus two shots: nine turns of the loop."
  ],
  "d4_ok3": [
   "Génial ! Quand il n'y a rien devant, la fusée avance. Sinon, elle tire !",
   "Brilliant! When there's nothing in front, the rocket moves forward. Else, it fires!"
  ],
  "t_1": [
   "Tu as gagné les quatre étoiles ! Les Savants t'autorisent à atterrir. Dernière mission : traverser les anneaux de Saturne jusqu'à ma planète.",
   "You won all four stars! The Scientists are letting you land. Last mission: cross Saturn's rings all the way to my planet."
  ],
  "t_2": [
   "Allume le radar pour voir les rochers des anneaux !",
   "Switch on the radar to see the rocks in the rings!"
  ],
  "t_code": [
   "Voilà les rochers ! Écris le programme jusqu'à la planète des Savants. Cinq lignes maximum, et treize de carburant : passe par la station !",
   "There are the rocks! Write the program to get to the Planet of the Scientists. Five lines maximum, and thirteen fuel: go through the station!"
  ],
  "t_full": [
   "Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.",
   "Five lines is the maximum! Use loops to write it shorter."
  ],
  "t_ast": [
   "Bip bip bip ! Le radar a vu un rocher juste devant : la fusée s'arrête net. Change ton programme pour le contourner !",
   "Beep beep beep! The radar saw a rock right in front: the rocket stops dead. Change your program to go around it!"
  ],
  "t_panne": [
   "Panne sèche ! La variable carburant est tombée à zéro. As-tu fait le plein à la station ?",
   "Out of fuel! The fuel variable dropped to zero. Did you fill up at the station?"
  ],
  "t_miss": [
   "La fusée s'est arrêtée, mais pas sur la planète des Savants. Corrige ton programme.",
   "The rocket stopped, but not on the Planet of the Scientists. Fix your program."
  ],
  "t_win": [
   "Pile poil ! Atterrissage parfait sur la planète des Savants !",
   "Spot on! Perfect landing on the Planet of the Scientists!"
  ],
  "t_final": [
   "Écoute, Kompagnon : les Savants applaudissent ! Ils reconnaissent enfin que les enfants de la Terre sont de vrais programmeurs. Merci, merci, merci !",
   "Listen, Kompanion: the Scientists are clapping! They finally admit that Earth children are real programmers. Thank you, thank you, thank you!"
  ],
  "end_p": [
   "Bravo, Kompagnon ! Tu as réussi le grand examen des Savants !",
   "Well done, Kompanion! You passed the Scientists' big exam!"
  ],
  "ui_pts": [
   "KodXP",
   "KodXP"
  ],
  "ui_tag": [
   "ARCADE · CM1 · CM2 · KEYQUEST 3",
   "ARCADE · CM1 · CM2 · KEYQUEST 3"
  ],
  "ui_title": [
   "Le grand examen\ndes Savants",
   "The Scientists'\nbig exam"
  ],
  "ui_q_h1": [
   "QUESTION DES SAVANTS (1/2)",
   "THE SCIENTISTS' QUESTION (1/2)"
  ],
  "ui_q_h2": [
   "QUESTION DES SAVANTS (2/2)",
   "THE SCIENTISTS' QUESTION (2/2)"
  ],
  "ui_tools_h": [
   "DERNIÈRE RÉVISION",
   "LAST REVISION"
  ],
  "ui_t1_d": [
   "**Répéter** des instructions sans les réécrire.",
   "**Repeat** instructions without writing them again."
  ],
  "ui_tools_btn": [
   "Commencer l'examen",
   "Start the exam"
  ],
  "ui_hub_h": [
   "LE GRAND EXAMEN",
   "THE BIG EXAM"
  ],
  "ui_hub_note": [
   "Chaque épreuve réussie fait gagner une étoile.",
   "Each test you pass wins you a star."
  ],
  "ui_lv1": [
   "Boucles",
   "Loops"
  ],
  "ui_lv2": [
   "Conditions",
   "Conditions"
  ],
  "ui_lv3": [
   "Variables",
   "Variables"
  ],
  "ui_lv4": [
   "Débogage",
   "Debugging"
  ],
  "ui_d1_t": [
   "Épreuve 1 · Les boucles",
   "Test 1 · Loops"
  ],
  "ui_d1_s": [
   "Boucle dans une boucle, sauts de rochers",
   "A loop inside a loop, jumping over rocks"
  ],
  "ui_d2_t": [
   "Épreuve 2 · Les conditions",
   "Test 2 · Conditions"
  ],
  "ui_d2_s": [
   "Condition + nombre de tours",
   "Condition + number of turns"
  ],
  "ui_d3_t": [
   "Épreuve 3 · Les variables",
   "Test 3 · Variables"
  ],
  "ui_d3_s": [
   "Carburant, stations et astéroïdes",
   "Fuel, stations and asteroids"
  ],
  "ui_d4_t": [
   "Épreuve 4 · Le débogage",
   "Test 4 · Debugging"
  ],
  "ui_d4_s": [
   "Trois bugs cachés",
   "Three hidden bugs"
  ],
  "ui_done_btn": [
   "Atterrir chez les Savants",
   "Land at the Scientists' home"
  ],
  "ui_d1_h": [
   "ÉPREUVE 1 · LES BOUCLES",
   "TEST 1 · LOOPS"
  ],
  "ui_d1_long": [
   "Le programme trop long (15 flèches)",
   "The program that's too long (15 arrows)"
  ],
  "ui_d1_loops": [
   "Ton programme avec une boucle dans une boucle",
   "Your program with a loop inside a loop"
  ],
  "ui_d1_hB": [
   "ÉPREUVE 1 · LES SAUTS",
   "TEST 1 · THE JUMPS"
  ],
  "ui_d2_h": [
   "ÉPREUVE 2 · LES CONDITIONS",
   "TEST 2 · CONDITIONS"
  ],
  "ui_d2_prog": [
   "Le programme (testé dans les 3 couloirs)",
   "The program (tested in the 3 lanes)"
  ],
  "ui_d2_hB": [
   "ÉPREUVE 2 · C'EST TOI LE ROBOT",
   "TEST 2 · YOU'RE THE ROBOT"
  ],
  "ui_d3_h": [
   "ÉPREUVE 3 · LES VARIABLES",
   "TEST 3 · VARIABLES"
  ],
  "ui_d3_hB": [
   "ÉPREUVE 3 · LA TOUR DE CONTRÔLE",
   "TEST 3 · THE CONTROL TOWER"
  ],
  "ui_d3_r2": [
   "si la fusée est sur une station : ajouter 5 à carburant (une fois par station)",
   "if the rocket is on a station: add 5 to fuel (once per station)"
  ],
  "ui_d4_h": [
   "ÉPREUVE 4 · LE DÉBOGAGE",
   "TEST 4 · DEBUGGING"
  ],
  "ui_s4_h": [
   "L'ATTERRISSAGE CHEZ LES SAVANTS",
   "LANDING AT THE SCIENTISTS' HOME"
  ],
  "ui_s4_prog": [
   "Ton programme (5 lignes max)",
   "Your program (5 lines max)"
  ],
  "ui_b_q1": [
   "Question 1 des Savants",
   "The Scientists' question 1"
  ],
  "ui_b_q2": [
   "Question 2 des Savants",
   "The Scientists' question 2"
  ],
  "ui_b_d1": [
   "Épreuve 1 : les boucles",
   "Test 1: loops"
  ],
  "ui_b_d2": [
   "Épreuve 2 : les conditions",
   "Test 2: conditions"
  ],
  "ui_b_d3": [
   "Épreuve 3 : les variables",
   "Test 3: variables"
  ],
  "ui_b_d4": [
   "Épreuve 4 : le débogage",
   "Test 4: debugging"
  ],
  "ui_b_trip": [
   "L'atterrissage",
   "The landing"
  ],
  "ui_b_tries": [
   "Essais pour l'atterrissage",
   "Tries for the landing"
  ]
 }
})
/* @@CODE */
function examSvg(done){
  const star = (x, y, c) => `<path d="M${x} ${y-22} l7 14 h15 l-12 10 l5 16 l-15 -9 l-15 9 l5 -16 l-12 -10 h15 z" fill="${c}" stroke="#120a2e" stroke-width="3"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <g stroke="#120a2e" stroke-width="3">
      <rect x="18" y="16" width="134" height="200" fill="#fff1b0"/>
      <rect x="10" y="8" width="150" height="16" fill="#e0c870"/><rect x="10" y="208" width="150" height="16" fill="#e0c870"/>
    </g>
    <path d="M36 44 h98 M36 56 h70" stroke="#c4a850" stroke-width="5"/>
    ${star(56, 102, C(0))}${star(114, 102, C(1))}${star(56, 172, C(2))}${star(114, 172, C(3))}
    ${done >= 4 ? '<text x="85" y="200" font-family="Press Start 2P, monospace" font-size="9" fill="#2e9a36" text-anchor="middle">' + (LANG === 'en' ? 'PASSED' : 'RÉUSSI') + '</text>' : ''}`);
}
const CFG = {
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('sky');
        put(`<img class="actor" src="${A.saturne}" alt="Saturne" style="left:50%;top:12%;width:34%">`);
        put(`<img class="actor" src="${A.savants}" alt="La planète des Savants" style="left:86%;top:6%;width:10%">`);
        const r = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:-10%;top:56%;width:5%;transform:rotate(90deg)">`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:14%;width:13%">`);
        await wait(100, my); r.style.left = '36%'; beep(500,100);
        await talk('s1_a', my); await talk('s1_b', my);
      },
      async my => {
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:6%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <img src="${A.savants}" alt="" style="width:18%"><div class="heads" style="display:flex;gap:6%;justify-content:center;width:100%"></div></div>`);
        const hd = $('.heads', box);
        ['hue-rotate(80deg)','hue-rotate(200deg)','hue-rotate(300deg)','hue-rotate(140deg)'].forEach(f => hd.appendChild(h(`<img src="${A.tete}" alt="Un savant" style="width:14%;filter:${f}">`)));
        beep(900,80); setTimeout(() => beep(700,120), 150);
        await talk('s2_a', my); await talk('s2_b', my);
      },
      async my => {
        clear('sky');
        put(`<img class="actor" src="${A.saturne}" alt="" style="left:50%;top:12%;width:34%">`);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="" style="left:10%;top:14%;width:13%">`);
        p.classList.add('bob');
        await talk('s3_a', my);
      },
    ],
    final: ({put, clear}) => { clear('sky'); put(`<img class="actor" src="${A.saturne}" alt="" style="left:50%;top:12%;width:34%">`); put(`<img class="actor" src="${A.savants}" alt="" style="left:86%;top:6%;width:10%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:14%;width:13%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'mv', d:'R'}]}, {t:'mv', d:'D'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(7, 3, {start:[0,0], path:['R','R','R','R','R','R'], who:A.fusee})},
        {id:'q1_ob', pic:() => miniBoard(7, 3, {start:[0,0], path:['R','R','R','D'], who:A.fusee})},
        {id:'q1_oc', pic:() => miniBoard(7, 3, {start:[0,0], path:['R','R','R','D','R','R','R','D'], who:A.fusee})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:2}, {t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-1}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">1</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">7</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`}]},
  ],
  hub: {svg: examSvg, here:4, voyage:[['terre','ui_pl_terre'],['mars','ui_pl_mars'],['asteroides','ui_pl_ceinture'],['jupiter','ui_pl_jupiter'],['saturne','ui_pl_saturne'],['savants','ui_pl_savants']]},
  d1: {
    A: {W:10, H:7, start:[0,6], goal:[9,0], long:['U','U','R','R','R','U','U','R','R','R','U','U','R','R','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'U'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'R'}]}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:7, H:4, start:[0,2], goal:[6,2], walls:['1,2','3,2','5,2'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:8, goal:7, asts:[1,2], ms:260, goalImg:'savants'}, {len:8, goal:7, asts:[4,6], ms:260, goalImg:'savants'}, {len:8, goal:7, asts:[2,5], ms:260, goalImg:'savants'}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[6,7,8,9,10]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:5, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:1, hints:['d2b_h1a', null, 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}], fuel:4, opts:[{id:'o_v4', n:4},{id:'o_v3', n:3},{id:'o_v5', n:5}], correct:1, hints:['d2b_h2a', null, 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:2, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:4, asts:[1,2]}, opts:[{id:'o_n0', n:0},{id:'o_n2', n:2},{id:'o_n1', n:1}], correct:2, hints:['d2b_h3','d2b_h3', null], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:3}, {t:'rep', n:5, body:[{t:'add', n:2}]}], ans:13},
      {prog:[{t:'set', n:15}, {t:'rep', n:2, body:[{t:'add', n:-4}, {t:'add', n:1}]}], ans:9},
      {prog:[{t:'set', n:1}, {t:'rep', n:3, body:[{t:'rep', n:2, body:[{t:'add', n:2}]}, {t:'add', n:-1}]}], ans:10},
    ],
    B: {W:9, H:5, start:[8,4], goal:[0,0], stations:[[4,4],[1,1]], rocks:[[2,2],[6,2]], fuel:6, maxp:20, startImg:'saturne'},
  },
  d4: [
    {say:'d4_b1', W:{len:8, goal:7, asts:[2,5], goalImg:'savants'}, prog:[{t:'set', n:5}, {t:'rep', n:9, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:7}}, {patch:{n:4}}, {patch:{n:2}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:8, goal:7, asts:[2,5], goalImg:'savants'}, prog:[{t:'rep', n:7, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0],
      fixes:[{patch:{n:9}}, {patch:{n:8}}, {patch:{n:20}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:8, goal:7, asts:[3,6], goalImg:'savants'}, prog:[{t:'set', n:8}, {t:'rep', n:9, body:[{t:'if', c:'etoile', then:[{t:'av'}, {t:'add', n:-1}], els:[{t:'laser'}]}]}], path:[1,'body',0],
      fixes:[{patch:{c:'rien'}}, {patch:{c:'ast'}}, {patch:{c:'low'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,0], fuel:13, maxLines:5, maxBody:3, stations:[[4,3]], startImg:'saturne', goalImg:'savants',
    asts:['0,3','2,2','4,5','5,6','6,4','8,2','9,4','3,0','10,3','1,1','7,5','9,2']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};

