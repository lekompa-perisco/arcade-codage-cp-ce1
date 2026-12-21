/* KeyQuest 8 CM2 · Le vote de la classe
   Programme : Défi — variables et conditions pour compter des votes (programmer un vote).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Après le 14 juillet (KQ7), le tour
   ramène le Professeur dans l'école : la classe vote pour sa sortie de fin d'année. Voter en République : carte
   d'électeur, isoloir, bulletin, urne, dépouillement, majorité. Variable : les bulletins.
   Apparence : le Professeur (tête) sur l'herbe, chaises, paquets de bulletins, pupitre, urne.
   Liens : maths (lire et construire des diagrammes), anglais (I like / I prefer), monde (voter en République). */
({
  niveau: 'cm2', n: 8, moteur: 'cm',
  titre: "Le vote de la classe",
  carte: {
    resume: ["La classe vote pour choisir sa sortie de fin d'année ! Avec le Professeur, organise le vote comme en République : distribue les bulletins, compte les voix avec une variable, et décide avec des conditions. Le grand défi de la période !",
             "The class is voting to choose its end-of-year trip! With the Professor, run the vote like in the Republic: hand out the ballots, count the votes with a variable, and decide with conditions. The big challenge of the term!"],
    objectif: "Réinvestir variables et conditions pour programmer un vote : compter des voix (mettre, ajouter dans des boucles), décider avec des conditions imbriquées, et corriger les bugs d'un programme de dépouillement.",
    notions: ["Variable compteur : mettre à zéro, puis ajouter une voix à chaque bulletin", "Boucles imbriquées pour compter vite", "Conditions imbriquées : si… sinon si… sinon", "Le nombre exact de tours d'une boucle", "Déboguer un programme de comptage", "Voter en République : carte d'électeur, isoloir, urne, dépouillement, majorité"],
    competences: ["Compter avec une variable dans des boucles imbriquées", "Prévoir la valeur d'une variable quand une condition la fait changer", "Compléter une condition à plusieurs étages, avec ses actions", "Gérer une réserve sur un chemin (bulletins et paquets)", "Trouver et corriger la ligne qui a un bug", "Expliquer comment on vote en République"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Notre grand tour de France nous ramène… dans votre école ! Après les symboles de la République, place à un geste très important en République : le vote.",
           "Hello, Kompanions! Our big tour of France brings us back… to your school! After the symbols of the Republic, it's time for something very important in the Republic: voting."],
    s1_b: ["En France, les citoyens votent pour choisir le maire, les députés, le président. On montre sa carte d'électeur, on passe dans l'isoloir pour voter en secret, et on glisse son bulletin dans l'urne. A voté ! Chaque voix compte.",
           "In France, citizens vote to choose the mayor, the members of parliament, the president. You show your voter card, you go into the booth to vote in secret, and you slip your ballot into the ballot box. Voted! Every vote counts."],
    s2_a: ["« Professeur ! La classe doit choisir sa sortie de fin d'année : le musée ou le parc. On va voter ! Mais qui va compter les voix ? »",
           "“Professor! The class has to choose its end-of-year trip: the museum or the park. We're going to vote! But who's going to count the votes?”"],
    s2_b: ["« Il y a vingt-huit élèves… Compter à la main, c'est long, et on peut se tromper ! »",
           "“There are twenty-eight pupils… Counting by hand takes ages, and we might make a mistake!”"],
    s3_a: ["Compter, c'est exactement le travail d'une variable ! On la met à zéro, et on ajoute un à chaque bulletin. Et avec des conditions, on saura qui a gagné.",
           "Counting is exactly what a variable does! We set it to zero, and we add one for each ballot. And with conditions, we'll know who has won."],
    s3_b: ["Kompagnon, c'est le grand défi de la période : boucles, conditions, variables et débogage, tout à la fois. Organisons le vote de la classe !",
           "Kompanion, this is the big challenge of the term: loops, conditions, variables and debugging, all at once. Let's run the class vote!",
           "L'histoire (dessin animé)", "Scène 3 · compter les voix"],
    // Les devinettes
    q1_q: ["Première question : ce programme dessine le diagramme des voix, avec une boucle dans une boucle. Quel chemin fait le Professeur ?",
           "First question: this program draws the vote chart, with a loop inside a loop. Which path does the Professor take?"],
    q1_oa: ["Une seule barre : monter trois fois, droite, descendre trois fois, droite ?", "Just one bar: up three times, right, down three times, right?"],
    q1_ob: ["Deux barres : tout ce morceau, deux fois ?", "Two bars: that whole piece, twice?"],
    q1_oc: ["Monter trois fois, droite deux fois, descendre trois fois ?", "Up three times, right twice, down three times?"],
    q1_ha: ["La grande boucle dit : répète deux fois. Tout son contenu se fait deux fois !", "The big loop says: repeat twice. Everything inside it happens twice!"],
    q1_hc: ["Lis les lignes dans l'ordre : il y a un pas à droite après la montée, et un autre après la descente.", "Read the lines in order: there's one step right after going up, and another one after going down."],
    q1_good: ["Bravo ! Monter, un pas à droite, descendre, un pas à droite : une barre. Et la grande boucle en dessine deux !", "Well done! Up, one step right, down, one step right: one bar. And the big loop draws two of them!"],
    q2_q: ["Deuxième question : que vaut bulletins à la fin de ce programme ?", "Second question: what is ballots at the end of this program?"],
    q2_oa: ["Un ?", "One?"],
    q2_ob: ["Quatre ?", "Four?"],
    q2_oc: ["Onze ?", "Eleven?"],
    q2_ha: ["Le programme ne s'arrête pas après la boucle : il reste encore la condition !", "The program doesn't stop after the loop: there's still the condition!"],
    q2_hb: ["Après la boucle, bulletins vaut un. Un, est-ce plus petit que trois ? Alors c'est le alors, pas le sinon !", "After the loop, ballots is one. Is one smaller than three? So it's the then, not the else!"],
    q2_good: ["Exactement ! Sept moins deux, trois fois : il reste un. Un est plus petit que trois : on ajoute dix. Onze !", "Exactly! Seven minus two, three times: one is left. One is smaller than three: we add ten. Eleven!"],
    // Les 3 outils
    def_1: ["Pour organiser le vote, nous avons besoin de nos trois outils, tous ensemble.", "To run the vote, we need our three tools, all together."],
    def_2: ["La boucle répète : un bulletin, puis un autre, puis un autre.", "The loop repeats: one ballot, then another, then another."],
    def_3: ["La condition décide : si c'est vrai, alors ceci, sinon cela. Et on peut mettre une condition dans une autre !", "The condition decides: if it's true, then this, else that. And we can put one condition inside another!"],
    def_4: ["Et la variable compte : on la met à zéro, et on ajoute une voix à chaque bulletin. Allez, Kompagnon : aux urnes !", "And the variable counts: we set it to zero, and we add one vote for each ballot. Come on, Kompanion: to the ballot box!"],
    // L'écran des défis
    hub_0: ["Quatre bulletins à glisser dans l'urne. Appuie sur le bouton vert pour le premier défi !", "Four ballots to slip into the ballot box. Press the green button for the first challenge!"],
    hub_1: ["Premier bulletin dans l'urne ! Au tour des conditions.", "First ballot in the box! Now for conditions."],
    hub_2: ["Deux bulletins ! Au tour des variables.", "Two ballots! Now for variables."],
    hub_3: ["Trois bulletins ! Dernier défi : la chasse aux bugs du dépouillement.", "Three ballots! Last challenge: the bug hunt in the vote count."],
    hub_done: ["A voté ! L'urne est prête. Appuie sur le bouton pour la dernière mission.", "Voted! The ballot box is ready. Press the button for the last mission."],
    ok_1: ["Bravo ! Le premier bulletin tombe dans l'urne.", "Well done! The first ballot drops into the box."],
    ok_2: ["Bravo ! Voici le deuxième bulletin.", "Well done! Here's the second ballot."],
    ok_3: ["Bravo ! Voici le troisième bulletin.", "Well done! Here's the third ballot."],
    ok_4: ["Bravo ! Plus aucun bug : le dépouillement est juste !", "Well done! No more bugs: the vote count is right!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles. Le Professeur dessine le diagramme en barres des voix. Son programme fait vingt-quatre déplacements : beaucoup trop long !",
               "Challenge number one: loops. The Professor is drawing the bar chart of the votes. His program makes twenty-four moves: far too long!"],
    d1_ruleA: ["Une barre, c'est : monter, un pas à droite, descendre, un pas à droite. Remplis les deux petites boucles, puis combien de barres.",
               "One bar is: go up, one step right, go down, one step right. Fill in the two little loops, then how many bars."],
    d1_badA: ["Raté ! Regarde une seule barre dans le programme trop long : combien de pas pour monter ? Pour descendre ? Et combien de barres ?", "Oops! Look at just one bar in the long program: how many steps up? Down? And how many bars?"],
    d1_goodA: ["Pile poil ! Vingt-quatre déplacements en quatre lignes !", "Spot on! Twenty-four moves in four lines!"],
    d1_introB: ["Deuxième partie : le Professeur va jusqu'à l'urne. Mais des chaises traînent dans la classe !", "Part two: the Professor is going to the ballot box. But there are chairs lying around the classroom!"],
    d1_ruleB: ["Un morceau du chemin fait cinq flèches. Choisis-les dans le bon ordre, puis le nombre de tours. Attention aux chaises !", "One piece of the path is five arrows. Choose them in the right order, then the number of turns. Watch out for the chairs!"],
    d1_badB: ["Raté ! Regarde le chemin libre entre les chaises : quelles cinq flèches mènent au même endroit, une marche plus haut ?", "Oops! Look at the clear path between the chairs: which five arrows lead to the same spot, one step higher?"],
    d1_wall: ["Bong ! Le Professeur a buté contre une chaise. Change les flèches de ta boucle.", "Bong! The Professor bumped into a chair. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Cinq flèches répétées deux fois, et te voilà à l'urne !", "Brilliant! Five arrows repeated twice, and here you are at the ballot box!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. Le Professeur distribue les bulletins dans l'allée : il en donne un à chaque pas, et il n'en a qu'un au départ. Attention aux chaises !",
               "Challenge number two: conditions. The Professor is handing out ballots down the aisle: he gives one at every step, and he has just one to start with. Watch out for the chairs!"],
    d2_rule: ["Tu écris tout le programme : la première condition et son action, la deuxième condition et son action, l'action du sinon, et le nombre de tours. Teste-le dans les trois allées !",
              "You write the whole program: the first condition and its action, the second condition and its action, the else action, and the number of turns. Test it in all three aisles!"],
    d2_boom: ["Bong ! Le Professeur a foncé dans une chaise. Quand une chaise est devant, que doit-il faire ?", "Bong! The Professor ran into a chair. When there's a chair ahead, what should he do?"],
    d2_stuck: ["Dans une des allées, ça ne marche pas : plus de bulletins, ou le Professeur ne s'arrête pas sur l'urne. Vérifie tes conditions et tes actions, et compte bien les tours : chaque pas, chaque chaise et chaque paquet comptent pour un tour.",
               "In one of the aisles, it doesn't work: no ballots left, or the Professor doesn't stop on the ballot box. Check your conditions and your actions, and count the turns carefully: each step, each chair and each packet counts as one turn."],
    d2_goodA: ["Pile poil ! Dix pas, deux chaises et trois paquets : quinze tours. Ton programme marche dans les trois allées !", "Spot on! Ten steps, two chairs and three packets: fifteen turns. Your program works in all three aisles!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Lis le programme, et dis-moi ce qui se passe.", "Now you're the robot! Read the program, and tell me what happens."],
    d2b_q1: ["Il reste un seul bulletin, et rien n'est devant. Que fait le Professeur ?", "There's only one ballot left, and nothing is ahead. What does the Professor do?"],
    d2b_h1b: ["Pas de chaise devant : on passe au sinon. Et là, une autre condition : un, est-ce plus petit que trois ?", "No chair ahead: we go to the else. And there, another condition: is one smaller than three?"],
    d2b_h1c: ["Regarde bien la scène : il n'y a pas de chaise devant !", "Look carefully at the scene: there's no chair ahead!"],
    d2b_g1: ["Oui ! Pas de chaise : on passe au sinon. Un est plus petit que trois : il va chercher un paquet de bulletins.", "Yes! No chair: we go to the else. One is smaller than three: he goes to get a packet of ballots."],
    d2b_q2: ["Bulletins vaut zéro au départ. Que vaut bulletins à la fin ?", "Ballots is zero at the start. What is ballots at the end?"],
    d2b_h2a: ["Presque ! Après la boucle, bulletins vaut six. Six, est-ce plus petit que trois ? Alors on fait le sinon.", "Nearly! After the loop, ballots is six. Is six smaller than three? So we do the else."],
    d2b_h2c: ["La condition est vérifiée après la boucle, quand bulletins vaut déjà six. Six n'est pas plus petit que trois !", "The condition is checked after the loop, when ballots is already six. Six is not smaller than three!"],
    d2b_g2: ["Bravo ! Trois plus trois, six. Six n'est pas bas : on fait le sinon, on enlève un. Cinq !", "Well done! Three plus three is six. Six isn't low: we do the else, we take away one. Five!"],
    d2b_q3: ["Le Professeur a trois bulletins, et deux chaises sont devant. Après la boucle, que vaut bulletins ?", "The Professor has three ballots, and there are two chairs ahead. After the loop, what is ballots?"],
    d2b_h3: ["Il donne un bulletin seulement quand il avance. Tour un : une chaise est devant… Suis-le tour par tour.", "He only gives a ballot when he moves forward. Turn one: there's a chair ahead… Follow him turn by turn."],
    d2b_g3: ["Exactement ! Il pousse une chaise, avance, pousse l'autre chaise, avance. Deux pas : trois moins deux, un !", "Exactly! He pushes a chair, moves forward, pushes the other chair, moves forward. Two steps: three minus two, one!"],
    o_laser: ["Pousser la chaise", "Push the chair"],
    o_station: ["Prendre un paquet", "Take a packet"],
    o_av: ["Avancer", "Move forward"],
    o_v1: ["Un", "One", "Défi 2 · Le capteur (conditions)", "o_v1"],
    o_v2: ["Deux", "Two", "Défi 2 · Le capteur (conditions)", "o_v2"],
    o_v6: ["Six", "Six", "Défi 2 · Le capteur (conditions)", "o_v6"],
    o_v11: ["Onze", "Eleven", "Défi 2 · Le capteur (conditions)", "o_v11"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables. C'est le dépouillement : suis la boîte bulletins dans les programmes de comptage.", "Challenge number three: variables. It's the vote count: follow the ballots box through the counting programs."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. Attention aux boucles dans les boucles ! Que vaut bulletins à la fin ?", "Set replaces the number, add changes it. Watch out for loops inside loops! What is ballots at the end?"],
    d3_q2: ["Deuxième programme : la condition est dans la boucle, elle est vérifiée cinq fois ! Que vaut bulletins à la fin ?", "Second program: the condition is inside the loop, so it's checked five times! What is ballots at the end?"],
    d3_q3: ["Dernier programme, le plus difficile : une boucle, une condition, et une boucle cachée dans la condition. Que vaut bulletins à la fin ?", "Last program, the hardest one: a loop, a condition, and a loop hidden inside the condition. What is ballots at the end?"],
    d3_hint: ["Presque ! Suis le programme ligne par ligne avec moi, et regarde la boîte bulletins.", "Almost! Follow the program line by line with me, and watch the ballots box."],
    d3_introB: ["Maintenant, distribue les bulletins jusqu'à l'urne. Tu as cinq bulletins, et tu en donnes un sur chaque case.", "Now, hand out ballots all the way to the ballot box. You have five ballots, and you give one out on each square."],
    d3_ruleB: ["Deux paquets ajoutent cinq bulletins chacun, et des chaises bloquent certaines cases. Trouve le bon chemin, puis lance la distribution.", "Two packets add five ballots each, and chairs block some squares. Find the right path, then start handing them out."],
    d3_panne: ["Plus de bulletins ! La variable bulletins est tombée à zéro. Il faut passer par les deux paquets.", "No ballots left! The ballots variable dropped to zero. You need to go through both packets."],
    d3_out: ["Oups ! Le Professeur est sorti de la carte. Change tes flèches.", "Oops! The Professor went off the map. Change your arrows."],
    d3_ast: ["Attention ! Une chaise bloque le chemin. Contourne-la !", "Careful! A chair is blocking the way. Go around it!"],
    d3_miss: ["Le Professeur ne s'est pas arrêté sur l'urne. Corrige ton programme.", "The Professor didn't stop on the ballot box. Fix your program."],
    d3_goodB: ["Pile poil ! Chaque élève a son bulletin. On peut voter !", "Spot on! Every pupil has a ballot. We can vote!"],
    // Défi 4
    d4_intro: ["Dernier défi : trois programmes du vote ont un bug. Lance chaque programme, puis touche la ligne qui a le bug, et corrige-la.", "Last challenge: three voting programs have a bug. Run each program, then tap the line with the bug, and fix it."],
    d4_b1: ["Programme numéro un : distribuer les bulletins jusqu'à l'urne, avec les chaises et les paquets. Appuie sur Lancer.", "Program number one: hand out ballots up to the ballot box, with the chairs and the packets. Press Run."],
    d4_b2: ["Programme numéro deux : quand les bulletins sont presque finis, on prend un paquet. Appuie sur Lancer, et surveille la boîte.", "Program number two: when the ballots are nearly gone, we take a packet. Press Run, and keep an eye on the box."],
    d4_b3: ["Programme numéro trois : tout semble juste… Appuie sur Lancer.", "Program number three: everything looks right… Press Run."],
    d4_ok1: ["Pile poil ! Dix pas, deux chaises et trois paquets : quinze tours de boucle.", "Spot on! Ten steps, two chairs and three packets: fifteen turns of the loop."],
    d4_ok2: ["Bravo ! Un paquet, c'est cinq bulletins. Avec un seul, il fallait repasser au paquet sans arrêt !", "Well done! A packet is five ballots. With just one, he had to keep going back to the packet!"],
    d4_ok3: ["Génial ! Pousser la chaise seulement quand une chaise est devant. Sinon, on continue !", "Brilliant! Push the chair only when there's a chair ahead. Else, we carry on!"],
    d4_short: ["Le Professeur s'est arrêté avant l'urne. Quelle ligne a le bug ? Touche-la.", "The Professor stopped before the ballot box. Which line has the bug? Tap it."],
    d4_far: ["Le Professeur a dépassé l'urne ! Quelle ligne a le bug ? Touche-la.", "The Professor went past the ballot box! Which line has the bug? Tap it."],
    d4_boom: ["Bong ! Le Professeur a foncé dans une chaise. Quelle ligne a le bug ? Touche-la.", "Bong! The Professor ran into a chair. Which line has the bug? Tap it."],
    d4_stuck: ["Le Professeur pousse des chaises qui n'existent pas, et n'avance jamais !", "The Professor keeps pushing chairs that aren't there, and never moves forward!"],
    d4_panne: ["Plus de bulletins ! La variable bulletins est tombée à zéro avant l'urne. Quelle ligne a le bug ? Touche-la.", "No ballots left! The ballots variable dropped to zero before the ballot box. Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["Tout est prêt ! Dernière mission : apporter l'urne jusqu'au bureau de vote, à l'autre bout de l'école. Mais des chaises sont cachées dans le couloir.",
          "Everything's ready! Last mission: carry the ballot box to the polling station, at the other end of the school. But some chairs are hidden in the corridor."],
    t_2: ["Allume la lumière du couloir pour voir les chaises cachées !", "Switch on the corridor light to see the hidden chairs!"],
    t_radar: ["La lumière s'allume, couloir par couloir…", "The light comes on, corridor by corridor…"],
    t_code: ["Voilà les chaises ! Écris le programme jusqu'au bureau de vote. Cinq lignes maximum, et huit bulletins seulement : passe par les deux paquets !",
             "There are the chairs! Write the program to get to the polling station. Five lines maximum, and only eight ballots: go through both packets!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le Professeur est sorti de la carte. Corrige ton programme.", "Oops! The Professor went off the map. Fix your program."],
    t_ast: ["Attention ! Une chaise juste devant : le Professeur s'arrête net. Change ton programme pour la contourner !", "Careful! A chair right in front: the Professor stops dead. Change your program to go around it!"],
    t_panne: ["Plus de bulletins ! La variable bulletins est tombée à zéro. As-tu pris les paquets ?", "No ballots left! The ballots variable dropped to zero. Did you pick up the packets?"],
    t_miss: ["Le Professeur s'est arrêté, mais pas sur le bureau de vote. Corrige ton programme.", "The Professor stopped, but not on the polling station. Fix your program."],
    t_win: ["Pile poil ! L'urne est au bureau de vote. A voté !", "Spot on! The ballot box is at the polling station. Voted!"],
    t_final: ["Écoute, Kompagnon : le dépouillement est fini ! Le parc a quinze voix, le musée en a treize. Regarde le diagramme : la barre du parc est la plus haute. Le parc a la majorité : il a gagné ! En République, on respecte le choix de la majorité.",
              "Listen, Kompanion: the vote count is finished! The park has fifteen votes, the museum has thirteen. Look at the chart: the park's bar is the tallest. The park has the majority: it has won! In the Republic, we respect the choice of the majority."],
    end_p: ["Bravo, Kompagnon ! Tu as organisé le vote de la classe, du bulletin jusqu'au résultat !", "Well done, Kompanion! You ran the class vote, from the ballot all the way to the result!"],
    // Écran : les blocs de code
    ui_c_var: ["bulletins", "ballots"],
    ui_c_low: ["bulletins < 3", "ballots < 3"],
    ui_c_laser: ["pousser la chaise", "push the chair"],
    ui_c_ast: ["chaise devant", "chair ahead"],
    ui_c_station: ["prendre un paquet", "take a packet"],
    ui_c_etoile: ["isoloir devant", "booth ahead"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["Le vote\nde la classe", "The class\nvote"],
    ui_i_msg: ["MESSAGE DE LA CLASSE", "MESSAGE FROM THE CLASS"],
    ui_i_prog: ["LE DÉPOUILLEMENT", "THE VOTE COUNT"],
    ui_i_parc: ["PARC", "PARK", "Écran · l'histoire", "Diagramme : le parc"],
    ui_i_musee: ["MUSÉE", "MUSEUM", "Écran · l'histoire", "Diagramme : le musée"],
    ui_q_h1: ["LE DIAGRAMME (1/2)", "THE CHART (1/2)"],
    ui_q_h2: ["LES BULLETINS (2/2)", "THE BALLOTS (2/2)"],
    ui_tools_h: ["LES 3 OUTILS DU VOTE", "THE 3 VOTING TOOLS"],
    ui_t1_d: ["**Répéter** un groupe d'instructions, même une autre boucle.", "**Repeat** a group of instructions, even another loop."],
    ui_t3_d: ["Une **boîte avec un nom** qui **compte** : on la met à 0, puis on **ajoute** 1.", "A **box with a name** that **counts**: we set it to 0, then we **add** 1."],
    ui_tools_btn: ["Organiser le vote", "Run the vote"],
    ui_hub_h: ["L'URNE DE LA CLASSE", "THE CLASS BALLOT BOX"],
    ui_hub_note: ["Chaque défi réussi glisse un bulletin dans l'urne.", "Each challenge you pass slips a ballot into the box."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Le diagramme, puis les chaises", "The chart, then the chairs"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Tout le programme à écrire", "The whole program to write"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Le dépouillement", "The vote count"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs dans le vote", "Three bugs in the vote"],
    ui_done_btn: ["Au bureau de vote", "To the polling station"],
    ui_d1_h: ["DÉFI 1 · LE DIAGRAMME", "CHALLENGE 1 · THE CHART"],
    ui_d1_long: ["Le programme trop long (24 déplacements)", "The program that's too long (24 moves)"],
    ui_d1_loops: ["Ton programme avec une boucle dans une boucle", "Your program with a loop inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LES CHAISES", "CHALLENGE 1 · THE CHAIRS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 allées)", "The program (tested in the 3 aisles)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · LE DÉPOUILLEMENT", "CHALLENGE 3 · THE VOTE COUNT"],
    ui_d3_q: ["Que vaut bulletins à la fin ?", "What is ballots at the end?"],
    ui_d3_hB: ["DÉFI 3 · LA DISTRIBUTION", "CHALLENGE 3 · HANDING OUT"],
    ui_d3_rules: ["Les règles de la distribution", "The handing-out rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à bulletins", "on each square: add -1 to ballots"],
    ui_d3_r2: ["si le Professeur est sur un paquet : ajouter 5 à bulletins (une fois par paquet)", "if the Professor is on a packet: add 5 to ballots (once per packet)"],
    ui_d3_r3: ["si bulletins = 0 : plus de bulletins !", "if ballots = 0: no ballots left!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["VERS LE BUREAU DE VOTE", "TO THE POLLING STATION"],
    ui_s4_radar: ["Allumer la lumière", "Switch on the light"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["En route !", "Off we go!"],
    ui_b_q1: ["Question 1 : le diagramme", "Question 1: the chart"],
    ui_b_q2: ["Question 2 : les bulletins", "Question 2: the ballots"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["Le bureau de vote", "The polling station"],
    ui_b_tries: ["Essais pour le bureau de vote", "Tries for the polling station"],
    ui_pl_ceinture: ["Les chaises", "The chairs"],
    ui_pl_jupiter: ["L'urne", "The ballot box"],
  },
})
/* @@CODE */
/* icônes pixel de la KeyQuest */
PIX.urne = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="5" width="12" height="10" fill="#cfe9ff" stroke="#120a2e" stroke-width="1"/><rect x="2" y="3" width="12" height="2" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="6" y="3.5" width="4" height="1" fill="#120a2e"/><rect x="6" y="1" width="4" height="3" fill="#ffffff" stroke="#120a2e" stroke-width=".8"/><rect x="5" y="9" width="6" height="4" fill="#ffffff" stroke="#120a2e" stroke-width=".6"/><path d="M6 11h4" stroke="#2a4fd6" stroke-width="1"/></svg>`;
PIX.chaise = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="1" width="2" height="14" fill="#c8843a" stroke="#120a2e" stroke-width=".8"/><rect x="4" y="2" width="8" height="5" fill="#ff8a3a" stroke="#120a2e" stroke-width="1"/><rect x="4" y="8" width="9" height="2" fill="#ff8a3a" stroke="#120a2e" stroke-width="1"/><rect x="11" y="10" width="2" height="5" fill="#c8843a" stroke="#120a2e" stroke-width=".8"/></svg>`;
PIX.pousser = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="5" width="5" height="6" fill="#ffd9a8" stroke="#120a2e" stroke-width="1"/><path d="M7 8h7M11 5l3 3-3 3" stroke="#5fd35a" stroke-width="1.8" fill="none"/></svg>`;
PIX.paquet = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="8" width="12" height="7" fill="#ffffff" stroke="#120a2e" stroke-width="1"/><rect x="3" y="5" width="11" height="3" fill="#f4f4ff" stroke="#120a2e" stroke-width="1"/><rect x="4" y="2" width="10" height="3" fill="#ffffff" stroke="#120a2e" stroke-width="1"/><text x="8" y="13.5" font-size="4" font-family="monospace" text-anchor="middle" fill="#2a4fd6">+5</text></svg>`;
PIX.pupitre = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="5" width="14" height="3" fill="#c8843a" stroke="#120a2e" stroke-width="1"/><rect x="2" y="8" width="2" height="7" fill="#8a8aa8"/><rect x="12" y="8" width="2" height="7" fill="#8a8aa8"/><rect x="4" y="2" width="6" height="3" fill="#ffffff" stroke="#120a2e" stroke-width=".6"/></svg>`;
PIX.isoloir = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="1" width="12" height="14" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><rect x="4" y="3" width="8" height="10" fill="#2a4fd6" stroke="#120a2e" stroke-width="1"/><path d="M6 3v10M8 3v10M10 3v10" stroke="#1a2f96" stroke-width="1"/></svg>`;

/* l'urne de l'écran des défis : 4 bulletins */
function urneSvg(done){
  const bul = (x, y, c) => `<rect x="${x}" y="${y}" width="28" height="38" fill="${c}" stroke="#120a2e" stroke-width="3"/><path d="M${x+6} ${y+12}h16M${x+6} ${y+22}h10" stroke="#120a2e" stroke-width="3" opacity=".4"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <g stroke="#120a2e" stroke-width="3">
      <rect x="14" y="96" width="142" height="120" fill="#cfe9ff" opacity=".9"/>
      <rect x="10" y="82" width="150" height="16" fill="#8a8aa8"/>
      <rect x="62" y="86" width="46" height="6" fill="#120a2e"/>
    </g>
    ${bul(22, 30, C(0))}${bul(56, 22, C(1))}${bul(90, 26, C(2))}${bul(124, 34, C(3))}
    ${done >= 4 ? '<text x="85" y="170" font-family="Press Start 2P, monospace" font-size="9" fill="#2e9a36" text-anchor="middle">' + (LANG === 'en' ? 'VOTED!' : 'A VOTÉ !') + '</text>' : ''}`);
}
/* décor : la classe (mur, tableau, pupitres) */
const classe = (put) => {
  put(`<div class="actor" style="left:0;top:0;width:100%;height:100%;background:#f4e4c4"></div>`);
  put(`<div class="actor" style="left:0;top:70%;width:100%;height:30%;background:#c8843a;box-shadow:inset 0 6px 0 #a8642a"></div>`);
  put(`<div class="actor" style="left:30%;top:8%;width:40%;height:30%;background:#2e5a3a;border:6px solid #8a5420"></div>`);
  [[8,62],[24,66],[74,66],[88,62]].forEach(([x,y]) => put(`<span class="actor" style="left:${x}%;top:${y}%;width:8%">${PIX.pupitre}</span>`));
};
/* diagramme en barres : parc / musée */
const diagramme = (parc, musee) => `<div style="display:flex;gap:14%;align-items:flex-end;justify-content:center;height:100%;padding:4% 0">
  <div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span class="tiny" style="color:var(--yellow)">${parc}</span><div style="width:clamp(18px,4vw,44px);height:${parc*5}px;background:#5fd35a;border:3px solid #120a2e"></div><span class="tiny">${UE('ui_i_parc')}</span></div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span class="tiny" style="color:var(--yellow)">${musee}</span><div style="width:clamp(18px,4vw,44px);height:${musee*5}px;background:#4fa8ff;border:3px solid #120a2e"></div><span class="tiny">${UE('ui_i_musee')}</span></div></div>`;
const CFG = {
  skin: {sprite:'tete', obstacle:'chaise', laneStart:'pupitre', laneGoal:'urne', cell:'grass', laser:'pousser', station:'paquet', goal1:'urne', goal3:'urne'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear(''); classe(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:4%;top:18%;width:14%">`);
        await talk('s1_a', my);
        put(`<span class="actor pop" style="left:44%;top:40%;width:12%">${PIX.isoloir}</span>`);
        const u = put(`<span class="actor pop" style="left:62%;top:46%;width:10%">${PIX.urne}</span>`);
        beep(700, 80);
        await talk('s1_b', my);
        u.classList.add('shake'); beep(500, 60); setTimeout(() => beep(900, 120), 120);
      },
      async my => {
        clear(''); classe(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:18%;width:14%">`);
        const box = put(`<div class="screenbox pop" style="left:30%;top:8%;width:40%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <div class="heads" style="display:flex;gap:4%;justify-content:center;width:100%"></div></div>`);
        const hd = $('.heads', box);
        ['hue-rotate(40deg)','hue-rotate(120deg)','hue-rotate(200deg)','hue-rotate(300deg)'].forEach(f => hd.appendChild(h(`<img src="${A.tete}" alt="Un élève" style="width:16%;filter:${f}">`)));
        beep(900, 80); setTimeout(() => beep(700, 120), 150);
        await talk('s2_a', my);
        await talk('s2_b', my);
      },
      async my => {
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:6%;width:66%;height:52%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_prog')}</div><div class="dg" style="width:100%;flex:1"></div></div>`);
        await talk('s3_a', my);
        const dg = $('.dg', box);
        for (const [p, m] of [[0,0],[3,2],[6,5],[9,8]]){ dg.innerHTML = diagramme(p, m); beep(500 + p*40, 80); await wait(400, my); }
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear('sky lab'); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:4%;top:8%;width:12%">`); put(`<div class="screenbox" style="left:24%;top:6%;width:66%;height:60%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_prog')}</div><div style="width:100%;flex:1">${diagramme(15, 13)}</div></div>`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'mv', d:'U'}]}, {t:'mv', d:'R'}, {t:'rep', n:3, body:[{t:'mv', d:'D'}]}, {t:'mv', d:'R'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(5, 4, {start:[0,3], path:['U','U','U','R','D','D','D','R'], who:A.tete, grass:true})},
        {id:'q1_ob', pic:() => miniBoard(5, 4, {start:[0,3], path:['U','U','U','R','D','D','D','R','U','U','U','R','D','D','D','R'], who:A.tete, grass:true})},
        {id:'q1_oc', pic:() => miniBoard(5, 4, {start:[0,3], path:['U','U','U','R','R','D','D','D'], who:A.tete, grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:2, hints:['q2_ha', 'q2_hb', null], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:7}, {t:'rep', n:3, body:[{t:'add', n:-2}]}, {t:'if', c:'low', then:[{t:'add', n:10}], els:[{t:'add', n:3}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">1</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">4</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">11</span>`}]},
  ],
  hub: {svg: urneSvg},
  d1: {
    A: {W:7, H:4, start:[0,3], goal:[6,3], long:['U','U','U','R','D','D','D','R','U','U','U','R','D','D','D','R','U','U','U','R','D','D','D','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'U'}]}, {t:'mv', d:'R'}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'D'}]}, {t:'mv', d:'R'}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:7, H:5, start:[0,4], goal:[6,0], walls:['0,3','1,3','3,4','3,3','6,3','4,0'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:11, goal:10, asts:[3,8], ms:180, goalImg:'urne'}, {len:11, goal:10, asts:[1,6], ms:180, goalImg:'urne'}, {len:11, goal:10, asts:[5,9], ms:180, goalImg:'urne'}],
    tpl: [{t:'set', n:1}, {t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c1', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'if', cSlot:'c2', then:[{t:'slot', slot:'a3', type:'act'}, {t:'add', n:5}], els:[{t:'slot', slot:'a2', type:'act'}, {t:'add', n:-1}]}]}]}],
    types: {c1:'cond', a1:'act', c2:'cond', a3:'act', a2:'act', n:'num'}, choices: {cond:['ast','low','rien','etoile'], act:['av','laser','station'], num:[13,14,15,16,17]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}]}], fuel:1, scene:{len:3, asts:[]}, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_laser', pic:'laser'}], correct:0, hints:[null, 'd2b_h1b', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:2, body:[{t:'add', n:3}]}, {t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-1}]}], fuel:0, scene:{len:3, asts:[]}, opts:[{id:'o_v6', n:6},{id:'o_v5', n:5},{id:'o_v11', n:11}], correct:1, hints:['d2b_h2a', null, 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:4, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], fuel:3, scene:{len:5, asts:[1,2]}, opts:[{id:'o_v2', n:2},{id:'o_v3', n:3},{id:'o_v1', n:1}], correct:2, hints:['d2b_h3', 'd2b_h3', null], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:0}, {t:'rep', n:4, body:[{t:'rep', n:3, body:[{t:'add', n:1}]}, {t:'add', n:-1}]}], ans:8},
      {prog:[{t:'set', n:3}, {t:'rep', n:5, body:[{t:'if', c:'low', then:[{t:'add', n:4}], els:[{t:'add', n:-1}]}]}], ans:3},
      {prog:[{t:'set', n:12}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:-2}]}, {t:'if', c:'low', then:[{t:'rep', n:2, body:[{t:'add', n:3}]}], els:[{t:'add', n:1}]}]}], ans:7},
    ],
    B: {W:10, H:7, start:[0,0], goal:[9,6], stations:[[3,1],[6,4]], rocks:[[1,1],[2,2],[4,0],[4,2],[5,3],[7,3],[6,5],[8,5],[3,4]], fuel:5, maxp:20, startImg:'pupitre'},
  },
  d4: [
    {say:'d4_b1', W:{len:11, goal:10, asts:[3,8], goalImg:'urne'}, prog:[{t:'set', n:1}, {t:'rep', n:13, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:5}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1],
      fixes:[{patch:{n:15}}, {patch:{n:14}}, {patch:{n:16}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:11, goal:10, asts:[4,7], goalImg:'urne'}, prog:[{t:'set', n:1}, {t:'rep', n:15, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:1}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1,'body',0,'els',0,'then',1],
      fixes:[{patch:{n:5}}, {patch:{n:2}}, {patch:{n:0}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:11, goal:10, asts:[2,6], goalImg:'urne'}, prog:[{t:'set', n:1}, {t:'rep', n:15, body:[{t:'if', c:'rien', then:[{t:'laser'}], els:[{t:'if', c:'low', then:[{t:'station'}, {t:'add', n:5}], els:[{t:'av'}, {t:'add', n:-1}]}]}]}], path:[1,'body',0],
      fixes:[{patch:{c:'ast'}}, {patch:{c:'low'}}, {patch:{c:'etoile'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,0], goal:[10,6], fuel:8, maxLines:5, maxBody:3, stations:[[4,2],[7,5]], startImg:'pupitre', goalImg:'urne',
    asts:['1,1','2,0','0,3','3,3','5,1','5,3','2,4','6,2','7,4','8,6','9,3','6,6','10,4','3,6']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
