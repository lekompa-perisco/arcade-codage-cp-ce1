# KodeQuest 1 (CP) · « Le voyage du Professeur Pile Poil »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 1 min 20 s (80 s)** : 77 s d'histoire, puis 3 s sur l'image finale.
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : tu as déjà ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

---

## 1. Bible de style : le rendu de ta vidéo de référence

Le style à reproduire est celui de ta capture (`Enregistrement de l'écran 2026-12-10 à 23.44.30.mov`) : un **dessin animé 3D façon long métrage**, avec un Professeur en **3D « low poly »** (visage et cheveux en facettes, comme du papier plié), une lumière douce et un ciel étoilé.

**Images de référence** (tirées de ta vidéo, dans `docs/animation-kodequest1/references/`) :
- `professeur-low-poly-pied.jpg` : le Professeur en pied, bras ouverts. **C'est l'image à donner à l'outil pour chaque plan**, pour qu'il soit le même partout.
- `professeur-low-poly-gros-plan.jpg` : son visage, pour les gros plans.
- `planete-savants.jpg` : la planète violette avec les 4 savants (scènes 1 et 2).

⚠️ Dans ta vidéo, le Professeur a **deux looks** : en facettes « low poly » sur la planète lilas, et plus lisse, avec une moustache plus touffue, sur la planète violette. Dans une même vidéo, garde **un seul look**. Le look « low poly » est celui du Professeur de L'Arcade (`commun/marque/professeur.webp`) : c'est le bon choix. Si un plan sort avec l'autre look, régénère-le.

**Le Professeur Pile Poil**
- Corps et visage en facettes « low poly », grosse tête, petites jambes.
- Cheveux blancs en pétard, en facettes. Sourcils gris épais. Moustache blanche en triangle.
- Bonnet rouge de marin, grosses lunettes de plongée grises aux verres bleu clair.
- Marinière bleu marine et blanc, blouse blanche, pantalon noir, bottes jaunes.
- Gestes : il ouvre grand les bras, marche en se dandinant, sourit beaucoup.

**Univers**
- Planète des Savants : sol violet avec des rochers, ciel étoilé bleu nuit, planètes colorées. La Terre petite et brillante au loin.
- Lune lilas avec des cratères (comme dans ta vidéo) pour les plans « sur une planète » sans les savants.
- Saturne : sol beige-orangé, immenses anneaux dans le ciel.

**Les savants** : 4 petits personnages ronds, cheveux en touffe pastel (vert, bleu, rose, turquoise), lunettes rondes, grands yeux.

**La fusée** : blanche, hublot bleu, ailerons rouges, en facettes comme le Professeur.

**Prompt de base à coller au début de chaque prompt** (en anglais, les outils vidéo le comprennent mieux) :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, starry deep-blue night sky, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (5 scènes, 12 plans)

### Scène 1 · La planète des Savants (0:00 → 0:14)
Décor : planète violette sous un ciel étoilé. En haut à droite, une toute petite Terre bleue au loin. Quatre petits savants (cheveux vert, bleu, rose, turquoise) sont posés sur le sol.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,1 → 0:07,2 | Le Professeur entre par la gauche en marchant jusqu'au centre (« bip » à son entrée). À 0:01,2 il s'arrête et se balance doucement, content. Il salue. | **s1_a** · « Bonjour les Kompagnons ! Moi, c'est le Professeur Pile Poil. J'habite très, très loin d'ici, sur la planète des Savants. » |
| 2 | 0:07,2 → 0:13,9 | Les 4 savants éclatent de rire, ils sautillent en montrant la Terre du doigt (5 petits rires « hi-hi », un toutes les 0,9 s). Le Professeur croise les bras, vexé. | **s1_b** · « Chez moi, tout le monde se moque des enfants de la Terre. Les savants disent : “Les Terriens ne sont pas malins !” » |

### Scène 2 · Le Professeur n'est pas d'accord (0:14 → 0:28)
Même décor.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:13,9 → 0:23,7 | Gros plan sur le Professeur, l'index levé, les yeux qui brillent. À **0:15,4**, un « ? » apparaît au-dessus de chaque savant : ils ne comprennent pas. Sur « j'ai voyagé dans toutes les étoiles », bulle de souvenir : étoiles filantes et planètes. | **s2_a** · « Mais moi, je ne suis pas d'accord ! J'ai deux mille ans, j'ai voyagé dans toutes les étoiles… et je sais que les enfants de la Terre sont les plus malins et les plus rigolos de l'univers ! » |
| 4 | 0:23,7 → 0:28,3 | Il pointe la Terre au loin, poing levé, décidé. Les savants restent bouche bée. | **s2_b** · « Alors, j'ai décidé d'aller sur la Terre, pour le prouver à tous mes amis ! » |

