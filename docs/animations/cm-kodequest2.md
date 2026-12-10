# KodeQuest 2 (CM1-CM2) · « Les lunes de Jupiter »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 48 s** (0:44,8 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : L'espace près de **Jupiter** (énorme planète à bandes orange et beige, avec des lunes), puis le labo dans l'espace.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 6 plans)

### Scène 1 · Près de Jupiter (0:00,0 → 0:15,5)
Décor : Espace étoilé, Jupiter en grand à droite.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:09,1 | La fusée arrive par la gauche (« bip ») et s'arrête devant Jupiter. Le Professeur, en médaillon, montre la planète. | **s1_a** · « Bonjour les Kompagnons ! Grâce à vous, ma fusée a traversé la ceinture d'astéroïdes. Regardez : voilà Jupiter, la plus grosse planète du système solaire ! » |
| 2 | 0:09,3 → 0:15,5 | Des lunes tournent autour de Jupiter ; la fusée doit passer entre elles. | **s1_b** · « Jupiter a des dizaines de lunes qui tournent autour d'elle. Il faudra les éviter pour continuer le voyage vers ma planète. » |

### Scène 2 · La tempête magnétique (0:15,8 → 0:27,4)
Décor : Même décor, puis le labo.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:15,8 → 0:20,8 | Bulle « ZZZAP ! » : éclairs violets, Jupiter et l'écran tremblent, la fusée est secouée. | **s2_a** · « Oh non ! Une tempête magnétique de Jupiter ! Ma fusée est secouée dans tous les sens ! » |
| 4 | 0:21,0 → 0:27,4 | Dans le labo : l'écran « PROGRAMME DE LA FUSÉE » montre 8 flèches qui **s'effacent une par une** (en rouge, toutes les 0,7 s), puis « ERREUR » en rose. | **s2_b** · « Saperlipopette ! La tempête a effacé tous les programmes de mon ordinateur de bord. Il ne reste plus rien ! » |

### Scène 3 · Les Savants se moquent (0:27,6 → 0:44,6)
Décor : Le labo, grand écran « MESSAGE DE LA PLANÈTE DES SAVANTS ».

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 5 | 0:27,6 → 0:34,0 | Sur l'écran, 3 savants **rient** et se moquent (4 petits rires). | **s3_a** · « « Ha ha ha ! Le Professeur est perdu près de Jupiter ! Ses petits Terriens ne sauront jamais tout reprogrammer ! » » |
| 6 | 0:34,3 → 0:44,6 | Ils arrêtent de rire. Le Professeur, poing levé, se tourne vers les enfants. On peut montrer les 4 modules : navigation, bouclier, énergie, antivirus. | **s3_b** · « Ah oui ? Kompagnon, on va leur montrer ! Reprogrammons ensemble les quatre modules de l'ordinateur : navigation, bouclier, énergie et antivirus. » |

| Fin | 0:44,8 → 0:47,8 | Le Professeur près de Jupiter, qui se balance en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [9 s] `Deep space, the huge striped planet Jupiter on the right. The white rocket flies in from the left and stops in front of it. The professor, seen through the rocket window, points at Jupiter in awe.`
2. [6 s] `Several moons orbit around Jupiter; the rocket must find its way between them.`
3. [5 s] `A magnetic storm around Jupiter: purple lightning, a red ZZZAP comic bubble, the rocket is shaken in every direction.`
4. [6 s] `Inside the space lab, a screen titled ROCKET PROGRAM shows eight arrow cards; they turn red and vanish one by one, leaving the word ERROR.`
5. [6 s] `On a big screen, three small round scientists with pastel hair laugh and mock the professor.`
6. [10 s] `The scientists stop laughing. The professor raises his fist, then turns to the camera; four glowing module icons appear: navigation, shield, energy, antivirus.`
Fin. [3 s] `The professor near Jupiter, gently swaying, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/cm/seance-2/video/` (ou sur Vimeo), puis écris dans `seances/cm/seance-2/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 0,2 s | 9,1 s |
| s1_b | 9,3 s | 15,5 s |
| s2_a | 15,8 s | 20,8 s |
| s2_b | 21,0 s | 27,4 s |
| s3_a | 27,6 s | 34,0 s |
| s3_b | 34,3 s | 44,6 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
