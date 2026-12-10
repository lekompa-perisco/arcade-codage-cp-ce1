# KodeQuest 2 (CE1) · « La rose des vents »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 35 s** (0:32,0 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

Dans l'image, le Nord est en haut, le Sud en bas, l'Est à droite et l'**Ouest à gauche** : vérifie bien que la rose des vents générée respecte ça (les outils inversent parfois E et O). En français l'Ouest s'écrit **O**.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : La côte de **Bretagne** : plage de sable, rochers, mer bleue en bas de l'image, et un **phare** rouge et blanc en haut à droite.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 6 plans)

### Scène 1 · Au bord de la mer (0:00,0 → 0:10,1)
Décor : Plage, mer en bas, phare en haut à droite, la fusée sur le sable.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:05,5 | Le Professeur entre par la gauche (« bip »), s'arrête et se balance. Il salue, l'air ravi de voir la mer. | **s1_a** · « Bonjour les Kompagnons ! Me voici au bord de la mer, en Bretagne, à l'ouest de la France. » |
| 2 | 0:05,8 → 0:10,1 | Il montre le phare ; un rayon de lumière tourne et éclaire un petit bateau. | **s1_b** · « Là-bas, c'est un phare. La nuit, sa lumière montre le chemin aux bateaux. » |

### Scène 2 · La boussole cassée (0:10,4 → 0:17,6)
Décor : Mêmes rochers.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:10,4 → 0:17,6 | Bulle « CRAC ! » : sa boussole tombe sur les rochers et se casse en **3 morceaux** qui volent à 3 endroits de la plage. Il tremble, désemparé (« bzzz »). | **s2_a** · « Oh non ! J'ai fait tomber ma boussole sur les rochers. Elle s'est cassée en trois morceaux ! Sans boussole, je ne sais plus où aller. » |

### Scène 3 · Les points cardinaux (0:17,8 → 0:31,7)
Décor : Grande **rose des vents** dans le ciel.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 4 | 0:17,8 → 0:23,0 | Une rose des vents apparaît en haut. **N** (en haut) s'allume, puis **S** (en bas). Le Professeur montre le haut, puis le bas. | **s3_a** · « Heureusement, il y a la rose des vents. En haut, c'est le Nord. En bas, le Sud. » |
| 5 | 0:23,3 → 0:27,3 | **E** (à droite) s'allume, puis **O** (à gauche). Il montre la droite, puis la gauche. | **s3_b** · « À droite, c'est l'Est. À gauche, c'est l'Ouest. Ce sont les quatre points cardinaux. » |
| 6 | 0:27,6 → 0:31,7 | Il se tourne vers la caméra et demande de l'aide aux enfants ; derrière lui, le phare. | **s3_c** · « Kompagnon, aide-moi à retrouver les trois morceaux de ma boussole, puis à aller au phare ! » |

| Fin | 0:32,0 → 0:35,0 | Le Professeur sur la plage devant le phare, qui se balance en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [6 s] `Wide shot of the Brittany coast on a sunny day: sandy beach, rocks, blue sea at the bottom, a red-and-white lighthouse top right, a white rocket on the sand. The professor walks in from the left, stops, sways happily and waves hello.`
2. [4 s] `The professor points at the lighthouse; its light beam sweeps over the sea and lights a little boat.`
3. [7 s] `The professor drops his compass on the rocks; a comic CRACK speech bubble; the compass breaks into three pieces that fly to three spots on the beach. He trembles, lost.`
4. [5 s] `A big compass rose appears in the sky. The N at the top lights up, then the S at the bottom; the professor points up, then down.`
5. [4 s] `On the compass rose the E on the right lights up, then the W on the left; the professor points right, then left.`
6. [4 s] `The professor turns to the camera, hands clasped, kindly asking the children for help, the lighthouse behind him. Slow zoom on his face.`
Fin. [3 s] `The professor on the beach in front of the lighthouse, gently swaying, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/ce1/seance-2/video/` (ou sur Vimeo), puis écris dans `seances/ce1/seance-2/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 1,2 s | 5,5 s |
| s1_b | 5,8 s | 10,1 s |
| s2_a | 10,4 s | 17,6 s |
| s3_a | 17,8 s | 23,0 s |
| s3_b | 23,3 s | 27,3 s |
| s3_c | 27,6 s | 31,7 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