### Scène 3 · Il programme sa fusée (0:28 → 0:44)
Décor : le labo dans l'espace. Le Professeur à gauche, sa fusée blanche à côté de lui, et un grand écran « PROGRAMME DE LA FUSÉE ».

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 5 | 0:28,3 → 0:35,3 | Il tape sur l'écran. Les cartes apparaissent une par une, avec un « bip » à chaque fois : **0:28,3 GO** (vert) · **0:29,2 ←** · **0:30,1 ↓** · **0:31,0 ←** · **0:31,9 ↓**. Puis il se gratte la tête, pas très sûr. | **s3_a** · « D'abord, je prépare le chemin de ma fusée, direction la Terre. J'espère que je me souviens bien du chemin ! » |
| 6 | 0:35,3 → 0:40,3 | Gros plan sur la fusée : ses lumières clignotent comme un robot qui obéit. | **s3_b** · « Attention : ma fusée est un robot. Elle fait exactement ce que dit son programme ! » |
| 7 | 0:40,3 → 0:44,5 | Il monte dans la fusée. Sur « Trois… deux… un… », le moteur s'allume ; sur « On y go ! », décollage dans un nuage de fumée. | **s3_c** · « Ça y est, je suis prêt ! Trois… deux… un… On y go ! » |

### Scène 4 · Le vol (0:44 → 0:51)
Décor : l'espace vu de haut, comme un plateau de jeu. De droite à gauche et de haut en bas : planète des Savants (en haut à droite), **Saturne**, Jupiter, Mars, et la **Terre** (en bas à gauche). À droite, l'écran du programme (GO ← ↓ ← ↓).

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 8 | 0:44,5 → 0:45,4 | La fusée est sur la planète des Savants. La carte GO s'allume (« bip » grave). | — |
| 9 | 0:45,4 → 0:49,3 | La fusée avance **case par case, 4 bonds**, et la carte correspondante s'allume en jaune à chaque bond : **0:45,4 ← gauche** · **0:46,3 ↓ bas** · **0:47,2 ← gauche** · **0:48,3 ↓ bas**. Elle s'arrête sur **Saturne**. | **s4_c1** « Une ! » · **s4_c2** « Deux ! » · **s4_c3** « Trois ! » · **s4_c4** « Quatre ! » (une réplique par bond) |
| 10 | 0:49,3 → 0:50,9 | Une **carte vide** clignote au bout du programme (il manque des flèches) et un « bzzz » d'erreur retentit. La fusée ne bouge plus. | — |

### Scène 5 · Sur Saturne (0:51 → 1:17)
Décor : Saturne, avec ses grands anneaux dans le ciel. La fusée posée de travers à côté du Professeur.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 11 | 0:50,9 → 1:01,5 | Le Professeur sort de la fusée. Il tremble de surprise, regarde autour de lui et voit les anneaux. Sur « saperlipopette », il se tape le front. | **s5_a** · « Ça y est, je suis arrivé ! Mais… saperlipopette ! Ce n'est pas la Terre, ici. Je ne vois pas les océans… et il y a des anneaux ! Je crois que je suis sur Saturne ! » |
| 12a | 1:01,5 → 1:07,7 | Le chemin qui reste s'affiche, avec un « bip » à chaque étiquette : **1:01,5 ① Jupiter** · **1:02,8 ② Mars** · **1:04,1 ③ Terre**. Il compte sur ses doigts : 1, 2, 3. | **s5_b** · « La Terre est encore loin. Il faut passer par Jupiter, par Mars, et enfin la Terre. Ça fait trois planètes ! » |
| 12b | 1:07,7 → 1:16,9 | Une petite coccinelle (le « bug ») se cache dans le programme. Le Professeur se tourne vers la caméra, mains jointes, et demande de l'aide aux enfants. Zoom lent sur son visage. | **s5_c** · « Il y a un bug quelque part ! Un bug, c'est une petite erreur cachée dans le programme. Kompagnon, peux-tu m'aider à trouver la solution, pour aller sur Terre ? » |
| Fin | 1:17 → 1:20 | Image finale : le Professeur seul sur Saturne, qui se balance doucement en attendant. (Dans la KodeQuest, le bouton « Aider le Professeur » apparaît ici : ne pas le mettre dans la vidéo.) | — |

