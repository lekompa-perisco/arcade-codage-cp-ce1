/* KeyQuest 2 CM2 · La frise géante
   Programme : Boucles imbriquées — boucles imbriquées et suites (programmer une suite : 7, 15, 31, 63…).
   Fil de l'histoire CM2 (KQ 1 à 8) : « Le grand tour de France du Professeur ». Première étape : Paris.
   La fusée est garée, le Professeur marche (skin au sol : sprite 'tete', herbe, icônes du musée).
   Au musée, le robot peintre doit finir une frise géante de l'histoire de France (la Révolution, la République, l'Empire).
   Liens : maths (suites de nombres), anglais (Numbers and patterns), monde (la frise : la République et l'Empire). */
({
  niveau: 'cm2', n: 2, moteur: 'cm',
  titre: "La frise géante",
  carte: {
    resume: ["Première étape du grand tour de France : un musée de Paris. Le robot peintre doit finir une frise géante de l'histoire de France, mais il répète ses motifs n'importe comment. Aide-le avec des boucles dans des boucles et des suites de nombres !",
             "First stop on the big tour of France: a museum in Paris. The painter robot must finish a giant timeline of French history, but it repeats its patterns all wrong. Help it with loops inside loops and number sequences!"],
    objectif: "Utiliser des boucles imbriquées (une boucle dans une boucle) pour reproduire un motif, et programmer une suite de nombres avec une boucle et une variable.",
    notions: ["Boucles imbriquées : une boucle dans une boucle", "Motif qui se répète (frise)", "Suite de nombres : l'écart entre deux nombres", "La suite 7, 15, 31, 63 : on double et on ajoute un", "Variable : mettre et ajouter dans une boucle", "La frise historique : la Révolution, la République, l'Empire"],
    competences: ["Repérer un motif qui se répète, et un motif dans le motif", "Remplacer un programme long par des boucles imbriquées", "Trouver le nombre suivant d'une suite", "Calculer une suite avec une boucle et une variable", "Choisir une condition qui marche dans plusieurs couloirs", "Trouver et corriger un bug dans une boucle imbriquée"],
  },
  textes: {
    // L'histoire
    s1_a: ["Ça y est, Kompagnons : nous sommes en France ! Première étape de notre grand tour : Paris. Ma fusée reste garée ici. Maintenant, je continue à pied !",
           "That's it, Kompanions: we're in France! First stop on our big tour: Paris. My rocket stays parked here. Now, I'll carry on on foot!"],
    s1_b: ["Je vous emmène au musée. On y prépare une frise géante : toute l'histoire de France, de la Révolution jusqu'à aujourd'hui, peinte sur un très long mur !",
           "I'm taking you to the museum. They're making a giant timeline there: the whole history of France, from the Revolution to today, painted on a very long wall!"],
    s2_a: ["Regarde la frise. Mille sept cent quatre-vingt-neuf : la Révolution française. Mille sept cent quatre-vingt-douze : la Première République. Mille huit cent quatre : Napoléon devient empereur, c'est l'Empire. Et plus tard, la République revient.",
           "Look at the timeline. Seventeen eighty-nine: the French Revolution. Seventeen ninety-two: the First Republic. Eighteen oh four: Napoleon becomes emperor, it's the Empire. And later on, the Republic comes back."],
    s2_b: ["« Professeur, au secours ! Le robot peintre de la frise est déréglé. Il connaît les motifs, mais il les répète n'importe comment. Et la frise doit être finie ce soir ! »",
           "“Professor, help! The timeline's painter robot has gone haywire. It knows the patterns, but it repeats them all wrong. And the timeline must be finished tonight!”"],
    s3_a: ["Un motif qui se répète… et dans le motif, encore quelque chose qui se répète ! Kompagnon, tu sais ce que c'est ? Une boucle dans une boucle : des boucles imbriquées !",
           "A pattern that repeats… and inside the pattern, something else that repeats! Kompanion, do you know what that is? A loop inside a loop: nested loops!"],
    s3_b: ["Et sur la frise, il y a aussi des suites de nombres. Allez, Kompagnon : reprogrammons le robot peintre en quatre défis, et la frise sera prête pour ce soir !",
           "And on the timeline, there are number sequences too. Come on, Kompanion: let's reprogram the painter robot in four challenges, and the timeline will be ready for tonight!",
           "L'histoire (dessin animé)", "Scène 3 · la mission"],
    // Les devinettes
    q1_q: ["Première question. Regarde ce programme : une grande boucle, et dedans, deux petites boucles. Quel chemin fait le robot peintre ?",
           "First question. Look at this program: a big loop, and inside it, two little loops. Which path does the painter robot take?"],
    q1_oa: ["Deux à droite, deux en haut, et c'est tout ?", "Two right, two up, and that's all?"],
    q1_ob: ["Quatre à droite, puis quatre en haut ?", "Four right, then four up?"],
    q1_oc: ["Deux à droite, deux en haut, et encore une fois ?", "Two right, two up, and then all over again?"],
    q1_ha: ["La grande boucle dit : répète deux fois. Tout ce qui est dedans se fait deux fois, pas une seule !", "The big loop says: repeat twice. Everything inside it happens twice, not just once!"],
    q1_hb: ["Non : la grande boucle répète tout le motif, dans l'ordre. Droite, droite, haut, haut… puis on recommence le motif.", "No: the big loop repeats the whole pattern, in order. Right, right, up, up… then the pattern starts again."],
    q1_good: ["Bravo ! Les petites boucles font le motif : deux à droite, deux en haut. Et la grande boucle répète tout le motif deux fois. Ce sont des boucles imbriquées !",
              "Well done! The little loops make the pattern: two right, two up. And the big loop repeats the whole pattern twice. Those are nested loops!"],
    q2_q: ["Deuxième question. Sur la frise, il y a une suite de nombres : sept, quinze, trente et un, soixante-trois. Quel nombre vient ensuite ?",
           "Second question. On the timeline, there's a number sequence: seven, fifteen, thirty-one, sixty-three. Which number comes next?"],
    q2_oa: ["Quatre-vingt-quinze ?", "Ninety-five?"],
    q2_ob: ["Cent vingt-sept ?", "A hundred and twenty-seven?"],
    q2_oc: ["Soixante et onze ?", "Seventy-one?"],
    q2_ha: ["Regarde les écarts. De sept à quinze : huit. De quinze à trente et un : seize. Puis trente-deux. L'écart ne reste pas le même : il double !",
            "Look at the gaps. From seven to fifteen: eight. From fifteen to thirty-one: sixteen. Then thirty-two. The gap doesn't stay the same: it doubles!"],
    q2_hc: ["L'écart n'est pas toujours huit. Huit, puis seize, puis trente-deux… Quel écart vient après ?",
            "The gap isn't always eight. Eight, then sixteen, then thirty-two… Which gap comes next?"],
    q2_good: ["Exactement ! L'écart double à chaque fois : huit, seize, trente-deux, soixante-quatre. Soixante-trois plus soixante-quatre : cent vingt-sept ! On peut aussi dire : on double, et on ajoute un.",
              "Exactly! The gap doubles every time: eight, sixteen, thirty-two, sixty-four. Sixty-three plus sixty-four: a hundred and twenty-seven! You can also say: double it, and add one."],
    // Les 3 outils
    def_1: ["Le robot peintre est prêt à réapprendre ! Rappelons-lui nos trois outils de programmeurs.", "The painter robot is ready to learn again! Let's remind it of our three programmer's tools."],
    def_2: ["La boucle répète un groupe d'instructions. Et une boucle peut même contenir une autre boucle !", "The loop repeats a group of instructions. And a loop can even contain another loop!"],
    def_3: ["La condition fait choisir le programme : si c'est vrai, alors ceci, sinon cela.", "The condition makes the program choose: if it's true, then this, else that."],
    def_4: ["Et la variable : une boîte avec un nom. Aujourd'hui, elle s'appelle peinture. Au travail, Kompagnon !", "And the variable: a box with a name. Today, it's called paint. Let's get to work, Kompanion!"],
    // L'écran des défis
    hub_0: ["La frise a quatre panneaux à peindre. Appuie sur le bouton vert pour peindre le premier !", "The timeline has four panels to paint. Press the green button to paint the first one!"],
    hub_1: ["Le premier panneau est peint ! Au tour des conditions.", "The first panel is painted! Now for conditions."],
    hub_2: ["Deux panneaux peints ! Au tour des variables et des suites.", "Two panels painted! Now for variables and sequences."],
    hub_3: ["Plus qu'un panneau : la chasse aux bugs !", "Just one panel left: the bug hunt!"],
    hub_done: ["Les quatre panneaux sont peints ! Appuie sur le bouton pour aller jusqu'à la grande frise.", "All four panels are painted! Press the button to go to the giant timeline."],
    ok_1: ["Bravo ! Le panneau des boucles est peint.", "Well done! The loops panel is painted."],
    ok_2: ["Bravo ! Le panneau des conditions est peint.", "Well done! The conditions panel is painted."],
    ok_3: ["Bravo ! Le panneau des variables est peint.", "Well done! The variables panel is painted."],
    ok_4: ["Bravo ! Plus aucun bug : le robot peintre est réparé !", "Well done! No more bugs: the painter robot is fixed!"],
    // Défi 1
    d1_intro: ["Défi numéro un : les boucles imbriquées. Le robot peint un motif en créneaux sur la frise. Son programme fait quinze déplacements : beaucoup trop long !",
               "Challenge number one: nested loops. The robot paints a battlement pattern on the timeline. Its program makes fifteen moves: far too long!"],
    d1_ruleA: ["Regarde un seul créneau : des pas à droite, monter, des pas à droite, descendre. Remplis les deux petites boucles, puis la grande boucle : combien de créneaux ?",
               "Look at just one battlement: some steps right, up, some steps right, down. Fill in the two little loops, then the big loop: how many battlements?"],
    d1_badA: ["Raté ! Regarde un seul créneau : combien de pas à droite avant de monter ? Et après ? Puis compte les créneaux.",
              "Oops! Look at just one battlement: how many steps right before going up? And after? Then count the battlements."],
    d1_goodA: ["Pile poil ! Quinze déplacements en une seule grande boucle, avec deux petites boucles dedans !", "Spot on! Fifteen moves in one big loop, with two little loops inside it!"],
    d1_introB: ["Deuxième partie : des caisses de peinture sont posées le long du mur. Le robot doit descendre en escalier, sans les toucher.",
                "Part two: paint crates are sitting along the wall. The robot must go down like a staircase, without touching them."],
    d1_ruleB: ["Remplis le motif : la petite boucle, puis les deux flèches. Puis choisis combien de fois la grande boucle répète le motif. Attention aux caisses !",
               "Fill in the pattern: the little loop, then the two arrows. Then choose how many times the big loop repeats the pattern. Watch out for the crates!"],
    d1_badB: ["Raté ! Regarde le chemin entre deux caisses : quelles flèches, et dans quel ordre ?", "Oops! Look at the path between two crates: which arrows, and in what order?"],
    d1_wall: ["Bonk ! Le robot a touché une caisse. Change les flèches de ton motif.", "Bonk! The robot hit a crate. Change the arrows in your pattern."],
    d1_goodB: ["Génial ! Deux pas à droite, descendre, un pas à droite : le motif répété trois fois !", "Brilliant! Two steps right, down, one step right: the pattern repeated three times!"],
    // Défi 2
    d2_intro: ["Défi numéro deux : les conditions. Le robot doit traverser trois couloirs du musée jusqu'aux tableaux. Mais des caisses traînent partout !",
               "Challenge number two: conditions. The robot must cross three museum corridors to reach the paintings. But there are crates lying everywhere!"],
    d2_rule: ["Complète la condition, puis choisis combien de tours fait la boucle. Le même programme est testé dans les trois couloirs !",
              "Complete the condition, then choose how many turns the loop makes. The same program is tested in all three corridors!"],
    d2_boom: ["Patatras ! Le robot est rentré dans une caisse. Quand une caisse est devant, que doit-il faire ?", "Crash! The robot bumped into a crate. When there's a crate in front, what should it do?"],
    d2_stuck: ["Dans un des couloirs, le robot ne s'est pas arrêté sur le tableau. Vérifie ta condition, et compte bien les tours : chaque pas et chaque caisse rangée comptent pour un tour.",
               "In one of the corridors, the robot didn't stop on the painting. Check your condition, and count the turns carefully: each step and each crate tidied away counts as one turn."],
    d2_goodA: ["Pile poil ! Sept pas plus trois caisses rangées : il fallait dix tours. Et ta condition marche dans les trois couloirs !",
               "Spot on! Seven steps plus three crates tidied away: it needed ten turns. And your condition works in all three corridors!"],
    d2_introB: ["Maintenant, c'est toi le robot ! Lis le programme, regarde la situation, et dis-moi ce que fait le robot.", "Now you're the robot! Read the program, look at the situation, and tell me what the robot does."],
    d2b_q1: ["Attention, la condition a changé ! Une caisse est devant. Que fait le robot ?", "Careful, the condition has changed! There's a crate in front. What does the robot do?"],
    d2b_h1b: ["La condition demande : rien devant ? Ici, il y a une caisse. Alors la condition est fausse !", "The condition asks: nothing ahead? Here, there's a crate. So the condition is false!"],
    d2b_h1c: ["Il y a un sinon : quand la condition est fausse, le robot fait ce qui est écrit après sinon.", "There's an else: when the condition is false, the robot does what's written after else."],
    d2b_g1: ["Oui ! Une caisse est devant : rien devant, c'est faux. Le robot fait le sinon : il range la caisse !", "Yes! There's a crate in front: nothing ahead is false. The robot does the else: it tidies the crate away!"],
    d2b_q2: ["La variable peinture vaut quatre. Que fait le robot ?", "The paint variable is four. What does the robot do?"],
    d2b_h2a: ["Quatre, est-ce plus petit que trois ? Non ! Alors la condition est vraie, ou fausse ?", "Is four smaller than three? No! So is the condition true, or false?"],
    d2b_h2c: ["Il y a un sinon : quand la condition est fausse, le robot fait ce qui est écrit après sinon.", "There's an else: when the condition is false, the robot does what's written after else."],
    d2b_g2: ["Exactement ! Quatre n'est pas plus petit que trois : la condition est fausse, le robot avance. Il a encore assez de peinture.",
             "Exactly! Four is not smaller than three: the condition is false, so the robot moves forward. It still has enough paint."],
    d2b_q3: ["Deux caisses sont devant, l'une derrière l'autre, et la boucle fait quatre tours. Combien de fois le robot avance-t-il ?",
             "There are two crates in front, one behind the other, and the loop makes four turns. How many times does the robot move forward?"],
    d2b_h3: ["Suis la boucle tour par tour. Au premier tour, une caisse est devant : le robot la range. Au deuxième tour, qu'y a-t-il devant ?",
             "Follow the loop turn by turn. On the first turn, there's a crate in front: the robot tidies it away. On the second turn, what's in front?"],
    d2b_g3: ["Bravo ! Ranger, avancer, ranger, avancer : deux fois ! Ranger une caisse, ça prend un tour entier.", "Well done! Tidy, move, tidy, move: twice! Tidying a crate away takes a whole turn."],
    o_laser: ["Ranger la caisse", "Tidy the crate away", "Défi 2 · Le capteur (conditions)", "Réponse · ranger la caisse"],
    o_station: ["Aller au pot de peinture", "Go to the paint pot", "Défi 2 · Le capteur (conditions)", "Réponse · aller au pot"],
    o_n3: ["Trois fois", "Three times", "Défi 2 · Le capteur (conditions)", "o_n3"],
    // Défi 3
    d3_intro: ["Défi numéro trois : les variables et les suites. Sur la frise, le robot peint des suites de nombres. Suis la boîte peinture dans ses programmes.",
               "Challenge number three: variables and sequences. On the timeline, the robot paints number sequences. Follow the paint box through its programs."],
    d3_rule: ["Mettre remplace le nombre, ajouter le change. À chaque tour de boucle, la suite avance d'un nombre. Que vaut peinture à la fin ?",
              "Set replaces the number, add changes it. On each turn of the loop, the sequence moves on by one number. What is paint at the end?"],
    d3_q2: ["Deuxième programme : cette suite descend ! Que vaut peinture à la fin ?", "Second program: this sequence goes down! What is paint at the end?"],
    d3_q3: ["Dernier programme, avec une boucle dans une boucle. Que vaut peinture à la fin ?", "Last program, with a loop inside a loop. What is paint at the end?"],
    d3_introB: ["Maintenant, le robot doit rejoindre le dernier tableau. Il a six de peinture, et chaque case lui en coûte un.",
                "Now, the robot must reach the last painting. It has six paint, and each square costs it one."],
    d3_ruleB: ["Deux pots ajoutent cinq chacun. Passe par les deux pots, évite les caisses, puis appuie sur Partir.",
               "Two pots add five each. Go through both pots, avoid the crates, then press Go."],
    d3_panne: ["Plus de peinture ! La variable peinture est tombée à zéro. Il faut passer par les deux pots.", "Out of paint! The paint variable dropped to zero. You need to go through both pots."],
    d3_out: ["Oups ! Le robot est sorti de la salle. Change tes flèches.", "Oops! The robot left the room. Change your arrows."],
    d3_ast: ["Attention ! Une caisse bloque le chemin. Contourne-la !", "Careful! A crate is blocking the way. Go around it!"],
    d3_miss: ["Le robot ne s'est pas arrêté sur le tableau. Corrige ton programme.", "The robot didn't stop on the painting. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable peinture comme un vrai artiste.", "Spot on! You managed the paint variable like a real artist."],
    // Défi 4
    d4_intro: ["Dernier défi : trois programmes du robot ont un bug. Lance chaque programme, regarde ce qui ne va pas, puis touche la ligne qui a le bug.",
               "Last challenge: three of the robot's programs have a bug. Run each program, see what goes wrong, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : le robot doit arriver au tableau sans manquer de peinture. Appuie sur Lancer.", "Program number one: the robot must reach the painting without running out of paint. Press Run."],
    d4_b2: ["Programme numéro deux : une boucle dans une boucle. Le robot doit arriver au tableau en rangeant les caisses. Appuie sur Lancer.",
            "Program number two: a loop inside a loop. The robot must reach the painting, tidying the crates away. Press Run."],
    d4_b3: ["Programme numéro trois : le robot doit avancer, et ranger la caisse quand il y en a une devant. Appuie sur Lancer.",
            "Program number three: the robot must move forward, and tidy the crate away when there's one in front. Press Run."],
    d4_ok1: ["Pile poil ! Huit cases à parcourir : il fallait huit de peinture au départ.", "Spot on! Eight squares to cover: it needed eight paint at the start."],
    d4_ok2: ["Bravo ! Deux fois cinq, dix tours : huit pas et deux caisses rangées.", "Well done! Two times five, ten turns: eight steps and two crates tidied away."],
    d4_ok3: ["Génial ! Quand il n'y a rien devant, le robot avance. Sinon, il range la caisse !", "Brilliant! When there's nothing in front, the robot moves forward. Otherwise, it tidies the crate away!"],
    d4_short: ["Le robot s'est arrêté avant le tableau. Quelle ligne a le bug ? Touche-la.", "The robot stopped before the painting. Which line has the bug? Tap it."],
    d4_far: ["Le robot a dépassé le tableau, il est sorti du couloir ! Quelle ligne a le bug ? Touche-la.", "The robot went past the painting, it left the corridor! Which line has the bug? Tap it."],
    d4_boom: ["Patatras ! Le robot est rentré dans une caisse. Quelle ligne a le bug ? Touche-la.", "Crash! The robot bumped into a crate. Which line has the bug? Tap it."],
    d4_stuck: ["Le robot range des caisses qui n'existent pas, et n'avance jamais !", "The robot is tidying away crates that aren't there, and never moves forward!"],
    d4_panne: ["Plus de peinture ! La variable peinture est tombée à zéro avant le tableau. Quelle ligne a le bug ? Touche-la.", "Out of paint! The paint variable dropped to zero before the painting. Which line has the bug? Tap it."],
    // Le défi final
    t_1: ["Le robot peintre est réparé ! Dernière mission : traverser le musée jusqu'à la grande frise, pour l'inauguration. Mais cette nuit, quelqu'un a laissé des caisses partout…",
          "The painter robot is fixed! Last mission: cross the museum to the giant timeline, for the grand opening. But last night, someone left crates everywhere…"],
    t_2: ["Ouvre le plan du musée pour voir où sont les caisses !", "Open the museum map to see where the crates are!"],
    t_radar: ["Le plan se déplie… On cherche les caisses…", "The map is unfolding… Looking for the crates…"],
    t_code: ["Voilà les caisses ! Écris le programme jusqu'à la frise. Cinq lignes maximum, et quatorze de peinture : passe par le pot !",
             "There are the crates! Write the program to get to the timeline. Five lines maximum, and fourteen paint: go through the pot!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Le robot est sorti du plan. Corrige ton programme.", "Oops! The robot went off the map. Fix your program."],
    t_ast: ["Attention ! Le plan montre une caisse juste devant : le robot s'arrête net. Change ton programme pour la contourner !",
            "Careful! The map shows a crate right in front: the robot stops dead. Change your program to go around it!"],
    t_panne: ["Plus de peinture ! La variable peinture est tombée à zéro. As-tu fait le plein au pot ?", "Out of paint! The paint variable dropped to zero. Did you fill up at the pot?"],
    t_miss: ["Le robot s'est arrêté, mais pas devant la frise. Corrige ton programme.", "The robot stopped, but not in front of the timeline. Fix your program."],
    t_win: ["Pile poil ! Le robot est arrivé devant la grande frise !", "Spot on! The robot has reached the giant timeline!"],
    t_final: ["Regarde, Kompagnon : la frise géante est finie ! La Révolution, la Première République, l'Empire de Napoléon, puis la République. La prochaine fois, on part sur l'île où Napoléon est né : la Corse !",
              "Look, Kompanion: the giant timeline is finished! The Revolution, the First Republic, Napoleon's Empire, then the Republic. Next time, we're off to the island where Napoleon was born: Corsica!"],
    end_p: ["Bravo, Kompagnon ! Grâce à tes boucles imbriquées et à tes suites, la frise géante est prête !", "Well done, Kompanion! Thanks to your nested loops and your sequences, the giant timeline is ready!"],
    // Écran
    ui_pts: ["KodXP", "KodXP"],
    ui_title: ["La frise\ngéante", "The giant\ntimeline"],
    ui_i_msg: ["MESSAGE DU MUSÉE", "MESSAGE FROM THE MUSEUM"],
    ui_i_prog: ["PROGRAMME DU ROBOT PEINTRE", "THE PAINTER ROBOT'S PROGRAM"],
    ui_q_h1: ["LE ROBOT PEINTRE (1/2)", "THE PAINTER ROBOT (1/2)"],
    ui_q_h2: ["LA SUITE DE LA FRISE (2/2)", "THE TIMELINE SEQUENCE (2/2)"],
    ui_tools_h: ["LES 3 OUTILS DU PEINTRE", "THE PAINTER'S 3 TOOLS"],
    ui_t1_d: ["**Répéter** un groupe d'instructions, et même une **autre boucle**.", "**Repeat** a group of instructions, and even **another loop**."],
    ui_tools_btn: ["Réparer le robot peintre", "Fix the painter robot"],
    ui_hub_h: ["LA FRISE GÉANTE", "THE GIANT TIMELINE"],
    ui_hub_note: ["Chaque défi réussi peint un panneau de la frise.", "Each challenge you pass paints a panel of the timeline."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles imbriquées", "Challenge 1 · Nested loops"],
    ui_d1_s: ["Les créneaux, puis les caisses", "Battlements, then crates"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Trois couloirs du musée", "Three museum corridors"],
    ui_d3_t: ["Défi 3 · Variables et suites", "Challenge 3 · Variables and sequences"],
    ui_d3_s: ["Des suites, puis les pots de peinture", "Sequences, then paint pots"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois bugs à corriger", "Three bugs to fix"],
    ui_done_btn: ["Aller à la grande frise", "Go to the giant timeline"],
    ui_d1_h: ["DÉFI 1 · LES BOUCLES IMBRIQUÉES", "CHALLENGE 1 · NESTED LOOPS"],
    ui_d1_long: ["Le programme trop long (15 déplacements)", "The program that's too long (15 moves)"],
    ui_d1_loops: ["Ton programme : une boucle avec deux boucles dedans", "Your program: a loop with two loops inside"],
    ui_d1_hB: ["DÉFI 1 · LES CAISSES", "CHALLENGE 1 · THE CRATES"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 couloirs)", "The program (tested in the 3 corridors)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI LE ROBOT", "CHALLENGE 2 · YOU'RE THE ROBOT"],
    ui_d3_h: ["DÉFI 3 · VARIABLES ET SUITES", "CHALLENGE 3 · VARIABLES AND SEQUENCES"],
    ui_d3_q: ["Que vaut peinture à la fin ?", "What is paint at the end?"],
    ui_d3_hB: ["DÉFI 3 · LE DERNIER TABLEAU", "CHALLENGE 3 · THE LAST PAINTING"],
    ui_d3_rules: ["Les règles du robot", "The robot's rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à peinture", "on each square: add -1 to paint"],
    ui_d3_r2: ["si le robot est sur un pot : ajouter 5 à peinture (une fois par pot)", "if the robot is on a pot: add 5 to paint (once per pot)"],
    ui_d3_r3: ["si peinture = 0 : plus de peinture !", "if paint = 0: out of paint!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["VERS LA GRANDE FRISE", "TO THE GIANT TIMELINE"],
    ui_s4_radar: ["Ouvrir le plan", "Open the map"],
    ui_s4_run: ["Partir", "Go"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_c_var: ["peinture", "paint"],
    ui_c_laser: ["ranger la caisse", "tidy the crate away"],
    ui_c_station: ["aller au pot", "go to the pot"],
    ui_c_ast: ["caisse devant", "crate ahead"],
    ui_c_low: ["peinture < 3", "paint < 3"],
    ui_b_q1: ["Question 1 : les boucles imbriquées", "Question 1: nested loops"],
    ui_b_q2: ["Question 2 : la suite", "Question 2: the sequence"],
    ui_b_d1: ["Défi 1 : les boucles imbriquées", "Challenge 1: nested loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : variables et suites", "Challenge 3: variables and sequences"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["Vers la grande frise", "To the giant timeline"],
    ui_b_tries: ["Essais pour la grande frise", "Tries for the giant timeline"],
    // (noms des planètes de la frise du voyage : pas utilisés ici, gardés tels quels)
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* icônes du musée (16 × 16) */
PIX.musee = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 1l7 4h-14z" fill="#e8dcc0" stroke="#120a2e" stroke-width="1"/><rect x="1" y="5" width="14" height="2" fill="#d8c8a0" stroke="#120a2e" stroke-width="1"/><rect x="2" y="7" width="2" height="6" fill="#f4ecd8" stroke="#120a2e" stroke-width=".8"/><rect x="5.5" y="7" width="2" height="6" fill="#f4ecd8" stroke="#120a2e" stroke-width=".8"/><rect x="8.5" y="7" width="2" height="6" fill="#f4ecd8" stroke="#120a2e" stroke-width=".8"/><rect x="12" y="7" width="2" height="6" fill="#f4ecd8" stroke="#120a2e" stroke-width=".8"/><rect x="1" y="13" width="14" height="2" fill="#d8c8a0" stroke="#120a2e" stroke-width="1"/></svg>`;
PIX.caisse = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="3" width="12" height="11" fill="#c8873a" stroke="#120a2e" stroke-width="1.2"/><path d="M3 4l10 9M13 4l-10 9" stroke="#7a4a1a" stroke-width="1.2"/><rect x="2" y="3" width="12" height="2" fill="#e0a858" stroke="#120a2e" stroke-width="1"/><rect x="6" y="7" width="4" height="3" fill="#ff5a4a" stroke="#120a2e" stroke-width=".6"/></svg>`;
PIX.chariot = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 2v10h10" fill="none" stroke="#120a2e" stroke-width="2"/><rect x="5" y="5" width="7" height="6" fill="#c8873a" stroke="#120a2e" stroke-width="1"/><circle cx="5" cy="13.5" r="1.6" fill="#5a5470" stroke="#120a2e" stroke-width=".8"/><circle cx="11" cy="13.5" r="1.6" fill="#5a5470" stroke="#120a2e" stroke-width=".8"/></svg>`;
PIX.pot = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 4h8" stroke="#120a2e" stroke-width="1"/><path d="M5 4c0-3 6-3 6 0" fill="none" stroke="#5a5470" stroke-width="1"/><rect x="3" y="5" width="10" height="9" fill="#b8b0d8" stroke="#120a2e" stroke-width="1.2"/><rect x="3" y="5" width="10" height="3" fill="#4aa8ff"/><rect x="6" y="8" width="2" height="3" fill="#4aa8ff"/><rect x="3" y="5" width="10" height="9" fill="none" stroke="#120a2e" stroke-width="1.2"/></svg>`;
PIX.pinceau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M13 1l2 2-7 7-2-2z" fill="#c8873a" stroke="#120a2e" stroke-width="1"/><rect x="5" y="8" width="3" height="3" fill="#b8b0d8" stroke="#120a2e" stroke-width=".8" transform="rotate(45 6.5 9.5)"/><path d="M5 10l-3 4 1 1 4-3z" fill="#ff5a4a" stroke="#120a2e" stroke-width="1"/></svg>`;
PIX.tableau = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="1" y="3" width="14" height="11" fill="#e0a838" stroke="#120a2e" stroke-width="1.2"/><rect x="3" y="5" width="10" height="7" fill="#7fc8ff"/><path d="M3 12l3-3 2 2 2-3 3 4z" fill="#5fd35a"/><rect x="10" y="6" width="2" height="2" fill="#ffd23f"/></svg>`;
PIX.frise = `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect x="0.5" y="4" width="15" height="8" fill="#e8dcc0" stroke="#120a2e" stroke-width="1"/><rect x="1.5" y="5" width="3" height="6" fill="#4aa8ff"/><rect x="5" y="5" width="3" height="6" fill="#f4ecd8"/><rect x="8.5" y="5" width="3" height="6" fill="#ff5a4a"/><rect x="12" y="5" width="2.5" height="6" fill="#ffd23f"/></svg>`;
/* la frise du radar : 4 panneaux, un par défi */
function friseSvg(done){
  const pan = (x, y, c, an) => `<rect x="${x}" y="${y}" width="62" height="78" fill="${c}" stroke="#120a2e" stroke-width="3"/><text x="${x+31}" y="${y+44}" font-family="Press Start 2P, monospace" font-size="9" fill="#120a2e" text-anchor="middle">${an}</text>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <rect x="8" y="16" width="150" height="196" fill="#e8dcc0" stroke="#120a2e" stroke-width="3"/>
    ${pan(16, 26, C(0), '1789')}${pan(88, 26, C(1), '1792')}${pan(16, 122, C(2), '1804')}${pan(88, 122, C(3), '1870')}`);
}
/* décor de jour, au sol */
const jour = put => put(`<div style="position:absolute;inset:0;background:linear-gradient(#6ec3ff,#c8ecff)"></div>`);
const pixActor = (k, st, cls='') => `<div class="actor ${cls}" style="${st}">${PIX[k]}</div>`;
const bandeFrise = (cls, q) => `<div class="actor ${cls}" style="left:24%;top:12%;width:70%;display:flex;border:4px solid #120a2e;background:#e8dcc0;box-shadow:4px 4px 0 #120a2e">
  ${[['1789','#4aa8ff'],['1792','#f4ecd8'],['1804','#ff5a4a'],['1870','#ffd23f']].map(([a, c]) => `<div style="flex:1;background:${c};border-right:3px solid #120a2e;padding:4% 0;text-align:center;font-family:var(--f-pixel);font-size:clamp(8px,1.4vw,15px);color:#120a2e">${q ? '?' : a}</div>`).join('')}</div>`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'caisse', laneStart:'musee', laneGoal:'tableau', laser:'chariot', station:'pot', goal1:'pinceau', goal3:'tableau'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait, ground}) => [
      async my => {
        clear('sky');
        put(`<img class="actor" src="${A.terre}" alt="La Terre" style="left:60%;top:8%;width:24%">`);
        put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:14%;width:13%">`);
        const r = put(`<img class="actor" src="${A.fusee}" alt="La fusée" style="left:40%;top:4%;width:5%;transform:rotate(180deg)">`);
        await wait(100, my); r.style.top = '40%'; beep(400,120);
        await talk('s1_a', my);
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a'));
        put(pixActor('musee', 'left:52%;top:20%;width:34%', 'pop'));
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:10%;top:22%;width:13%">`);
        await talk('s1_b', my);
      },
      async my => {
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a'));
        put(bandeFrise('pop', false));
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:22%;width:13%">`);
        await talk('s2_a', my);
        clear('sky lab');
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:4%;top:8%;width:12%">`);
        const box = put(`<div class="screenbox pop" style="left:24%;top:6%;width:66%;align-items:center"><div class="tiny" style="color:var(--cyan)">${UE('ui_i_msg')}</div>
          <div style="width:22%">${PIX.pinceau}</div><img class="shake" src="${A.tete}" alt="Le robot peintre" style="width:14%;filter:hue-rotate(160deg)"></div>`);
        beep(900,80); setTimeout(() => beep(700,120), 150);
        await talk('s2_b', my);
      },
      async my => {
        clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a'));
        put(bandeFrise('', true));
        const p = put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:22%;width:13%">`);
        put(`<img class="actor" src="${A.tete}" alt="Le robot peintre" style="left:46%;top:56%;width:8%;filter:hue-rotate(160deg)">`);
        await talk('s3_a', my);
        p.classList.add('bob'); beep(700, 80);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear, ground}) => { clear(''); jour(put); put(ground('#3a9a4a', '#7ad86a')); put(bandeFrise('', false)); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:22%;width:13%">`); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:2, hints:['q1_ha', 'q1_hb', null], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'rep', n:2, body:[{t:'rep', n:2, body:[{t:'mv', d:'R'}]}, {t:'rep', n:2, body:[{t:'mv', d:'U'}]}]}])); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:() => miniBoard(5, 5, {start:[0,4], path:['R','R','U','U'], who:A.tete, grass:true})},
        {id:'q1_ob', pic:() => miniBoard(5, 5, {start:[0,4], path:['R','R','R','R','U','U','U','U'], who:A.tete, grass:true})},
        {id:'q1_oc', pic:() => miniBoard(5, 5, {start:[0,4], path:['R','R','U','U','R','R','U','U'], who:A.tete, grass:true})}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:1, hints:['q2_ha', null, 'q2_hc'], good:'q2_good',
      before:() => h(`<div style="font-family:var(--f-pixel);font-size:clamp(14px,2.4vw,26px);color:var(--yellow);text-align:center;padding:10px;background:var(--ink);border:4px solid #4630b4">7 · 15 · 31 · 63 · ?</div>`),
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">95</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">127</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">71</span>`}]},
  ],
  hub: {svg: friseSvg},
  d1: {
    A: {W:10, H:3, start:[0,2], goal:[9,2], long:['R','R','U','R','D','R','R','U','R','D','R','R','U','R','D'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'R'}]}, {t:'mv', d:'U'}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'R'}]}, {t:'mv', d:'D'}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4]}},
    B: {W:10, H:4, start:[0,0], goal:[9,3], walls:['3,0','6,1','9,2','1,1','4,2','7,3'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'rep', nSlot:'m', body:[{t:'slot', slot:'b1', type:'dir'}]}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}]}],
        types:{m:'num', b1:'dir', b2:'dir', b3:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5]}},
  },
  d2: {
    lanes: [{len:8, goal:7, asts:[2,3,5], ms:240, goalImg:'tableau'}, {len:8, goal:7, asts:[1,4,6], ms:240, goalImg:'tableau'}, {len:8, goal:7, asts:[3,5,6], ms:240, goalImg:'tableau'}],
    tpl: [{t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','etoile'], act:['av','laser','nop'], num:[8,9,10,11,12]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'rien', then:[{t:'av'}], els:[{t:'laser'}]}], scene:{len:3, asts:[1]}, opts:[{id:'o_laser', pic:'laser'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:0, hints:[null, 'd2b_h1b', 'd2b_h1c'], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:4, opts:[{id:'o_station', pic:'station'},{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'}], correct:1, hints:['d2b_h2a', null, 'd2b_h2c'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:4, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:5, asts:[1,2]}, opts:[{id:'o_n1', n:1},{id:'o_n2', n:2},{id:'o_n3', n:3}], correct:1, hints:['d2b_h3', null, 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 20,
    qs: [
      {prog:[{t:'set', n:3}, {t:'rep', n:4, body:[{t:'add', n:4}]}], ans:19},
      {prog:[{t:'set', n:30}, {t:'rep', n:4, body:[{t:'add', n:-7}]}], ans:2},
      {prog:[{t:'set', n:1}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:2}]}, {t:'add', n:1}]}], ans:15},
    ],
    B: {W:9, H:5, start:[0,0], goal:[8,4], stations:[[4,1],[6,4]], rocks:[[2,1],[5,2],[7,3],[3,3],[6,0]], fuel:6, maxp:20, startImg:'musee'},
  },
  d4: [
    {say:'d4_b1', W:{len:9, goal:8, asts:[3,6], goalImg:'tableau'}, prog:[{t:'set', n:6}, {t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[0],
      fixes:[{patch:{n:8}}, {patch:{n:5}}, {patch:{n:7}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:9, goal:8, asts:[2,5], goalImg:'tableau'}, prog:[{t:'rep', n:2, body:[{t:'rep', n:4, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}]}], path:[0,'body',0],
      fixes:[{patch:{n:5}}, {patch:{n:6}}, {patch:{n:3}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:9, goal:8, asts:[4,7], goalImg:'tableau'}, prog:[{t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'av'}], els:[{t:'laser'}]}]}], path:[0,'body',0],
      fixes:[{patch:{c:'rien'}}, {patch:{c:'etoile'}}, {patch:{c:'low'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[10,6], goal:[0,0], fuel:14, maxLines:5, maxBody:3, stations:[[5,3]], startImg:'musee', goalImg:'frise',
    asts:['9,6','7,5','10,3','7,1','6,5','4,4','2,2','1,4','0,3','8,1','3,5','1,2','6,0']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
