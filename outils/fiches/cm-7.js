/* KeyQuest 7 CM1 · Le marché médiéval
   Programme : Variables — une variable pour l'argent du marchand (augmenter et diminuer une variable).
   Fil de l'histoire CM1 (KQ 4 à 8) : le voyage au Moyen Âge continue. Au grand marché, Berthe la marchande de pommes
   ne sait plus combien de pièces il lui reste : le Professeur lui apprend la variable « pièces ».
   La variable monte quand on vend (ajouter 5, ajouter 10) et descend quand on paie (ajouter -1, ajouter -5).
   Liens : maths (multiples de 2, 5 et 10), anglais (How much is it?), monde (se nourrir hier et aujourd'hui). */
({
  niveau: 'cm', n: 7, moteur: 'cm',
  titre: "Le marché médiéval",
  carte: {
    resume: ["Au grand marché du Moyen Âge, Berthe vend ses pommes, paie le péage… et ne sait plus combien de pièces il lui reste ! Aide-la avec une variable « pièces » : on l'augmente quand elle vend, on la diminue quand elle paie.",
             "At the big market in the Middle Ages, Bertha sells her apples, pays the toll… and no longer knows how many coins she has left! Help her with a “coins” variable: it goes up when she sells, and down when she pays."],
    objectif: "Augmenter et diminuer une variable (ajouter un nombre positif ou négatif) pour suivre l'argent d'une marchande, et réinvestir boucles, conditions et débogage.",
    notions: ["Variable : une boîte avec un nom (pièces) et une valeur qui change", "Augmenter une variable : ajouter un nombre positif", "Diminuer une variable : ajouter un nombre négatif", "Une boucle qui répète une addition (compter de 5 en 5, de 10 en 10)", "Condition sur une variable : si pièces < 3", "Se nourrir au Moyen Âge : le marché"],
    competences: ["Suivre la valeur d'une variable ligne par ligne", "Augmenter et diminuer une variable dans un programme", "Gérer une réserve de pièces sur un trajet", "Choisir une condition qui marche dans plusieurs situations", "Remplacer un programme trop long par des boucles", "Trouver et corriger la ligne qui a un bug"],
  },
  textes: {
    // L'histoire
    s1_a: ["Bonjour les Kompagnons ! Aujourd'hui, la machine à voyager dans le temps nous emmène au grand marché du Moyen Âge. Écoute : les marchands crient, les poules caquettent !",
           "Hello, Kompanions! Today, the time machine is taking us to the big market in the Middle Ages. Listen: the merchants are shouting, the hens are clucking!"],
    s1_b: ["On vend du pain, des pommes, du fromage, des épices venues de très loin… Et on paie avec des pièces.",
           "They're selling bread, apples, cheese, spices from far away… And people pay with coins."],
    s2_a: ["« Bonjour, voyageur ! Je suis Berthe, marchande de pommes. Je vends, j'achète, je paie le péage… et je ne sais plus combien de pièces il me reste ! »",
           "“Hello, traveller! I'm Bertha, the apple seller. I sell, I buy, I pay the toll… and I don't know how many coins I have left any more!”"],
    s2_b: ["« Et en plus, les oies du fermier se promènent partout dans les allées du marché ! »",
           "“And on top of that, the farmer's geese are wandering all over the market lanes!”"],
    s3_a: ["Il te faut une variable, Berthe ! Une boîte qui s'appelle pièces. Quand tu vends, on ajoute. Quand tu paies, on ajoute un nombre négatif : ça enlève.",
           "You need a variable, Bertha! A box called coins. When you sell, we add. When you pay, we add a negative number: that takes away."],
    s3_b: ["Kompagnon, aidons Berthe à tenir ses comptes. Quatre défis, et elle ne perdra plus jamais une seule pièce !",
           "Kompanion, let's help Bertha keep her accounts. Four challenges, and she'll never lose a single coin again!",
           "L'histoire (dessin animé)", "Scène 3 · la variable pièces"],
    // Les devinettes
    q1_q: ["Première question de Berthe. Elle a dix pièces, elle vend trois paniers à cinq pièces, puis elle paie le péage. Combien de pièces a-t-elle à la fin ?",
           "Bertha's first question. She has ten coins, she sells three baskets at five coins each, then she pays the toll. How many coins does she have at the end?"],
    q1_oa: ["Vingt-cinq ?", "Twenty-five?"],
    q1_ob: ["Quinze ?", "Fifteen?"],
    q1_oc: ["Cinq ?", "Five?"],
    q1_ha: ["N'oublie pas la dernière ligne : ajouter moins dix, ça enlève dix.", "Don't forget the last line: adding minus ten takes ten away."],
    q1_hc: ["La boucle ajoute cinq trois fois, pas une seule fois !", "The loop adds five three times, not just once!"],
    q1_good: ["Bravo ! Dix, quinze, vingt, vingt-cinq. Puis moins dix : quinze pièces !",
              "Well done! Ten, fifteen, twenty, twenty-five. Then minus ten: fifteen coins!"],
    q2_q: ["Deuxième question de Berthe : que vaut pièces à la fin de ce programme ?",
           "Bertha's second question: what is coins at the end of this program?"],
    q2_oa: ["Vingt-deux ?", "Twenty-two?"],
    q2_ob: ["Zéro ?", "Zero?"],
    q2_oc: ["Douze ?", "Twelve?"],
    q2_hb: ["Deux, est-ce plus petit que trois ? Alors Berthe fait le alors, pas le sinon.", "Is two smaller than three? Then Bertha does the then, not the else."],
    q2_hc: ["Dans le alors, la boucle ajoute dix, deux fois !", "In the then, the loop adds ten, twice!"],
    q2_good: ["Exactement ! Deux est plus petit que trois : Berthe vend deux sacs de pommes à dix pièces. Deux plus vingt, vingt-deux !",
              "Exactly! Two is smaller than three: Bertha sells two sacks of apples at ten coins. Two plus twenty is twenty-two!"],
    def_1: ["Avant d'aider Berthe, révisons nos trois outils.", "Before we help Bertha, let's revise our three tools."],
    def_2: ["La boucle répète des instructions : ajouter cinq, trois fois, c'est compter de cinq en cinq.", "The loop repeats instructions: adding five, three times, is counting in fives."],
    def_3: ["La condition fait choisir : si c'est vrai, alors ceci, sinon cela.", "The condition makes a choice: if it's true, then this, else that."],
    def_4: ["La variable pièces monte quand on vend, et descend quand on paie. Allez, Kompagnon : au marché !", "The coins variable goes up when you sell, and down when you pay. Come on, Kompanion: to the market!"],
    def_mot: ["Le mot du jour, c'est compteur. Répète avec moi : un compteur, ça monte et ça descend !", "The word of the day is counter. Say it with me: a counter goes up and down!", "La devinette et les 3 outils", "Mot du jour · répète avec moi"],
    ui_algo_w_h: ["LE MOT DU JOUR", "WORD OF THE DAY", "Écran · la devinette", "Titre mot du jour"],
    ui_algo_w: ["COMPTEUR", "COUNTER", "Écran · la devinette", "Le mot du jour"],
    ui_algo_w_d: ["Un **compteur** est une variable qui **monte** et qui **descend**, comme les pièces de Berthe.", "A **counter** is a variable that goes **up** and **down**, like Bertha's coins.", "Écran · la devinette", "Mot du jour · définition"],
    // L'écran des défis
    hub_0: ["Quatre défis pour remplir les quatre bourses de Berthe. Appuie sur le bouton vert pour le premier !", "Four challenges to fill Bertha's four purses. Press the green button for the first one!"],
    hub_1: ["La première bourse est pleine ! Au tour des conditions.", "The first purse is full! Now for conditions."],
    hub_2: ["Deux bourses ! Au tour des variables.", "Two purses! Now for variables."],
    hub_3: ["Trois bourses ! Dernier défi : la chasse aux bugs.", "Three purses! Last challenge: the bug hunt."],
    hub_done: ["Les quatre bourses sont pleines ! Appuie sur le bouton pour traverser le marché jusqu'à l'étal de Berthe.", "All four purses are full! Press the button to cross the market to Bertha's stall."],
    ok_1: ["Bravo ! La bourse des boucles est pleine.", "Well done! The loops purse is full."],
    ok_2: ["Bravo ! La bourse des conditions est pleine.", "Well done! The conditions purse is full."],
    ok_3: ["Bravo ! La bourse des variables est pleine.", "Well done! The variables purse is full."],
    ok_4: ["Bravo ! La dernière bourse est pleine : Berthe est ravie !", "Well done! The last purse is full: Bertha is delighted!"],
    // Défi 1
    d1_intro: ["Défi des boucles ! Berthe apporte ses paniers en zigzag dans les allées. Son programme fait quinze déplacements. Beaucoup trop long !", "The loops challenge! Bertha carries her baskets in a zigzag through the lanes. Her program makes fifteen moves. Far too long!"],
    d1_ruleA: ["Trouve le morceau qui se répète. Dans la grande boucle, il y a une petite boucle descendre, une flèche droite, une petite boucle monter, et encore une flèche droite. Remplis les trois nombres.", "Find the chunk that repeats. Inside the big loop, there's a little down loop, a right arrow, a little up loop, and another right arrow. Fill in the three numbers."],
    d1_badA: ["Raté ! Regarde un seul morceau du programme trop long : combien de fois descendre ? Combien de fois monter ?", "Oops! Look at just one chunk of the long program: how many times down? How many times up?"],
    d1_goodA: ["Pile poil ! Descendre deux fois, monter une fois : chaque morceau fait une marche. Trois morceaux, quinze flèches !", "Spot on! Down twice, up once: each chunk makes one step. Three chunks, fifteen arrows!"],
    d1_introB: ["Deuxième partie : un troupeau d'oies bloque les allées. Il faut passer par le haut, encore et encore.", "Part two: a flock of geese is blocking the lanes. You have to go over the top, again and again."],
    d1_ruleB: ["Choisis les six flèches d'un passage au-dessus des oies, puis le nombre de passages.", "Choose the six arrows of one pass over the geese, then the number of passes."],
    d1_badB: ["Raté ! Regarde une seule rangée d'oies : de combien de cases faut-il monter pour passer au-dessus ?", "Oops! Look at just one row of geese: how many squares do you need to go up to get over them?"],
    d1_wall: ["Coin coin ! Berthe a bousculé une oie. Change les flèches de ta boucle.", "Honk honk! Bertha bumped into a goose. Change the arrows in your loop."],
    d1_goodB: ["Génial ! Six flèches répétées quatre fois : vingt-quatre déplacements en une seule boucle !", "Brilliant! Six arrows repeated four times: twenty-four moves in a single loop!"],
    // Défi 2
    d2_intro: ["Défi des conditions ! Les oies traînent dans les allées. Quand une oie est devant, il faut la chasser. Et chaque pas coûte une pièce de péage !", "The conditions challenge! The geese are hanging about in the lanes. When there's a goose in front, you have to shoo it away. And each step costs one coin of toll!"],
    d2_rule: ["Berthe part avec neuf pièces. Complète la condition, et le nombre de tours. Le programme est testé dans les trois allées !", "Bertha starts with nine coins. Complete the condition, and the number of turns. The program is tested in all three lanes!"],
    d2_empty: ["Il manque encore un bloc dans ta condition !", "There's still a block missing in your condition!"],
    d2_boom: ["Coin coin ! Berthe a foncé dans une oie. Quand une oie est devant, que doit-elle faire ?", "Honk honk! Bertha walked straight into a goose. When there's a goose in front, what should she do?"],
    d2_stuck: ["Berthe ne s'est pas arrêtée sur son étal dans une des allées. Vérifie ta condition, et compte bien les tours : chaque case et chaque oie chassée comptent pour un tour.", "In one of the lanes, Bertha didn't stop on her stall. Check your condition, and count the turns carefully: each square and each goose shooed away counts as one turn."],
    d2_goodA: ["Pile poil ! Neuf cases plus trois oies : il fallait douze tours. Et les neuf pièces ont suffi pour le péage !", "Spot on! Nine squares plus three geese: it needed twelve turns. And the nine coins were just enough for the toll!"],
    d2_introB: ["Maintenant, c'est toi Berthe ! Elle te pose trois questions.", "Now you're Bertha! She asks you three questions."],
    d2b_q1: ["Berthe n'a plus que deux pièces. Que fait-elle ?", "Bertha only has two coins left. What does she do?"],
    d2b_q2: ["Il y a deux oies dans l'allée. Combien de fois Berthe chasse-t-elle une oie ?", "There are two geese in the lane. How many times does Bertha shoo away a goose?"],
    d2b_q3: ["Berthe a sept pièces. Après ce programme, que vaut pièces ?", "Bertha has seven coins. After this program, what is coins?"],
    d2b_h1a: ["Deux, est-ce plus petit que trois ? Alors la condition est vraie : elle fait le alors.", "Is two smaller than three? Then the condition is true: she does the then."],
    d2b_h1c: ["Il y a un alors et un sinon : Berthe fait toujours l'un des deux !", "There's a then and an else: Bertha always does one of the two!"],
    d2b_h2a: ["Tour un : elle chasse la première oie. Tour deux : rien devant, elle avance. Tour trois : qu'y a-t-il devant ?", "Turn one: she shoos away the first goose. Turn two: nothing in front, she moves forward. Turn three: what's in front?"],
    d2b_h3: ["La boucle enlève deux, trois fois. Puis la dernière ligne ajoute cinq.", "The loop takes away two, three times. Then the last line adds five."],
    d2b_h3b: ["Ajouter moins deux, ça enlève deux, ça n'ajoute pas !", "Adding minus two takes two away, it doesn't add!", "Défi 2 · Le capteur (conditions)", "Question 3 · si dix-huit"],
    d2b_g1: ["Oui ! Deux est plus petit que trois : il est temps de vendre des pommes pour gagner des pièces.", "Yes! Two is smaller than three: it's time to sell some apples to earn coins."],
    d2b_g2: ["Bravo ! Une seule fois : au tour trois, la deuxième oie est encore loin.", "Well done! Just once: on turn three, the second goose is still far away."],
    d2b_g3: ["Exactement ! Sept moins six, un. Un plus cinq, six pièces !", "Exactly! Seven minus six is one. One plus five is six coins!"],
    o_n3: ["Trois fois", "Three times"],
    o_v6: ["Six", "Six"],
    o_v18: ["Dix-huit", "Eighteen"],
    o_v1: ["Un", "One"],
    // Défi 3
    d3_intro: ["Défi des variables ! Voici les comptes de Berthe. Suis la boîte pièces ligne par ligne.", "The variables challenge! Here are Bertha's accounts. Follow the coins box line by line."],
    d3_rule: ["Ajouter un nombre positif, c'est vendre : pièces augmente. Ajouter un nombre négatif, c'est payer : pièces diminue. Que vaut pièces à la fin ?", "Adding a positive number is selling: coins goes up. Adding a negative number is paying: coins goes down. What is coins at the end?"],
    d3_q2: ["Deuxième compte de Berthe : que vaut pièces à la fin ?", "Bertha's second account: what is coins at the end?"],
    d3_q3: ["Dernier compte, avec une boucle dans une boucle. Que vaut pièces à la fin ?", "Last account, with a loop inside a loop. What is coins at the end?"],
    d3_introB: ["Maintenant, traverse le marché jusqu'à l'étal. Berthe a cinq pièces, et chaque case coûte une pièce de péage.", "Now, cross the market to the stall. Bertha has five coins, and each square costs one coin of toll."],
    d3_ruleB: ["Sur chaque sac, Berthe vend des pommes : plus cinq pièces. Des oies bloquent certaines cases. Trouve le bon chemin, puis pars.", "On each sack, Bertha sells apples: plus five coins. Geese block some squares. Find the right path, then go."],
    d3_panne: ["Plus une pièce ! La variable pièces est tombée à zéro. Il faut passer par les deux sacs pour vendre des pommes.", "Not a single coin left! The coins variable dropped to zero. You need to go past both sacks to sell apples."],
    d3_out: ["Oups ! Berthe est sortie du marché. Change tes flèches.", "Oops! Bertha walked out of the market. Change your arrows."],
    d3_ast: ["Coin coin ! Une oie bloque le chemin. Contourne-la !", "Honk honk! A goose is blocking the way. Go around it!"],
    d3_miss: ["Berthe ne s'est pas arrêtée sur son étal. Corrige ton programme.", "Bertha didn't stop on her stall. Fix your program."],
    d3_goodB: ["Pile poil ! Tu as géré la variable pièces comme une vraie marchande.", "Spot on! You managed the coins variable like a real merchant."],
    // Défi 4
    d4_intro: ["Dernier défi : trois comptes de Berthe ont un bug. Lance chaque programme, puis touche la ligne qui a le bug.", "Last challenge: three of Bertha's accounts have a bug. Run each program, then tap the line with the bug."],
    d4_b1: ["Programme numéro un : Berthe a trois pièces, elle vend un panier à cinq pièces, puis elle paie le péage à chaque case. Appuie sur Lancer.", "Program number one: Bertha has three coins, she sells a basket for five coins, then she pays the toll on every square. Press Run."],
    d4_b2: ["Programme numéro deux : Berthe doit arriver pile sur son étal en chassant les oies. Appuie sur Lancer.", "Program number two: Bertha must stop right on her stall, shooing the geese away. Press Run."],
    d4_b3: ["Programme numéro trois : Berthe doit chasser les oies au bon moment, et payer chaque pas. Appuie sur Lancer.", "Program number three: Bertha must shoo the geese away at the right moment, and pay for each step. Press Run."],
    d4_short: ["Berthe s'est arrêtée avant son étal. Quelle ligne a le bug ? Touche-la.", "Bertha stopped before her stall. Which line has the bug? Tap it."],
    d4_far: ["Berthe a dépassé son étal, elle est sortie du marché !", "Bertha went past her stall, she's out of the market!"],
    d4_boom: ["Coin coin ! Berthe a foncé dans une oie. Quelle ligne a le bug ? Touche-la.", "Honk honk! Bertha walked straight into a goose. Which line has the bug? Tap it."],
    d4_stuck: ["Berthe chasse des oies qui n'existent pas, et elle n'avance jamais !", "Bertha is shooing away geese that aren't there, and she never moves forward!"],
    d4_panne: ["Plus une pièce ! La variable pièces est tombée à zéro avant l'étal. Quelle ligne a le bug ? Touche-la.", "Not a single coin left! The coins variable dropped to zero before the stall. Which line has the bug? Tap it."],
    d4_ok1: ["Pile poil ! Vendre, c'est ajouter cinq, pas moins cinq. Trois plus cinq, huit pièces : juste assez pour huit cases !", "Spot on! Selling is adding five, not minus five. Three plus five is eight coins: just enough for eight squares!"],
    d4_ok2: ["Bravo ! Neuf cases plus trois oies : douze tours de boucle.", "Well done! Nine squares plus three geese: twelve turns of the loop."],
    d4_ok3: ["Génial ! La condition regarde s'il y a une oie devant, pas combien il reste de pièces !", "Brilliant! The condition checks whether there's a goose in front, not how many coins are left!"],
    // La traversée du marché
    t_1: ["Les quatre bourses sont pleines ! Dernière mission : traverser tout le marché jusqu'à l'étal de Berthe.", "All four purses are full! Last mission: cross the whole market to Bertha's stall."],
    t_2: ["Regarde dans la longue-vue pour voir les oies cachées entre les étals !", "Look through the spyglass to see the geese hiding between the stalls!"],
    t_radar: ["Je regarde bien… à gauche… à droite… voilà !", "I'm looking carefully… left… right… there!"],
    t_code: ["Voilà les oies ! Écris le programme jusqu'à l'étal. Cinq lignes maximum, et onze pièces pour le péage : passe par le sac pour vendre des pommes !", "There are the geese! Write the program to the stall. Five lines maximum, and eleven coins for the toll: go past the sack to sell some apples!"],
    t_full: ["Cinq lignes, c'est le maximum ! Utilise des boucles pour écrire plus court.", "Five lines is the maximum! Use loops to write it shorter."],
    t_out: ["Oups ! Berthe est sortie du marché. Corrige ton programme.", "Oops! Bertha walked out of the market. Fix your program."],
    t_ast: ["Coin coin ! Une oie est juste devant : Berthe s'arrête net. Change ton programme pour la contourner !", "Honk honk! There's a goose right in front: Bertha stops dead. Change your program to go around it!"],
    t_panne: ["Plus une pièce ! La variable pièces est tombée à zéro. As-tu pensé au sac de pommes ?", "Not a single coin left! The coins variable dropped to zero. Did you remember the sack of apples?"],
    t_miss: ["Berthe s'est arrêtée, mais pas sur son étal. Corrige ton programme.", "Bertha stopped, but not on her stall. Fix your program."],
    t_win: ["Pile poil ! Berthe est arrivée à son étal, avec ses pièces bien comptées !", "Spot on! Bertha has reached her stall, with her coins all counted!"],
    t_final: ["Écoute, Kompagnon : Berthe chante de joie ! Grâce à toi, elle sait toujours combien de pièces il lui reste. Elle t'offre la plus belle pomme du marché. Merci, merci, merci !",
              "Listen, Kompanion: Bertha is singing with joy! Thanks to you, she always knows how many coins she has left. She's giving you the best apple in the market. Thank you, thank you, thank you!"],
    end_p: ["Bravo, Kompagnon ! Tu as tenu les comptes du marché médiéval !", "Well done, Kompanion! You kept the accounts of the medieval market!"],
    // Écran
    ui_title: ["Le marché\nmédiéval", "The medieval\nmarket"],
    ui_i_prog: ["LES COMPTES DE BERTHE", "BERTHA'S ACCOUNTS"],
    ui_i_msg: ["MESSAGE DE BERTHE", "MESSAGE FROM BERTHA"],
    ui_q_h1: ["QUESTION DE BERTHE (1/2)", "BERTHA'S QUESTION (1/2)"],
    ui_q_h2: ["QUESTION DE BERTHE (2/2)", "BERTHA'S QUESTION (2/2)"],
    ui_tools_h: ["LES OUTILS DE LA MARCHANDE", "THE MERCHANT'S TOOLS"],
    ui_t1_d: ["**Répéter** une addition : compter de **5 en 5**, de **10 en 10**.", "**Repeat** an addition: count in **fives**, in **tens**."],
    ui_t3_d: ["Une **boîte avec un nom** : elle **monte** quand on vend, elle **descend** quand on paie.", "A **box with a name**: it goes **up** when you sell, **down** when you pay."],
    ui_tools_btn: ["Aider Berthe", "Help Bertha"],
    ui_hub_h: ["LES BOURSES DE BERTHE", "BERTHA'S PURSES"],
    ui_hub_note: ["Chaque défi réussi remplit une bourse.", "Each challenge you complete fills a purse."],
    ui_lv1: ["Boucles", "Loops"],
    ui_lv2: ["Conditions", "Conditions"],
    ui_lv3: ["Variables", "Variables"],
    ui_lv4: ["Débogage", "Debugging"],
    ui_d1_t: ["Défi 1 · Les boucles", "Challenge 1 · Loops"],
    ui_d1_s: ["Le zigzag des paniers, les oies", "The basket zigzag, the geese"],
    ui_d2_t: ["Défi 2 · Les conditions", "Challenge 2 · Conditions"],
    ui_d2_s: ["Si une oie est devant… et le péage", "If there's a goose in front… and the toll"],
    ui_d3_t: ["Défi 3 · Les variables", "Challenge 3 · Variables"],
    ui_d3_s: ["Vendre, payer : la variable pièces", "Selling, paying: the coins variable"],
    ui_d4_t: ["Défi 4 · Le débogage", "Challenge 4 · Debugging"],
    ui_d4_s: ["Trois comptes faux", "Three wrong accounts"],
    ui_done_btn: ["Traverser le marché", "Cross the market"],
    ui_d1_h: ["DÉFI 1 · LES BOUCLES", "CHALLENGE 1 · LOOPS"],
    ui_d1_long: ["Le programme trop long (15 flèches)", "The program that's too long (15 arrows)"],
    ui_d1_loops: ["Ton programme avec des boucles dans une boucle", "Your program with loops inside a loop"],
    ui_d1_hB: ["DÉFI 1 · LES OIES", "CHALLENGE 1 · THE GEESE"],
    ui_d2_h: ["DÉFI 2 · LES CONDITIONS", "CHALLENGE 2 · CONDITIONS"],
    ui_d2_prog: ["Le programme (testé dans les 3 allées)", "The program (tested in the 3 lanes)"],
    ui_d2_hB: ["DÉFI 2 · C'EST TOI BERTHE", "CHALLENGE 2 · YOU'RE BERTHA"],
    ui_d3_h: ["DÉFI 3 · LES COMPTES", "CHALLENGE 3 · THE ACCOUNTS"],
    ui_d3_q: ["Que vaut pièces à la fin ?", "What is coins at the end?"],
    ui_d3_hB: ["DÉFI 3 · LE CHEMIN DE L'ÉTAL", "CHALLENGE 3 · THE WAY TO THE STALL"],
    ui_d3_rules: ["Les règles du marché", "The market rules"],
    ui_d3_r1: ["à chaque case : ajouter -1 à pièces (le péage)", "on each square: add -1 to coins (the toll)"],
    ui_d3_r2: ["si Berthe est sur un sac de pommes : ajouter 5 à pièces (une fois par sac)", "if Bertha is on a sack of apples: add 5 to coins (once per sack)"],
    ui_d3_r3: ["si pièces = 0 : plus une pièce !", "if coins = 0: not a coin left!"],
    ui_d4_h: ["DÉFI 4 · LE DÉBOGAGE", "CHALLENGE 4 · DEBUGGING"],
    ui_s4_h: ["LA TRAVERSÉE DU MARCHÉ", "ACROSS THE MARKET"],
    ui_s4_radar: ["Regarder dans la longue-vue", "Look through the spyglass"],
    ui_s4_prog: ["Ton programme (5 lignes max)", "Your program (5 lines max)"],
    ui_s4_run: ["Partir", "Go"],
    ui_b_q1: ["Question 1 de Berthe", "Bertha's question 1"],
    ui_b_q2: ["Question 2 de Berthe", "Bertha's question 2"],
    ui_b_d1: ["Défi 1 : les boucles", "Challenge 1: loops"],
    ui_b_d2: ["Défi 2 : les conditions", "Challenge 2: conditions"],
    ui_b_d3: ["Défi 3 : les variables", "Challenge 3: variables"],
    ui_b_d4: ["Défi 4 : le débogage", "Challenge 4: debugging"],
    ui_b_trip: ["La traversée du marché", "Across the market"],
    ui_b_tries: ["Essais pour la traversée", "Tries to cross the market"],
    // Les mots des blocs
    ui_c_var: ["pièces", "coins"],
    ui_c_av: ["avancer", "move forward"],
    ui_c_laser: ["chasser l'oie", "shoo the goose"],
    ui_c_station: ["vendre des pommes", "sell apples"],
    ui_c_ast: ["oie devant", "goose ahead"],
    ui_c_low: ["pièces < 3", "coins < 3"],
    o_laser: ["Chasser l'oie", "Shoo the goose"],
    o_station: ["Vendre des pommes", "Sell apples"],
    ui_pl_ceinture: ["Astéroïdes", "Asteroids"],
    ui_pl_jupiter: ["Jupiter", "Jupiter"],
  },
})
/* @@CODE */
/* ---------- Les icônes du marché (pixel art 16×16) ---------- */
const PX = b => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
PIX.oie = PX(`<path d="M3 9h7l2-2v-4h2v5l-2 3v2h-9l-2-2z" fill="#fff" stroke="#120a2e"/><rect x="12" y="3" width="1" height="1" fill="#120a2e"/><rect x="14" y="4" width="2" height="1.5" fill="#ff9a2a"/><rect x="5" y="13" width="1.5" height="2.5" fill="#ff9a2a"/><rect x="8" y="13" width="1.5" height="2.5" fill="#ff9a2a"/><path d="M4 10h5" stroke="#cfc6ff"/>`);
PIX.balai = PX(`<rect x="7" y="1" width="2" height="9" fill="#a8642c" stroke="#120a2e"/><path d="M4 10h8l2 5h-12z" fill="#ffd23f" stroke="#120a2e"/><path d="M5 11l-1 4M8 11v4M11 11l1 4" stroke="#c4a850"/>`);
PIX.sac = PX(`<path d="M6 2h4l-1 2q5 2 5 7t-6 4t-6-4t5-7z" fill="#d8b070" stroke="#120a2e"/><path d="M6 4h4" stroke="#7a4a24" stroke-width="1.5"/><text x="8" y="12.5" font-size="5" font-family="monospace" text-anchor="middle" fill="#120a2e">+5</text>`);
PIX.etal = PX(`<path d="M1 2h14v4h-14z" fill="#ff5a4a" stroke="#120a2e"/><path d="M3 2v4M7 2v4M11 2v4" stroke="#fff" stroke-width="1.5"/><rect x="2" y="6" width="1.5" height="9" fill="#a8642c"/><rect x="12.5" y="6" width="1.5" height="9" fill="#a8642c"/><rect x="2" y="10" width="12" height="3" fill="#a8642c" stroke="#120a2e"/><rect x="4" y="8" width="2" height="2" fill="#ff5a4a"/><rect x="7" y="8" width="2" height="2" fill="#5fd35a"/><rect x="10" y="8" width="2" height="2" fill="#ff5a4a"/>`);
PIX.piece = PX(`<rect x="3" y="3" width="10" height="10" fill="#ffd23f" stroke="#120a2e"/><rect x="5" y="5" width="6" height="6" fill="#f0b020"/><rect x="7" y="6" width="2" height="4" fill="#120a2e"/>`);
PIX.maison = PX(`<path d="M2 8l6-6 6 6z" fill="#ff5a4a" stroke="#120a2e"/><rect x="3" y="8" width="10" height="7" fill="#fff1b0" stroke="#120a2e"/><rect x="7" y="11" width="2" height="4" fill="#7a4a24"/><rect x="4.5" y="9.5" width="2" height="2" fill="#3a8ad8"/>`);
/* ---------- Le dessin des défis : l'étal de Berthe et ses 4 bourses ---------- */
function etalSvg(done){
  const bourse = (x, y, c) => `<path d="M${x-8} ${y-26}h16l-4 8q18 6 18 24t-22 16t-22-16t18-24z" fill="${c}" stroke="#120a2e" stroke-width="3"/><path d="M${x-10} ${y-18}h20" stroke="#120a2e" stroke-width="3"/>`;
  return partsSvg(done, ['ui_lv1','ui_lv2','ui_lv3','ui_lv4'], C => `
    <path d="M8 14h154v40h-154z" fill="#ff5a4a" stroke="#120a2e" stroke-width="4"/>
    <path d="M30 14v40M62 14v40M94 14v40M126 14v40" stroke="#fff" stroke-width="8"/>
    <rect x="16" y="54" width="10" height="170" fill="#a8642c" stroke="#120a2e" stroke-width="3"/><rect x="144" y="54" width="10" height="170" fill="#a8642c" stroke="#120a2e" stroke-width="3"/>
    ${bourse(56, 112, C(0))}${bourse(114, 112, C(1))}${bourse(56, 186, C(2))}${bourse(114, 186, C(3))}`);
}
/* ---------- Le décor des scènes : le marché ---------- */
const marche = put => {
  put(`<div style="position:absolute;inset:0;background:linear-gradient(#7fd3ff,#d8f4ff)"></div>`);
  put(`<div style="position:absolute;left:0;right:0;top:74%;bottom:0;background:#c8a46a;border-top:5px solid #120a2e"></div>`);
  put(`<div class="actor" style="left:56%;top:30%;width:16%">${PIX.etal}</div>`);
  put(`<div class="actor" style="left:76%;top:30%;width:16%">${PIX.etal}</div>`);
  put(`<div class="actor" style="left:66%;top:62%;width:6%">${PIX.oie}</div>`);
};
const berthe = (st, cls = '') => `<img class="actor ${cls}" src="${A.tete}" alt="Berthe" style="${st};filter:hue-rotate(40deg) saturate(1.6)">`;
const CFG = {
  skin: {sprite:'tete', cell:'grass', obstacle:'oie', laser:'balai', station:'sac', laneStart:'maison', laneGoal:'etal', goal1:'piece', goal3:'etal'},
  intro: {
    subtitles: true,
    scenes: ({put, clear, talk, wait}) => [
      async my => {
        clear('');
        marche(put);
        const p = put(`<img class="actor" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:-12%;top:38%;width:13%">`);
        await wait(100, my); p.style.left = '10%'; beep(500, 100);
        await talk('s1_a', my);
        put(`<div class="actor pop" style="left:34%;top:20%;width:7%">${PIX.piece}</div>`);
        put(`<div class="actor pop" style="left:42%;top:26%;width:6%">${PIX.piece}</div>`);
        await talk('s1_b', my);
      },
      async my => {
        clear('');
        marche(put);
        put(`<img class="actor" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(berthe('left:36%;top:52%;width:9%', 'pop'));
        put(`<div class="sbub big pop" style="left:30%;top:26%">? ? ?</div>`);
        await talk('s2_a', my);
        const o = put(`<div class="actor" style="left:100%;top:62%;width:6%">${PIX.oie}</div>`);
        await wait(100, my); o.style.left = '48%'; beep(900, 60); setTimeout(() => beep(700, 60), 120);
        await talk('s2_b', my);
      },
      async my => {
        clear('');
        marche(put);
        put(`<img class="actor bob" src="${A.profPixel}" alt="" style="left:6%;top:30%;width:13%">`);
        put(berthe('left:40%;top:52%;width:9%'));
        const box = put(`<div class="actor pop" style="left:22%;top:14%;width:20%"></div>`);
        const vb = varBox(10); box.appendChild(vb);
        await talk('s3_a', my);
        vb.set(15); beep(900, 80); await wait(600, my); vb.set(12); beep(400, 80);
        await talk('s3_b', my);
      },
    ],
    final: ({put, clear}) => { clear(''); marche(put); put(`<img class="actor bob" src="${A.profPixel}" alt="Le Professeur Pile Poil" style="left:8%;top:30%;width:13%">`); put(berthe('left:40%;top:52%;width:9%')); },
  },
  quiz: [
    {title:'ui_q_h1', q:'q1_q', key:'q1', correct:1, hints:['q1_ha', null, 'q1_hc'], good:'q1_good', auto:2000,
      before:() => { const e = codeView(ids([{t:'set', n:10}, {t:'rep', n:3, body:[{t:'add', n:5}]}, {t:'add', n:-10}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q1_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">25</span>`},
        {id:'q1_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">15</span>`},
        {id:'q1_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">5</span>`}]},
    {title:'ui_q_h2', q:'q2_q', key:'q2', correct:0, hints:[null, 'q2_hb', 'q2_hc'], good:'q2_good',
      before:() => { const e = codeView(ids([{t:'set', n:2}, {t:'if', c:'low', then:[{t:'rep', n:2, body:[{t:'add', n:10}]}], els:[{t:'add', n:-2}]}]), {numbered:true}); e.style.maxWidth = '420px'; return e; },
      opts:[
        {id:'q2_oa', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">22</span>`},
        {id:'q2_ob', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">0</span>`},
        {id:'q2_oc', pic:`<span style="font-family:var(--f-pixel);font-size:34px;color:var(--yellow)">12</span>`}]},
  ],
  hub: {svg: etalSvg},
  d1: {
    A: {W:7, H:5, start:[0,0], goal:[6,3], long:['D','D','R','U','R','D','D','R','U','R','D','D','R','U','R'],
        tpl:[{t:'rep', nSlot:'a', body:[{t:'rep', nSlot:'b', body:[{t:'mv', d:'D'}]}, {t:'mv', d:'R'}, {t:'rep', nSlot:'c', body:[{t:'mv', d:'U'}]}, {t:'mv', d:'R'}]}],
        types:{b:'num', c:'num', a:'num'}, choices:{num:[1,2,3,4,5,6,7,8,9]}},
    B: {W:9, H:3, start:[0,2], goal:[8,2], walls:['1,1','1,2','3,1','3,2','5,1','5,2','7,1','7,2'],
        tpl:[{t:'rep', nSlot:'n', body:[{t:'slot', slot:'b1', type:'dir'}, {t:'slot', slot:'b2', type:'dir'}, {t:'slot', slot:'b3', type:'dir'}, {t:'slot', slot:'b4', type:'dir'}, {t:'slot', slot:'b5', type:'dir'}, {t:'slot', slot:'b6', type:'dir'}]}],
        types:{b1:'dir', b2:'dir', b3:'dir', b4:'dir', b5:'dir', b6:'dir', n:'num'}, choices:{dir:['U','L','D','R'], num:[1,2,3,4,5,6,7,8,9]}},
  },
  d2: {
    lanes: [{len:10, goal:9, asts:[2,4,6], ms:210}, {len:10, goal:9, asts:[1,5,8], ms:210}, {len:10, goal:9, asts:[3,4,7], ms:210}],
    tpl: [{t:'set', n:9}, {t:'rep', nSlot:'n', body:[{t:'if', cSlot:'c', then:[{t:'slot', slot:'a1', type:'act'}], els:[{t:'slot', slot:'a2', type:'act'}, {t:'add', n:-1}]}]}],
    types: {c:'cond', a1:'act', a2:'act', n:'num'}, choices: {cond:['ast','rien','low'], act:['av','laser','nop'], num:[10,11,12,13,14]},
    items: [
      {q:'d2b_q1', prog:[{t:'if', c:'low', then:[{t:'station'}], els:[{t:'av'}]}], fuel:2, opts:[{id:'o_av', pic:'av'},{id:'o_rien', pic:'rien'},{id:'o_station', pic:'station'}], correct:2, hints:['d2b_h1a', 'd2b_h1c', null], good:'d2b_g1'},
      {q:'d2b_q2', prog:[{t:'rep', n:3, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], scene:{len:5, asts:[1,3]}, opts:[{id:'o_n1', n:1},{id:'o_n2', n:2},{id:'o_n3', n:3}], correct:0, hints:[null, 'd2b_h2a', 'd2b_h2a'], good:'d2b_g2'},
      {q:'d2b_q3', prog:[{t:'rep', n:3, body:[{t:'add', n:-2}]}, {t:'add', n:5}], fuel:7, opts:[{id:'o_v6', n:6},{id:'o_v18', n:18},{id:'o_v1', n:1}], correct:0, hints:[null, 'd2b_h3b', 'd2b_h3'], good:'d2b_g3'},
    ],
  },
  d3: {
    padMax: 27,
    qs: [
      {prog:[{t:'set', n:0}, {t:'rep', n:3, body:[{t:'add', n:10}]}, {t:'add', n:-5}], ans:25},
      {prog:[{t:'set', n:20}, {t:'rep', n:4, body:[{t:'add', n:-2}]}, {t:'rep', n:2, body:[{t:'add', n:5}]}], ans:22},
      {prog:[{t:'set', n:5}, {t:'rep', n:2, body:[{t:'rep', n:3, body:[{t:'add', n:5}]}, {t:'add', n:-10}]}], ans:15},
    ],
    B: {W:10, H:6, start:[9,0], goal:[0,5], stations:[[6,1],[3,4]], rocks:[[8,1],[7,3],[5,2],[4,0],[2,3],[4,5],[1,4]], fuel:5, maxp:20, startImg:'maison'},
  },
  d4: [
    {say:'d4_b1', W:{len:9, goal:8, asts:[2,6]}, prog:[{t:'set', n:3}, {t:'add', n:-5}, {t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[1],
      fixes:[{patch:{n:4}}, {patch:{n:-3}}, {patch:{n:5}}], good:'d4_ok1'},
    {say:'d4_b2', W:{len:10, goal:9, asts:[3,6,8]}, prog:[{t:'rep', n:10, body:[{t:'if', c:'ast', then:[{t:'laser'}], els:[{t:'av'}]}]}], path:[0],
      fixes:[{patch:{n:13}}, {patch:{n:11}}, {patch:{n:12}}], good:'d4_ok2'},
    {say:'d4_b3', W:{len:10, goal:9, asts:[4,7]}, prog:[{t:'set', n:9}, {t:'rep', n:11, body:[{t:'if', c:'low', then:[{t:'laser'}], els:[{t:'av'}, {t:'add', n:-1}]}]}], path:[1,'body',0],
      fixes:[{patch:{c:'rien'}}, {patch:{c:'ast'}}, {patch:{c:'etoile'}}], good:'d4_ok3'},
  ],
  fin: {W:11, H:7, start:[10,6], goal:[0,0], fuel:11, maxLines:5, maxBody:3, stations:[[5,4]], startImg:'maison', goalImg:'etal',
    asts:['10,3','9,4','7,6','5,6','6,2','8,1','4,5','3,0','2,4','0,2','1,3','7,3','10,0','5,1']},
  bilan: [['ui_b_q1',['q1'],2], ['ui_b_q2',['q2'],2], ['ui_b_d1',['d1a','d1b'],5], ['ui_b_d2',['d2a','d2b'],5], ['ui_b_d3',['d3a','d3b'],5], ['ui_b_d4',['d4'],6], ['ui_b_trip',['trip'],5]],
};