**Pourquoi la fusée s'arrête sur Saturne** : le programme n'a que 4 flèches (← ↓ ← ↓) alors qu'il en faut plus pour aller jusqu'à la Terre. C'est le « bug » que les enfants vont réparer ensuite : la vidéo doit bien montrer les 4 bonds, un par flèche, puis l'arrêt.

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [7 s] `Wide shot on a purple alien planet under a starry sky, tiny blue Earth far away in the top right corner, four small round scientists with pastel hair standing on the ground. The professor walks in from the left to the center, stops, sways happily and waves hello. Slow push-in.`
2. [7 s] `Medium shot. The four small scientists laugh and bounce, pointing at the distant Earth. The professor crosses his arms, offended.`
3. [10 s] `Close-up of the professor raising his index finger, eyes shining behind his goggles; question marks pop above the scientists' heads; a dreamy thought bubble with shooting stars and planets.`
4. [5 s] `Low-angle shot. The professor points at the distant Earth, fist raised, determined. The scientists watch with open mouths.`
5. [7 s] `Inside a space lab, the professor taps a big screen titled ROCKET PROGRAM; five cards appear one by one: a green GO card, then arrows left, down, left, down. He scratches his head, unsure.`
6. [5 s] `Close-up of a white rocket with a blue porthole and red fins; its lights blink rhythmically like an obedient robot.`
7. [4 s] `The professor climbs into the rocket; countdown three, two, one; the rocket lifts off in a big cloud of smoke.`
8. [1 s] `Top-down view of space laid out like a board game grid: the scientists' planet top right, Saturn, Jupiter, Mars, and Earth bottom left; the rocket sits on the scientists' planet; a green GO card lights up on a side screen.`
9. [4 s] `Same top-down board. The rocket moves in four clear jumps, one grid square each: left, down, left, down, and lands on Saturn; each jump lights the matching arrow card in yellow on the side screen.`
10. [2 s] `Same board. The rocket stays still on Saturn; an empty card blinks red at the end of the program on the side screen.`
11. [11 s] `The rocket lands tilted on Saturn; the professor steps out, trembles with surprise, looks up at enormous rings in the sky, then slaps his forehead.`
12a. [6 s] `Over Saturn's landscape, three numbered labels appear one by one along a dotted path toward Earth: 1 Jupiter, 2 Mars, 3 Earth. The professor counts three on his fingers.`
12b. [9 s] `A tiny cute ladybug hides inside the program screen. The professor turns to the camera, hands clasped, kindly asking the children for help. Slow zoom on his face.`
Fin. [3 s] `The professor alone on Saturn, gently swaying, smiling, waiting.`

---

## 4. Fabrication, étape par étape

1. **Images clés.** Pour chaque plan, génère une image fixe à partir du prompt, en donnant `references/professeur-low-poly-pied.jpg` comme image de référence (et `references/planete-savants.jpg` pour les scènes 1 et 2). Le Professeur reste ainsi le même d'un plan à l'autre.
2. **Animation.** Transforme chaque image en clip vidéo (image → vidéo) de la durée indiquée dans le tableau. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage.** Dans un logiciel de montage (CapCut, iMovie, DaVinci…), place les clips dans l'ordre sur ta piste audio.
   - Cale le début de chaque plan sur le début de sa réplique.
   - Ajoute la musique et les bruitages : décollage, « bip bip », « boing » à chaque bond.
4. **Export.** MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne dans la KodeQuest.**
   - Mets la vidéo dans `seances/cp/seance-1/video/kodequest1.mp4`.
   - Écris dans `seances/cp/seance-1/video.json` : `{"fr": {"url": "video/kodequest1.mp4"}}`.
   - La vidéo remplace alors le dessin animé au début de la KodeQuest. Un lien Vimeo marche aussi.
   - Pour l'anglais, fais la même chose avec les voix `audio/en/` et une clé `"en"`.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 0,1 s | 6,9 s |
| s1_b | 7,2 s | 13,7 s |
| s2_a | 13,9 s | 23,5 s |
| s2_b | 23,7 s | 28,1 s |
| s3_a | 28,3 s | 35,1 s |
| s3_b | 35,3 s | 40,0 s |
| s3_c | 40,3 s | 44,2 s |
| s4_c1 / c2 / c3 / c4 | 45,4 / 46,3 / 47,2 / 48,3 s | 49,0 s |
| s5_a | 50,9 s | 61,2 s |
| s5_b | 61,5 s | 67,5 s |
| s5_c | 67,7 s | 76,9 s |

Ces temps viennent du code de la KodeQuest (une pause de 0,25 s après chaque réplique, 0,9 s entre deux cartes, 1,3 s entre deux planètes) et de la durée réelle de chaque voix.
