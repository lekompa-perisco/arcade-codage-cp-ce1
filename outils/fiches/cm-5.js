/* KeyQuest 5 CM1 · Le stylo du robot
   Programme : Géométrie — construire des figures avec des boucles (tracer carré et rectangle avec une boucle).
   Fil de l'histoire CM1 (KQ 4 à 8) : le voyage au Moyen Âge continue. Le Professeur arrive sur le chantier
   d'une cathédrale : le maître bâtisseur trace ses plans par terre, avec des carrés, des rectangles et des angles droits.
   Le Professeur devient le robot qui porte un grand stylo : partout où il passe, il laisse un trait.
   Défi 1 A : le programme trop long trace le tour d'un rectangle ; on l'écrit avec une boucle par côté.
   Liens : maths (angles droits et polygones), anglais (shapes), monde (les cathédrales, la géométrie des bâtisseurs). */
({
  niveau: 'cm', n: 5, moteur: 'cm',
  titre: "Le stylo du robot",
  carte: {
    resume: ["Au Moyen Âge, le maître bâtisseur trace les plans de sa cathédrale : des carrés, des rectangles, des angles droits. Programme le stylo du robot avec des boucles pour dessiner ses figures sans te tromper !",
             "In the Middle Ages, the master builder draws the plans of his cathedral: squares, rectangles, right angles. Program the robot's pen with loops to draw his shapes without a single mistake!"],
    objectif: "Tracer un carré et un rectangle avec des boucles (une boucle par côté) et réinvestir conditions, variables et débogage.",
    notions: ["Une boucle par côté pour tracer une figure", "Le carré : quatre côtés égaux et quatre angles droits", "Le rectangle : les côtés opposés ont la même longueur", "Boucle dans une boucle", "Variable : l'encre qui diminue à chaque trait", "Les cathédrales : la géométrie des bâtisseurs"],
    competences: ["Écrire le tour d'un rectangle avec une boucle par côté", "Reconnaître un carré et un rectangle à partir d'un programme", "Contourner un obstacle en répétant un motif", "Choisir une condition qui marche dans plusieurs situations", "Suivre la valeur d'une variable ligne par ligne", "Trouver et corriger la ligne qui a un bug"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! La machine à voyager dans le temps nous emmène encore au Moyen Âge. Regarde : on construit une immense cathédrale !",
           "Hello, Kompanions! The time machine is taking us to the Middle Ages again. Look: they're building a huge cathedral!"],
    s1_b: ["Des centaines d'ouvriers taillent les pierres et les hissent tout en haut. Il faudra plus de cent ans pour la finir !",
           "Hundreds of workers are cutting stones and lifting them right to the top. It will take more than a hundred years to finish it!"],
    s2_a: ["« Bienvenue, voyageur ! Je suis le maître bâtisseur. Avant de construire, je trace les plans par terre : des carrés, des rectangles, des angles droits. »",
           "“Welcome, traveller! I'm the master builder. Before building, I draw the plans on the ground: squares, rectangles, right angles.”"],
    s2_b: ["« Mais les plans sont immenses, et mes ouvriers se trompent dans les mesures. On dit que tu as un robot avec un stylo magique… »",
           "“But the plans are huge, and my workers get the measurements wrong. They say you have a robot with a magic pen…”"],
    s3_a: ["Mon grand stylo ! Je deviens le robot : je marche avec le stylo, et il trace un trait sur chaque case où je passe. Pour un carré ou un rectangle, il suffit de répéter chaque côté avec une boucle.",
           "My big pen! I become the robot: I walk with the pen, and it draws a line on every square I go over. For a square or a rectangle, you just repeat each side with a loop."],
    s3_b: ["Kompagnon, programme le stylo du robot. Quatre défis, et les plans de la cathédrale seront parfaits !",
           "Kompanion, program the robot's pen. Four challenges, and the cathedral plans will be perfect!",
           "L'histoire (dessin animé)", "Scène 3 · le stylo du robot"],
    // Les devinettes
    q1_q: ["Première question du maître bâtisseur : regarde ce programme, avec une boucle pour chaque côté. Quelle figure trace le stylo ?",
           "The master builder's first question: look at this program, with one loop for each side. Which shape does the pen draw?"],
    q1_oa: ["Deux côtés seulement ?", "Only two sides?"],
    q1_ob: ["Un rectangle, plus long que haut ?", "A rectangle, longer than it is tall?"],
    q1_oc: ["Un carré de trois cases de côté ?", "A square with sides three squares long?"],
    q1_ha: ["Le stylo ne s'arrête pas après deux côtés : il y a quatre boucles, donc quatre côtés.", "The pen doesn't stop after two sides: there are four loops, so four sides."],
    q1_hb: ["Regarde bien les nombres : chaque boucle répète trois fois. Les quatre côtés ont la même longueur !", "Look carefully at the numbers: each loop repeats three times. All four sides are the same length!"],
    q1_good: ["Bravo ! Quatre côtés de trois cases, tous égaux, et quatre angles droits : c'est un carré !",
              "Well done! Four sides of three squares, all equal, and four right angles: it's a square!"],
    q2_q: ["Deuxième question : que vaut encre à la fin de ce programme ?",
           "Second question: what is ink at the end of this program?"],
    q2_oa: ["Zéro ?", "Zero?"],
    q2_ob: ["Six ?", "Six?"],
    q2_oc: ["Un ?", "One?"],
    q2_ha: ["Quatre moins trois, un. Un, est-ce plus petit que trois ? Alors le stylo fait le alors, pas le sinon.", "Four minus three is one. Is one smaller than three? Then the pen does the then, not the else."],
    q2_hc: ["Le programme ne s'arrête pas après la boucle : il reste encore la condition !", "The program doesn't stop after the loop: there's still the condition!"],
    q2_good: ["Exactement ! Quatre moins trois, un. Un est plus petit que trois : on remplit le stylo, plus cinq. Un plus cinq, six !",
              "Exactly! Four minus three is one. One is smaller than three: we fill the pen, plus five. One plus five is six!"],
    def_1: ["Avant de tracer les plans, révisons nos trois outils.", "Before drawing the plans, let's revise our three tools."],
    def_2: ["La boucle répète des instructions. Une boucle par côté, et le stylo trace un carré ou un rectangle.", "The loop repeats instructions. One loop for each side, and the pen draws a square or a rectangle."],
    def_3: ["La condition fait choisir le robot : si c'est vrai, alors ceci, sinon cela.", "The condition makes the robot choose: if it's true, then this, else that."],
    def_4: ["La variable garde une valeur qui change, comme l'encre du stylo. Allez, Kompagnon : aux plans !", "The variable keeps a value that changes, like the pen's ink. Come on, Kompanion: to the plans!"],
    def_mot: ["Le mot du jour, c'est figure. Répète avec moi : pour tracer une figure, une boucle par côté !", "The word of the day is shape. Say it with me: to draw a shape, one loop for each side!", "La devinette et les 3 outils", "Mot du jour · répète avec moi"],
    ui_algo_w_h: ["LE MOT DU JOUR", "WORD OF THE DAY", "Écran · la devinette", "Titre mot du jour"],
    ui_algo_w: ["FIGURE", "SHAPE", "Écran · la devinette", "Le mot du jour"],
    ui_algo_w_d: ["Une **figure**, comme un carré, se trace avec des **boucles** : une par côté.", "A **shape**, like a square, is drawn with **loops**: one for each side.", "Écran · la devinette", "Mot du jour · définition"],
    // L'écran des défis
    hub_0: ["Quatre défis pour tracer les quatre côtés du grand carré. Appuie sur le bouton vert pour le premier !", "Four challenges to draw the four sides of the big square. Press the green button for the first one!"],
    hub_1: ["Premier côté tracé ! Au tour des conditions.", "First side drawn! Now for conditions."],
    hub_2: ["Deux côtés ! Au tour des variables.", "Two sides! Now for variables."],
    hub_3: ["Trois côtés ! Dernier défi : la chasse aux bugs.", "Three sides! Last challenge: the bug hunt."],
    hub_done: ["Quatre côtés égaux, quatre angles droits : le grand carré est fini ! Appuie sur le bouton pour tracer le chemin de la cathédrale.", "Four equal sides, four right angles: the big square is finished! Press the button to draw the path to the cathedral."],
    ok_1: ["Bravo ! Le côté des boucles est tracé.", "Well done! The loops side is drawn."],
    ok_2: ["Bravo ! Le côté des conditions est tracé.", "Well done! The conditions side is drawn."],
    ok_3: ["Bravo ! Le côté des variables est tracé.", "Well done! The variables side is drawn."],
    ok_4: ["Bravo ! Le dernier côté est tracé : le carré est fermé !", "Well done! The last side is drawn: the square is closed!"],
    // Défi 1
    d1_intro: ["Défi des boucles ! Le stylo doit tracer le plan d'une salle de la cathédrale : un rectangle. Le programme fait dix-huit déplacements. Beaucoup trop long !", "The loops challenge! The pen must draw the plan of a room in the cathedral: a rectangle. The program makes eighteen moves. Far too long!"],
    d1_ruleA: ["Avec une boucle par côté, c'est plus court. Les deux premiers côtés sont déjà écrits. Dans un rectangle, les côtés d'en face ont la même longueur : complète les deux derniers.", "With one loop for each side, it's shorter. The first two sides are already written. In a rectangle, opposite sides are the same length: complete the last two."],
    d1_badA: ["Raté ! Le stylo doit revenir à son point de départ pour fermer le rectangle. Regarde la longueur du côté d'en face.", "Oops! The pen must come back to its starting point to close the rectangle. Look at the length of the opposite side."],
    d1_goodA: ["Pile poil ! Six, trois, six, trois : un rectangle parfait, en quatre lignes !", "Spot on! Six, three, six, three: a perfect rectangle, in four lines!"],
    d1_introB: ["Deuxième partie : des blocs de pierre carrés sont posés sur le chantier. Le stylo doit faire le tour de chaque bloc par le haut.", "Part two: square stone blocks are sitting on the building site. The pen must go round each block over the top."],
    d1_ruleB: ["Choisis les sept flèches d'un détour autour d'un bloc, puis le nombre de détours.", "Choose the seven arrows of one detour around a block, then the number of detours."],
    d1_badB: ["Raté ! Regarde un seul bloc : de combien de cases faut-il monter pour passer au-dessus ? Et combien de cases à droite ?", "Oops! Look at just one block: how many squares do you need to go up to get over it? And how many squares to the right?"],
    d1_wall: ["Bonk ! Le stylo a touché un bloc de pierre. Change les flèches de ta boucle.", "Bonk! The pen hit a stone block. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Sept flèches répétées trois fois : vingt et un traits, en une seule boucle !", "Brilliant! Seven arrows repeated three times: twenty-one lines, in a single loop!"],
    // Défi 2
    d2_intro: ["Défi des conditions ! Des blocs de pierre bloquent les allées du chantier. Quand un bloc est devant, il faut le tailler.", "The conditions challenge! Stone blocks are blocking the paths of the building site. When there's a block in front, you have to cut it."],
    d2_rule: ["Complète la condition, et le nombre de tours. Le programme est testé dans les trois allées !", "Complete the condition, and the number of turns. The program is tested on all three paths!"],
    d2_empty: ["Il manque encore un bloc dans ta condition !", "There's still a block missing in your condition!"],
    d2_boom: ["Bonk ! Le stylo a foncé dans un bloc de pierre. Quand un bloc est devant, que doit-il faire ?", "Bonk! The pen crashed into a stone block. When there's a block in front, what should it do?"],
    d2_stuck: ["Le stylo ne s'est pas arrêté sur la cathédrale dans une des allées. Vérifie ta condition, et compte bien les tours : chaque case et chaque bloc taillé comptent pour un tour.", "On one of the paths, the pen didn't stop on the cathedral. Check your condition, and count the turns carefully: each square and each block cut counts as one turn."],
    d2_goodA: ["Pile poil ! Neuf cases plus trois blocs : il fallait douze tours. Et ta condition marche partout !", "Spot on! Nine squares plus three blocks: it needed twelve turns. And your condition works everywhere!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Le maître bâtisseur te pose trois questions.", "Now you're the robot! The master builder asks you three questions."],
    d2b_q1: ["Il y a deux blocs de pierre devant. Combien de fois le stylo avance-t-il ?", "There are two stone blocks in front. How many times does the pen move forward?"],
    d2b_q2: ["La variable encre vaut un. Que fait le robot ?", "The ink variable is one. What does the robot do?"],
    d2b_q3: ["Encre vaut six. Après ce programme, que vaut encre ?", "Ink is six. After this program, what is ink?"],
    d2b_h1a: ["Tour un : il taille le premier bloc. Tour deux : rien devant, il avance. Et ensuite ?", "Turn one: he cuts the first block. Turn two: nothing in front, he moves forward. And then?"],
    d2b_h1c: ["Quatre tours, mais pas quatre pas : quand il taille un bloc, il n'avance pas !", "Four turns, but not four steps: when he cuts a block, he doesn't move forward!"],
    d2b_h2a: ["Un, est-ce plus petit que trois ? Alors la condition est vraie : il fait le alors.", "Is one smaller than three? Then the condition is true: he does the then."],
    d2b_h2c: ["Il y a un alors et un sinon : le robot fait toujours l'un des deux !", "There's a then and an else: the robot always does one of the two!"],
    d2b_h3: ["La boucle fait deux tours, et chaque tour enlève deux. Six moins deux, puis encore moins deux…", "The loop makes two turns, and each turn takes away two. Six minus two, then minus two again…"],
    d2b_h3b: ["Ajouter moins deux, ça enlève deux, ça n'ajoute pas !", "Adding minus two takes two away, it doesn't add!", "Défi 2 · Le capteur (conditions)", "Question 3 · si huit"],
    d2b_g1: ["Bravo ! Il taille, il avance, il taille, il avance : deux pas !", "Well done! He cuts, he moves, he cuts, he moves: two steps!"],
    d2b_g2: ["Oui ! Un est plus petit que trois : l'encre est presque vide, il va à l'encrier.", "Yes! One is smaller than three: the ink is nearly empty, so he goes to the inkwell."],
    d2b_g3: ["Exactement ! Six moins deux, quatre. Quatre moins deux, deux !", "Exactly! Six minus two is four. Four minus two is two!"],
    o_n4: ["Quatre fois", "Four times"],
    o_v8: ["Huit", "Eight"],
    o_v2: ["Deux", "Two"],
    // Défi 3
    d3_intro: ["Défi des variables ! Le stylo use de l'encre à chaque trait. Suis la boîte encre dans les programmes du maître bâtisseur.", "The variables challenge! The pen uses ink for every line. Follow the ink box through the master builder's programs."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Attention aux boucles ! Que vaut encre à la fin ?", "Set replaces the number, add changes it. Watch out for loops! What is ink at the end?"],
    d3_q2: ["Deuxième programme : que vaut encre à la fin ?", "Second program: what is ink at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle. Que vaut encre à la fin ?", "Last program, with a loop inside a loop. What is ink at the end?"],
    d3_introB: ["Maintenant, trace le chemin jusqu'à la cathédrale. Le stylo a quatre d'encre, et chaque case en coûte un.", "Now, draw the path to the cathedral. The pen has four ink, and each square costs one."],
    d3_ruleB: ["Les encriers ajoutent cinq chacun, et des blocs de pierre bloquent certaines cases. Trouve le bon chemin, puis trace.", "The inkwells add five each, and stone blocks are in some squares. Find the right path, then draw."],
    d3_panne: ["Plus d'encre ! La variable encre est tombée à zéro. Il faut passer par les encriers.", "Out of ink! The ink variable dropped to zero. You need to go past the inkwells."],
    d3_out: ["Oups ! Le stylo est sorti du plan. Change tes flèches.", "Oops! The pen went off the plan. Change your arrows."],
    d3_ast: ["Bonk ! Un bloc de pierre bloque le chemin. Contourne-le !", "Bonk! A stone block is in the way. Go around it!"],
    d3_miss: ["Le stylo ne s'est pas arrêté sur la cathédrale. Corrige ton programme.", "The pen didn't stop on the cathedral. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable encre comme un vrai maître bâtisseur.", "Spot on! You managed the ink variable like a real master builder."],
    // Défi 4
    d4_intro: ["Dernier défi : trois programmes du stylo ont un bug. Lance chaque programme, puis touche la ligne qui a le bug.", "Last challenge: three of the pen's programs have a bug. Run each program, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : le stylo doit arriver à la cathédrale sans manquer d'encre. Appuie sur Lancer.", "Program number one: the pen must reach the cathedral without running out of ink. Press Run."],
    d4_b2: ["Programme numéro deux : une boucle dans une boucle. Le stylo doit s'arrêter pile sur la cathédrale. Appuie sur Lancer.", "Program number two: a loop inside a loop. The pen must stop right on the cathedral. Press Run."],
    d4_b3: ["Programme numéro trois : le stylo doit tailler chaque bloc de pierre avant d'avancer. Appuie sur Lancer.", "Program number three: the pen must cut each stone block before moving on. Press Run."],
    d4_short: ["Le stylo s'est arrêté avant la cathédrale. Quelle ligne a le bug ? Touche-la.", "The pen stopped before the cathedral. Which line has the bug? Tap it."],
    d4_far: ["Le stylo a dépassé la cathédrale, il est sorti du plan !", "The pen went past the cathedral, it's off the plan!"],
    d4_boom: ["Bonk ! Le stylo a foncé dans un bloc de pierre. Quelle ligne a le bug ? Touche-la.", "Bonk! The pen crashed into a stone block. Which line has the bug? Tap it."],
    d4_stuck: ["Le stylo taille des blocs qui n'existent pas, et il n'avance jamais !", "The pen is cutting blocks that aren't there, and it never moves forward!"],
    d4_panne: ["Plus d'encre ! La variable encre est tombée à zéro avant la cathédrale. Quelle ligne a le bug ? Touche-la.", "Out of ink! The ink variable dropped to zero before the cathedral. Which line has the bug? Tap it."],
    d4_ok1: ["Pile poil ! Huit cases à tracer : il fallait huit d'encre au départ.", "Spot on! Eight squares to draw: it needed eight ink at the start."],
    d4_ok2: ["Bravo ! Trois fois quatre, douze tours : neuf cases plus trois blocs.", "Well done! Three times four, twelve turns: nine squares plus three blocks."],
    d4_ok3: ["Génial ! Si un bloc est devant, alors on le taille. Sinon, on avance !", "Brilliant! If there's a block in front, then we cut it. Else, we move forward!"],
    // Le grand chemin
    t_1: ["Les plans sont parfaits ! Dernière mission : tracer le grand chemin du chantier, jusqu'à la cathédrale.", "The plans are perfect! Last mission: draw the big path across the building site, all the way to the cathedral."],
    t_2: ["Regarde dans la longue-vue pour voir les blocs de pierre cachés !", "Look through the spyglass to see the hidden stone blocks!"],
    t_radar: ["Je regarde bien… à gauche… à droite… voilà !", "I'm looking carefully… left… right… there!"],
    t_code: ["Voilà les blocs ! Écris le programme jusqu'à la cathédrale. Cinq lignes maximum, et onze d'encre : passe par l'encrier !", "There are the blocks! Write the program to the cathedral. Five lines maximum, and eleven ink: go past the inkwell!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le stylo est sorti du plan. Corrige ton programme.", "Oops! The pen went off the plan. Fix your program."],
    t_ast: ["Bonk ! Un bloc de pierre est juste devant : le stylo s'arrête net. Change ton programme pour le contourner !", "Bonk! There's a stone block right in front: the pen stops dead. Change your program to go around it!"],
    t_panne: ["Plus d'encre ! La variable encre est tombée à zéro. As-tu pensé à l'encrier ?", "Out of ink! The ink variable dropped to zero. Did you remember the inkwell?"],
    t_miss: ["Le stylo s'est arrêté, mais pas sur la cathédrale. Corrige ton programme.", "The pen stopped, but not on the cathedral. Fix your program."],
    t_win: ["Pile poil ! Le grand chemin est tracé jusqu'à la cathédrale !", "Spot on! The big path is drawn all the way to the cathedral!"],
    t_final: ["Écoute, Kompagnon : le maître bâtisseur applaudit ! Avec tes carrés, tes rectangles et tes angles droits, ses ouvriers vont construire la plus belle cathédrale du royaume. Merci, merci, merci !",
              "Listen, Kompanion: the master builder is clapping! With your squares, your rectangles and your right angles, his workers will build the most beautiful cathedral in the kingdom. Thank you, thank you, thank you!"],
    end_p: ["Bravo, Kompagnon ! Ton stylo a tracé les plans de la cathédrale !", "Well done, Kompanion! Your pen drew the cathedral plans!"],
    // Écran
    ui_title: ["Le stylo\ndu robot", "The robot's\npen"],
    ui_i_prog: ["PROGRAMME DU STYLO", "THE PEN'S PROGRAM"],
    ui_i_msg: ["MESSAGE DU MAÎTRE BÂTISSEUR", "MESSAGE FROM THE MASTER BUILDER"],
    ui_q_h1: ["QUESTION DU BÂTISSEUR (1/2)", "THE BUILDER'S QUESTION (1/2)"],
    ui_q_h2: ["QUESTION DU BÂTISSEUR (2/2)", "THE BUILDER'S QUESTION (2/2)"],
    ui_tools_h: ["LES OUTILS DU BÂTISSEUR", "THE BUILDER'S TOOLS"],
    ui_t1_d: ["Une boucle par côté : la boucle **trace les figures**.", "One loop for each side: the loop **draws shapes**."],
    ui_tools_btn: ["Tracer les plans", "Draw the plans"],
    ui_hub_h: ["LES PLANS DE LA CATHÉDRALE", "THE CATHEDRAL PLANS"],
    ui_hub_note: ["Chaque défi réussi trace un côté du carré.", "Each challenge you complete draws one side of the square."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Le rectangle, les blocs de pierre", "The rectangle, the stone blocks"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Si un bloc est devant…", "If there's a block in front…"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["L'encre du stylo", "The pen's ink"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs dans les plans", "Three bugs in the plans"],
    ui_done_btn: ["Tracer le chemin de la cathédrale", "Draw the path to the cathedral"],
    ui_d1_h: ["DÉFI 1 · LE RECTANGLE", "CHALLENGE 1 · THE RECTANGLE"],
    ui_d1_long: ["Le programme trop long (18 flèches)", "The program that's too long (18 arrows)"],
    ui_d1_loops: ["Ton programme : une boucle par côté", "Your program: one loop for each side"],
    ui_d1_hB: ["DÉFI 1 · LES BLOCS DE PIERRE", "CHALLENGE 1 · THE STONE BLOCKS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 allées)", "The program (tested on the 3 paths)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut encre à la fin ?", "What is ink at the end?"],
    ui_d3_hB: ["DÉFI 3 · LE CHEMIN DE LA CATHÉDRALE", "CHALLENGE 3 · THE PATH TO THE CATHEDRAL"],
    ui_d3_rules: ["Les règles du stylo", "The pen's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à encre", "on each square: add -1 to ink"],
    ui_d3_r2: ["si le stylo est sur un encrier : ajouter 5 à encre (une fois par encrier)", "if the pen is on an inkwell: add 5 to ink (once per inkwell)"],
    ui_d3_r3: ["si encre = 0 : plus d'encre !", "if ink = 0: out of ink!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["LE GRAND CHEMIN DU CHANTIER", "THE BIG PATH ACROSS THE SITE"],
    ui_s4_radar: ["Regarder dans la longue-vue", "Look through the spyglass"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Tracer", "Draw"],
    ui_b_q1: ["Question 1 du bâtisseur", "The builder's question 1"],
    ui_b_q2: ["Question 2 du bâtisseur", "The builder's question 2"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["Le grand chemin", "The big path"],
    ui_b_tries: ["Essais pour le grand chemin", "Tries for the big path"],
    // Les mots des blocs
    ui_c_var: ["encre", "ink"],
    ui_c_av: ["avancer", "move forward"],
    ui_c_laser: ["tailler la pierre", "cut the stone"],
    ui_c_station: ["aller à l'encrier", "go to the inkwell"],
    ui_c_ast: ["bloc devant", "block ahead"],
    ui_c_low: ["encre < 3", "ink < 3"],
    o_laser: ["Tailler la pierre", "Cut the stone"],
    o_station: ["Aller à l'encrier", "Go to the inkwell"],
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* ---------- Les icônes du chantier (pixel art 16×16) ---------- */
const PX = b => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
PIX.bloc = PX(`<rect x="2" y="3" width="12" height="11" fill="#c8c0a8" stroke="#120a2e"/><path d="M2 8.5h12M8 3v5.5M5 8.5v5.5M11 8.5v5.5" stroke="#7a7068"/>`);
PIX.marteau = PX(`<rect x="1" y="2" width="9" height="4" fill="#8a8aa8" stroke="#120a2e"/><rect x="4.5" y="6" width="2" height="9" fill="#a8642c" stroke="#120a2e"/><path d="M11 8l3-2M11 10.5h4M11 13l3 2" stroke="#ffd23f" stroke-width="1.2"/>`);
PIX.encrier = PX(`<rect x="3" y="7" width="10" height="8" fill="#3a5ad8" stroke="#120a2e"/><rect x="6" y="5" width="4" height="2" fill="#120a2e"/><path d="M12 1l-3 6" stroke="#fff4b8" stroke-width="1.5"/><text x="8" y="13.5" font-size="5" font-family="monospace" text-anchor="middle" fill="#fff">+5</text>`);
PIX.equerre = PX(`<path d="M2 2v12h12z" fill="#ffd23f" stroke="#120a2e"/><path d="M5 8v3h3z" fill="#3f8f3a" stroke="#120a2e"/>`);
PIX.cathedrale = PX(`<rect x="1" y="5" width="4" height="10" fill="#d8cfa0" stroke="#120a2e"/><rect x="11" y="5" width="4" height="10" fill="#d8cfa0" stroke="#120a2e"/><path d="M1 5l2-4 2 4zM11 5l2-4 2 4z" fill="#8a8aa8" stroke="#120a2e"/><rect x="5" y="8" width="6" height="7" fill="#efe6b8" stroke="#120a2e"/><path d="M5 8l3-3 3 3z" fill="#8a8aa8" stroke="#120a2e"/><rect x="7" y="9" width="2" height="2" fill="#ff5a4a"/><rect x="7" y="12" width="2" height="3" fill="#7a4a24"/>`);
PIX.maison = PX(`<path d="M2 8l6-6 6 6z" fill="#ff5a4a" stroke="#120a2e"/><rect x="3" y="8" width="10" height="7" fill="#fff1b0" stroke="#120a2e"/><rect x="7" y="11" width="2" height="4" fill="#7a4a24"/><rect x="4.5" y="9.5" width="2" height="2" fill="#3a8ad8"/>`);
/* ---------- Le dessin des défis : un plan carré, un côté par défi ---------- */
function planSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="10" y="14" width="150" height="206" fill="#fff1b0" stroke="#120a2e" stroke-width="4"/>
    <path d="M22 40h126M22 200h126" stroke="#e0c870" stroke-width="3"/>
    <rect x="34" y="58" width="102" height="12" fill="${C(0)}" stroke="#120a2e" stroke-width="3"/>
    <rect x="124" y="58" width="12" height="102" fill="${C(1)}" stroke="#120a2e" stroke-width="3"/>
    <rect x="34" y="148" width="102" height="12" fill="${C(2)}" stroke="#120a2e" stroke-width="3"/>
    <rect x="34" y="58" width="12" height="102" fill="${C(3)}" stroke="#120a2e" stroke-width="3"/>
    <path d="M46 70h12v-12" stroke="#120a2e" stroke-width="2" fill="none"/>
    ${done >= 4 ? '<text x="85" y="190" font-family="Press Start 2P, monospace" font-size="9" fill="#2e9a36" text-anchor="middle">90°</text>' : ''}`);
}
/* ---------- Le décor des scènes : le chantier de la cathédrale ---------- */
const chantier = put => {
  put(`<div style="position:absolute;inset:0;background:linear-gradient(#7fd3ff,#d8f4ff)"></div>`);
  put(`<div style="position:absolute;left:0;right:0;top:74%;bottom:0;background:#c8a46a;border-top:5px solid #120a2e"></div>`);
  put(`<div class="actor" style="left:56%;top:4%;width:30%">${PIX.cathedrale}</div>`);
  put(`<div class="actor" style="left:46%;top:60%;width:7%">${PIX.bloc}</div>`);
  put(`<div class="actor" style="left:88%;top:60%;width:7%">${PIX.bloc}</div>`);
};
const batisseur = (st, cls = '') => `<img class="actor ${cls}" src="${A.tete}" alt="Le maître bâtisseur" style="${st};filter:hue-rotate(260deg) saturate(1.3)">`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'bloc', laser:'marteau', station:'encrier', laneStart:'maison', laneGoal:'cathedrale', goal1:'equerre', goal3:'cathedrale'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('');
        chantier(put);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-12%;top:38%;width:13%">`);
        await wait(100, my); p.style.left = '10%'; beep(500, 100);
        await talk('s1_a', my);
        const b = put(`<div class="actor" style="left:30%;top:60%;width:7%">${PIX.bloc}</div>`);
        await wait(200, my); b.style.top = '20%'; beep(300, 120);
        await talk('s1_b', my);
      },
      async my => {
        clear('');
        chantier(put);
        put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(batisseur('left:34%;top:52%;width:9%', 'pop'));
        put(`<div class="actor pop" style="left:22%;top:12%;width:12%">${PIX.equerre}</div>`);
        await talk('s2_a', my);
        put(`<div class="sbub big pop" style="left:30%;top:36%">?!</div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('');
        chantier(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(batisseur('left:44%;top:52%;width:9%'));
        const plan = put(`<div class="actor pop" style="left:22%;top:14%;width:22%">${miniBoard(4, 4, {start:[0,0], path:['R','R','R','D','D','D','L','L','L','U','U','U'], who:A.tete, grass:true, noProg:true})}</div>`);
        await talk('s3_a', my);
        plan.classList.add('shake');
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear(''); chantier(put); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:30%;width:13%">`); put(batisseur('left:40%;top:52%;width:9%')); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:3, body:[{t:'mv', d:'R'}]}, {t:'rep', n:3, body:[{t:'mv', d:'D'}]}, {t:'rep', n:3, body:[{t:'mv', d:'L'}]}, {t:'rep', n:3, body:[{t:'mv', d:'U'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(4, 4, {start:[0,0], path:['R','R','R','D','D','D'], who:A.tete, noProg:true})},
        {id:'q1_ob', pic:() => miniBoard(4, 4, {start:[0,0], path:['R','R','R','D','D','L','L','L','U','U'], who:A.tete, noProg:true})},
        {id:'q1_oc', pic:() => miniBoard(4, 4, {start:[0,0], path:['R','R','R','D','D','D','L','L','L','U','U','U'], who:A.tete, noProg:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:4}, {t:'rep', n:3, body:[{t:'add', n:-1}]}, {t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-1}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">0</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">6</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">1</span>`}]},
  ],
  hub: {svg: planSvg},
  d1: {
    A: {W:8, H:5, start:[1,1], goal:[1,1], long:['R','R','R','R','R','R','D','D','D','L','L','L','L','L','L','U','U','U'],
        tpl:[{t:'rep', n:6, body:[{t:'mv', d:'R'}]}, {t:'rep', n:3, body:[{t:'mv', d:'D'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'L'}]}, {t:'rep', nSlot:'d', body:[{t:'mv', d:'U'}]}],
        types:{c:'num', d:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:10, H:4, start:[0,3], goal:[9,3], walls:['1,2','2,2','1,3','2,3','4,2','5,2','4,3','5,3','7,2','8,2','7,3','8,3'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}, {t:'slot', slot:'b6', type:'dir'}, {t:'slot', slot:'b7', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', b6:'dir', b7:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:10, goal:9, asts:[1,4,7], ms:220}, {len:10, goal:9, asts:[2,3,8], ms:220}, {len:10, goal:9, asts:[5,6,7], ms:220}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[9,10,11,12,13,14]},
    items: [
      {q:'d2b_q1', prog:[{t:'rep', n:4, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:4, asts:[1,2]}, opts:[{id:'o_n1', n:1},{id:'o_n2', n:2},{id:'o_n4', n:4}], correct:1, hints:['d2b_h1a', null, 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:1, opts:[{id:'o_av', pic:'av'},{id:'o_station', pic:'station'},{id:'o_rien', pic:'rien'}], correct:1, hints:['d2b_h2a', null, 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:2, body:[{t:'av'}, {t:'add', n:-2}]}], fuel:6, opts:[{id:'o_v4', n:4},{id:'o_v8', n:8},{id:'o_v2', n:2}], correct:2, hints:['d2b_h3', 'd2b_h3b', null], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:20}, {t:'rep', n:4, body:[{t:'add', n:-3}]}], ans:8},
      {prog:[{t:'set', n:5}, {t:'rep', n:2, body:[{t:'add', n:4}]}, {t:'rep', n:2, body:[{t:'add', n:-3}]}], ans:7},
      {prog:[{t:'set', n:1}, {t:'rep', n:4, body:[{t:'rep', n:2, body:[{t:'add', n:2}]}, {t:'add', n:-1}]}], ans:13},
    ],
    B: {W:10, H:6, start:[0,5], goal:[9,0], stations:[[2,4],[5,2]], rocks:[[1,3],[3,5],[4,3],[6,3],[7,1],[8,2]], fuel:4, maxp:20, startImg:'maison'},
  },
  d4: [
    {say:'d4_b1', W:{len:9, goal:8, asts:[3,6]}, prog:[{t:'set', n:6}, {t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:8}}, {patch:{n:7}}, {patch:{n:5}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:10, goal:9, asts:[2,5,7]}, prog:[{t:'rep', n:2, body:[{t:'rep', n:4, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}]}], path:[0],
      fixes:[{patch:{n:4}}, {patch:{n:3}}, {patch:{n:5}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:8, goal:7, asts:[2,5]}, prog:[{t:'rep', n:9, body:[{t:'if', c:'ast', then:[{t:'av'}], els:[{t:'av'}]}]}], path:[0,'body',0,'then',0],
      fixes:[{patch:{t:'nop'}}, {patch:{t:'laser'}}, {patch:{t:'station'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,0], goal:[10,6], fuel:11, maxLines:5, maxBody:3, stations:[[5,2]], startImg:'maison', goalImg:'cathedrale',
    asts:['0,3','1,2','3,0','2,4','4,5','5,0','6,5','7,1','9,3','10,3','8,0','3,6','9,6','0,5']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
