/* KeyQuest 8 CM1 · Le message du chevalier
   Programme : Debug — déboguer un programme qui mélange tout (trouver et corriger plusieurs bugs).
   Fil de l'histoire CM1 (KQ 4 à 8) : dernière étape du voyage au Moyen Âge. Le chevalier Aymeric doit porter
   un message au roi, mais un lutin farceur a mis des bugs partout dans son programme de route.
   Défi 4 plus difficile, trois bugs de nature différente : une valeur de variable, le nombre de tours
   d'une boucle dans une boucle, et un « ajouter » dans une condition imbriquée dans une autre.
   Liens : anglais (Writing a letter : Dear…), monde (communiquer au Moyen Âge : messagers à cheval, parchemins, sceaux). */
({
  niveau: 'cm', n: 8, moteur: 'cm',
  titre: "Le message du chevalier",
  carte: {
    resume: ["Le chevalier Aymeric doit porter un message au roi. Mais un lutin farceur a mis des bugs partout dans son programme de route ! Boucles, conditions, variables : trouve chaque bug et corrige-le pour que le message arrive à temps.",
             "Sir Aymeric the knight must carry a message to the king. But a mischievous goblin has put bugs all over his route program! Loops, conditions, variables: find each bug and fix it so the message arrives in time."],
    objectif: "Déboguer des programmes qui mélangent boucles, conditions et variables : lancer, observer ce qui ne va pas, trouver la ligne fausse et choisir la bonne correction.",
    notions: ["Déboguer : lancer, observer, trouver la ligne, corriger, relancer", "Des bugs de nature différente : valeur, nombre de tours, condition, action", "Boucle dans une boucle", "Une condition dans une autre condition", "Variable : l'avoine du cheval qui monte et qui descend", "Communiquer au Moyen Âge : messagers, parchemins et sceaux"],
    competences: ["Observer le résultat d'un programme pour deviner où est le bug", "Trouver la ligne qui a un bug et la corriger", "Suivre la valeur d'une variable dans une condition", "Compter les tours d'une boucle dans une boucle", "Choisir une condition qui marche dans plusieurs situations", "Écrire un programme court avec des boucles"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Dernière étape de notre voyage au Moyen Âge. Écoute… un cheval arrive au galop !",
           "Hello, Kompanions! The last stop on our journey to the Middle Ages. Listen… a horse is galloping this way!"],
    s1_b: ["C'est le chevalier Aymeric. Au Moyen Âge, pas de téléphone ni d'internet : pour envoyer un message, on l'écrivait sur un parchemin, et un messager le portait à cheval, parfois pendant des jours !",
           "It's Sir Aymeric the knight. In the Middle Ages, there were no phones and no internet: to send a message, you wrote it on parchment, and a messenger carried it on horseback, sometimes for days!"],
    s2_a: ["« Professeur, au secours ! Je dois porter ce message au roi. Il commence par : Cher roi… Mais un lutin farceur a mis des bugs partout dans mon programme de route ! »",
           "“Professor, help! I must carry this message to the king. It begins: Dear King… But a mischievous goblin has put bugs all over my route program!”"],
    s2_b: ["« Des boucles qui tournent trop, des conditions à l'envers, de l'avoine mal comptée… Mon cheval ne sait plus où aller ! »",
           "“Loops that go round too many times, conditions the wrong way round, oats counted wrong… My horse doesn't know where to go any more!”"],
    s3_a: ["Des bugs partout ? Alors on révise tout : boucles, conditions, variables… et surtout le débogage ! On lance le programme, on regarde ce qui ne va pas, on trouve la ligne, et on corrige.",
           "Bugs everywhere? Then let's revise everything: loops, conditions, variables… and above all debugging! We run the program, we look at what goes wrong, we find the line, and we fix it."],
    s3_b: ["Kompagnon, aide le chevalier ! Quatre défis, et le message arrivera au roi à temps.",
           "Kompanion, help the knight! Four challenges, and the message will reach the king in time.",
           "L'histoire (dessin animé)", "Scène 3 · on chasse les bugs"],
    // Les devinettes
    q1_q: ["Première question du chevalier : regarde ce programme, avec une boucle dans une boucle. Où arrive le cheval ?",
           "The knight's first question: look at this program, with a loop inside a loop. Where does the horse end up?"],
    q1_oa: ["Trois cases à droite, puis une en haut ?", "Three squares right, then one up?"],
    q1_ob: ["Deux marches : trois à droite, une en haut, deux fois ?", "Two steps: three right, one up, twice?"],
    q1_oc: ["Six cases à droite, puis deux en haut ?", "Six squares right, then two up?"],
    q1_ha: ["La grande boucle répète tout son contenu deux fois, pas une seule !", "The big loop repeats everything inside it twice, not just once!"],
    q1_hc: ["Les flèches se font dans l'ordre : trois à droite, une en haut… puis on recommence le tout.", "The arrows happen in order: three right, one up… then the whole thing starts again."],
    q1_good: ["Bravo ! La petite boucle fait trois pas à droite, puis on monte. Et la grande boucle répète tout ça deux fois : un escalier !",
              "Well done! The little loop takes three steps right, then we go up. And the big loop repeats all that twice: a staircase!"],
    q2_q: ["Deuxième question du chevalier : que vaut avoine à la fin de ce programme ?",
           "The knight's second question: what is oats at the end of this program?"],
    q2_oa: ["Deux ?", "Two?"],
    q2_ob: ["Six ?", "Six?"],
    q2_oc: ["Moins deux ?", "Minus two?"],
    q2_ha: ["La boucle fait trois tours, pas deux. Au troisième tour, avoine vaut deux : est-ce plus petit que trois ?", "The loop makes three turns, not two. On the third turn, oats is two: is that smaller than three?"],
    q2_hc: ["Au troisième tour, deux est plus petit que trois : le cheval mange, on fait le alors !", "On the third turn, two is smaller than three: the horse eats, so we do the then!"],
    q2_good: ["Exactement ! Dix moins quatre, six. Six moins quatre, deux. Deux est plus petit que trois : plus quatre, six !",
              "Exactly! Ten minus four is six. Six minus four is two. Two is smaller than three: plus four, six!"],
    def_1: ["Avant de chasser les bugs du lutin, révisons nos trois outils.", "Before hunting down the goblin's bugs, let's revise our three tools."],
    def_2: ["La boucle répète des instructions, même une autre boucle. Un bug ? Elle tourne trop, ou pas assez.", "The loop repeats instructions, even another loop. A bug? It goes round too many times, or not enough."],
    def_3: ["La condition fait choisir : si c'est vrai, alors ceci, sinon cela. Un bug ? Elle est à l'envers.", "The condition makes a choice: if it's true, then this, else that. A bug? It's the wrong way round."],
    def_4: ["La variable garde une valeur qui change. Un bug ? Elle commence avec le mauvais nombre. Allez, Kompagnon : en selle !", "The variable keeps a value that changes. A bug? It starts with the wrong number. Come on, Kompanion: into the saddle!"],
    def_mot: ["Le mot du jour, c'est bug. Répète avec moi : je lance, je regarde, je corrige !", "The word of the day is bug. Say it with me: I run it, I watch, I fix it!", "La devinette et les 3 outils", "Mot du jour · répète avec moi"],
    ui_algo_w_h: ["LE MOT DU JOUR", "WORD OF THE DAY", "Écran · la devinette", "Titre mot du jour"],
    ui_algo_w: ["BUG", "BUG", "Écran · la devinette", "Le mot du jour"],
    ui_algo_w_d: ["Un **bug**, c'est une **erreur** dans un programme. On **lance**, on **regarde**, on **corrige**.", "A **bug** is a **mistake** in a program. We **run** it, we **watch**, we **fix** it.", "Écran · la devinette", "Mot du jour · définition"],
    // L'écran des défis
    hub_0: ["Quatre défis pour poser les quatre sceaux du message. Appuie sur le bouton vert pour le premier !", "Four challenges to put the four seals on the message. Press the green button for the first one!"],
    hub_1: ["Premier sceau posé ! Au tour des conditions.", "First seal on! Now for conditions."],
    hub_2: ["Deux sceaux ! Au tour des variables.", "Two seals! Now for variables."],
    hub_3: ["Trois sceaux ! Dernier défi, le plus difficile : les trois bugs du lutin.", "Three seals! The last challenge, the hardest one: the goblin's three bugs."],
    hub_done: ["Les quatre sceaux sont posés : le message est prêt ! Appuie sur le bouton pour galoper jusqu'au château du roi.", "All four seals are on: the message is ready! Press the button to gallop to the king's castle."],
    ok_1: ["Bravo ! Le sceau des boucles est posé.", "Well done! The loops seal is on."],
    ok_2: ["Bravo ! Le sceau des conditions est posé.", "Well done! The conditions seal is on."],
    ok_3: ["Bravo ! Le sceau des variables est posé.", "Well done! The variables seal is on."],
    ok_4: ["Bravo ! Le sceau du débogage est posé : plus un seul bug !", "Well done! The debugging seal is on: not a single bug left!"],
    // Défi 1
    d1_intro: ["Défi des boucles ! Le chevalier doit franchir trois collines. Son programme fait dix-huit déplacements. Beaucoup trop long !", "The loops challenge! The knight must cross three hills. His program makes eighteen moves. Far too long!"],
    d1_ruleA: ["Trouve le morceau qui se répète : monter, aller à droite, descendre. Remplis les trois petites boucles, puis combien de fois tout le morceau.", "Find the chunk that repeats: up, right, down. Fill in the three little loops, then how many times the whole chunk."],
    d1_badA: ["Raté ! Regarde une seule colline dans le programme trop long : combien de fois monter, à droite, descendre ?", "Oops! Look at just one hill in the long program: how many times up, right, down?"],
    d1_goodA: ["Pile poil ! Six flèches par colline, trois collines : dix-huit flèches en quatre lignes !", "Spot on! Six arrows per hill, three hills: eighteen arrows in four lines!"],
    d1_introB: ["Deuxième partie : des ronces bloquent la route. Il faut passer en dessous, par le sentier, encore et encore.", "Part two: brambles are blocking the road. You have to go underneath, along the path, again and again."],
    d1_ruleB: ["Choisis les huit flèches d'un passage sous les ronces, puis le nombre de passages.", "Choose the eight arrows of one pass under the brambles, then the number of passes."],
    d1_badB: ["Raté ! Regarde un seul buisson de ronces : il faut aller à droite, descendre, passer dessous, remonter… Combien de cases à chaque fois ?", "Oops! Look at just one bramble bush: you go right, down, underneath, back up… How many squares each time?"],
    d1_wall: ["Aïe ! Le cheval s'est piqué dans les ronces. Change les flèches de ta boucle.", "Ouch! The horse got pricked by the brambles. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Huit flèches répétées deux fois : seize déplacements en une seule boucle !", "Brilliant! Eight arrows repeated twice: sixteen moves in a single loop!"],
    // Défi 2
    d2_intro: ["Défi des conditions ! Des ronces poussent sur les chemins. Quand des ronces sont devant, le chevalier les coupe avec son épée.", "The conditions challenge! Brambles are growing on the paths. When there are brambles in front, the knight cuts them with his sword."],
    d2_rule: ["Complète la condition, et le nombre de tours. Le programme est testé sur les trois chemins !", "Complete the condition, and the number of turns. The program is tested on all three paths!"],
    d2_empty: ["Il manque encore un bloc dans ta condition !", "There's still a block missing in your condition!"],
    d2_boom: ["Aïe ! Le cheval a foncé dans les ronces. Quand des ronces sont devant, que doit faire le chevalier ?", "Ouch! The horse charged into the brambles. When there are brambles in front, what should the knight do?"],
    d2_stuck: ["Le chevalier ne s'est pas arrêté sur le château dans un des chemins. Vérifie ta condition, et compte bien les tours : chaque case et chaque coup d'épée comptent pour un tour.", "On one of the paths, the knight didn't stop on the castle. Check your condition, and count the turns carefully: each square and each sword stroke counts as one turn."],
    d2_goodA: ["Pile poil ! Dix cases plus trois ronces : il fallait treize tours !", "Spot on! Ten squares plus three brambles: it needed thirteen turns!"],
    d2_introB: ["Maintenant, c'est toi le chevalier ! Le lutin te pose trois questions pièges.", "Now you're the knight! The goblin asks you three trick questions."],
    d2b_q1: ["Avoine vaut deux. Après ce programme, que vaut avoine ?", "Oats is two. After this program, what is oats?"],
    d2b_q2: ["Il y a des ronces sur les deux premières cases. Combien de cases le cheval avance-t-il ?", "There are brambles on the first two squares. How many squares does the horse move forward?"],
    d2b_q3: ["Avoine vaut cinq. Après ce programme, que vaut avoine ?", "Oats is five. After this program, what is oats?"],
    d2b_h1a: ["Tour un : deux est plus petit que trois, le cheval mange, plus cinq. Tour deux : avoine vaut sept…", "Turn one: two is smaller than three, so the horse eats, plus five. Turn two: oats is seven…"],
    d2b_h1c: ["Au premier tour, le cheval n'avance pas : avoine est trop petit, il mange d'abord.", "On the first turn, the horse doesn't move: oats is too low, so it eats first."],
    d2b_h2a: ["Regarde bien : la condition dit rien devant. Quand il y a des ronces, c'est le sinon : il coupe.", "Look carefully: the condition says nothing ahead. When there are brambles, it's the else: he cuts."],
    d2b_h2c: ["Quatre tours, mais pas quatre pas : à chaque ronce, le chevalier coupe au lieu d'avancer.", "Four turns, but not four steps: at each bramble, the knight cuts instead of moving."],
    d2b_h3: ["Après la boucle, avoine vaut deux. Deux, est-ce plus petit que trois ?", "After the loop, oats is two. Is two smaller than three?"],
    d2b_h3b: ["N'oublie pas la condition à la fin du programme !", "Don't forget the condition at the end of the program!", "Défi 2 · Le capteur (conditions)", "Question 3 · si deux"],
    d2b_g1: ["Oui ! Deux plus cinq, sept. Puis il avance : sept moins un, six.", "Yes! Two plus five is seven. Then he moves: seven minus one, six."],
    d2b_g2: ["Bravo ! Il coupe, il avance, il coupe, il avance : deux cases.", "Well done! He cuts, he moves, he cuts, he moves: two squares."],
    d2b_g3: ["Exactement ! Cinq moins trois, deux. Deux est plus petit que trois : plus cinq, sept !", "Exactly! Five minus three is two. Two is smaller than three: plus five, seven!"],
    o_n4: ["Quatre fois", "Four times"],
    o_v6: ["Six", "Six"],
    o_v7: ["Sept", "Seven"],
    o_v1: ["Un", "One"],
    o_v2: ["Deux", "Two"],
    // Défi 3
    d3_intro: ["Défi des variables ! Le lutin a écrit des programmes pièges, avec des conditions. Suis la boîte avoine ligne par ligne.", "The variables challenge! The goblin wrote some trick programs, with conditions. Follow the oats box line by line."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Et à chaque condition, regarde bien la valeur de avoine ! Que vaut avoine à la fin ?", "Set replaces the number, add changes it. And at each condition, look carefully at the value of oats! What is oats at the end?"],
    d3_q2: ["Deuxième programme du lutin, avec une condition dans la boucle : que vaut avoine à la fin ?", "The goblin's second program, with a condition inside the loop: what is oats at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle et une condition. Que vaut avoine à la fin ?", "Last program, with a loop inside a loop and a condition. What is oats at the end?"],
    d3_introB: ["Maintenant, galope jusqu'au château. Le cheval n'a que trois d'avoine, et chaque case en coûte un.", "Now, gallop to the castle. The horse only has three oats, and each square costs one."],
    d3_ruleB: ["Trois sacs d'avoine ajoutent cinq chacun, et des ronces bloquent certaines cases. Il faut passer par les trois sacs ! Trouve le bon chemin, puis galope.", "Three sacks of oats add five each, and brambles block some squares. You need to go past all three sacks! Find the right path, then gallop."],
    d3_panne: ["Le cheval est épuisé ! La variable avoine est tombée à zéro. Il faut passer par les trois sacs d'avoine.", "The horse is worn out! The oats variable dropped to zero. You need to go past all three sacks of oats."],
    d3_out: ["Oups ! Le cheval est sorti de la carte. Change tes flèches.", "Oops! The horse went off the map. Change your arrows."],
    d3_ast: ["Aïe ! Des ronces bloquent le chemin. Contourne-les !", "Ouch! Brambles are blocking the way. Go around them!"],
    d3_miss: ["Le cheval ne s'est pas arrêté sur le château. Corrige ton programme.", "The horse didn't stop on the castle. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable avoine comme un vrai messager du roi.", "Spot on! You managed the oats variable like a real royal messenger."],
    // Défi 4
    d4_intro: ["Dernier défi, le plus difficile : le lutin a caché trois bugs, tous différents. Lance chaque programme, regarde bien ce qui se passe, puis touche la ligne qui a le bug.", "The last challenge, the hardest one: the goblin hid three bugs, all different. Run each program, watch carefully what happens, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : le cheval part avec quatre d'avoine, et il en achète trois, deux fois, au marché. Il doit faire dix cases. Appuie sur Lancer.", "Program number one: the horse starts with four oats, and it buys three, twice, at the market. It has to go ten squares. Press Run."],
    d4_b2: ["Programme numéro deux : une boucle dans une boucle. Le chevalier doit s'arrêter pile sur le château. Appuie sur Lancer.", "Program number two: a loop inside a loop. The knight must stop right on the castle. Press Run."],
    d4_b3: ["Programme numéro trois : une condition dans une condition. Quand l'avoine est presque finie, le cheval mange cinq d'avoine. Sinon, le chevalier coupe les ronces ou avance. Appuie sur Lancer.", "Program number three: a condition inside a condition. When the oats are nearly gone, the horse eats five oats. Else, the knight cuts the brambles or moves forward. Press Run."],
    d4_short: ["Le chevalier s'est arrêté avant le château. Quelle ligne a le bug ? Touche-la.", "The knight stopped before the castle. Which line has the bug? Tap it."],
    d4_far: ["Le chevalier a dépassé le château, il est perdu dans la forêt !", "The knight went past the castle, he's lost in the forest!"],
    d4_boom: ["Aïe ! Le cheval a foncé dans les ronces. Quelle ligne a le bug ? Touche-la.", "Ouch! The horse charged into the brambles. Which line has the bug? Tap it."],
    d4_stuck: ["Le chevalier coupe des ronces qui n'existent pas, et il n'avance jamais !", "The knight is cutting brambles that aren't there, and he never moves forward!"],
    d4_panne: ["Le cheval est épuisé ! La variable avoine est tombée à zéro avant le château. Quelle ligne a le bug ? Touche-la.", "The horse is worn out! The oats variable dropped to zero before the castle. Which line has the bug? Tap it."],
    d4_ok1: ["Pile poil ! Quatre, plus trois, plus trois : dix d'avoine pour dix cases !", "Spot on! Four, plus three, plus three: ten oats for ten squares!"],
    d4_ok2: ["Bravo ! Deux fois sept, quatorze tours : dix cases plus quatre ronces.", "Well done! Two times seven, fourteen turns: ten squares plus four brambles."],
    d4_ok3: ["Génial ! Pour nourrir le cheval, on ajoute cinq. Ajouter moins cinq, ça lui enlève son avoine !", "Brilliant! To feed the horse, we add five. Adding minus five takes his oats away!"],
    // Le grand galop
    t_1: ["Le message est prêt, avec ses quatre sceaux ! Dernière mission : galoper à travers la forêt jusqu'au château du roi.", "The message is ready, with its four seals! Last mission: gallop through the forest to the king's castle."],
    t_2: ["Regarde dans la longue-vue pour voir les ronces cachées dans la forêt !", "Look through the spyglass to see the brambles hidden in the forest!"],
    t_radar: ["Je regarde bien… à gauche… à droite… voilà !", "I'm looking carefully… left… right… there!"],
    t_code: ["Voilà les ronces ! Écris le programme jusqu'au château. Cinq lignes maximum, et seulement six d'avoine : passe par les deux sacs !", "There are the brambles! Write the program to the castle. Five lines maximum, and only six oats: go past both sacks!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le cheval est sorti de la carte. Corrige ton programme.", "Oops! The horse went off the map. Fix your program."],
    t_ast: ["Aïe ! Des ronces sont juste devant : le cheval s'arrête net. Change ton programme pour les contourner !", "Ouch! There are brambles right in front: the horse stops dead. Change your program to go around them!"],
    t_panne: ["Le cheval est épuisé ! La variable avoine est tombée à zéro. As-tu pensé aux deux sacs d'avoine ?", "The horse is worn out! The oats variable dropped to zero. Did you remember both sacks of oats?"],
    t_miss: ["Le chevalier s'est arrêté, mais pas au château du roi. Corrige ton programme.", "The knight stopped, but not at the king's castle. Fix your program."],
    t_win: ["Pile poil ! Le message est arrivé au château du roi !", "Spot on! The message has reached the king's castle!"],
    t_final: ["Écoute, Kompagnon : le roi lit le message, et il sourit ! Grâce à toi, plus un seul bug. Notre voyage au Moyen Âge est terminé : merci pour tout, merci, merci, merci !",
              "Listen, Kompanion: the king is reading the message, and he's smiling! Thanks to you, not a single bug is left. Our journey to the Middle Ages is over: thank you for everything, thank you, thank you, thank you!"],
    end_p: ["Bravo, Kompagnon ! Le message du chevalier est arrivé au roi !", "Well done, Kompanion! The knight's message has reached the king!"],
    // Écran
    ui_title: ["Le message\ndu chevalier", "The knight's\nmessage"],
    ui_i_prog: ["PROGRAMME DE ROUTE", "THE ROUTE PROGRAM"],
    ui_i_msg: ["MESSAGE DU CHEVALIER", "MESSAGE FROM THE KNIGHT"],
    ui_q_h1: ["QUESTION DU CHEVALIER (1/2)", "THE KNIGHT'S QUESTION (1/2)"],
    ui_q_h2: ["QUESTION DU CHEVALIER (2/2)", "THE KNIGHT'S QUESTION (2/2)"],
    ui_tools_h: ["LES OUTILS DU CHASSEUR DE BUGS", "THE BUG HUNTER'S TOOLS"],
    ui_t1_d: ["**Répéter** des instructions sans les réécrire.", "**Repeat** instructions without writing them again."],
    ui_tools_btn: ["Chasser les bugs", "Hunt the bugs"],
    ui_hub_h: ["LE MESSAGE DU ROI", "THE KING'S MESSAGE"],
    ui_hub_note: ["Chaque défi réussi pose un sceau sur le message.", "Each challenge you complete puts a seal on the message."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Les collines, les ronces", "The hills, the brambles"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Si des ronces sont devant…", "If there are brambles in front…"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Les programmes pièges du lutin", "The goblin's trick programs"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs tous différents", "Three bugs, all different"],
    ui_done_btn: ["Galoper jusqu'au roi", "Gallop to the king"],
    ui_d1_h: ["DÉFI 1 · LES COLLINES", "CHALLENGE 1 · THE HILLS"],
    ui_d1_long: ["Le programme trop long (18 flèches)", "The program that's too long (18 arrows)"],
    ui_d1_loops: ["Ton programme avec des boucles dans une boucle", "Your program with loops inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LES RONCES", "CHALLENGE 1 · THE BRAMBLES"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé sur les 3 chemins)", "The program (tested on the 3 paths)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE CHEVALIER", "CHALLENGE 2 · YOU'RE THE KNIGHT"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut avoine à la fin ?", "What is oats at the end?"],
    ui_d3_hB: ["DÉFI 3 · LE GALOP", "CHALLENGE 3 · THE GALLOP"],
    ui_d3_rules: ["Les règles du cheval", "The horse's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à avoine", "on each square: add -1 to oats"],
    ui_d3_r2: ["si le cheval est sur un sac d'avoine : ajouter 5 à avoine (une fois par sac)", "if the horse is on a sack of oats: add 5 to oats (once per sack)"],
    ui_d3_r3: ["si avoine = 0 : le cheval est épuisé !", "if oats = 0: the horse is worn out!"],
    ui_d4_h: ["DÉFI 4 · LES BUGS DU LUTIN", "CHALLENGE 4 · THE GOBLIN'S BUGS"],
    ui_s4_h: ["LE GRAND GALOP", "THE GREAT GALLOP"],
    ui_s4_radar: ["Regarder dans la longue-vue", "Look through the spyglass"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Galoper", "Gallop"],
    ui_b_q1: ["Question 1 du chevalier", "The knight's question 1"],
    ui_b_q2: ["Question 2 du chevalier", "The knight's question 2"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["Le grand galop", "The great gallop"],
    ui_b_tries: ["Essais pour le grand galop", "Tries for the great gallop"],
    // Les mots des blocs
    ui_c_var: ["avoine", "oats"],
    ui_c_av: ["avancer", "move forward"],
    ui_c_laser: ["couper les ronces", "cut the brambles"],
    ui_c_station: ["manger de l'avoine", "eat some oats"],
    ui_c_ast: ["ronces devant", "brambles ahead"],
    ui_c_low: ["avoine < 3", "oats < 3"],
    o_laser: ["Couper les ronces", "Cut the brambles"],
    o_station: ["Manger de l'avoine", "Eat some oats"],
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* ---------- Les icônes de la route du chevalier (pixel art 16×16) ---------- */
const PX = b => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
PIX.ronces = PX(`<path d="M1 14q1-9 7-10t7 10z" fill="#2e7a2a" stroke="#120a2e"/><path d="M4 11l-1-1M7 8l-1-2M10 9l1-2M12 12l2-1M6 12l-1 1" stroke="#ff5a4a" stroke-width="1.2"/><rect x="8" y="10" width="1.5" height="1.5" fill="#b03070"/>`);
PIX.epee = PX(`<path d="M12 1l3 0 0 3-7 7-3-3z" fill="#cfc6ff" stroke="#120a2e"/><rect x="3" y="9" width="5" height="2" fill="#ffd23f" stroke="#120a2e" transform="rotate(45 5.5 10)"/><path d="M2 14l3-3" stroke="#a8642c" stroke-width="2"/>`);
PIX.avoine = PX(`<path d="M5 3h6l-1 2q4 2 4 6t-6 4t-6-4t4-6z" fill="#e0c870" stroke="#120a2e"/><path d="M6 1l1 3M8 0v4M10 1l-1 3" stroke="#c4a850"/><text x="8" y="12.5" font-size="5" font-family="monospace" text-anchor="middle" fill="#120a2e">+5</text>`);
PIX.lettre = PX(`<rect x="2" y="3" width="12" height="10" fill="#fff1b0" stroke="#120a2e"/><path d="M4 6h8M4 8h8M4 10h5" stroke="#8a6a30"/><rect x="10" y="9" width="4" height="4" fill="#ff5a4a" stroke="#120a2e"/>`);
PIX.chateau = PX(`<path d="M1 4h3v2h2v-2h4v2h2v-2h3v11h-14z" fill="#b8b0d8" stroke="#120a2e"/><rect x="6" y="10" width="4" height="5" fill="#7a4a24" stroke="#120a2e"/><rect x="2.5" y="7.5" width="1.5" height="2" fill="#120a2e"/><rect x="12" y="7.5" width="1.5" height="2" fill="#120a2e"/><rect x="7.5" y="0" width="1" height="4" fill="#120a2e"/><rect x="8.5" y="0" width="3" height="2" fill="#ffd23f"/>`);
PIX.tour = PX(`<rect x="4" y="5" width="8" height="10" fill="#b8b0d8" stroke="#120a2e"/><path d="M3 1h2v2h2v-2h2v2h2v-2h2v4h-10z" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="7" y="7" width="2" height="3" fill="#120a2e"/><rect x="6" y="12" width="4" height="3" fill="#7a4a24"/>`);
/* ---------- Le dessin des défis : le message et ses 4 sceaux ---------- */
function messageSvg(done){
  const sceau = (x, y, c) => `<rect x="${x-18}" y="${y-18}" width="36" height="36" fill="${c}" stroke="#120a2e" stroke-width="3"/><path d="M${x-8} ${y}h16M${x} ${y-8}v16" stroke="#120a2e" stroke-width="3"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="18" y="16" width="134" height="200" fill="#fff1b0" stroke="#120a2e" stroke-width="3"/>
    <rect x="10" y="8" width="150" height="16" fill="#e0c870" stroke="#120a2e" stroke-width="3"/><rect x="10" y="208" width="150" height="16" fill="#e0c870" stroke="#120a2e" stroke-width="3"/>
    <text x="34" y="50" font-family="Press Start 2P, monospace" font-size="9" fill="#8a6a30">${LANG === 'en' ? 'Dear King,' : 'Cher roi,'}</text>
    <path d="M34 64h100M34 76h70" stroke="#c4a850" stroke-width="4"/>
    ${sceau(58, 118, C(0))}${sceau(112, 118, C(1))}${sceau(58, 178, C(2))}${sceau(112, 178, C(3))}`);
}
/* ---------- Le décor des scènes : la route du chevalier ---------- */
const route = put => {
  put(`<div style="position:absolute;inset:0;background:linear-gradient(#7fd3ff,#d8f4ff)"></div>`);
  put(`<div style="position:absolute;left:0;right:0;top:74%;bottom:0;background:#5fd35a;border-top:5px solid #120a2e"></div>`);
  put(`<div class="actor" style="left:74%;top:10%;width:22%">${PIX.chateau}</div>`);
  put(`<div class="actor" style="left:58%;top:58%;width:8%">${PIX.ronces}</div>`);
};
const chevalier = (st, cls = '') => `<img class="actor ${cls}" src="${A.tete}" alt="Le chevalier Aymeric" style="${st};filter:hue-rotate(200deg) saturate(1.5)">`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'ronces', laser:'epee', station:'avoine', laneStart:'tour', laneGoal:'chateau', goal1:'lettre', goal3:'chateau'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('');
        route(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:6%;top:30%;width:13%">`);
        await talk('s1_a', my);
        const c = put(chevalier('left:100%;top:52%;width:9%'));
        await wait(100, my); c.style.left = '36%'; beep(300, 80); setTimeout(() => beep(300, 80), 160); setTimeout(() => beep(300, 80), 320);
        put(`<div class="actor pop" style="left:46%;top:44%;width:7%">${PIX.lettre}</div>`);
        await talk('s1_b', my);
      },
      async my => {
        clear('');
        route(put);
        put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(chevalier('left:36%;top:52%;width:9%'));
        put(`<div class="actor" style="left:46%;top:44%;width:7%">${PIX.lettre}</div>`);
        await talk('s2_a', my);
        put(`<div class="sbub big pop shake" style="left:30%;top:20%">BUG ! BUG ! BUG !</div>`);
        await talk('s2_b', my);
      },
      async my => {
        clear('');
        route(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(chevalier('left:40%;top:52%;width:9%'));
        const box = put(`<div class="actor pop" style="left:22%;top:8%;width:34%"></div>`);
        const cv = codeView(ids([{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}]), {numbered:true}); box.appendChild(cv);
        await talk('s3_a', my);
        put(`<div class="actor pop" style="left:58%;top:24%;width:7%">${PIX.epee}</div>`);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear(''); route(put); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:30%;width:13%">`); put(chevalier('left:40%;top:52%;width:9%')); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'mv', d:'R'}]}, {t:'mv', d:'U'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(7, 3, {start:[0,2], path:['R','R','R','U'], who:A.tete})},
        {id:'q1_ob', pic:() => miniBoard(7, 3, {start:[0,2], path:['R','R','R','U','R','R','R','U'], who:A.tete})},
        {id:'q1_oc', pic:() => miniBoard(7, 3, {start:[0,2], path:['R','R','R','R','R','R','U','U'], who:A.tete})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:10}, {t:'rep', n:3, body:[{t:'if', c:'low', then:[{t:'add', n:4}], els:[{t:'add', n:-4}]}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">6</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">-2</span>`}]},
  ],
  hub: {svg: messageSvg},
  d1: {
    A: {W:10, H:5, start:[0,4], goal:[9,1], long:['U','U','R','R','R','D','U','U','R','R','R','D','U','U','R','R','R','D'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'U'}]}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'R'}]}, {t:'rep', nSlot:'d', body:[{t:'mv', d:'D'}]}]}],
        types:{b:'num', c:'num', d:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:9, H:3, start:[0,0], goal:[8,0], walls:['2,0','2,1','6,0','6,1'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}, {t:'slot', slot:'b6', type:'dir'}, {t:'slot', slot:'b7', type:'dir'}, {t:'slot', slot:'b8', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', b6:'dir', b7:'dir', b8:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:11, goal:10, asts:[1,5,8], ms:200}, {len:11, goal:10, asts:[3,4,9], ms:200}, {len:11, goal:10, asts:[2,6,7], ms:200}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile','low'], act:['av','laser','nop'], num:[11,12,13,14,15]},
    items: [
      {q:'d2b_q1', prog:[{t:'rep', n:2, body:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'av'}, {t:'add', n:-1}]}]}], fuel:2, opts:[{id:'o_v6', n:6},{id:'o_v7', n:7},{id:'o_v1', n:1}], correct:0, hints:[null, 'd2b_h1a', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:4, body:[{t:'if', c:'rien', then:[{t:'av'}], els:[{t:'laser'}]}]}], scene:{len:5, asts:[1,2]}, opts:[{id:'o_n4', n:4},{id:'o_n2', n:2},{id:'o_n0', n:0}], correct:1, hints:['d2b_h2c', null, 'd2b_h2a'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:3, body:[{t:'av'}, {t:'add', n:-1}]}, {t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:1}]}], fuel:5, opts:[{id:'o_v3', n:3},{id:'o_v2', n:2},{id:'o_v7', n:7}], correct:2, hints:['d2b_h3', 'd2b_h3b', null], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:4}, {t:'rep', n:3, body:[{t:'add', n:3}]}, {t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-3}]}], ans:10},
      {prog:[{t:'set', n:1}, {t:'rep', n:4, body:[{t:'if', c:'low', then:[{t:'add', n:4}], els:[{t:'add', n:-1}]}]}], ans:2},
      {prog:[{t:'set', n:2}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:2}]}, {t:'if', c:'low', then:[{t:'add', n:1}], els:[{t:'add', n:-4}]}]}], ans:6},
    ],
    B: {W:10, H:6, start:[0,5], goal:[9,0], stations:[[2,4],[4,1],[8,2]], rocks:[[1,3],[3,5],[3,2],[5,3],[6,0],[7,3],[9,4]], fuel:3, maxp:20, startImg:'tour'},
  },
  d4: [
    {say:'d4_b1', W:{len:11, goal:10, asts:[3,6]}, prog:[{t:'set', n:4}, {t:'rep', n:2, body:[{t:'add', n:2}]}, {t:'rep', n:12, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[1,'body',0],
      fixes:[{patch:{n:-3}}, {patch:{n:1}}, {patch:{n:3}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:11, goal:10, asts:[2,5,8,9]}, prog:[{t:'rep', n:2, body:[{t:'rep', n:6, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}]}], path:[0,'body',0],
      fixes:[{patch:{n:8}}, {patch:{n:7}}, {patch:{n:5}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:8, goal:7, asts:[3,5]}, prog:[{t:'set', n:3}, {t:'rep', n:11, body:[{t:'if', c:'low', then:[{t:'add', n:-5}], els:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1,'body',0,'then',0],
      fixes:[{patch:{n:1}}, {patch:{n:-1}}, {patch:{n:5}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,6], goal:[10,0], fuel:6, maxLines:5, maxBody:3, stations:[[4,5],[6,1]], startImg:'tour', goalImg:'chateau',
    asts:['1,5','0,3','3,6','5,6','3,3','5,2','7,3','7,1','9,1','8,2','10,4','2,1','4,0','9,5']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
