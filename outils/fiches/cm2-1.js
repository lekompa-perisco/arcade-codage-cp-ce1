/* KeyQuest 1 CM2 · Le retour du Professeur
   Programme : Révision — boucles, conditions et variables : ce qu'on sait déjà (réinvestir les notions du CM1).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Ici, il revient de la planète
   des Savants et atterrit en France (dans l'espace : pas de skin).
   Liens : maths (les nombres), anglais (Introduce yourself), monde (le territoire français, métropole et outre-mer). */
({
  niveau: 'cm2', n: 1, moteur: 'cm',
  titre: "Le retour du Professeur",
  carte: {
    resume: ["Le Professeur Pile Poil revient sur Terre pour un grand tour de France ! Mais l'ordinateur de sa fusée s'est endormi pendant les vacances. Réveille-le en révisant les boucles, les conditions et les variables, puis atterris en France.",
             "Professor Pile Poil is coming back to Earth for a big tour of France! But his rocket's computer fell asleep during the holidays. Wake it up by revising loops, conditions and variables, then land in France."],
    objectif: "Réinvestir les notions du CM1 : boucles (répéter un groupe d'instructions), conditions si… alors… sinon, variables (mettre, ajouter) et débogage.",
    notions: ["Une boucle répète une instruction ou tout un groupe d'instructions", "Condition si… alors… sinon", "Nombre de tours d'une boucle", "Variable : mettre et ajouter", "Déboguer : trouver la ligne fausse et la corriger", "Le territoire français : la métropole et les outre-mer"],
    competences: ["Remplacer un programme trop long par des boucles", "Choisir une condition qui marche dans plusieurs situations", "Suivre la valeur d'une variable ligne par ligne", "Gérer une réserve avec une variable (carburant, stations)", "Trouver et corriger la ligne qui a un bug", "Écrire un programme court avec des boucles"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Vous me reconnaissez ? C'est moi, le Professeur Pile Poil ! L'an dernier, grâce à vous, je suis rentré sur ma planète, la planète des Savants.",
           "Hello, Kompanions! Do you recognise me? It's me, Professor Pile Poil! Last year, thanks to you, I went back home to my planet, the Planet of the Scientists."],
    s1_b: ["Mais la Terre me manquait trop… Alors je reviens vous voir ! Et maintenant, vous êtes en CM2 : les plus grands de l'école !",
           "But I missed Earth too much… So I'm coming back to see you! And now you're in Year 6: the oldest children in the school!"],
    s2_a: ["Cette année, je veux faire un grand voyage avec vous : le grand tour de France ! La métropole, les outre-mer, l'histoire, les fleuves… je veux tout voir !",
           "This year, I want to go on a big journey with you: the big tour of France! Mainland France, the overseas territories, history, rivers… I want to see it all!"],
    s2_b: ["« Professeur ! Tes Kompagnons ont eu de longues vacances. Ils ont sûrement tout oublié : les boucles, les conditions, les variables… »",
           "“Professor! Your Kompanions have had a long holiday. They've surely forgotten everything: loops, conditions, variables…”"],
    s3_a: ["Oh non… Et pendant les vacances, l'ordinateur de ma fusée s'est endormi ! Il a oublié tous ses programmes. Sans lui, impossible de rentrer sur Terre.",
           "Oh no… And during the holidays, my rocket's computer fell asleep! It has forgotten all its programs. Without it, I can't get back to Earth."],
    s3_b: ["Kompagnon, montrons aux Savants que tu n'as rien oublié ! Réveillons l'ordinateur de bord en quatre défis. Ensuite, cap sur la Terre, et sur la France !",
           "Kompanion, let's show the Scientists you haven't forgotten a thing! Let's wake up the on-board computer in four challenges. Then, full speed to Earth, and to France!",
           "L'histoire (dessin animé)", "Scène 3 · le réveil de l'ordinateur"],
    // Les devinettes
    q1_q: ["Pour réveiller l'ordinateur, une première question. Regarde ce programme avec une boucle. Quel chemin fait la fusée ?",
           "To wake up the computer, a first question. Look at this program with a loop. Which path does the rocket take?"],
    q1_oa: ["Droite, droite, monter, et c'est tout ?", "Right, right, up, and that's all?"],
    q1_ob: ["Droite, droite, monter, trois fois de suite ?", "Right, right, up, three times in a row?"],
    q1_oc: ["Six fois à droite, puis trois fois monter ?", "Six times right, then three times up?"],
    q1_ha: ["La boucle dit : répète trois fois. Le groupe de flèches se fait trois fois, pas une seule !", "The loop says: repeat three times. The group of arrows happens three times, not just once!"],
    q1_hc: ["La boucle répète le groupe dans l'ordre : droite, droite, monter. Puis elle recommence au début du groupe.", "The loop repeats the group in order: right, right, up. Then it starts the group again."],
    q1_good: ["Bravo ! La boucle répète le groupe entier : droite, droite, monter… trois fois. Ça fait un escalier !", "Well done! The loop repeats the whole group: right, right, up… three times. It makes a staircase!"],
    q2_q: ["Deuxième question : que vaut carburant à la fin de ce programme ?", "Second question: what is fuel at the end of this program?"],
    q2_oa: ["Trois ?", "Three?"],
    q2_ob: ["Douze ?", "Twelve?"],
    q2_oc: ["Deux ?", "Two?"],
    q2_ha: ["Carburant vaut quatre, puis on ajoute moins deux. Ça fait combien ? Et ce nombre est-il plus petit que trois ?", "Fuel is four, then we add minus two. How much is that? And is that number smaller than three?"],
    q2_hc: ["Le programme ne s'arrête pas à la ligne deux : il reste encore la condition !", "The program doesn't stop at line two: there's still the condition!"],
    q2_good: ["Exactement ! Quatre moins deux, deux. Deux est plus petit que trois : la condition est vraie, on ajoute dix. Deux plus dix, douze !", "Exactly! Four minus two is two. Two is smaller than three: the condition is true, so we add ten. Two plus ten, twelve!"],
    // Les 3 outils
    def_1: ["L'ordinateur ouvre un œil ! Rappelons-lui nos trois outils de programmeurs.", "The computer is opening one eye! Let's remind it of our three programmer's tools."],
    def_2: ["La boucle répète des instructions, et même tout un groupe d'instructions.", "The loop repeats instructions, and even a whole group of instructions."],
    def_3: ["La condition fait choisir le programme : si c'est vrai, alors ceci, sinon cela.", "The condition makes the program choose: if it's true, then this, else that."],
    def_4: ["Et la variable : une boîte avec un nom, qui garde une valeur qui change. Allez, Kompagnon : au travail !", "And the variable: a box with a name, that keeps a value that changes. Come on, Kompanion: let's get to work!"],
    // L'écran des défis
    hub_0: ["L'ordinateur de bord a quatre modules endormis. Appuie sur le bouton vert pour réveiller le premier !", "The on-board computer has four sleeping modules. Press the green button to wake up the first one!"],
    hub_1: ["Le module des boucles est réveillé ! Au tour du module des conditions.", "The loops module is awake! Now for the conditions module."],
    hub_2: ["Deux modules réveillés ! Au tour du module des variables.", "Two modules awake! Now for the variables module."],
    hub_3: ["Plus qu'un module : la chasse aux bugs !", "Just one module left: the bug hunt!"],
    hub_done: ["Tout l'ordinateur est réveillé ! Appuie sur le bouton pour mettre le cap sur la Terre.", "The whole computer is awake! Press the button to head for Earth."],
    ok_1: ["Bravo ! Le module des boucles est réveillé.", "Well done! The loops module is awake."],
    ok_2: ["Bravo ! Le module des conditions est réveillé.", "Well done! The conditions module is awake."],
    ok_3: ["Bravo ! Le module des variables est réveillé.", "Well done! The variables module is awake."],
    ok_4: ["Bravo ! Plus aucun bug : l'ordinateur de bord est complètement réveillé !", "Well done! No more bugs: the on-board computer is wide awake!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles. Le robot réparateur doit rejoindre l'antenne. Son programme fait onze déplacements : c'est beaucoup trop long !", "Challenge number one: loops. The repair robot must reach the antenna. Its program makes eleven moves: that's far too long!"],
    d1_ruleA: ["Regarde bien : d'abord des pas à droite, puis un escalier, monter et droite. Remplis les deux boucles avec le bon nombre de tours, puis appuie sur Tester.", "Look carefully: first some steps to the right, then a staircase, up and right. Fill in both loops with the right number of turns, then press Test."],
    d1_badA: ["Raté ! Compte les pas à droite au début, puis compte les marches de l'escalier.", "Oops! Count the steps to the right at the start, then count the stairs of the staircase."],
    d1_goodA: ["Pile poil ! Onze déplacements en deux boucles !", "Spot on! Eleven moves in two loops!"],
    d1_introB: ["Deuxième antenne ! Cette fois, des rochers sont posés sur le chemin. Il faut trouver le bon groupe de trois flèches.", "Second antenna! This time, there are rocks on the path. You need to find the right group of three arrows."],
    d1_ruleB: ["Choisis les trois flèches qui se répètent, dans le bon ordre, puis le nombre de tours. Attention aux rochers !", "Choose the three arrows that repeat, in the right order, then the number of turns. Watch out for the rocks!"],
    d1_badB: ["Raté ! Regarde le chemin : quel groupe de trois flèches revient, encore et encore ?", "Oops! Look at the path: which group of three arrows comes back, again and again?"],
    d1_wall: ["Bonk ! Le robot a touché un rocher. Change l'ordre des flèches de ta boucle.", "Bonk! The robot hit a rock. Change the order of the arrows in your loop."],
    d1_goodB: ["Génial ! Trois flèches répétées trois fois : neuf déplacements en une seule boucle !", "Brilliant! Three arrows repeated three times: nine moves in a single loop!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. La fusée doit traverser trois couloirs d'astéroïdes jusqu'à la Terre.", "Challenge number two: conditions. The rocket must cross three asteroid lanes all the way to Earth."],
    d2_rule: ["Complète la condition, puis choisis combien de tours fait la boucle. Le même programme est testé dans les trois couloirs !", "Complete the condition, then choose how many turns the loop makes. The same program is tested in all three lanes!"],
    d2_boom: ["BOUM ! La fusée a avancé dans un astéroïde. Quand un astéroïde est devant, que doit-elle faire ?", "BOOM! The rocket moved into an asteroid. When there's an asteroid in front, what should it do?"],
    d2_stuck: ["Dans un des couloirs, la fusée ne s'est pas arrêtée sur la Terre. Vérifie ta condition, et compte bien les tours : chaque case et chaque tir comptent pour un tour.", "In one of the lanes, the rocket didn't stop on Earth. Check your condition, and count the turns carefully: each square and each shot counts as one turn."],
    d2_goodA: ["Pile poil ! Huit cases plus deux tirs : il fallait dix tours. Et ta condition marche dans les trois couloirs !", "Spot on! Eight squares plus two shots: it needed ten turns. And your condition works in all three lanes!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Lis le programme, regarde la situation, et dis-moi ce que fait la fusée.", "Now you're the robot! Read the program, look at the situation, and tell me what the rocket does."],
    d2b_q1: ["Attention, la condition a changé ! Il y a un astéroïde devant. Que fait la fusée ?", "Careful, the condition has changed! There's an asteroid in front. What does the rocket do?"],
    d2b_h1b: ["La condition demande : rien devant ? Ici, il y a un astéroïde. Alors la condition est fausse !", "The condition asks: nothing ahead? Here, there's an asteroid. So the condition is false!"],
    d2b_h1c: ["Il y a un sinon : quand la condition est fausse, la fusée fait ce qui est écrit après sinon.", "There's an else: when the condition is false, the rocket does what's written after else."],
    d2b_g1: ["Oui ! Un astéroïde est devant : rien devant, c'est faux. La fusée fait le sinon : elle tire le laser !", "Yes! There's an asteroid in front: nothing ahead is false. The rocket does the else: it fires the laser!"],
    d2b_q2: ["La variable carburant vaut deux. Que fait la fusée ?", "The fuel variable is two. What does the rocket do?"],
    d2b_h2b: ["Deux, est-ce plus petit que trois ? Alors la condition est vraie, ou fausse ?", "Is two smaller than three? So is the condition true, or false?"],
    d2b_h2c: ["La condition est vraie : la fusée fait ce qui est écrit après alors.", "The condition is true: the rocket does what's written after then."],
    d2b_g2: ["Exactement ! Deux est plus petit que trois : la condition est vraie, la fusée va faire le plein à la station.", "Exactly! Two is smaller than three: the condition is true, so the rocket goes to fill up at the station."],
    d2b_q3: ["Un astéroïde est juste devant, et la boucle fait trois tours. Combien de fois la fusée avance-t-elle ?", "There's an asteroid right in front, and the loop makes three turns. How many times does the rocket move forward?"],
    d2b_h3: ["Tour un : il y a un astéroïde devant, la fusée tire. Et aux tours deux et trois, qu'y a-t-il devant ?", "Turn one: there's an asteroid in front, so the rocket fires. And on turns two and three, what's in front?"],
    d2b_g3: ["Bravo ! Au premier tour, elle tire. Aux deux tours suivants, elle avance. Deux fois !", "Well done! On the first turn, it fires. On the next two turns, it moves forward. Twice!"],
    o_n3: ["Trois fois", "Three times", "Défi 2 · Le capteur (conditions)", "o_n3"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables. Suis la boîte carburant dans les programmes de l'ordinateur.", "Challenge number three: variables. Follow the fuel box through the computer's programs."],
    d3_rule: ["Mettre remplace le nombre dans la boîte. Ajouter le change. Attention aux boucles ! Que vaut carburant à la fin ?", "Set replaces the number in the box. Add changes it. Watch out for loops! What is fuel at the end?"],
    d3_q2: ["Deuxième programme : il y a deux lignes dans la boucle. Que vaut carburant à la fin ?", "Second program: there are two lines in the loop. What is fuel at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle. Que vaut carburant à la fin ?", "Last program, with a loop inside a loop. What is fuel at the end?"],
    d3_introB: ["Maintenant, va chercher la dernière pièce de l'ordinateur, à l'atelier. Tu as six de carburant, et chaque case en coûte un.", "Now, go and get the computer's last part, at the workshop. You have six fuel, and each square costs one."],
    d3_ruleB: ["Deux stations ajoutent cinq chacune. Passe par les deux, évite les astéroïdes, puis décolle.", "Two stations add five each. Go through both of them, avoid the asteroids, then take off."],
    d3_panne: ["Panne sèche ! La variable carburant est tombée à zéro. Il faut passer par les deux stations.", "Out of fuel! The fuel variable dropped to zero. You need to go through both stations."],
    d3_miss: ["La fusée ne s'est pas arrêtée sur l'atelier. Corrige ton programme.", "The rocket didn't stop on the workshop. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable carburant comme un vrai pilote.", "Spot on! You managed the fuel variable like a real pilot."],
    // Défi 4
    d4_intro: ["Dernier défi : trois programmes de l'ordinateur ont un bug. Lance chaque programme, regarde ce qui ne va pas, puis touche la ligne qui a le bug.", "Last challenge: three of the computer's programs have a bug. Run each program, see what goes wrong, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : la fusée doit arriver sur la Terre sans tomber en panne. Appuie sur Lancer.", "Program number one: the rocket must reach Earth without running out of fuel. Press Run."],
    d4_b2: ["Programme numéro deux : la fusée doit arriver sur la Terre en évitant les astéroïdes. Appuie sur Lancer.", "Program number two: the rocket must reach Earth while avoiding the asteroids. Press Run."],
    d4_b3: ["Programme numéro trois : la fusée doit avancer, et tirer quand un astéroïde est devant. Appuie sur Lancer.", "Program number three: the rocket must move forward, and fire when there's an asteroid in front. Press Run."],
    d4_ok1: ["Pile poil ! Huit cases à parcourir : il fallait huit de carburant au départ.", "Spot on! Eight squares to travel: it needed eight fuel at the start."],
    d4_ok2: ["Bravo ! Huit cases plus deux tirs : dix tours de boucle.", "Well done! Eight squares plus two shots: ten turns of the loop."],
    d4_ok3: ["Génial ! Ne rien faire, ça bloque la fusée. Quand un astéroïde est devant, il faut tirer !", "Brilliant! Doing nothing leaves the rocket stuck. When there's an asteroid in front, it has to fire!"],
    d4_short: ["La fusée s'est arrêtée avant la Terre. Quelle ligne a le bug ? Touche-la.", "The rocket stopped before Earth. Which line has the bug? Tap it."],
    d4_far: ["La fusée a dépassé la Terre, elle est perdue dans l'espace ! Quelle ligne a le bug ? Touche-la.", "The rocket went past Earth, it's lost in space! Which line has the bug? Tap it."],
    d4_panne: ["Panne sèche ! La variable carburant est tombée à zéro avant la Terre. Quelle ligne a le bug ? Touche-la.", "Out of fuel! The fuel variable dropped to zero before Earth. Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["L'ordinateur de bord est réveillé ! Dernière mission : partir de la Lune et atterrir sur la Terre, sans toucher les débris qui tournent autour.", "The on-board computer is awake! Last mission: leave the Moon and land on Earth, without touching the space junk flying around it."],
    t_2: ["Allume le radar pour voir les débris cachés !", "Switch on the radar to see the hidden space junk!"],
    t_code: ["Voilà les débris ! Écris le programme jusqu'à la Terre. Cinq lignes maximum, et quatorze de carburant : passe par la station !", "There's the space junk! Write the program to get to Earth. Five lines maximum, and fourteen fuel: go through the station!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_ast: ["Bip bip bip ! Le radar a vu un débris juste devant : la fusée s'arrête net. Change ton programme pour le contourner !", "Beep beep beep! The radar saw some space junk right in front: the rocket stops dead. Change your program to go around it!"],
    t_panne: ["Panne sèche ! La variable carburant est tombée à zéro. As-tu fait le plein à la station ?", "Out of fuel! The fuel variable dropped to zero. Did you fill up at the station?"],
    t_miss: ["La fusée s'est arrêtée, mais pas sur la Terre. Corrige ton programme.", "The rocket stopped, but not on Earth. Fix your program."],
    t_win: ["Pile poil ! Atterrissage parfait sur la Terre !", "Spot on! A perfect landing on Earth!"],
    t_final: ["Regarde, Kompagnon : la France ! Là, l'Hexagone, c'est la métropole. Et tout autour du monde, il y a les outre-mer : la Guadeloupe, la Martinique, la Guyane, La Réunion, Mayotte, et bien d'autres. Notre grand tour de France peut commencer !",
              "Look, Kompanion: France! There, the Hexagon is mainland France. And all around the world, there are the overseas territories: Guadeloupe, Martinique, French Guiana, Réunion, Mayotte, and many more. Our big tour of France can begin!"],
    end_p: ["Bravo, Kompagnon ! Tu n'as rien oublié : boucles, conditions, variables. Le grand tour de France peut commencer !", "Well done, Kompanion! You haven't forgotten a thing: loops, conditions, variables. The big tour of France can begin!"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["Le retour\ndu Professeur", "The Professor\nis back"],
    ui_i_ordi: ["ORDINATEUR DE BORD", "ON-BOARD COMPUTER", "Écran · l'histoire", "Étiquette ordinateur endormi"],
    ui_i_france: ["LA FRANCE : MÉTROPOLE ET OUTRE-MER", "FRANCE: MAINLAND AND OVERSEAS", "Écran · l'histoire", "Étiquette carte de France"],
    ui_q_h1: ["LE RÉVEIL DE L'ORDINATEUR (1/2)", "WAKING UP THE COMPUTER (1/2)"],
    ui_q_h2: ["LE RÉVEIL DE L'ORDINATEUR (2/2)", "WAKING UP THE COMPUTER (2/2)"],
    ui_tools_h: ["LES 3 OUTILS : ON RÉVISE !", "THE 3 TOOLS: LET'S REVISE!"],
    ui_t1_d: ["**Répéter** une instruction, ou tout un **groupe** d'instructions.", "**Repeat** an instruction, or a whole **group** of instructions."],
    ui_tools_btn: ["Réveiller l'ordinateur", "Wake up the computer"],
    ui_hub_h: ["L'ORDINATEUR DE BORD", "THE ON-BOARD COMPUTER"],
    ui_hub_note: ["Chaque défi réussi réveille un module.", "Each challenge you pass wakes up a module."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Deux boucles, puis les rochers", "Two loops, then the rocks"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Condition + nombre de tours", "Condition + number of turns"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Le carburant et les stations", "Fuel and stations"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs à corriger", "Three bugs to fix"],
    ui_done_btn: ["Cap sur la Terre", "Head for Earth"],
    ui_d1_h: ["DÉFI 1 · LES BOUCLES", "CHALLENGE 1 · LOOPS"],
    ui_d1_long: ["Le programme trop long (11 déplacements)", "The program that's too long (11 moves)"],
    ui_d1_loops: ["Ton programme avec deux boucles", "Your program with two loops"],
    ui_d1_hB: ["DÉFI 1 · LES ROCHERS", "CHALLENGE 1 · THE ROCKS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 couloirs)", "The program (tested in the 3 lanes)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_hB: ["DÉFI 3 · CAP SUR L'ATELIER", "CHALLENGE 3 · OFF TO THE WORKSHOP"],
    ui_d3_r2: ["si la fusée est sur une station : ajouter 5 à carburant (une fois par station)", "if the rocket is on a station: add 5 to fuel (once per station)"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["L'ARRIVÉE SUR TERRE", "ARRIVING ON EARTH"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_b_q1: ["Question 1 : la boucle", "Question 1: the loop"],
    ui_b_q2: ["Question 2 : la variable", "Question 2: the variable"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["L'arrivée sur Terre", "Arriving on Earth"],
    ui_b_tries: ["Essais pour l'arrivée sur Terre", "Tries for arriving on Earth"],
  },
})
/* @@CODE */
function ordiSvg(done){
  const mod = (x, y, c, i) => `<rect x="${x}" y="${y}" width="56" height="44" fill="${c}" stroke="#120a2e" stroke-width="3"/>
    <rect x="${x+8}" y="${y+10}" width="40" height="6" fill="#120a2e" opacity=".35"/><rect x="${x+8}" y="${y+22}" width="${i < done ? 40 : 18}" height="6" fill="#120a2e" opacity=".35"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <g stroke="#120a2e" stroke-width="3">
      <rect x="12" y="14" width="146" height="170" fill="#2a1f70"/>
      <rect x="22" y="24" width="126" height="34" fill="${done >= 4 ? '#7ff7ff' : '#140c3c'}"/>
      <rect x="40" y="184" width="90" height="14" fill="#8a8aa8"/><rect x="24" y="198" width="122" height="14" fill="#5a5470"/>
    </g>
    <text x="85" y="46" font-family="Press Start 2P, monospace" font-size="9" fill="${done >= 4 ? '#120a2e' : '#7ff7ff'}" text-anchor="middle">${done >= 4 ? 'OK !' : 'Z z z'}</text>
    ${mod(24, 68, C(0), 0)}${mod(90, 68, C(1), 1)}${mod(24, 124, C(2), 2)}${mod(90, 124, C(3), 3)}`);
}
/* petite carte : la métropole et les outre-mer (pour la fin de l'histoire) */
const franceSvg = () => `<svg viewBox="0 0 160 90" shape-rendering="crispEdges" style="width:100%;height:auto" aria-hidden="true">
  <rect width="160" height="90" fill="#3a7bd5"/>
  <path d="M62 14h10v-4h8v4h10v6h6v8h4v10h-4v8h4v8h-8v6h-10v4h-14v-4h-8v-8h-4v-10h-6v-8h4v-6h8z" fill="#5fd35a" stroke="#120a2e" stroke-width="2"/>
  <rect x="98" y="62" width="4" height="6" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/>
  <rect x="12" y="20" width="6" height="5" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/><rect x="14" y="30" width="5" height="5" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/>
  <rect x="14" y="52" width="12" height="12" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/>
  <rect x="138" y="56" width="7" height="7" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/><rect x="130" y="40" width="5" height="5" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/>
  <rect x="140" y="12" width="8" height="5" fill="#5fd35a" stroke="#120a2e" stroke-width="1"/>
</svg>`;
const CFG = {
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('sky');
        put(`<img class="actor" src="${A.savants}" alt="La planète des Savants" style="left:70%;top:10%;width:20%">`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:14%;width:13%">`);
        await talk('s1_a', my);
        const r = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:74%;top:56%;width:5%;transform:rotate(-90deg)">`);
        await wait(100, my); r.style.left = '40%'; beep(500,100);
        await talk('s1_b', my);
      },
      async my => {
        clear('sky');
        put(`<img class="actor" src="${A.terre}" alt="La Terre" style="left:62%;top:10%;width:22%">`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:8%;top:14%;width:13%">`);
        await talk('s2_a', my);
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:6%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <img src="${A.savants}" alt="" style="width:18%"><div class="heads" style="display:flex;gap:6%;justify-content:center;width:100%"></div></div>`);
        const hd = $('.heads', box);
        ['hue-rotate(80deg)','hue-rotate(200deg)','hue-rotate(300deg)'].forEach(f => hd.appendChild(h(`<img src="${A.tete}" alt="Un savant" style="width:14%;filter:${f}">`)));
        beep(900,80); setTimeout(() => beep(700,120), 150);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky lab');
        put(`<img class="actor" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:8%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_ordi')}</div>
          <div class="zz" style="font-family:var(--f-pixel);font-size:clamp(16px,3vw,34px);color:var(--muted);padding:4% 0">Z z z…</div></div>`);
        for (let k = 0; k < 3; k++){ beep(180 - k*20, 200); await wait(300, my); }
        await talk('s3_a', my);
        const z = $('.zz', box); z.style.color = 'var(--yellow)'; z.textContent = '?  ?  ?'; beep(700, 80);
        const p = $('.actor', document.querySelector('.layers')) || null; if (p) p.classList.add('bob');
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear('sky'); put(`<img class="actor" src="${A.terre}" alt="" style="left:62%;top:10%;width:22%">`); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:14%;width:13%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:3, body:[{t:'mv', d:'R'}, {t:'mv', d:'R'}, {t:'mv', d:'U'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(7, 4, {start:[0,3], path:['R','R','U'], who:A.fusee})},
        {id:'q1_ob', pic:() => miniBoard(7, 4, {start:[0,3], path:['R','R','U','R','R','U','R','R','U'], who:A.fusee})},
        {id:'q1_oc', pic:() => miniBoard(7, 4, {start:[0,3], path:['R','R','R','R','R','R','U','U','U'], who:A.fusee})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:4}, {t:'add', n:-2}, {t:'if', c:'low', then:[{t:'add', n:10}], els:[{t:'add', n:1}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">3</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">12</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`}]},
  ],
  hub: {svg: ordiSvg, here:0, voyage:[['savants','ui_pl_savants'],['saturne','ui_pl_saturne'],['jupiter','ui_pl_jupiter'],['mars','ui_pl_mars'],['terre','ui_pl_terre']]},
  d1: {
    A: {W:8, H:5, start:[0,4], goal:[7,0], long:['R','R','R','U','R','U','R','U','R','U','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'mv', d:'R'}]}, {t:'rep', nSlot:'b', body:[{t:'mv', d:'U'}, {t:'mv', d:'R'}]}],
        types:{a:'num', b:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:7, H:5, start:[0,4], goal:[6,1], walls:['1,3','3,2','5,1','2,1','0,1'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:9, goal:8, asts:[2,6], ms:240, goalImg:'terre'}, {len:9, goal:8, asts:[4,5], ms:240, goalImg:'terre'}, {len:9, goal:8, asts:[1,7], ms:240, goalImg:'terre'}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[8,9,10,11,12]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'rien', then:[{t:'av'}], els:[{t:'laser'}]}], scene:{len:3, asts:[1]}, opts:[{id:'o_laser', pic:'laser'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h1b', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:2, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h2b', 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:4, asts:[1]}, opts:[{id:'o_n1', n:1},{id:'o_n2', n:2},{id:'o_n3', n:3}], correct:1, hints:['d2b_h3', null, 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:5}, {t:'rep', n:3, body:[{t:'add', n:4}]}], ans:17},
      {prog:[{t:'set', n:20}, {t:'rep', n:3, body:[{t:'add', n:-5}, {t:'add', n:2}]}], ans:11},
      {prog:[{t:'set', n:2}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:1}]}, {t:'add', n:2}]}], ans:12},
    ],
    B: {W:9, H:5, start:[0,4], goal:[8,0], stations:[[4,4],[5,1]], rocks:[[2,3],[6,2],[7,3],[3,1]], fuel:6, maxp:20, startImg:'mars'},
  },
  d4: [
    {say:'d4_b1', W:{len:9, goal:8, asts:[3,6], goalImg:'terre'}, prog:[{t:'set', n:6}, {t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:8}}, {patch:{n:5}}, {patch:{n:3}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:9, goal:8, asts:[2,5], goalImg:'terre'}, prog:[{t:'rep', n:8, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0],
      fixes:[{patch:{n:10}}, {patch:{n:9}}, {patch:{n:12}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:9, goal:8, asts:[4,7], goalImg:'terre'}, prog:[{t:'rep', n:10, body:[{t:'if', c:'rien', then:[{t:'av'}], els:[{t:'nop'}]}]}], path:[0,'body',0,'els',0],
      fixes:[{patch:{t:'laser'}}, {patch:{t:'av'}}, {patch:{t:'station'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,0], fuel:14, maxLines:5, maxBody:3, stations:[[5,3]], startImg:'lune', goalImg:'terre',
    asts:['1,6','3,5','0,3','3,1','4,5','6,4','8,2','9,4','10,3','2,1','7,5','9,2','4,0']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
