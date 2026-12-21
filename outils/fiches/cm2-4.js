/* KeyQuest 4 CM2 · Les fleuves de France
   Programme : Conditions — le robot suit un fleuve grâce à des conditions (programmer un parcours qui suit un tracé).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Troisième étape : la Loire,
   de sa source (mont Gerbier-de-Jonc) jusqu'à l'océan Atlantique. Au sol : c'est le Professeur qui marche
   (skin : sprite 'tete', herbe, troncs tombés, fontaines, source, mer). La variable s'appelle « gourde ».
   Défi 2 : les couloirs sont trois tronçons de la Loire. Défi final : suivre le fleuve de la source à la mer.
   Liens : maths (les angles en degrés : un virage à angle droit, 90°), anglais (river, sea), monde (l'eau douce : les fleuves de France). */
({
  niveau: 'cm2', n: 4, moteur: 'cm',
  titre: "Les fleuves de France",
  carte: {
    resume: ["Le Professeur suit la Loire, le plus long fleuve de France, de sa source jusqu'à l'océan. Mais après la tempête, des troncs d'arbres bloquent la rive. Programme ses pas avec des conditions : si un tronc est devant, alors on le dégage, sinon on avance !",
             "The Professor is following the Loire, the longest river in France, from its source to the ocean. But after the storm, tree trunks are blocking the riverbank. Program his steps with conditions: if there's a trunk in front, then clear it, else move forward!"],
    objectif: "Utiliser des conditions (si… alors… sinon) dans une boucle pour suivre un parcours sans savoir à l'avance où sont les obstacles, et lire une condition avec une variable (plus petit que).",
    notions: ["Condition si… alors… sinon dans une boucle", "Un même programme qui marche dans plusieurs situations", "Condition vraie ou fausse : « plus petit que 3 » (3 n'est pas plus petit que 3)", "Variable : mettre et ajouter", "Les angles en degrés : un virage à angle droit fait 90°", "Les fleuves de France : la Seine, la Loire, la Garonne, le Rhône"],
    competences: ["Choisir la bonne condition et la bonne action", "Prévoir ce que fait un programme avec une condition", "Compter les tours d'une boucle avec des obstacles", "Gérer une réserve avec une variable (gourde, fontaines)", "Trouver et corriger une condition ou une action qui a un bug", "Écrire un programme court qui suit un tracé"],
  },
  textes: {
    // L'histoire
    s1_a: ["Kompagnons, nouvelle étape de notre grand tour : les fleuves de France ! Un fleuve, c'est un cours d'eau qui se jette dans la mer. En France, il y en a quatre très grands : la Seine, la Loire, la Garonne et le Rhône.",
           "Kompanions, a new stop on our big tour: the rivers of France! A big river that flows into the sea is called a fleuve in French. In France, there are four very big ones: the Seine, the Loire, the Garonne and the Rhône."],
    s1_b: ["Aujourd'hui, je suis la Loire, le plus long fleuve de France : plus de mille kilomètres ! Elle naît au mont Gerbier-de-Jonc, et elle se jette dans l'océan Atlantique.",
           "Today, I'm following the Loire, the longest river in France: more than a thousand kilometres! It starts at Mount Gerbier-de-Jonc, and it flows into the Atlantic Ocean."],
    s2_a: ["Je vais la suivre à pied, de la source jusqu'à la mer, avec ma gourde. Mais un fleuve fait des virages, des méandres… Il faut bien savoir quel chemin prendre !",
           "I'm going to follow it on foot, from the source to the sea, with my water bottle. But a river has bends, meanders… You really need to know which way to go!"],
    s2_b: ["« Professeur, attention ! Après la tempête, des arbres sont tombés au bord de la Loire. Le chemin est plein de troncs, et personne ne sait où ! »",
           "“Professor, watch out! After the storm, trees fell down along the Loire. The path is full of trunks, and nobody knows where!”"],
    s3_a: ["Je ne sais pas où sont les troncs. Alors mon programme doit regarder devant moi, et décider : si un tronc est devant, alors je le dégage, sinon j'avance. Ce sont des conditions !",
           "I don't know where the trunks are. So my program has to look in front of me, and decide: if there's a trunk in front, then I clear it, else I move forward. Those are conditions!"],
    s3_b: ["Kompagnon, programme mes pas en quatre défis, et suivons la Loire jusqu'à l'océan !",
           "Kompanion, program my steps in four challenges, and let's follow the Loire all the way to the ocean!",
           "L'histoire (dessin animé)", "Scène 3 · les conditions"],
    // Les devinettes
    q1_q: ["Première question. Près de la source, le fleuve fait des virages. Regarde ce programme avec une boucle. Quel chemin est-ce que je fais ?",
           "First question. Near the source, the river has bends. Look at this program with a loop. Which path do I take?"],
    q1_oa: ["Deux à droite, deux en bas, et encore une fois ?", "Two right, two down, and then all over again?"],
    q1_ob: ["Quatre à droite, puis quatre en bas ?", "Four right, then four down?"],
    q1_oc: ["Deux à droite, deux en bas, et c'est tout ?", "Two right, two down, and that's all?"],
    q1_hb: ["La boucle répète le groupe dans l'ordre : droite, droite, descendre, descendre. Puis elle recommence au début du groupe.",
            "The loop repeats the group in order: right, right, down, down. Then it starts the group again."],
    q1_hc: ["La boucle dit : répète deux fois. Le groupe de flèches se fait deux fois, pas une seule !", "The loop says: repeat twice. The group of arrows happens twice, not just once!"],
    q1_good: ["Bravo ! Le groupe se fait deux fois : ça fait des virages. Et à chaque virage, je tourne d'un angle droit : quatre-vingt-dix degrés !",
              "Well done! The group happens twice: that makes bends. And at each bend, I turn through a right angle: ninety degrees!"],
    q2_q: ["Deuxième question, avec une condition. Ma gourde vaut quatre au départ. Que vaut gourde à la fin de ce programme ?",
           "Second question, with a condition. My water bottle is four at the start. What is bottle at the end of this program?"],
    q2_oa: ["Huit ?", "Eight?"],
    q2_ob: ["Deux ?", "Two?"],
    q2_oc: ["Trois ?", "Three?"],
    q2_ha: ["Attention au deuxième tour : gourde vaut trois. Trois, est-ce plus petit que trois ? Non ! Trois est égal à trois.",
            "Careful on the second turn: bottle is three. Is three smaller than three? No! Three is equal to three."],
    q2_hc: ["La boucle fait deux tours : il faut lire la condition deux fois !", "The loop makes two turns: you have to read the condition twice!"],
    q2_good: ["Exactement ! Quatre n'est pas plus petit que trois : on enlève un, trois. Trois n'est pas plus petit que trois : on enlève encore un. Deux !",
              "Exactly! Four is not smaller than three: take away one, three. Three is not smaller than three: take away one more. Two!"],
    // Les 3 outils
    def_1: ["Avant de partir, rappelons nos trois outils de programmeurs.", "Before we set off, let's remember our three programmer's tools."],
    def_2: ["La boucle répète des instructions : très utile pour suivre un long fleuve.", "The loop repeats instructions: very useful for following a long river."],
    def_3: ["La condition, c'est l'outil du jour : si c'est vrai, alors ceci, sinon cela. Le programme regarde, et il choisit.", "The condition is today's tool: if it's true, then this, else that. The program looks, and it chooses."],
    def_4: ["Et la variable : aujourd'hui, elle s'appelle gourde. Elle dit combien d'eau il me reste. En route, Kompagnon !", "And the variable: today, it's called bottle. It tells how much water I have left. Let's go, Kompanion!"],
    // L'écran des défis
    hub_0: ["Quatre défis, quatre grands fleuves à tracer sur la carte. Appuie sur le bouton vert pour le premier !", "Four challenges, four big rivers to draw on the map. Press the green button for the first one!"],
    hub_1: ["La Seine est tracée ! Au tour des conditions.", "The Seine is drawn! Now for conditions."],
    hub_2: ["La Loire est tracée ! Au tour des variables.", "The Loire is drawn! Now for variables."],
    hub_3: ["La Garonne est tracée ! Dernier défi : la chasse aux bugs.", "The Garonne is drawn! Last challenge: the bug hunt."],
    hub_done: ["Les quatre fleuves sont sur la carte ! Appuie sur le bouton pour suivre la Loire jusqu'à l'océan.", "All four rivers are on the map! Press the button to follow the Loire to the ocean."],
    ok_1: ["Bravo ! La Seine apparaît sur la carte.", "Well done! The Seine appears on the map."],
    ok_2: ["Bravo ! La Loire apparaît sur la carte.", "Well done! The Loire appears on the map."],
    ok_3: ["Bravo ! La Garonne apparaît sur la carte.", "Well done! The Garonne appears on the map."],
    ok_4: ["Bravo ! Le Rhône apparaît : les quatre grands fleuves sont tracés !", "Well done! The Rhône appears: all four big rivers are drawn!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles. Je pars de la source, en haut de la montagne, pour rejoindre ma barque. Mon programme fait douze pas : beaucoup trop long !",
               "Challenge number one: loops. I'm starting from the source, at the top of the mountain, to reach my boat. My program takes twelve steps: far too long!"],
    d1_ruleA: ["Regarde : d'abord le torrent descend la montagne en escalier, droite, descendre. Puis il coule tout droit dans la plaine. Remplis les deux boucles, puis appuie sur Tester.",
               "Look: first the stream comes down the mountain like a staircase, right, down. Then it flows straight across the plain. Fill in both loops, then press Test."],
    d1_badA: ["Raté ! Compte les marches de l'escalier, puis compte les pas tout droit dans la plaine.", "Oops! Count the stairs of the staircase, then count the steps straight across the plain."],
    d1_goodA: ["Pile poil ! Douze pas en deux boucles !", "Spot on! Twelve steps in two loops!"],
    d1_introB: ["Deuxième partie : des troncs d'arbres sont tombés au bord de l'eau. Il faut les contourner, encore et encore.",
                "Part two: tree trunks have fallen by the water. You have to go around them, again and again."],
    d1_ruleB: ["Choisis les trois flèches qui se répètent, dans le bon ordre, puis le nombre de tours. Attention aux troncs !",
               "Choose the three arrows that repeat, in the right order, then the number of turns. Watch out for the trunks!"],
    d1_badB: ["Raté ! Regarde le chemin : quel groupe de trois flèches revient, encore et encore ?", "Oops! Look at the path: which group of three arrows comes back, again and again?"],
    d1_wall: ["Bonk ! Je me suis cogné contre un tronc. Change les flèches de ta boucle.", "Bonk! I bumped into a trunk. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Droite, droite, descendre : trois flèches, répétées trois fois !", "Brilliant! Right, right, down: three arrows, repeated three times!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions ! Je descends la Loire en trois tronçons. Des troncs bloquent le chemin, mais je ne sais pas où.",
               "Challenge number two: conditions! I'm going down the Loire in three stretches. Trunks are blocking the path, but I don't know where."],
    d2_rule: ["Écris un seul programme qui marche dans les trois tronçons : complète la condition, puis choisis combien de tours fait la boucle.",
              "Write just one program that works in all three stretches: complete the condition, then choose how many turns the loop makes."],
    d2_boom: ["Bonk ! Je me suis cogné contre un tronc. Quand un tronc est devant, que dois-je faire ?", "Bonk! I bumped into a trunk. When there's a trunk in front, what should I do?"],
    d2_stuck: ["Dans un des tronçons, je ne me suis pas arrêté au bord de la mer. Vérifie ta condition, et compte bien les tours : chaque pas et chaque tronc dégagé comptent pour un tour.",
               "In one of the stretches, I didn't stop at the edge of the sea. Check your condition, and count the turns carefully: each step and each trunk cleared counts as one turn."],
    d2_goodA: ["Pile poil ! Huit pas plus trois troncs : il fallait onze tours. Et ta condition marche dans les trois tronçons, sans savoir à l'avance où sont les troncs !",
               "Spot on! Eight steps plus three trunks: it needed eleven turns. And your condition works in all three stretches, without knowing in advance where the trunks are!"],
    d2_introB: ["Maintenant, c'est toi qui décides à ma place ! Lis le programme, regarde la situation, et dis-moi ce que je fais.",
                "Now you decide for me! Read the program, look at the situation, and tell me what I do."],
    d2b_q1: ["Lis bien la condition, puis regarde devant moi. Que dois-je faire ?", "Read the condition carefully, then look in front of me. What should I do?"],
    d2b_h1a: ["Rien devant ? Non, il y a un tronc ! Alors la condition est fausse : regarde ce qui est écrit après sinon.",
              "Nothing ahead? No, there's a trunk! So the condition is false: look at what's written after else."],
    d2b_h1c: ["Il y a un sinon : quand la condition est fausse, je fais ce qui est écrit après sinon.", "There's an else: when the condition is false, I do what's written after else."],
    d2b_g1: ["Oui ! Un tronc est devant : rien devant, c'est faux. Je fais le sinon : je dégage le tronc !", "Yes! There's a trunk in front: nothing ahead is false. I do the else: I clear the trunk!"],
    d2b_q2: ["Ma gourde vaut trois. Que dois-je faire ?", "My water bottle is three. What should I do?"],
    d2b_h2a: ["Trois, est-ce plus petit que trois ? Non : trois est égal à trois. Alors la condition est fausse !", "Is three smaller than three? No: three is equal to three. So the condition is false!"],
    d2b_h2c: ["Il y a un sinon : quand la condition est fausse, je fais ce qui est écrit après sinon.", "There's an else: when the condition is false, I do what's written after else."],
    d2b_g2: ["Exactement ! Trois n'est pas plus petit que trois. La condition est fausse : j'avance, et ma gourde descend à deux.",
             "Exactly! Three is not smaller than three. The condition is false: I move forward, and my bottle goes down to two."],
    d2b_q3: ["Deux troncs sont sur mon chemin, et la boucle fait cinq tours. Combien de fois est-ce que j'avance ?", "There are two trunks on my path, and the loop makes five turns. How many times do I move forward?"],
    d2b_h3: ["Suis la boucle tour par tour : chaque tronc dégagé prend un tour entier. Cinq tours, moins les tours des troncs…", "Follow the loop turn by turn: each trunk cleared takes a whole turn. Five turns, minus the trunk turns…"],
    d2b_g3: ["Bravo ! Cinq tours, dont deux pour dégager les troncs : j'avance trois fois.", "Well done! Five turns, two of them to clear the trunks: I move forward three times."],
    o_laser: ["Dégager le tronc", "Clear the trunk", "Défi 2 · Le capteur (conditions)", "Réponse · dégager le tronc"],
    o_station: ["Aller à la fontaine", "Go to the fountain", "Défi 2 · Le capteur (conditions)", "Réponse · aller à la fontaine"],
    o_n3: ["Trois fois", "Three times", "Défi 2 · Le capteur (conditions)", "o_n3"],
    o_n4: ["Quatre fois", "Four times", "Défi 2 · Le capteur (conditions)", "o_n4"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables. Ma variable gourde dit combien d'eau il me reste. Suis-la dans mes programmes.",
               "Challenge number three: variables. My bottle variable tells how much water I have left. Follow it through my programs."],
    d3_rule: ["Je pars avec dix dans ma gourde, et je bois deux à chaque étape. Mettre remplace le nombre, ajouter le change. Que vaut gourde à la fin ?",
              "I set off with ten in my bottle, and I drink two at each stage. Set replaces the number, add changes it. What is bottle at the end?"],
    d3_q2: ["Deuxième programme : je remplis ma gourde à la fontaine, puis je marche. Que vaut gourde à la fin ?", "Second program: I fill my bottle at the fountain, then I walk. What is bottle at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle. Que vaut gourde à la fin ?", "Last program, with a loop inside a loop. What is bottle at the end?"],
    d3_introB: ["Maintenant, je descends la Loire jusqu'à l'océan. J'ai six dans ma gourde, et chaque case m'en coûte un.", "Now, I'm going down the Loire to the ocean. I have six in my bottle, and each square costs me one."],
    d3_ruleB: ["Deux fontaines ajoutent cinq chacune. Passe par les deux fontaines, évite les troncs, puis appuie sur Partir.", "Two fountains add five each. Go through both fountains, avoid the trunks, then press Go."],
    d3_panne: ["Ma gourde est vide ! La variable gourde est tombée à zéro. Il faut passer par les deux fontaines.", "My bottle is empty! The bottle variable dropped to zero. You need to go through both fountains."],
    d3_out: ["Oups ! Je suis sorti de la carte. Change tes flèches.", "Oops! I went off the map. Change your arrows."],
    d3_ast: ["Attention ! Un tronc bloque le chemin. Contourne-le !", "Careful! A trunk is blocking the way. Go around it!"],
    d3_miss: ["Je ne me suis pas arrêté au bord de l'océan. Corrige ton programme.", "I didn't stop at the edge of the ocean. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré ma gourde comme un vrai explorateur.", "Spot on! You managed my bottle like a real explorer."],
    // Défi 4
    d4_intro: ["Dernier défi : trois de mes programmes ont un bug. Lance chaque programme, regarde ce qui ne va pas, puis touche la ligne qui a le bug.",
               "Last challenge: three of my programs have a bug. Run each program, see what goes wrong, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : je dois dégager les troncs et avancer jusqu'à la mer. Regarde bien la condition. Appuie sur Lancer.",
            "Program number one: I must clear the trunks and move forward to the sea. Look carefully at the condition. Press Run."],
    d4_b2: ["Programme numéro deux : quand un tronc est devant, que dois-je faire ? Appuie sur Lancer.", "Program number two: when there's a trunk in front, what should I do? Press Run."],
    d4_b3: ["Programme numéro trois : trois troncs sont tombés sur ce tronçon. Appuie sur Lancer.", "Program number three: three trunks have fallen on this stretch. Press Run."],
    d4_ok1: ["Pile poil ! Si un tronc est devant, alors je le dégage. Sinon, j'avance !", "Spot on! If there's a trunk in front, then I clear it. Else, I move forward!"],
    d4_ok2: ["Bravo ! On ne peut pas avancer dans un tronc : il faut d'abord le dégager.", "Well done! You can't walk into a trunk: you have to clear it first."],
    d4_ok3: ["Génial ! Huit pas plus trois troncs : onze tours de boucle.", "Brilliant! Eight steps plus three trunks: eleven turns of the loop."],
    d4_short: ["Je me suis arrêté avant la mer. Quelle ligne a le bug ? Touche-la.", "I stopped before the sea. Which line has the bug? Tap it."],
    d4_far: ["Je suis allé trop loin, je suis tombé à l'eau ! Quelle ligne a le bug ? Touche-la.", "I went too far, I fell into the water! Which line has the bug? Tap it."],
    d4_boom: ["Bonk ! Je me suis cogné contre un tronc. Quelle ligne a le bug ? Touche-la.", "Bonk! I bumped into a trunk. Which line has the bug? Tap it."],
    d4_stuck: ["Je dégage des troncs qui n'existent pas, et je n'avance jamais !", "I'm clearing trunks that aren't there, and I never move forward!"],
    d4_panne: ["Ma gourde est vide avant la mer ! Quelle ligne a le bug ? Touche-la.", "My bottle is empty before the sea! Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["Les quatre fleuves sont sur la carte ! Dernière mission : suivre la Loire de sa source jusqu'à l'océan Atlantique. Mais des troncs tombés sont cachés le long de la rive.",
          "All four rivers are on the map! Last mission: follow the Loire from its source to the Atlantic Ocean. But fallen trunks are hidden along the riverbank."],
    t_2: ["Ouvre la carte du fleuve pour voir où sont les troncs !", "Open the river map to see where the trunks are!"],
    t_radar: ["La carte se déplie… On cherche les troncs…", "The map is unfolding… Looking for the trunks…"],
    t_code: ["Voilà les troncs ! Le chemin suit le fleuve. Écris le programme jusqu'à l'océan : cinq lignes maximum, et douze dans ma gourde. Passe par la fontaine !",
             "There are the trunks! The path follows the river. Write the program to get to the ocean: five lines maximum, and twelve in my bottle. Go through the fountain!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Je suis sorti de la carte. Corrige ton programme.", "Oops! I went off the map. Fix your program."],
    t_ast: ["Attention ! La carte montre un tronc juste devant moi : je m'arrête net. Change ton programme pour le contourner !",
            "Careful! The map shows a trunk right in front of me: I stop dead. Change your program to go around it!"],
    t_panne: ["Ma gourde est vide ! La variable gourde est tombée à zéro. Es-tu passé par la fontaine ?", "My bottle is empty! The bottle variable dropped to zero. Did you go through the fountain?"],
    t_miss: ["Je me suis arrêté, mais pas au bord de l'océan. Corrige ton programme.", "I stopped, but not at the edge of the ocean. Fix your program."],
    t_win: ["Pile poil ! Nous voilà au bout de la Loire, au bord de l'océan Atlantique !", "Spot on! Here we are at the end of the Loire, by the Atlantic Ocean!"],
    t_final: ["Regarde, Kompagnon : ici, à Saint-Nazaire, la Loire se jette dans l'océan. On l'a suivie sur plus de mille kilomètres ! L'eau douce des fleuves est précieuse. La prochaine fois, on va voir où on la garde : dans un château d'eau !",
              "Look, Kompanion: here, in Saint-Nazaire, the Loire flows into the ocean. We followed it for more than a thousand kilometres! The fresh water of rivers is precious. Next time, we'll go and see where it's kept: in a water tower!"],
    end_p: ["Bravo, Kompagnon ! Grâce à tes conditions, nous avons suivi la Loire jusqu'à la mer. En anglais : the river, the sea !",
            "Well done, Kompanion! Thanks to your conditions, we followed the Loire all the way to the sea. In French: le fleuve, la mer!"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["Les fleuves\nde France", "The rivers\nof France"],
    ui_i_msg: ["MESSAGE DU GARDE-RIVIÈRE", "MESSAGE FROM THE RIVER WARDEN"],
    ui_i_prog: ["PROGRAMME DE MES PAS", "THE PROGRAM FOR MY STEPS"],
    ui_q_h1: ["LES VIRAGES DU FLEUVE (1/2)", "THE RIVER BENDS (1/2)"],
    ui_q_h2: ["LA GOURDE (2/2)", "THE WATER BOTTLE (2/2)"],
    ui_tools_h: ["LES 3 OUTILS DE L'EXPLORATEUR", "THE EXPLORER'S 3 TOOLS"],
    ui_t1_d: ["**Répéter** des instructions sans les réécrire.", "**Repeat** instructions without writing them again."],
    ui_t2_d: ["**Si** c'est vrai **alors** fais ceci, **sinon** fais cela : le programme **regarde** et **choisit**.", "**If** it's true **then** do this, **else** do that: the program **looks** and **chooses**."],
    ui_tools_btn: ["Partir à la source", "Head for the source"],
    ui_hub_h: ["LES FLEUVES DE FRANCE", "THE RIVERS OF FRANCE"],
    ui_hub_note: ["Chaque défi réussi trace un fleuve sur la carte.", "Each challenge you pass draws a river on the map."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Le torrent, puis les troncs", "The stream, then the trunks"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Trois tronçons de la Loire", "Three stretches of the Loire"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["La gourde et les fontaines", "The bottle and the fountains"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs au bord de l'eau", "Three bugs by the water"],
    ui_done_btn: ["Suivre la Loire", "Follow the Loire"],
    ui_d1_h: ["DÉFI 1 · LES BOUCLES", "CHALLENGE 1 · LOOPS"],
    ui_d1_long: ["Le programme trop long (12 pas)", "The program that's too long (12 steps)"],
    ui_d1_loops: ["Ton programme avec deux boucles", "Your program with two loops"],
    ui_d1_hB: ["DÉFI 1 · LES TRONCS", "CHALLENGE 1 · THE TRUNKS"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 tronçons)", "The program (tested in the 3 stretches)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI QUI DÉCIDES", "CHALLENGE 2 · YOU DECIDE"],
    ui_d3_h: ["DÉFI 3 · LES VARIABLES", "CHALLENGE 3 · VARIABLES"],
    ui_d3_q: ["Que vaut gourde à la fin ?", "What is bottle at the end?"],
    ui_d3_hB: ["DÉFI 3 · JUSQU'À L'OCÉAN", "CHALLENGE 3 · TO THE OCEAN"],
    ui_d3_rules: ["Les règles de la marche", "The walking rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à gourde", "on each square: add -1 to bottle"],
    ui_d3_r2: ["si je suis sur une fontaine : ajouter 5 à gourde (une fois par fontaine)", "if I'm on a fountain: add 5 to bottle (once per fountain)"],
    ui_d3_r3: ["si gourde = 0 : gourde vide !", "if bottle = 0: empty bottle!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["DE LA SOURCE À L'OCÉAN", "FROM THE SOURCE TO THE OCEAN"],
    ui_s4_radar: ["Ouvrir la carte", "Open the map"],
    ui_s4_run: ["Partir", "Go"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_c_var: ["gourde", "bottle"],
    ui_c_laser: ["dégager le tronc", "clear the trunk"],
    ui_c_station: ["aller à la fontaine", "go to the fountain"],
    ui_c_ast: ["tronc devant", "trunk ahead"],
    ui_c_low: ["gourde < 3", "bottle < 3"],
    ui_b_q1: ["Question 1 : les virages", "Question 1: the bends"],
    ui_b_q2: ["Question 2 : la condition", "Question 2: the condition"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["De la source à l'océan", "From the source to the ocean"],
    ui_b_tries: ["Essais pour arriver à l'océan", "Tries for reaching the ocean"],
    // (noms des planètes de la frise du voyage : pas utilisés ici, gardés tels quels)
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* icônes du bord de l'eau (16 × 16) */
PIX.tronc = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="6" width="13" height="6" fill="#8a5a2a" stroke="#120a2e" stroke-width="1.2"/><path d="M3 8h6M5 10h7" stroke="#5a3a1a" stroke-width="1"/><circle cx="14" cy="9" r="3" fill="#d8a868" stroke="#120a2e" stroke-width="1.2"/><circle cx="14" cy="9" r="1.2" fill="none" stroke="#8a5a2a" stroke-width=".8"/><path d="M4 6l-1-3 2 1z" fill="#2e9a36" stroke="#120a2e" stroke-width=".6"/></svg>`;
PIX.corde = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="#120a2e" stroke-width="3"/><circle cx="8" cy="8" r="5.5" fill="none" stroke="#e0c870" stroke-width="1.6" stroke-dasharray="2 1"/><path d="M12 12l3 3" stroke="#120a2e" stroke-width="2.6"/><path d="M12 12l3 3" stroke="#e0c870" stroke-width="1.4"/></svg>`;
PIX.fontaine = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="6.5" y="3" width="3" height="8" fill="#b8b0d8" stroke="#120a2e" stroke-width="1"/><path d="M8 3c-3-2-5 0-5 3M8 3c3-2 5 0 5 3" fill="none" stroke="#4aa8ff" stroke-width="1.4"/><path d="M1 11h14v4h-14z" fill="#b8b0d8" stroke="#120a2e" stroke-width="1"/><rect x="2" y="12" width="12" height="1.5" fill="#4aa8ff"/></svg>`;
PIX.source = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 14l6-11 3 5 2-2 3 8z" fill="#8a8aa8" stroke="#120a2e" stroke-width="1"/><path d="M5 6l2-3 2 3z" fill="#ffffff"/><path d="M8 9c-1 2 1 3 0 5" fill="none" stroke="#4aa8ff" stroke-width="1.6"/></svg>`;
PIX.mer = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0.5" y="0.5" width="15" height="15" fill="#3a7bd5" stroke="#120a2e" stroke-width="1"/><path d="M1 5c2-2 3 0 5-1s3-1 5 0 3 0 4-1M1 9c2-2 3 0 5-1s3-1 5 0 3 0 4-1M1 13c2-2 3 0 5-1s3-1 5 0 3 0 4-1" fill="none" stroke="#bfe6ff" stroke-width="1.2"/></svg>`;
PIX.barque = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 8h14l-3 4h-8z" fill="#c8873a" stroke="#120a2e" stroke-width="1.2"/><path d="M4 9h8" stroke="#7a4a1a" stroke-width="1"/><path d="M10 3l-4 8" stroke="#120a2e" stroke-width="1.4"/><rect x="0" y="13" width="16" height="3" fill="#4aa8ff"/></svg>`;
/* la carte des 4 fleuves (écran des défis) : Seine, Loire, Garonne, Rhône */
function fleuvesSvg(done){
  const riv = (d, c) => `<path d="${d}" fill="none" stroke="#120a2e" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="4" y="10" width="156" height="210" fill="#3a7bd5"/>
    <path d="M70 18 L112 34 L150 58 L142 104 L150 150 L120 196 L84 186 L56 204 L22 182 L30 140 L14 96 L34 76 L46 46 Z" fill="#5fd35a" stroke="#120a2e" stroke-width="3"/>
    ${riv('M118 78 L100 70 L84 56 L66 44', C(0))}
    ${riv('M110 150 L104 120 L84 110 L60 112 L22 100', C(1))}
    ${riv('M70 184 L62 162 L46 150 L30 144', C(2))}
    ${riv('M130 74 L122 110 L120 150 L116 194', C(3))}`);
}
/* décor de jour, au sol, avec un fleuve */
const jour = put => put(`<div style="position:absolute;inset:0;background:linear-gradient(#6ec3ff,#c8ecff)"></div>`);
const pixActor = (k, st, cls='') => `<div class="actor ${cls}" style="${st}">${PIX[k]}</div>`;
const fleuve = put => put(`<div class="actor" style="left:30%;top:66%;width:80%;height:10%;background:#3a7bd5;border:4px solid #120a2e;border-radius:40%;transform:rotate(-6deg)"></div>`);
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'tronc', laneStart:'source', laneGoal:'mer', laser:'corde', station:'fontaine', goal1:'barque', goal3:'mer'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear(''); jour(put);
        put(`<div class="actor pop" style="left:46%;top:6%;width:30%">${fleuvesSvg(4)}</div>`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:18%;width:13%">`);
        await talk('s1_a', my);
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a')); fleuve(put);
        put(pixActor('source', 'left:70%;top:16%;width:20%', 'pop'));
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:10%;top:22%;width:13%">`);
        await talk('s1_b', my);
      },
      async my => {
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a')); fleuve(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:8%;top:22%;width:13%">`);
        await talk('s2_a', my);
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        put(`<div class="screenbox pop" style="left:24%;top:6%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <div style="display:flex;gap:6%;justify-content:center;width:100%"><div class="shake" style="width:18%">${PIX.tronc}</div><div class="shake" style="width:18%">${PIX.tronc}</div><div class="shake" style="width:18%">${PIX.tronc}</div></div></div>`);
        beep(300,160); setTimeout(() => beep(200,200), 180);
        await talk('s2_b', my);
      },
      async my => {
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a')); fleuve(put);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:22%;width:13%">`);
        put(pixActor('tronc', 'left:56%;top:50%;width:12%'));
        put(`<div class="sbub big pop" style="left:30%;top:10%">${UE('ui_c_si')} ${UE('ui_c_ast')} ${UE('ui_c_alors')} ${UE('ui_c_laser')}, ${UE('ui_c_sinon')} ${UE('ui_c_av')}</div>`);
        await talk('s3_a', my);
        p.classList.add('bob');
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a')); fleuve(put); put(pixActor('mer', 'left:72%;top:40%;width:18%')); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:10%;top:22%;width:13%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:0, hints:[null, 'q1_hb', 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'mv', d:'R'}, {t:'mv', d:'R'}, {t:'mv', d:'D'}, {t:'mv', d:'D'}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(5, 5, {start:[0,0], path:['R','R','D','D','R','R','D','D'], who:A.tete, grass:true})},
        {id:'q1_ob', pic:() => miniBoard(5, 5, {start:[0,0], path:['R','R','R','R','D','D','D','D'], who:A.tete, grass:true})},
        {id:'q1_oc', pic:() => miniBoard(5, 5, {start:[0,0], path:['R','R','D','D'], who:A.tete, grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:4}, {t:'rep', n:2, body:[{t:'if', c:'low', then:[{t:'add', n:5}], els:[{t:'add', n:-1}]}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">8</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">2</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">3</span>`}]},
  ],
  hub: {svg: fleuvesSvg},
  d1: {
    A: {W:9, H:5, start:[0,0], goal:[8,4], long:['R','D','R','D','R','D','R','D','R','R','R','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'mv', d:'R'}, {t:'mv', d:'D'}]}, {t:'rep', nSlot:'b', body:[{t:'mv', d:'R'}]}],
        types:{a:'num', b:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:7, H:4, start:[0,0], goal:[6,3], walls:['1,1','3,2','5,3','0,2','3,0'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:9, goal:8, asts:[2,4,6], ms:230, goalImg:'mer'}, {len:9, goal:8, asts:[1,2,7], ms:230, goalImg:'mer'}, {len:9, goal:8, asts:[3,5,6], ms:230, goalImg:'mer'}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[9,10,11,12,13]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'rien', then:[{t:'av'}], els:[{t:'laser'}]}], scene:{len:3, asts:[1]}, opts:[{id:'o_av', pic:'av'},{id:'o_laser', pic:'laser'},{id:'o_rien', pic:'rien'}], correct:1, hints:['d2b_h1a', null, 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}, {t:'add', n:-1}]}], fuel:3, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:1, hints:['d2b_h2a', null, 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:5, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:6, asts:[1,3]}, opts:[{id:'o_n2', n:2},{id:'o_n3', n:3},{id:'o_n4', n:4}], correct:1, hints:['d2b_h3', null, 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:10}, {t:'rep', n:3, body:[{t:'add', n:-2}]}], ans:4},
      {prog:[{t:'set', n:2}, {t:'rep', n:2, body:[{t:'add', n:5}, {t:'add', n:-3}]}], ans:6},
      {prog:[{t:'set', n:3}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:-1}]}, {t:'add', n:4}]}], ans:5},
    ],
    B: {W:9, H:5, start:[0,4], goal:[8,0], stations:[[3,3],[6,1]], rocks:[[2,4],[4,2],[5,0],[7,2],[1,2],[6,3]], fuel:6, maxp:20, startImg:'source'},
  },
  d4: [
    {say:'d4_b1', W:{len:9, goal:8, asts:[3,6], goalImg:'mer'}, prog:[{t:'rep', n:10, body:[{t:'if', c:'rien', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0,'body',0],
      fixes:[{patch:{c:'ast'}}, {patch:{c:'etoile'}}, {patch:{c:'low'}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:9, goal:8, asts:[2,5], goalImg:'mer'}, prog:[{t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'av'}], els:[{t:'av'}]}]}], path:[0,'body',0,'then',0],
      fixes:[{patch:{t:'laser'}}, {patch:{t:'nop'}}, {patch:{t:'station'}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:9, goal:8, asts:[2,4,6], goalImg:'mer'}, prog:[{t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0],
      fixes:[{patch:{n:11}}, {patch:{n:12}}, {patch:{n:8}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[0,0], goal:[10,6], fuel:12, maxLines:5, maxBody:3, stations:[[6,3]], startImg:'source', goalImg:'mer',
    asts:['0,1','1,1','3,0','3,2','5,1','5,3','7,2','8,4','10,4','7,5','2,4','4,5','10,1']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
