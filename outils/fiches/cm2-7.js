/* KeyQuest 7 CM2 · Mes propres blocs
   Programme : Mes blocs — créer son propre bloc (un sous-programme), fabriquer un bloc réutilisable.
   ÉCART : le moteur cm ne permet pas de créer un bloc. L'idée du sous-programme passe par l'histoire (« un bloc =
   un morceau de programme qu'on écrit une fois, qu'on nomme et qu'on réutilise ») et par les boucles (le même
   morceau réutilisé : le corps de la boucle est « notre bloc »).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Après le pont (KQ6), il arrive dans
   une ville le 14 juillet : il faut décorer la rue du défilé et la mairie. Les symboles de la République : le drapeau,
   Marianne, la devise, la Marseillaise, le 14 juillet. Variable : les drapeaux à planter.
   Apparence : le Professeur (tête) sur l'herbe, barrières, cartons de drapeaux, drapeau, mairie.
   Liens : maths (les millièmes), anglais (Instructions : do, don't), monde (les symboles de la République). */
({
  niveau: 'cm2', n: 7, moteur: 'cm',
  titre: "Mes propres blocs",
  carte: {
    resume: ["C'est le 14 juillet ! Pour le défilé, le Professeur doit planter des drapeaux tout le long de la rue. Son programme répète sans arrêt les mêmes lignes : fabrique ton propre bloc, un morceau de programme qu'on écrit une seule fois et qu'on réutilise.",
             "It's the 14th of July! For the parade, the Professor has to plant flags all along the street. His program keeps repeating the same lines: make your own block, a piece of program you write just once and use again and again."],
    objectif: "Comprendre l'idée d'un bloc personnel (sous-programme) : repérer un morceau de programme qui revient, l'écrire une seule fois et le réutiliser ; ici grâce aux boucles, avec des conditions imbriquées et une variable.",
    notions: ["Un bloc personnel (sous-programme) : un morceau de programme écrit une fois, nommé, réutilisé", "Repérer le morceau qui se répète dans un long programme", "Réutiliser un morceau grâce à une boucle", "Conditions imbriquées : si… sinon si… sinon", "Variable drapeaux : planter, compter, recharger", "Les symboles de la République : drapeau, Marianne, devise, Marseillaise, 14 juillet"],
    competences: ["Découper un long programme en morceaux qui se répètent", "Écrire un morceau une seule fois et le réutiliser plusieurs fois", "Compléter une condition à plusieurs étages", "Suivre une variable dans des boucles imbriquées", "Trouver et corriger la ligne qui a un bug", "Citer les symboles de la République"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Notre tour de France arrive dans une ville en fête. C'est le 14 juillet, la fête nationale ! Regardez la mairie : elle est décorée de drapeaux bleu, blanc, rouge.",
           "Hello, Kompanions! Our tour of France has reached a town in party mode. It's the 14th of July, France's national day! Look at the town hall: it's decorated with blue, white and red flags."],
    s1_b: ["Sur la façade, il y a la devise de la République : Liberté, Égalité, Fraternité. Et à l'intérieur, il y a le buste de Marianne : c'est elle qui représente la République. Écoutez… on joue la Marseillaise, l'hymne national !",
           "On the front, there's the motto of the Republic: Liberty, Equality, Fraternity. And inside, there's the bust of Marianne: she stands for the Republic. Listen… they're playing the Marseillaise, the national anthem!"],
    s2_a: ["« Professeur, la mairie a besoin de toi ! Pour le défilé, il faut planter des drapeaux tout le long de la rue. Mais le programme du robot est immense : les mêmes lignes, encore et encore ! »",
           "“Professor, the town hall needs you! For the parade, we need to plant flags all along the street. But the robot's program is huge: the same lines, again and again!”"],
    s2_b: ["« Avancer, planter un drapeau, avancer, planter un drapeau… Il faut vraiment tout réécrire cent fois ? »",
           "“Move forward, plant a flag, move forward, plant a flag… Do we really have to write it all out a hundred times?”"],
    s3_a: ["Pas question ! Un vrai programmeur fabrique ses propres blocs. Un bloc, c'est un morceau de programme qu'on écrit une seule fois, qu'on nomme, et qu'on réutilise quand on veut.",
           "No way! A real programmer makes their own blocks. A block is a piece of program that you write just once, give a name to, and use again whenever you want."],
    s3_b: ["Aujourd'hui, notre bloc, ce sera le morceau qui se répète : on le range dans une boucle, et on le réutilise. Kompagnon, quatre défis, et la ville sera prête pour le défilé !",
           "Today, our block will be the piece that repeats: we put it in a loop, and we use it again. Kompanion, four challenges, and the town will be ready for the parade!",
           "L'histoire (dessin animé)", "Scène 3 · le bloc personnel"],
    // Les devinettes
    q1_q: ["Première question : dans ce programme, notre bloc, c'est droite, droite, monter. On l'utilise deux fois, puis encore un pas à droite. Quel chemin fait le Professeur ?",
           "First question: in this program, our block is right, right, up. We use it twice, then one more step right. Which path does the Professor take?"],
    q1_oa: ["Droite, droite, monter, puis droite ?", "Right, right, up, then right?"],
    q1_ob: ["Le bloc deux fois, puis un pas à droite ?", "The block twice, then one step right?"],
    q1_oc: ["Quatre fois droite, deux fois monter, puis droite ?", "Four times right, twice up, then right?"],
    q1_ha: ["Le bloc est dans une boucle qui fait deux tours : on l'utilise deux fois !", "The block is inside a loop that makes two turns: we use it twice!"],
    q1_hc: ["Le bloc se fait en entier, dans l'ordre : droite, droite, monter. Puis il recommence.", "The block runs in full, in order: right, right, up. Then it starts again."],
    q1_good: ["Bravo ! Le bloc droite, droite, monter, deux fois. Puis la dernière ligne : un pas à droite. Écrit une fois, utilisé deux fois !", "Well done! The block right, right, up, twice. Then the last line: one step right. Written once, used twice!"],
    q2_q: ["Deuxième question : que vaut drapeaux à la fin de ce programme ?", "Second question: what is flags at the end of this program?"],
    q2_oa: ["Sept ?", "Seven?"],
    q2_ob: ["Deux ?", "Two?"],
    q2_oc: ["Quatre ?", "Four?"],
    q2_hb: ["La condition est dans la grande boucle : elle est vérifiée à la fin de chaque tour. Au deuxième tour, drapeaux vaut deux…", "The condition is inside the big loop: it's checked at the end of every turn. On the second turn, flags is two…"],
    q2_hc: ["La grande boucle fait deux tours, pas un seul !", "The big loop makes two turns, not just one!"],
    q2_good: ["Exactement ! Tour un : six moins deux, quatre, ce n'est pas bas. Tour deux : quatre moins deux, deux. C'est bas : on recharge cinq. Sept !", "Exactly! Turn one: six minus two is four, that's not low. Turn two: four minus two is two. That's low: we reload five. Seven!"],
    // Les 3 outils
    def_1: ["Pour fabriquer nos propres blocs, nous avons nos trois outils.", "To make our own blocks, we have our three tools."],
    def_2: ["La boucle réutilise un morceau : c'est notre bloc, écrit une seule fois.", "The loop uses a piece again: that's our block, written just once."],
    def_3: ["La condition choisit : si une barrière est devant, alors on l'ouvre, sinon on avance.", "The condition chooses: if there's a barrier ahead, then we open it, else we move forward."],
    def_4: ["Et la variable drapeaux compte les drapeaux qu'il reste à planter. Allez, Kompagnon : vive le 14 juillet !", "And the flags variable counts the flags left to plant. Come on, Kompanion: hooray for the 14th of July!"],
    // L'écran des défis
    hub_0: ["Le grand drapeau de la mairie a quatre morceaux. Appuie sur le bouton vert pour le premier défi !", "The town hall's big flag has four pieces. Press the green button for the first challenge!"],
    hub_1: ["Premier morceau du drapeau ! Au tour des conditions.", "First piece of the flag! Now for conditions."],
    hub_2: ["Deux morceaux ! Au tour des variables.", "Two pieces! Now for variables."],
    hub_3: ["Trois morceaux ! Dernier défi : la chasse aux bugs.", "Three pieces! Last challenge: the bug hunt."],
    hub_done: ["Le drapeau flotte sur la mairie ! Appuie sur le bouton pour préparer le défilé.", "The flag is flying over the town hall! Press the button to get the parade ready."],
    ok_1: ["Bravo ! Ton bloc est prêt, et le premier morceau du drapeau aussi.", "Well done! Your block is ready, and so is the first piece of the flag."],
    ok_2: ["Bravo ! Voici le deuxième morceau du drapeau.", "Well done! Here's the second piece of the flag."],
    ok_3: ["Bravo ! Voici le troisième morceau du drapeau.", "Well done! Here's the third piece of the flag."],
    ok_4: ["Bravo ! Plus aucun bug : le drapeau est complet !", "Well done! No more bugs: the flag is complete!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les blocs. Le Professeur plante des rangées de drapeaux dans la rue. Son programme fait dix-huit déplacements : il y a forcément un morceau qui revient !",
               "Challenge number one: blocks. The Professor is planting rows of flags in the street. His program makes eighteen moves: there must be a piece that comes back!"],
    d1_ruleA: ["Trouve le bloc qui se répète : des pas à droite, des pas en bas, puis un pas à gauche. Remplis les trois petites boucles du bloc, puis combien de fois on l'utilise.",
               "Find the block that repeats: some steps right, some steps down, then one step left. Fill in the three little loops of the block, then how many times we use it."],
    d1_badA: ["Raté ! Cherche le début du morceau qui revient. Compte ses pas à droite, en bas et à gauche, puis compte combien de fois il revient.", "Oops! Look for the start of the piece that comes back. Count its steps right, down and left, then count how many times it comes back."],
    d1_goodA: ["Pile poil ! Ton bloc est écrit une seule fois, et utilisé trois fois. Dix-huit déplacements en quatre lignes !", "Spot on! Your block is written just once, and used three times. Eighteen moves in four lines!"],
    d1_introB: ["Deuxième bloc : des barrières de sécurité bloquent la rue. Le Professeur doit monter vers la mairie en les évitant.", "Second block: safety barriers are blocking the street. The Professor has to go up to the town hall, avoiding them."],
    d1_ruleB: ["Ton bloc fait quatre flèches. Choisis-les dans le bon ordre, puis combien de fois on réutilise le bloc. Attention aux barrières !", "Your block is four arrows. Choose them in the right order, then how many times we use the block. Watch out for the barriers!"],
    d1_badB: ["Raté ! Regarde le chemin libre entre les barrières : quelles quatre flèches font un seul morceau de l'escalier ?", "Oops! Look at the clear path between the barriers: which four arrows make just one piece of the staircase?"],
    d1_wall: ["Bong ! Le Professeur a heurté une barrière. Change l'ordre des flèches de ton bloc.", "Bong! The Professor bumped into a barrier. Change the order of the arrows in your block."],
    d1_goodB: ["Génial ! Un bloc de quatre flèches, réutilisé trois fois : douze déplacements !", "Brilliant! A block of four arrows, used three times: twelve moves!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. Le Professeur part avec deux drapeaux, et il en plante un à chaque pas. Des barrières sont dans la rue, et des cartons de drapeaux l'attendent.",
               "Challenge number two: conditions. The Professor sets off with two flags, and he plants one with every step. There are barriers in the street, and boxes of flags are waiting for him."],
    d2_rule: ["Cette fois, c'est toi qui écris le bloc du défilé ! Si une barrière est devant, que faire ? Sinon, si les drapeaux sont presque finis, on recharge. Sinon, que faire ? Complète tout, choisis le nombre de tours, et teste dans les trois rues !",
              "This time, you write the parade block! If there's a barrier ahead, what should he do? Else, if the flags are nearly gone, he reloads. Else, what should he do? Complete it all, choose the number of turns, and test it in all three streets!"],
    d2_boom: ["Bong ! Le Professeur a foncé dans une barrière. Quand une barrière est devant, que doit-il faire ?", "Bong! The Professor ran into a barrier. When there's a barrier ahead, what should he do?"],
    d2_stuck: ["Dans une des rues, ça ne marche pas : plus de drapeaux, ou le Professeur ne s'arrête pas sur la mairie. Vérifie ton bloc, et compte bien les tours : chaque pas, chaque barrière et chaque carton comptent pour un tour.",
               "In one of the streets, it doesn't work: no flags left, or the Professor doesn't stop on the town hall. Check your block, and count the turns carefully: each step, each barrier and each box counts as one turn."],
    d2_goodA: ["Pile poil ! Neuf pas, deux barrières et deux cartons : treize tours. Ton bloc du défilé marche dans les trois rues !", "Spot on! Nine steps, two barriers and two boxes: thirteen turns. Your parade block works in all three streets!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Lis le bloc, et dis-moi ce que fait le Professeur.", "Now you're the robot! Read the block, and tell me what the Professor does."],
    d2b_q1: ["Il reste cinq drapeaux, et une barrière est juste devant. Que fait le Professeur ?", "There are five flags left, and there's a barrier right in front. What does the Professor do?"],
    d2b_h1b: ["Cinq n'est pas plus petit que trois : on passe au sinon. Et là, il y a une autre condition : une barrière est-elle devant ?", "Five is not smaller than three: we go to the else. And there, there's another condition: is there a barrier ahead?"],
    d2b_h1c: ["Cinq, est-ce plus petit que trois ? Non ! Alors il ne va pas au carton.", "Is five smaller than three? No! So he doesn't go to the box."],
    d2b_g1: ["Oui ! Cinq n'est pas bas : on passe au sinon. Une barrière est devant : il ouvre la barrière !", "Yes! Five isn't low: we go to the else. There's a barrier ahead: he opens the barrier!"],
    d2b_q2: ["Drapeaux vaut quatre, et la boucle fait trois tours. Que vaut drapeaux à la fin ?", "Flags is four, and the loop makes three turns. What is flags at the end?"],
    d2b_h2b: ["Tour un : quatre n'est pas bas, on enlève deux, il reste deux. Tour deux : deux est bas… Continue jusqu'au tour trois !", "Turn one: four isn't low, so we take away two, two is left. Turn two: two is low… Keep going to turn three!"],
    d2b_h2c: ["Presque ! Il y a encore un tour après la recharge : au tour trois, sept n'est pas bas.", "Nearly! There's one more turn after the reload: on turn three, seven isn't low."],
    d2b_g2: ["Bravo ! Quatre, puis deux, puis on recharge : sept. Et au dernier tour, on en plante deux : cinq !", "Well done! Four, then two, then we reload: seven. And on the last turn, we plant two: five!"],
    d2b_q3: ["Deux barrières sont devant, et la boucle fait trois tours. Combien de drapeaux le Professeur plante-t-il ?", "There are two barriers ahead, and the loop makes three turns. How many flags does the Professor plant?"],
    d2b_h3: ["Il plante un drapeau seulement quand il avance. Tour un : une barrière est devant… Et au tour deux ?", "He only plants a flag when he moves forward. Turn one: there's a barrier ahead… And on turn two?"],
    d2b_g3: ["Exactement ! Il ouvre la barrière, il avance, puis il avance encore. Deux drapeaux !", "Exactly! He opens the barrier, he moves forward, then he moves forward again. Two flags!"],
    o_laser: ["Ouvrir la barrière", "Open the barrier"],
    o_station: ["Prendre un carton de drapeaux", "Take a box of flags"],
    o_av: ["Avancer", "Move forward"],
    o_v2: ["Deux", "Two", "Défi 2 · Le capteur (conditions)", "o_v2"],
    o_v7: ["Sept", "Seven", "Défi 2 · Le capteur (conditions)", "o_v7"],
    o_n3: ["Trois", "Three", "Défi 2 · Le capteur (conditions)", "o_n3"],
    o_n1: ["Un", "One"],
    o_n2: ["Deux", "Two"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables. Suis la boîte drapeaux dans les blocs de la mairie.", "Challenge number three: variables. Follow the flags box through the town hall's blocks."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Attention : le bloc dans la boucle se fait à chaque tour ! Que vaut drapeaux à la fin ?",
              "Set replaces the number, add changes it. Careful: the block inside the loop happens on every turn! What is flags at the end?"],
    d3_q2: ["Deuxième programme : la condition est dans la boucle. Que vaut drapeaux à la fin ?", "Second program: the condition is inside the loop. What is flags at the end?"],
    d3_q3: ["Dernier programme : une boucle cachée dans une condition, elle-même dans une boucle ! Que vaut drapeaux à la fin ?", "Last program: a loop hidden inside a condition, itself inside a loop! What is flags at the end?"],
    d3_hint: ["Presque ! Suis le programme ligne par ligne avec moi, et regarde la boîte drapeaux.", "Almost! Follow the program line by line with me, and watch the flags box."],
    d3_introB: ["Maintenant, plante des drapeaux jusqu'à la mairie. Tu as cinq drapeaux, et tu en plantes un sur chaque case.", "Now, plant flags all the way to the town hall. You have five flags, and you plant one on each square."],
    d3_ruleB: ["Deux cartons ajoutent cinq drapeaux chacun, et des barrières bloquent certaines cases. Trouve le bon chemin, puis lance le défilé.", "Two boxes add five flags each, and barriers block some squares. Find the right path, then start the parade."],
    d3_panne: ["Plus de drapeaux ! La variable drapeaux est tombée à zéro. Il faut passer par les deux cartons.", "No flags left! The flags variable dropped to zero. You need to go through both boxes."],
    d3_out: ["Oups ! Le Professeur est sorti de la carte. Change tes flèches.", "Oops! The Professor went off the map. Change your arrows."],
    d3_ast: ["Attention ! Une barrière bloque le chemin. Contourne-la !", "Careful! A barrier is blocking the way. Go around it!"],
    d3_miss: ["Le Professeur ne s'est pas arrêté sur la mairie. Corrige ton programme.", "The Professor didn't stop on the town hall. Fix your program."],
    d3_goodB: ["Pile poil ! La rue est pleine de drapeaux bleu, blanc, rouge !", "Spot on! The street is full of blue, white and red flags!"],
    // Défi 4
    d4_intro: ["Dernier défi : trois blocs du défilé ont un bug. Lance chaque programme, puis touche la ligne qui a le bug, et corrige-la.", "Last challenge: three parade blocks have a bug. Run each program, then tap the line with the bug, and fix it."],
    d4_b1: ["Bloc numéro un : le Professeur doit planter un drapeau sur chaque case jusqu'à la mairie. Appuie sur Lancer.", "Block number one: the Professor must plant a flag on every square up to the town hall. Press Run."],
    d4_b2: ["Bloc numéro deux : ouvrir les barrières, et avancer quand la rue est libre. Appuie sur Lancer.", "Block number two: open the barriers, and move forward when the street is clear. Press Run."],
    d4_b3: ["Bloc numéro trois : le grand bloc du défilé, avec barrières et cartons. Appuie sur Lancer.", "Block number three: the big parade block, with barriers and boxes. Press Run."],
    d4_ok1: ["Pile poil ! Neuf cases jusqu'à la mairie : il fallait neuf drapeaux au départ.", "Spot on! Nine squares to the town hall: it needed nine flags at the start."],
    d4_ok2: ["Bravo ! Si rien n'est devant, on avance. Sinon, on ouvre la barrière !", "Well done! If nothing is ahead, we move forward. Else, we open the barrier!"],
    d4_ok3: ["Génial ! Avancer dans une barrière, c'est le bug. Il fallait l'ouvrir !", "Brilliant! Walking into a barrier was the bug. He needed to open it!"],
    d4_short: ["Le Professeur s'est arrêté avant la mairie. Quelle ligne a le bug ? Touche-la.", "The Professor stopped before the town hall. Which line has the bug? Tap it."],
    d4_far: ["Le Professeur a dépassé la mairie ! Quelle ligne a le bug ? Touche-la.", "The Professor went past the town hall! Which line has the bug? Tap it."],
    d4_boom: ["Bong ! Le Professeur a foncé dans une barrière. Quelle ligne a le bug ? Touche-la.", "Bong! The Professor ran into a barrier. Which line has the bug? Tap it."],
    d4_stuck: ["Le Professeur ouvre des barrières qui n'existent pas, et n'avance jamais !", "The Professor keeps opening barriers that aren't there, and never moves forward!"],
    d4_panne: ["Plus de drapeaux ! La variable drapeaux est tombée à zéro avant la mairie. Quelle ligne a le bug ? Touche-la.", "No flags left! The flags variable dropped to zero before the town hall. Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["Le drapeau flotte sur la mairie ! Dernière mission : tracer le parcours du défilé, de la place jusqu'à la mairie. Mais des barrières sont cachées derrière la foule.",
          "The flag is flying over the town hall! Last mission: mark out the parade route, from the square to the town hall. But some barriers are hidden behind the crowd."],
    t_2: ["Allume les projecteurs pour voir les barrières cachées !", "Switch on the spotlights to see the hidden barriers!"],
    t_radar: ["Les projecteurs éclairent la rue…", "The spotlights are lighting up the street…"],
    t_code: ["Voilà les barrières ! Écris le programme jusqu'à la mairie. Cinq lignes maximum : utilise tes blocs ! Tu as neuf drapeaux : passe par les deux cartons !",
             "There are the barriers! Write the program to get to the town hall. Five lines maximum: use your blocks! You have nine flags: go through both boxes!"],
    t_full: ["Cinq lignes, c'est le maximum ! Range les morceaux qui se répètent dans des boucles.", "Five lines is the maximum! Put the pieces that repeat into loops."],
    t_out: ["Oups ! Le Professeur est sorti de la carte. Corrige ton programme.", "Oops! The Professor went off the map. Fix your program."],
    t_ast: ["Attention ! Une barrière juste devant : le Professeur s'arrête net. Change ton programme pour la contourner !", "Careful! A barrier right in front: the Professor stops dead. Change your program to go around it!"],
    t_panne: ["Plus de drapeaux ! La variable drapeaux est tombée à zéro. As-tu pris les cartons ?", "No flags left! The flags variable dropped to zero. Did you pick up the boxes?"],
    t_miss: ["Le Professeur s'est arrêté, mais pas sur la mairie. Corrige ton programme.", "The Professor stopped, but not on the town hall. Fix your program."],
    t_win: ["Pile poil ! Le parcours du défilé est prêt !", "Spot on! The parade route is ready!"],
    t_final: ["Écoute, Kompagnon : la musique commence, le défilé passe ! Liberté, Égalité, Fraternité : vive la République ! Et merci pour tes blocs : la mairie les réutilisera l'année prochaine !",
              "Listen, Kompanion: the music is starting, the parade is going by! Liberty, Equality, Fraternity: long live the Republic! And thank you for your blocks: the town hall will use them again next year!"],
    end_p: ["Bravo, Kompagnon ! Tu sais fabriquer tes propres blocs et les réutiliser !", "Well done, Kompanion! You know how to make your own blocks and use them again!"],
    // Écran : les blocs de code
    ui_c_var: ["drapeaux", "flags"],
    ui_c_low: ["drapeaux < 3", "flags < 3"],
    ui_c_laser: ["ouvrir la barrière", "open the barrier"],
    ui_c_ast: ["barrière devant", "barrier ahead"],
    ui_c_station: ["prendre un carton", "take a box"],
    ui_c_etoile: ["fanfare devant", "band ahead"],
    ui_c_av: ["avancer et planter", "move forward and plant"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["Mes propres\nblocs", "My own\nblocks"],
    ui_i_msg: ["MESSAGE DE LA MAIRIE", "MESSAGE FROM THE TOWN HALL"],
    ui_i_prog: ["MON BLOC : « PLANTER UN DRAPEAU »", "MY BLOCK: “PLANT A FLAG”"],
    ui_i_devise: ["LIBERTÉ · ÉGALITÉ · FRATERNITÉ", "LIBERTY · EQUALITY · FRATERNITY", "Écran · l'histoire", "La devise sur la mairie"],
    ui_q_h1: ["MON BLOC (1/2)", "MY BLOCK (1/2)"],
    ui_q_h2: ["LES DRAPEAUX (2/2)", "THE FLAGS (2/2)"],
    ui_tools_h: ["LES 3 OUTILS POUR FAIRE SES BLOCS", "THE 3 TOOLS FOR MAKING BLOCKS"],
    ui_t1_d: ["Écrire un **bloc** une seule fois, et le **réutiliser**.", "Write a **block** just once, and **use it again**."],
    ui_tools_btn: ["Préparer le défilé", "Get the parade ready"],
    ui_hub_h: ["LE DRAPEAU DE LA MAIRIE", "THE TOWN HALL FLAG"],
    ui_hub_note: ["Chaque défi réussi ajoute un morceau du drapeau.", "Each challenge you pass adds a piece of the flag."],
    ui_lv1: ["Blocs", "Blocks"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Mes blocs", "Challenge 1 · My blocks"],
    ui_d1_s: ["Repérer le morceau qui revient", "Spot the piece that comes back"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Le bloc du défilé", "The parade block"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Drapeaux et cartons", "Flags and boxes"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois blocs à réparer", "Three blocks to fix"],
    ui_done_btn: ["Lancer le défilé", "Start the parade"],
    ui_d1_h: ["DÉFI 1 · MON BLOC", "CHALLENGE 1 · MY BLOCK"],
    ui_d1_long: ["Le programme trop long (18 déplacements)", "The program that's too long (18 moves)"],
    ui_d1_loops: ["Ton bloc, écrit une fois et réutilisé", "Your block, written once and used again"],
    ui_d1_hB: ["DÉFI 1 · LE BLOC ESCALIER", "CHALLENGE 1 · THE STAIRCASE BLOCK"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le bloc du défilé (testé dans les 3 rues)", "The parade block (tested in the 3 streets)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut drapeaux à la fin ?", "What is flags at the end?"],
    ui_d3_hB: ["DÉFI 3 · JUSQU'À LA MAIRIE", "CHALLENGE 3 · TO THE TOWN HALL"],
    ui_d3_rules: ["Les règles du défilé", "The parade rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à drapeaux", "on each square: add -1 to flags"],
    ui_d3_r2: ["si le Professeur est sur un carton : ajouter 5 à drapeaux (une fois par carton)", "if the Professor is on a box: add 5 to flags (once per box)"],
    ui_d3_r3: ["si drapeaux = 0 : plus de drapeaux !", "if flags = 0: no flags left!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_d4_bug: ["Bloc", "Block"],
    ui_s4_h: ["LE PARCOURS DU DÉFILÉ", "THE PARADE ROUTE"],
    ui_s4_radar: ["Allumer les projecteurs", "Switch on the spotlights"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["En avant !", "Forward!"],
    ui_b_q1: ["Question 1 : mon bloc", "Question 1: my block"],
    ui_b_q2: ["Question 2 : les drapeaux", "Question 2: the flags"],
    ui_b_d1: ["Défi 1 : mes blocs", "Challenge 1: my blocks"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["Le parcours du défilé", "The parade route"],
    ui_b_tries: ["Essais pour le défilé", "Tries for the parade"],
    ui_pl_ceinture: ["Les barrières", "The barriers"],
    ui_pl_jupiter: ["La mairie", "The town hall"],
  },
})
/* @@CODE */
/* icônes pixel de la KeyQuest */
PIX.drapeau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="1.5" height="14" fill="#8a8aa8" stroke="#120a2e" stroke-width=".6"/><rect x="3.5" y="2" width="3.5" height="7" fill="#2a4fd6"/><rect x="7" y="2" width="3.5" height="7" fill="#ffffff"/><rect x="10.5" y="2" width="3.5" height="7" fill="#ff3a3a"/><rect x="3.5" y="2" width="10.5" height="7" fill="none" stroke="#120a2e" stroke-width="1"/><rect x="1" y="14" width="4" height="1.5" fill="#5a5470"/></svg>`;
PIX.mairie = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 6l7-4 7 4z" fill="#d8d0c0" stroke="#120a2e" stroke-width="1"/><rect x="2" y="6" width="12" height="9" fill="#f4e4c4" stroke="#120a2e" stroke-width="1"/><rect x="4" y="8" width="2" height="3" fill="#4fa8ff"/><rect x="10" y="8" width="2" height="3" fill="#4fa8ff"/><rect x="7" y="10" width="2" height="5" fill="#8a5420"/><rect x="6" y="3.5" width="1.3" height="2" fill="#2a4fd6"/><rect x="7.3" y="3.5" width="1.3" height="2" fill="#fff"/><rect x="8.6" y="3.5" width="1.3" height="2" fill="#ff3a3a"/></svg>`;
PIX.barriere = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="5" width="14" height="4" fill="#ffffff" stroke="#120a2e" stroke-width="1"/><path d="M3 5l2 4M7 5l2 4M11 5l2 4" stroke="#ff3a3a" stroke-width="1.6"/><rect x="2" y="9" width="2" height="6" fill="#8a8aa8" stroke="#120a2e" stroke-width=".8"/><rect x="12" y="9" width="2" height="6" fill="#8a8aa8" stroke="#120a2e" stroke-width=".8"/></svg>`;
PIX.ouvrir = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="4" height="13" fill="#ffffff" stroke="#120a2e" stroke-width="1"/><path d="M2 4l4 3M2 9l4 3" stroke="#ff3a3a" stroke-width="1.4"/><path d="M8 8h6M11 5l3 3-3 3" stroke="#5fd35a" stroke-width="1.8" fill="none"/></svg>`;
PIX.carton = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="7" width="12" height="8" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><path d="M5 7V2M8 7V1M11 7V2" stroke="#8a8aa8" stroke-width="1"/><rect x="5" y="2" width="2" height="2" fill="#2a4fd6"/><rect x="8" y="1" width="2" height="2" fill="#ff3a3a"/><rect x="11" y="2" width="2" height="2" fill="#2a4fd6"/><text x="8" y="13.5" font-size="4" font-family="monospace" text-anchor="middle" fill="#fff">+5</text></svg>`;
PIX.place = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="1" width="14" height="14" fill="#d8d0c0" stroke="#120a2e" stroke-width="1"/><rect x="6" y="4" width="4" height="8" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="5" y="11" width="6" height="2" fill="#5a5470"/><rect x="7" y="2" width="2" height="2" fill="#ffd23f"/></svg>`;

/* le grand drapeau de l'écran des défis : 4 morceaux */
function drapeauSvg(done){
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <g stroke="#120a2e" stroke-width="3">
      <rect x="14" y="10" width="10" height="214" fill="#8a8aa8"/>
      <rect x="24" y="22" width="42" height="110" fill="${C(0)}"/>
      <rect x="66" y="22" width="42" height="110" fill="${C(1)}"/>
      <rect x="108" y="22" width="42" height="110" fill="${C(2)}"/>
      <rect x="24" y="140" width="126" height="22" fill="${C(3)}"/>
    </g>
    ${done >= 4 ? '<text x="87" y="190" font-family="Press Start 2P, monospace" font-size="8" fill="#2e9a36" text-anchor="middle">' + (LANG === 'en' ? '14 JULY' : '14 JUILLET') + '</text>' : ''}`);
}
/* décor : le ciel bleu, la rue, la mairie pavoisée */
const ville = (put, ground, nb) => {
  put(`<div class="actor" style="left:0;top:0;width:100%;height:100%;background:#7ec8ff"></div>`);
  put(ground('#b8b0a0', '#d8d0c0'));
  put(`<span class="actor" style="left:60%;top:6%;width:30%">${PIX.mairie}</span>`);
  put(`<div class="actor" style="left:56%;top:2%;width:38%;text-align:center"><span class="tiny" style="color:#120a2e">${UE('ui_i_devise')}</span></div>`);
  for (let k = 0; k < (nb || 0); k++) put(`<span class="actor" style="left:${6 + k*9}%;top:52%;width:6%">${PIX.drapeau}</span>`);
};
const CFG = {
  skin: {sprite:'tete', obstacle:'barriere', laneStart:'place', laneGoal:'mairie', cell:'grass', laser:'ouvrir', station:'carton', goal1:'drapeau', goal3:'mairie'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear(''); ville(put, ground, 0);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:20%;top:22%;width:14%">`);
        for (let k = 0; k < 3; k++){ put(`<span class="actor pop" style="left:${62 + k*9}%;top:40%;width:5%">${PIX.drapeau}</span>`); beep(500 + k*150, 80); await wait(250, my); }
        await talk('s1_a', my);
        [523, 523, 523, 698, 880].forEach((f, i) => setTimeout(() => beep(f, 160, 'square'), i*220));
        await talk('s1_b', my);
      },
      async my => {
        clear(''); ville(put, ground, 0);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:20%;top:22%;width:14%">`);
        const box = put(`<div class="screenbox pop" style="left:2%;top:4%;width:46%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <img src="${A.tete}" alt="Le maire" style="width:22%;filter:hue-rotate(40deg)"></div>`);
        beep(900, 80); setTimeout(() => beep(700, 120), 150);
        await talk('s2_a', my);
        box.remove();
        const lst = put(`<div class="screenbox pop" style="left:2%;top:4%;width:46%;max-height:44%;overflow:hidden"><div class="tiny" style="color:var(--yellow);line-height:2">${Array(8).fill('▶ ' + UE('ui_c_av')).join('<br>')}</div></div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:8%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_prog')}</div>
          <div style="display:flex;gap:4%;justify-content:center;width:100%;padding:3% 0"><span style="width:10%">${PIX.drapeau}</span></div></div>`);
        await talk('s3_a', my);
        const row = box.lastElementChild;
        for (let k = 0; k < 4; k++){ row.appendChild(h(`<span class="pop" style="width:10%">${PIX.drapeau}</span>`)); beep(600 + k*100, 70); await wait(300, my); }
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear(''); ville(put, ground, 6); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:30%;top:22%;width:14%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'mv', d:'R'}, {t:'mv', d:'R'}, {t:'mv', d:'U'}]}, {t:'mv', d:'R'}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(6, 3, {start:[0,2], path:['R','R','U','R'], who:A.tete, grass:true})},
        {id:'q1_ob', pic:() => miniBoard(6, 3, {start:[0,2], path:['R','R','U','R','R','U','R'], who:A.tete, grass:true})},
        {id:'q1_oc', pic:() => miniBoard(6, 3, {start:[0,2], path:['R','R','R','R','U','U','R'], who:A.tete, grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hc', 'q2_hb'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:6}, {t:'rep', n:2, body:[{t:'rep', n:2, body:[{t:'add', n:-1}]}, {t:'if', c:'low', then:[{t:'add', n:5}]}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">7</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">4</span>`}]},
  ],
  hub: {svg: drapeauSvg},
  d1: {
    A: {W:8, H:7, start:[0,0], goal:[6,6], long:['R','R','R','D','D','L','R','R','R','D','D','L','R','R','R','D','D','L'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'R'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'D'}]}, {t:'rep', nSlot:'d', body:[{t:'mv', d:'L'}]}]}],
        types:{b:'num', c:'num', d:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:7, H:7, start:[0,6], goal:[6,0], walls:['0,5','2,6','2,5','4,3','4,4','6,2','0,2','2,0'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:10, goal:9, asts:[3,7], ms:190, goalImg:'mairie'}, {len:10, goal:9, asts:[1,2], ms:190, goalImg:'mairie'}, {len:10, goal:9, asts:[5,8], ms:190, goalImg:'mairie'}],
    tpl: [{t:'set', n:2}, {t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c1', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'if', cSlot:'c2', then:[{t:'station'}, {t:'add', n:5}], els:[{t:'slot', slot:'a2', type:'act'}, {t:'add', n:-1}]}]}]}],
    types: {c1:'cond', a1:'act', c2:'cond', a2:'act', n:'num'}, choices: {cond:['ast','low','rien'], act:['av','laser','nop'], num:[11,12,13,14,15]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], fuel:5, scene:{len:3, asts:[1]}, opts:[{id:'o_laser', pic:'laser'},{id:'o_av', pic:'av'},{id:'o_station', pic:'station'}], correct:0, hints:[null, 'd2b_h1b', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-2}]}]}], fuel:4, scene:{len:3, asts:[]}, opts:[{id:'o_v5', n:5},{id:'o_v7', n:7},{id:'o_v2', n:2}], correct:0, hints:[null, 'd2b_h2c', 'd2b_h2b'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], fuel:5, scene:{len:5, asts:[1,3]}, opts:[{id:'o_n1', n:1},{id:'o_n2', n:2},{id:'o_n3', n:3}], correct:1, hints:['d2b_h3', null, 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:0}, {t:'rep', n:3, body:[{t:'rep', n:2, body:[{t:'add', n:3}]}, {t:'add', n:-1}]}], ans:15},
      {prog:[{t:'set', n:14}, {t:'rep', n:4, body:[{t:'add', n:-4}, {t:'if', c:'low', then:[{t:'add', n:6}]}]}], ans:4},
      {prog:[{t:'set', n:1}, {t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'rep', n:2, body:[{t:'add', n:3}]}], els:[{t:'add', n:-2}]}]}], ans:3},
    ],
    B: {W:10, H:7, start:[0,6], goal:[9,0], stations:[[2,3],[5,1]], rocks:[[1,4],[2,5],[3,3],[4,2],[5,4],[6,3],[8,2],[7,2],[3,0],[6,0]], fuel:5, maxp:20, startImg:'place'},
  },
  d4: [
    {say:'d4_b1', W:{len:10, goal:9, asts:[4,7], goalImg:'mairie'}, prog:[{t:'set', n:7}, {t:'rep', n:11, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:9}}, {patch:{n:8}}, {patch:{n:5}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:10, goal:9, asts:[2,6], goalImg:'mairie'}, prog:[{t:'set', n:9}, {t:'rep', n:11, body:[{t:'if', c:'ast', then:[{t:'av'}, {t:'add', n:-1}], els:[{t:'laser'}]}]}], path:[1,'body',0],
      fixes:[{patch:{c:'rien'}}, {patch:{c:'low'}}, {patch:{c:'etoile'}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:10, goal:9, asts:[3,6], goalImg:'mairie'}, prog:[{t:'set', n:2}, {t:'rep', n:13, body:[{t:'if', c:'ast', then:[{t:'av'}], els:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:5}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1,'body',0,'then',0],
      fixes:[{patch:{t:'laser'}}, {patch:{t:'nop'}}, {patch:{t:'station'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,0], fuel:9, maxLines:5, maxBody:3, stations:[[3,4],[7,2]], startImg:'place', goalImg:'mairie',
    asts:['1,5','2,6','0,3','2,3','4,5','4,3','5,2','6,4','8,3','9,1','6,0','10,2','8,6','3,1']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
