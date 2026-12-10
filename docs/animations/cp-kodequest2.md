# KodeQuest 2 (CP) · « Les ailerons perdus »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 34 s** (0:30,6 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : Un grand parc sur Terre, en plein jour : herbe verte, arbres, gros rochers gris. La fusée blanche posée dans l'herbe.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 5 plans)

### Scène 1 · Arrivée dans le parc (0:00,0 → 0:12,4)
Décor : Grand parc vert, ciel bleu. La fusée posée à droite.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:07,6 | Le Professeur entre par la gauche en marchant (« bip »), s'arrête au centre et se balance, content. Il salue. | **s1_a** · « Bonjour les Kompagnons ! Grâce à vous, je suis arrivé sur la Terre. Ma fusée s'est posée dans un grand parc. » |
| 2 | 0:07,9 → 0:12,4 | Il regarde autour de lui, émerveillé : l'herbe, les arbres, les gros rochers. | **s1_b** · « Qu'il est joli, ce parc ! Il y a de l'herbe, des arbres… et plein de gros rochers. » |

### Scène 2 · Le coup de vent (0:12,6 → 0:20,7)
Décor : Même parc.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:12,6 → 0:20,7 | Grosse bulle « FIOUUU ! » : un coup de vent arrache les **3 ailerons rouges** de la fusée, qui s'envolent et retombent à 3 endroits du parc. Le Professeur tremble, ses cheveux s'agitent. | **s2_a** · « Oh non ! Un grand coup de vent ! Les trois ailerons de ma fusée se sont envolés ! Sans ailerons, ma fusée ne peut pas voler droit. » |

### Scène 3 · Il faut passer à côté des rochers (0:21,0 → 0:30,4)
Décor : Le parc vu un peu de haut.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 4 | 0:21,0 → 0:26,4 | Les 3 ailerons rouges sont dans l'herbe. Trois **gros rochers** apparaissent (« pop ») entre le Professeur et les ailerons. Il montre un rocher du doigt et fait « non » de la tête, puis montre qu'il faut le contourner. | **s3_a** · « Ils sont tombés dans le parc. Mais attention : je ne peux pas marcher sur les rochers. Il faut passer à côté ! » |
| 5 | 0:26,7 → 0:30,4 | Il se tourne vers la caméra, mains jointes, et demande de l'aide aux enfants. | **s3_b** · « Kompagnon, aide-moi à programmer mon chemin pour retrouver mes trois ailerons ! » |

| Fin | 0:30,6 → 0:33,6 | Le Professeur dans le parc à côté de sa fusée sans ailerons, qui se balance doucement en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [8 s] `Wide shot of a big green park on Earth on a sunny day, trees and big grey rocks, a white rocket with red fins standing on the grass on the right. The professor walks in from the left, stops in the center, sways happily and waves hello.`
2. [4 s] `Medium shot. The professor looks around in wonder at the grass, the trees and the big grey rocks, smiling.`
3. [8 s] `A sudden gust of wind; the three red fins of the rocket fly off and tumble into three different spots of the park. The professor shakes, his wild hair blowing, a comic WHOOSH speech bubble.`
4. [5 s] `High-angle view of the park: three red rocket fins lying in the grass, three big grey rocks pop up between the professor and the fins. The professor points at a rock, shakes his head no, then traces a path around it with his finger.`
5. [4 s] `The professor turns to the camera, hands clasped, kindly asking the children for help. Slow zoom on his face.`
Fin. [3 s] `The professor in the park next to his rocket without fins, gently swaying, smiling, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/cp/seance-2/video/` (ou sur Vimeo), puis écris dans `seances/cp/seance-2/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 1,2 s | 7,6 s |
| s1_b | 7,9 s | 12,4 s |
| s2_a | 12,6 s | 20,7 s |
| s3_a | 21,0 s | 26,4 s |
| s3_b | 26,7 s | 30,4 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
