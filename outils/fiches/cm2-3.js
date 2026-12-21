/* KeyQuest 3 CM2 · L'Empire en chiffres
   Programme : Variables — une variable compteur (compter avec une variable).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Deuxième étape : la Corse,
   à Ajaccio, où est né Napoléon. Au sol (skin : sprite 'tete', herbe, gardes, bornes, médailles).
   Le robot guide du musée doit compter juste pour l'exposition « L'Empire en chiffres ». La variable s'appelle « compteur ».
   Liens : maths (un entier multiplié par une fraction : trois quarts de vingt, deux tiers de vingt-sept), anglais (Dates), monde (Napoléon et l'Empire). */
({
  niveau: 'cm2', n: 3, moteur: 'cm',
  titre: "L'Empire en chiffres",
  carte: {
    resume: ["Le grand tour continue en Corse, à Ajaccio, où est né Napoléon. Le musée prépare l'exposition « L'Empire en chiffres », mais son robot guide compte n'importe comment. Apprends-lui à compter avec une variable compteur !",
             "The big tour carries on in Corsica, in Ajaccio, where Napoleon was born. The museum is getting ready for the exhibition “The Empire in numbers”, but its guide robot counts all wrong. Teach it to count with a counter variable!"],
    objectif: "Utiliser une variable comme compteur : la mettre à zéro, lui ajouter un nombre à chaque tour de boucle, la faire compter à rebours, et corriger un compteur qui compte mal.",
    notions: ["Une variable compteur : mettre à zéro, puis ajouter", "Compter dans une boucle (et dans une boucle imbriquée)", "Compter à rebours : ajouter -1", "Un entier multiplié par une fraction (trois quarts de vingt)", "Déboguer un compteur", "Napoléon et l'Empire (1769, 1804)"],
    competences: ["Initialiser une variable avant de compter", "Prévoir la valeur d'un compteur après une boucle", "Calculer une fraction d'un nombre avec un programme", "Utiliser un compteur dans une condition", "Trouver et corriger la ligne qui fait mal compter", "Écrire un programme court avec des boucles"],
  },
  textes: {
    // L'histoire
    s1_a: ["Cap au sud, Kompagnons ! Ma fusée a traversé la mer Méditerranée. Nous voilà en Corse, à Ajaccio. C'est ici qu'est né Napoléon Bonaparte, en mille sept cent soixante-neuf.",
           "Heading south, Kompanions! My rocket has crossed the Mediterranean Sea. Here we are in Corsica, in Ajaccio. This is where Napoleon Bonaparte was born, in seventeen sixty-nine."],
    s1_b: ["Je gare la fusée, et on continue à pied jusqu'à la maison où il est né. Aujourd'hui, c'est un musée !",
           "I'll park the rocket, and we'll carry on on foot to the house where he was born. Today, it's a museum!"],
    s2_a: ["Napoléon est devenu empereur des Français en mille huit cent quatre : c'est le Premier Empire. Il a créé le Code civil, les lycées, la Légion d'honneur… Le musée prépare une exposition : l'Empire en chiffres !",
           "Napoleon became Emperor of the French in eighteen oh four: that's the First Empire. He created the Civil Code, the lycées, the Legion of Honour… The museum is getting ready for an exhibition: the Empire in numbers!"],
    s2_b: ["« Professeur ! Notre robot guide doit tout compter : les soldats, les médailles, les visiteurs. Mais il compte n'importe comment ! Et l'exposition ouvre demain matin ! »",
           "“Professor! Our guide robot has to count everything: the soldiers, the medals, the visitors. But it counts all wrong! And the exhibition opens tomorrow morning!”"],
    s3_a: ["Pour compter, un programme utilise une variable : un compteur. On le met à zéro au début. Puis, à chaque fois qu'il le faut, on ajoute un. Un, deux, trois !",
           "To count, a program uses a variable: a counter. You set it to zero at the start. Then, every time you need to, you add one. One, two, three!"],
    s3_b: ["Kompagnon, apprenons au robot guide à compter juste, en quatre défis. L'exposition doit ouvrir à l'heure !",
           "Kompanion, let's teach the guide robot to count properly, in four challenges. The exhibition must open on time!",
           "L'histoire (dessin animé)", "Scène 3 · le compteur"],
    // Les devinettes
    q1_q: ["Première question. Le robot compte les soldats de plomb : quatre rangées de cinq soldats. Que vaut compteur à la fin de ce programme ?",
           "First question. The robot is counting the toy soldiers: four rows of five soldiers. What is counter at the end of this program?"],
    q1_oa: ["Neuf ?", "Nine?"],
    q1_ob: ["Vingt ?", "Twenty?"],
    q1_oc: ["Cinq ?", "Five?"],
    q1_ha: ["La petite boucle ajoute un, cinq fois : une rangée. Et la grande boucle répète ça quatre fois. Ça fait bien plus que quatre plus cinq !",
            "The little loop adds one, five times: one row. And the big loop repeats that four times. That's much more than four plus five!"],
    q1_hc: ["Cinq, c'est une seule rangée. Mais la grande boucle répète la petite boucle quatre fois !", "Five is just one row. But the big loop repeats the little loop four times!"],
    q1_good: ["Bravo ! Cinq soldats par rangée, quatre rangées : quatre fois cinq, vingt. Le compteur a ajouté un, vingt fois !",
              "Well done! Five soldiers per row, four rows: four times five, twenty. The counter added one, twenty times!"],
    q2_q: ["Deuxième question. Dans la cour, il y a vingt canons. Les trois quarts sont en bronze. Un quart de vingt, c'est cinq. Ce programme compte les canons en bronze : que vaut compteur à la fin ?",
           "Second question. In the courtyard, there are twenty cannons. Three quarters of them are bronze. A quarter of twenty is five. This program counts the bronze cannons: what is counter at the end?"],
    q2_oa: ["Huit ?", "Eight?"],
    q2_ob: ["Quinze ?", "Fifteen?"],
    q2_oc: ["Vingt ?", "Twenty?"],
    q2_ha: ["Répète trois fois veut dire : ajouter cinq, trois fois de suite. Ce n'est pas trois plus cinq !", "Repeat three times means: add five, three times in a row. It's not three plus five!"],
    q2_hc: ["Vingt, ce sont tous les canons. Ici, on veut seulement trois quarts : trois fois un quart.", "Twenty is all the cannons. Here, we only want three quarters: three times one quarter."],
    q2_good: ["Exactement ! Un quart de vingt, cinq. Trois quarts, c'est trois fois cinq : quinze. Le programme a ajouté cinq, trois fois !",
              "Exactly! A quarter of twenty, five. Three quarters is three times five: fifteen. The program added five, three times!"],
    // Les 3 outils
    def_1: ["Avant de reprogrammer le robot guide, rappelons nos trois outils.", "Before we reprogram the guide robot, let's remember our three tools."],
    def_2: ["La boucle répète des instructions. Parfait pour compter plusieurs fois la même chose !", "The loop repeats instructions. Perfect for counting the same thing several times!"],
    def_3: ["La condition fait choisir le programme : si c'est vrai, alors ceci, sinon cela.", "The condition makes the program choose: if it's true, then this, else that."],
    def_4: ["Et la variable : aujourd'hui, elle s'appelle compteur. On la met à zéro, puis on lui ajoute des nombres. Au travail, Kompagnon !",
            "And the variable: today, it's called counter. We set it to zero, then we add numbers to it. Let's get to work, Kompanion!"],
    // L'écran des défis
    hub_0: ["Quatre défis pour gagner les quatre médailles de l'exposition. Appuie sur le bouton vert pour le premier !", "Four challenges to win the exhibition's four medals. Press the green button for the first one!"],
    hub_1: ["Première médaille ! Au tour des conditions.", "First medal! Now for conditions."],
    hub_2: ["Deuxième médaille ! Au tour du compteur.", "Second medal! Now for the counter."],
    hub_3: ["Troisième médaille ! Dernier défi : la chasse aux bugs.", "Third medal! Last challenge: the bug hunt."],
    hub_done: ["Les quatre médailles ! Appuie sur le bouton pour guider les premiers visiteurs.", "All four medals! Press the button to guide the first visitors."],
    ok_1: ["Bravo ! Voici la médaille des boucles.", "Well done! Here's the loops medal."],
    ok_2: ["Bravo ! Voici la médaille des conditions.", "Well done! Here's the conditions medal."],
    ok_3: ["Bravo ! Voici la médaille du compteur.", "Well done! Here's the counter medal."],
    ok_4: ["Bravo ! La médaille du débogage : le robot guide compte juste !", "Well done! The debugging medal: the guide robot counts properly!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles. Le robot guide doit monter jusqu'à la salle des médailles. Son programme fait dix déplacements : trop long !",
               "Challenge number one: loops. The guide robot must go up to the medal room. Its program makes ten moves: too long!"],
    d1_ruleA: ["Regarde : d'abord il monte, puis il fait des marches : droite, droite, monter. Remplis les deux boucles avec le bon nombre de tours, puis appuie sur Tester.",
               "Look: first it goes up, then it climbs steps: right, right, up. Fill in both loops with the right number of turns, then press Test."],
    d1_badA: ["Raté ! Compte combien de fois il monte au début, puis compte les marches.", "Oops! Count how many times it goes up at the start, then count the steps."],
    d1_goodA: ["Pile poil ! Dix déplacements en deux boucles !", "Spot on! Ten moves in two loops!"],
    d1_introB: ["Deuxième partie : une rangée de gardes bloque le couloir. Le robot doit passer en dessous de chaque garde, sans le toucher.",
                "Part two: a row of guards is blocking the corridor. The robot must go underneath each guard, without touching them."],
    d1_ruleB: ["Choisis les quatre flèches pour passer sous un garde, dans le bon ordre, puis le nombre de gardes.", "Choose the four arrows to go under one guard, in the right order, then the number of guards."],
    d1_badB: ["Raté ! Regarde un seul garde : quelles quatre flèches font passer le robot en dessous ?", "Oops! Look at just one guard: which four arrows take the robot underneath?"],
    d1_wall: ["Oups ! Le robot a bousculé un garde. Change les flèches de ta boucle.", "Oops! The robot bumped into a guard. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Descendre, droite, droite, monter : quatre flèches, répétées quatre fois !", "Brilliant! Down, right, right, up: four arrows, repeated four times!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. Le robot guide traverse trois salles du musée jusqu'aux vitrines. Dans chaque salle, des gardes surveillent.",
               "Challenge number two: conditions. The guide robot crosses three museum rooms to reach the display cases. In each room, guards are on watch."],
    d2_rule: ["Complète la condition, puis choisis combien de tours fait la boucle. Le même programme est testé dans les trois salles !",
              "Complete the condition, then choose how many turns the loop makes. The same program is tested in all three rooms!"],
    d2_boom: ["Aïe ! Le robot a foncé dans un garde. Quand un garde est devant, que doit-il faire ?", "Ouch! The robot ran into a guard. When there's a guard in front, what should it do?"],
    d2_stuck: ["Dans une des salles, le robot ne s'est pas arrêté sur la vitrine. Vérifie ta condition, et compte bien les tours : chaque pas et chaque billet montré comptent pour un tour.",
               "In one of the rooms, the robot didn't stop on the display case. Check your condition, and count the turns carefully: each step and each ticket shown counts as one turn."],
    d2_goodA: ["Pile poil ! Neuf pas plus deux billets montrés : il fallait onze tours. Et ta condition marche dans les trois salles !",
               "Spot on! Nine steps plus two tickets shown: it needed eleven turns. And your condition works in all three rooms!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Lis le programme, regarde la situation, et réponds.", "Now you're the robot! Read the program, look at the situation, and answer."],
    d2b_q1: ["Il n'y a personne devant le robot. Que fait-il ?", "There's nobody in front of the robot. What does it do?"],
    d2b_h1a: ["La condition demande : garde devant ? Ici, il n'y a personne. Alors la condition est fausse !", "The condition asks: guard ahead? Here, there's nobody. So the condition is false!"],
    d2b_h1c: ["Il y a un sinon : quand la condition est fausse, le robot fait ce qui est écrit après sinon.", "There's an else: when the condition is false, the robot does what's written after else."],
    d2b_g1: ["Oui ! Personne devant : la condition est fausse, le robot fait le sinon. Il avance !", "Yes! Nobody in front: the condition is false, so the robot does the else. It moves forward!"],
    d2b_q2: ["La variable compteur vaut deux. Que fait le robot ?", "The counter variable is two. What does the robot do?"],
    d2b_h2b: ["Deux, est-ce plus petit que trois ? Alors la condition est vraie, ou fausse ?", "Is two smaller than three? So is the condition true, or false?"],
    d2b_h2c: ["La condition est vraie : le robot fait ce qui est écrit après alors.", "The condition is true: the robot does what's written after then."],
    d2b_g2: ["Exactement ! Deux est plus petit que trois : la condition est vraie. Le robot va se recharger à la borne.", "Exactly! Two is smaller than three: the condition is true. The robot goes to recharge at the terminal."],
    d2b_q3: ["Le compteur vaut zéro, et il compte les pas du robot. Après ce programme, que vaut compteur ?", "The counter is zero, and it counts the robot's steps. After this program, what is counter?"],
    d2b_h3a: ["Suis la boucle tour par tour. Au premier tour, rien devant : le robot avance, et le compteur ajoute un. Continue !",
              "Follow the loop turn by turn. On the first turn, nothing in front: the robot moves forward, and the counter adds one. Keep going!"],
    d2b_h3c: ["Attention : quand le robot montre son billet, il n'avance pas. Alors le compteur n'ajoute rien !", "Careful: when the robot shows its ticket, it doesn't move. So the counter adds nothing!"],
    d2b_g3: ["Bravo ! Avancer, montrer le billet, avancer : deux pas, donc compteur vaut deux.", "Well done! Move, show the ticket, move: two steps, so counter is two."],
    o_laser: ["Montrer le billet", "Show the ticket", "Défi 2 · Le capteur (conditions)", "Réponse · montrer le billet"],
    o_station: ["Aller à la borne", "Go to the terminal", "Défi 2 · Le capteur (conditions)", "Réponse · aller à la borne"],
    o_v1: ["Un", "One", "Défi 2 · Le capteur (conditions)", "o_v1"],
    o_v2: ["Deux", "Two", "Défi 2 · Le capteur (conditions)", "o_v2"],
    // Défi 3
    d3_intro: ["Défi numéro trois : le compteur. Le robot guide compte les objets de l'exposition. Suis la boîte compteur dans ses programmes.",
               "Challenge number three: the counter. The guide robot is counting the exhibition's objects. Follow the counter box through its programs."],
    d3_rule: ["Premier programme : il compte les médailles, trois par vitrine, dans quatre vitrines. Mettre remplace le nombre, ajouter le change. Que vaut compteur à la fin ?",
              "First program: it counts the medals, three per display case, in four display cases. Set replaces the number, add changes it. What is counter at the end?"],
    d3_q2: ["Deuxième programme. Un tiers de vingt-sept, c'est neuf. Le robot calcule deux tiers de vingt-sept. Que vaut compteur à la fin ?",
            "Second program. A third of twenty-seven is nine. The robot works out two thirds of twenty-seven. What is counter at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle : deux salles, trois vitrines de deux médailles, et une grande médaille par salle. Que vaut compteur à la fin ?",
            "Last program, with a loop inside a loop: two rooms, three display cases of two medals, and one big medal per room. What is counter at the end?"],
    d3_introB: ["Maintenant, le compteur compte à rebours : il dit combien de pas il reste au robot. Il a six pas, et chaque case en enlève un.",
                "Now, the counter counts down: it tells how many steps the robot has left. It has six steps, and each square takes one away."],
    d3_ruleB: ["Deux bornes de recharge ajoutent cinq pas chacune. Passe par les deux bornes, évite les gardes, et va jusqu'à la maison de Napoléon.",
               "Two charging terminals add five steps each. Go through both terminals, avoid the guards, and go all the way to Napoleon's house."],
    d3_panne: ["Plus de pas ! Le compteur est tombé à zéro. Il faut passer par les deux bornes.", "No steps left! The counter dropped to zero. You need to go through both terminals."],
    d3_out: ["Oups ! Le robot est sorti du plan. Change tes flèches.", "Oops! The robot went off the map. Change your arrows."],
    d3_ast: ["Attention ! Un garde bloque le chemin. Contourne-le !", "Careful! A guard is blocking the way. Go around them!"],
    d3_miss: ["Le robot ne s'est pas arrêté sur la maison. Corrige ton programme.", "The robot didn't stop on the house. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré le compteur comme un vrai programmeur.", "Spot on! You managed the counter like a real programmer."],
    // Défi 4
    d4_intro: ["Dernier défi : le robot guide a trois programmes qui comptent mal. Lance chaque programme, regarde ce qui ne va pas, puis touche la ligne qui a le bug.",
               "Last challenge: the guide robot has three programs that count wrong. Run each program, see what goes wrong, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : le compteur dit combien de pas il reste au robot. Il doit arriver à la vitrine sans tomber à zéro. Appuie sur Lancer.",
            "Program number one: the counter tells how many steps the robot has left. It must reach the display case without dropping to zero. Press Run."],
    d4_b2: ["Programme numéro deux : le robot doit arriver à la vitrine en montrant son billet aux gardes. Appuie sur Lancer.",
            "Program number two: the robot must reach the display case, showing its ticket to the guards. Press Run."],
    d4_b3: ["Programme numéro trois : le compteur doit enlever un à chaque pas. Regarde bien comment il compte. Appuie sur Lancer.",
            "Program number three: the counter must take away one at each step. Watch carefully how it counts. Press Run."],
    d4_ok1: ["Pile poil ! Sept cases : il fallait mettre le compteur à sept au départ.", "Spot on! Seven squares: the counter had to be set to seven at the start."],
    d4_ok2: ["Bravo ! Sept pas plus deux billets montrés : neuf tours de boucle.", "Well done! Seven steps plus two tickets shown: nine turns of the loop."],
    d4_ok3: ["Génial ! Un pas, ça enlève un, pas deux. Maintenant, le compteur compte juste !", "Brilliant! One step takes away one, not two. Now the counter counts properly!"],
    d4_short: ["Le robot s'est arrêté avant la vitrine. Quelle ligne a le bug ? Touche-la.", "The robot stopped before the display case. Which line has the bug? Tap it."],
    d4_far: ["Le robot a dépassé la vitrine, il est sorti de la salle ! Quelle ligne a le bug ? Touche-la.", "The robot went past the display case, it left the room! Which line has the bug? Tap it."],
    d4_boom: ["Aïe ! Le robot a foncé dans un garde. Quelle ligne a le bug ? Touche-la.", "Ouch! The robot ran into a guard. Which line has the bug? Tap it."],
    d4_stuck: ["Le robot montre son billet à personne, et n'avance jamais !", "The robot is showing its ticket to nobody, and never moves forward!"],
    d4_panne: ["Plus de pas ! Le compteur est tombé à zéro avant la vitrine. Quelle ligne a le bug ? Touche-la.", "No steps left! The counter dropped to zero before the display case. Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["Le robot guide compte juste ! Dernière mission : guider les premiers visiteurs, du port d'Ajaccio jusqu'à la maison de Napoléon. Mais des gardes en costume se sont cachés dans les ruelles.",
          "The guide robot counts properly! Last mission: guide the first visitors, from the port of Ajaccio to Napoleon's house. But guards in costume are hiding in the little streets."],
    t_2: ["Ouvre le plan de la vieille ville pour voir où sont les gardes !", "Open the map of the old town to see where the guards are!"],
    t_radar: ["Le plan se déplie… On cherche les gardes…", "The map is unfolding… Looking for the guards…"],
    t_code: ["Voilà les gardes ! Écris le programme jusqu'à la maison. Cinq lignes maximum, et treize pas au compteur : passe par la borne !",
             "There are the guards! Write the program to get to the house. Five lines maximum, and thirteen steps on the counter: go through the terminal!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le robot est sorti du plan. Corrige ton programme.", "Oops! The robot went off the map. Fix your program."],
    t_ast: ["Attention ! Le plan montre un garde juste devant : le robot s'arrête net. Change ton programme pour le contourner !",
            "Careful! The map shows a guard right in front: the robot stops dead. Change your program to go around them!"],
    t_panne: ["Plus de pas ! Le compteur est tombé à zéro. Es-tu passé par la borne ?", "No steps left! The counter dropped to zero. Did you go through the terminal?"],
    t_miss: ["Le robot s'est arrêté, mais pas sur la maison de Napoléon. Corrige ton programme.", "The robot stopped, but not on Napoleon's house. Fix your program."],
    t_win: ["Pile poil ! Les visiteurs sont arrivés à la maison de Napoléon !", "Spot on! The visitors have reached Napoleon's house!"],
    t_final: ["Regarde, Kompagnon : l'exposition l'Empire en chiffres est ouverte ! Et le robot guide compte juste, grâce à toi. Prochaine étape de notre grand tour : les fleuves de France !",
              "Look, Kompanion: the exhibition “The Empire in numbers” is open! And the guide robot counts properly, thanks to you. Next stop on our big tour: the rivers of France!"],
    end_p: ["Bravo, Kompagnon ! Grâce à ton compteur, l'Empire en chiffres est prêt pour les visiteurs !", "Well done, Kompanion! Thanks to your counter, the Empire in numbers is ready for visitors!"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["L'Empire\nen chiffres", "The Empire\nin numbers"],
    ui_i_msg: ["MESSAGE DU MUSÉE", "MESSAGE FROM THE MUSEUM"],
    ui_i_prog: ["PROGRAMME DU ROBOT GUIDE", "THE GUIDE ROBOT'S PROGRAM"],
    ui_q_h1: ["LES SOLDATS DE PLOMB (1/2)", "THE TOY SOLDIERS (1/2)"],
    ui_q_h2: ["LES CANONS (2/2)", "THE CANNONS (2/2)"],
    ui_tools_h: ["LES 3 OUTILS DU ROBOT GUIDE", "THE GUIDE ROBOT'S 3 TOOLS"],
    ui_t1_d: ["**Répéter** des instructions : pratique pour **compter** !", "**Repeat** instructions: handy for **counting**!"],
    ui_t3_d: ["Une **boîte avec un nom** : aujourd'hui, le **compteur**.", "A **box with a name**: today, the **counter**."],
    ui_tools_btn: ["Reprogrammer le robot guide", "Reprogram the guide robot"],
    ui_hub_h: ["L'EMPIRE EN CHIFFRES", "THE EMPIRE IN NUMBERS"],
    ui_hub_note: ["Chaque défi réussi fait gagner une médaille.", "Each challenge you pass wins you a medal."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Compteur", "Counter"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["L'escalier, puis les gardes", "The stairs, then the guards"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Trois salles et des gardes", "Three rooms and some guards"],
    ui_d3_t: ["Défi 3 · Le compteur", "Challenge 3 · The counter"],
    ui_d3_s: ["Compter, puis compter à rebours", "Counting up, then counting down"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois compteurs qui comptent mal", "Three counters that count wrong"],
    ui_done_btn: ["Guider les visiteurs", "Guide the visitors"],
    ui_d1_h: ["DÉFI 1 · LES BOUCLES", "CHALLENGE 1 · LOOPS"],
    ui_d1_long: ["Le programme trop long (10 déplacements)", "The program that's too long (10 moves)"],
    ui_d1_loops: ["Ton programme avec deux boucles", "Your program with two loops"],
    ui_d1_hB: ["DÉFI 1 · LES GARDES", "CHALLENGE 1 · THE GUARDS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 salles)", "The program (tested in the 3 rooms)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LE COMPTEUR", "CHALLENGE 3 · THE COUNTER"],
    ui_d3_q: ["Que vaut compteur à la fin ?", "What is counter at the end?"],
    ui_d3_hB: ["DÉFI 3 · LE COMPTE À REBOURS", "CHALLENGE 3 · THE COUNTDOWN"],
    ui_d3_rules: ["Les règles du robot", "The robot's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à compteur", "on each square: add -1 to counter"],
    ui_d3_r2: ["si le robot est sur une borne : ajouter 5 à compteur (une fois par borne)", "if the robot is on a terminal: add 5 to counter (once per terminal)"],
    ui_d3_r3: ["si compteur = 0 : plus de pas !", "if counter = 0: no steps left!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["JUSQU'À LA MAISON DE NAPOLÉON", "TO NAPOLEON'S HOUSE"],
    ui_s4_radar: ["Ouvrir le plan", "Open the map"],
    ui_s4_run: ["Partir", "Go"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_c_var: ["compteur", "counter"],
    ui_c_laser: ["montrer le billet", "show the ticket"],
    ui_c_station: ["aller à la borne", "go to the terminal"],
    ui_c_ast: ["garde devant", "guard ahead"],
    ui_c_low: ["compteur < 3", "counter < 3"],
    ui_b_q1: ["Question 1 : les soldats de plomb", "Question 1: the toy soldiers"],
    ui_b_q2: ["Question 2 : les trois quarts", "Question 2: three quarters"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : le compteur", "Challenge 3: the counter"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["Jusqu'à la maison de Napoléon", "To Napoleon's house"],
    ui_b_tries: ["Essais pour la maison de Napoléon", "Tries for Napoleon's house"],
    // (noms des planètes de la frise du voyage : pas utilisés ici, gardés tels quels)
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* icônes d'Ajaccio et du musée (16 × 16) */
PIX.garde = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 5h12l-3-4h-6z" fill="#120a2e"/><rect x="7" y="2" width="2" height="2" fill="#ff5a4a"/><rect x="5" y="5" width="6" height="4" fill="#f2c79a" stroke="#120a2e" stroke-width=".8"/><rect x="4" y="9" width="8" height="6" fill="#2a4ad8" stroke="#120a2e" stroke-width="1"/><rect x="7" y="9" width="2" height="6" fill="#f4ecd8"/><rect x="4" y="10" width="8" height="1" fill="#ff5a4a"/></svg>`;
PIX.billet = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="4" width="14" height="8" fill="#ffd23f" stroke="#120a2e" stroke-width="1.2"/><path d="M10 4v8" stroke="#120a2e" stroke-width=".8" stroke-dasharray="1 1"/><rect x="3" y="6" width="5" height="1.5" fill="#120a2e"/><rect x="3" y="8.5" width="4" height="1.5" fill="#120a2e"/><rect x="11.5" y="6.5" width="2" height="3" fill="#ff5a4a"/></svg>`;
PIX.borne = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="1" width="8" height="14" fill="#5fd35a" stroke="#120a2e" stroke-width="1.2"/><rect x="5.5" y="3" width="5" height="4" fill="#120a2e"/><path d="M8.5 8l-2 3h2l-1 3 3-4h-2l1-2z" fill="#ffd23f" stroke="#120a2e" stroke-width=".5"/></svg>`;
PIX.medaille = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 1h6l-2 6h-2z" fill="#ff5a4a" stroke="#120a2e" stroke-width=".8"/><circle cx="8" cy="11" r="4" fill="#ffd23f" stroke="#120a2e" stroke-width="1.2"/><path d="M8 8.5l.8 1.7h1.8l-1.4 1.1.5 1.8-1.7-1-1.7 1 .5-1.8-1.4-1.1h1.8z" fill="#e0a838"/></svg>`;
PIX.maison = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 7l7-5 7 5z" fill="#c0503a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="7" width="12" height="8" fill="#f2d08a" stroke="#120a2e" stroke-width="1"/><rect x="4" y="9" width="2" height="2" fill="#2e9a36" stroke="#120a2e" stroke-width=".6"/><rect x="10" y="9" width="2" height="2" fill="#2e9a36" stroke="#120a2e" stroke-width=".6"/><rect x="7" y="10" width="2" height="5" fill="#7a4a1a" stroke="#120a2e" stroke-width=".6"/></svg>`;
PIX.vitrine = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="12" height="9" fill="#bfe6ff" stroke="#120a2e" stroke-width="1.2"/><circle cx="8" cy="7" r="2.5" fill="#ffd23f" stroke="#120a2e" stroke-width=".8"/><rect x="3" y="11" width="10" height="4" fill="#7a4a1a" stroke="#120a2e" stroke-width="1"/><path d="M4 3l2 2" stroke="#ffffff" stroke-width="1"/></svg>`;
PIX.bateau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="7.5" y="1" width="1" height="10" fill="#120a2e"/><path d="M8.5 2l5 7h-5z" fill="#f4ecd8" stroke="#120a2e" stroke-width=".8"/><path d="M1 11h14l-2 3h-10z" fill="#c0503a" stroke="#120a2e" stroke-width="1"/><rect x="0" y="14" width="16" height="2" fill="#3a7bd5"/></svg>`;
PIX.porte = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="2" width="10" height="13" fill="#d8c8a0" stroke="#120a2e" stroke-width="1"/><path d="M5 15v-8c0-4 6-4 6 0v8z" fill="#7a4a1a" stroke="#120a2e" stroke-width="1"/><rect x="9" y="10" width="1" height="1" fill="#ffd23f"/></svg>`;
/* les 4 médailles de l'exposition (écran des défis) */
function medaillesSvg(done){
  const med = (x, y, c) => `<path d="M${x-12} ${y-40}h24l-6 20h-12z" fill="#ff5a4a" stroke="#120a2e" stroke-width="3"/><circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="#120a2e" stroke-width="3"/><path d="M${x} ${y-13} l4 9 h10 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 h10 z" fill="#120a2e" opacity=".25"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="10" y="12" width="148" height="204" fill="#2a4ad8" stroke="#120a2e" stroke-width="3"/>
    <rect x="18" y="20" width="132" height="188" fill="#1d1256"/>
    ${med(52, 86, C(0))}${med(116, 86, C(1))}${med(52, 174, C(2))}${med(116, 174, C(3))}`);
}
/* décor de jour, au sol */
const jour = put => put(`<div style="position:absolute;inset:0;background:linear-gradient(#6ec3ff,#c8ecff)"></div>`);
const pixActor = (k, st, cls='') => `<div class="actor ${cls}" style="${st}">${PIX[k]}</div>`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'garde', laneStart:'porte', laneGoal:'vitrine', laser:'billet', station:'borne', goal1:'medaille', goal3:'maison'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear(''); jour(put); put(ground('#3a7bd5', '#8fd0ff'));
        put(`<div class="actor" style="left:58%;top:52%;width:16%;height:30%;background:#5fd35a;border:4px solid #120a2e;border-radius:40% 60% 30% 50%"></div>`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:14%;width:13%">`);
        const r = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:30%;top:10%;width:5%;transform:rotate(90deg)">`);
        await wait(100, my); r.style.left = '62%'; r.style.top = '44%'; beep(500,100);
        await talk('s1_a', my);
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a'));
        put(pixActor('maison', 'left:54%;top:22%;width:30%', 'pop'));
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:10%;top:22%;width:13%">`);
        await talk('s1_b', my);
      },
      async my => {
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a'));
        put(`<div class="sbub big pop" style="left:48%;top:12%">1804</div>`);
        put(pixActor('garde', 'left:56%;top:30%;width:18%', 'pop'));
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:8%;top:22%;width:13%">`);
        await talk('s2_a', my);
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        put(`<div class="screenbox pop" style="left:24%;top:6%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <img class="shake" src="${A.tete}" alt="Le robot guide" style="width:16%;filter:hue-rotate(240deg)">
          <div style="font-family:var(--f-pixel);font-size:clamp(12px,2vw,22px);color:var(--pink)">1, 2, 7, 3 … ?</div></div>`);
        beep(900,80); setTimeout(() => beep(700,120), 150);
        await talk('s2_b', my);
      },
      async my => {
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a'));
        const p = put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:22%;width:13%">`);
        const box = put(`<div class="screenbox pop" style="left:34%;top:10%;width:40%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_c_var')}</div>
          <div class="cpt" style="font-family:var(--f-pixel);font-size:clamp(20px,4vw,44px);color:var(--yellow)">0</div></div>`);
        const cpt = $('.cpt', box);
        const tic = async () => { for (let k = 1; k <= 3; k++){ await wait(1800, my); if (cpt) { cpt.textContent = String(k); beep(500 + k*120, 90); } } };
        tic().catch(() => {});
        await talk('s3_a', my);
        p.classList.add('bob');
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a')); put(pixActor('maison', 'left:54%;top:22%;width:30%')); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:22%;width:13%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good',
      before:() => { const e = codeView(ids([{t:'set', n:0}, {t:'rep', n:4, body:[{t:'rep', n:5, body:[{t:'add', n:1}]}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">9</span>`},
        {id:'q1_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">20</span>`},
        {id:'q1_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">5</span>`}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:0}, {t:'rep', n:3, body:[{t:'add', n:5}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">8</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">15</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">20</span>`}]},
  ],
  hub: {svg: medaillesSvg},
  d1: {
    A: {W:7, H:5, start:[0,4], goal:[6,0], long:['U','R','R','U','R','R','U','R','R','U'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'mv', d:'U'}]}, {t:'rep', nSlot:'b', body:[{t:'mv', d:'R'}, {t:'mv', d:'R'}, {t:'mv', d:'U'}]}],
        types:{a:'num', b:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:9, H:3, start:[0,1], goal:[8,1], walls:['1,1','3,1','5,1','7,1','1,0','3,0','5,0','7,0'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:10, goal:9, asts:[3,6], ms:230, goalImg:'vitrine'}, {len:10, goal:9, asts:[1,8], ms:230, goalImg:'vitrine'}, {len:10, goal:9, asts:[4,5], ms:230, goalImg:'vitrine'}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[9,10,11,12,13]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}], scene:{len:3, asts:[]}, opts:[{id:'o_laser', pic:'laser'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:1, hints:['d2b_h1a', null, 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:2, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h2b', 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:1}]}]}], fuel:0, scene:{len:4, asts:[2]}, opts:[{id:'o_v1', n:1},{id:'o_v2', n:2},{id:'o_v3', n:3}], correct:1, hints:['d2b_h3a', null, 'd2b_h3c'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:0}, {t:'rep', n:4, body:[{t:'add', n:3}]}], ans:12},
      {prog:[{t:'set', n:0}, {t:'rep', n:2, body:[{t:'add', n:9}]}], ans:18},
      {prog:[{t:'set', n:0}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:2}]}, {t:'add', n:1}]}], ans:14},
    ],
    B: {W:9, H:5, start:[8,4], goal:[0,0], stations:[[4,4],[2,1]], rocks:[[6,3],[3,2],[1,2],[5,1],[7,1],[4,0]], fuel:6, maxp:20, startImg:'porte'},
  },
  d4: [
    {say:'d4_b1', W:{len:8, goal:7, asts:[3,5], goalImg:'vitrine'}, prog:[{t:'set', n:5}, {t:'rep', n:9, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:7}}, {patch:{n:6}}, {patch:{n:3}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:8, goal:7, asts:[2,4], goalImg:'vitrine'}, prog:[{t:'rep', n:8, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0],
      fixes:[{patch:{n:9}}, {patch:{n:10}}, {patch:{n:7}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:8, goal:7, asts:[2,6], goalImg:'vitrine'}, prog:[{t:'set', n:7}, {t:'rep', n:9, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-2}]}]}], path:[1,'body',0,'els',1],
      fixes:[{patch:{n:-1}}, {patch:{n:-3}}, {patch:{n:-4}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,0], goal:[10,6], fuel:13, maxLines:5, maxBody:3, stations:[[4,3]], startImg:'bateau', goalImg:'maison',
    asts:['0,3','2,4','4,1','5,0','6,2','8,4','9,2','3,6','10,3','1,5','7,1','9,4']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
