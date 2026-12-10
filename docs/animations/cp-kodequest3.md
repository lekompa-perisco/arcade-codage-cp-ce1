# KodeQuest 3 (CP) · « Les piles du cockpit »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 35 s** (0:31,6 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : Le même parc, mais **la nuit** : herbe vert foncé, ciel bleu nuit étoilé, une lune ronde en haut à droite. La fusée, éteinte, a retrouvé ses 3 ailerons rouges.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 5 plans)

### Scène 1 · La nuit tombe (0:00,0 → 0:14,4)
Décor : Parc la nuit, lune en haut à droite, fusée éteinte.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:07,2 | Le Professeur entre par la gauche (« bip »), s'arrête et se balance. Il salue, puis montre le ciel noir. | **s1_a** · « Bonsoir les Kompagnons ! Grâce à vous, ma fusée a retrouvé ses trois ailerons. Mais regardez : il fait nuit… » |
| 2 | 0:07,4 → 0:14,4 | Gros plan sur le hublot de la fusée : le cockpit est tout noir. Le Professeur montre ses piles vides, déçu. | **s1_b** · « … et mon cockpit est tout noir ! Les piles de mes lumières sont vides. Sans lumière, impossible de piloter ! » |

### Scène 2 · Les piles perdues (0:14,7 → 0:23,8)
Décor : Même parc la nuit.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:14,7 → 0:19,4 | Il fouille sa poche… vide ! Les **3 piles jaunes** apparaissent l'une après l'autre dans l'herbe (« pop », toutes les 0,5 s), à gauche, au milieu, à droite. | **s2_a** · « Heureusement, j'avais des piles neuves dans ma poche. Mais en courant dans le parc, elles sont tombées ! » |
| 4 | 0:19,6 → 0:23,8 | Plan large : on voit les 3 piles éparpillées. Le Professeur compte sur ses doigts : 1, 2, 3. | **s2_b** · « Il y en a trois, éparpillées dans l'herbe. Et il y a toujours des rochers ! » |

### Scène 3 · Étape par étape (0:24,0 → 0:31,3)
Décor : Le parc vu un peu de haut.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 5 | 0:24,0 → 0:31,3 | Deux **gros rochers** apparaissent. Le Professeur trace du doigt un chemin : une pile, puis une autre, puis retour à la fusée. Il se tourne vers la caméra et demande de l'aide. | **s3_a** · « Kompagnon, aide-moi à ramasser les piles en chemin, puis à revenir à la fusée. D'abord une pile, ensuite une autre : étape par étape ! » |

| Fin | 0:31,6 → 0:34,6 | Le Professeur dans le parc la nuit, à côté de sa fusée éteinte, qui se balance en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [7 s] `Night time in a green park under a starry deep-blue sky, a round moon top right, a white rocket with red fins standing dark on the grass. The professor walks in from the left, stops, waves, then points at the dark sky.`
2. [7 s] `Close-up of the rocket's porthole: the cockpit is completely dark. The professor holds up empty batteries, disappointed.`
3. [5 s] `The professor searches his lab coat pocket, finds nothing. Three yellow batteries appear one after another in the dark grass, left, middle and right, with a little sparkle.`
4. [4 s] `Wide shot of the park at night: three yellow batteries scattered in the grass. The professor counts three on his fingers.`
5. [7 s] `High-angle view of the park at night: two big grey rocks pop up among the batteries. The professor traces a path with his finger from one battery to the next and back to the rocket, then turns to the camera, hands clasped, asking the children for help.`
Fin. [3 s] `The professor in the park at night next to his dark rocket, gently swaying, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/cp/seance-3/video/` (ou sur Vimeo), puis écris dans `seances/cp/seance-3/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 1,2 s | 7,2 s |
| s1_b | 7,4 s | 14,4 s |
| s2_a | 14,7 s | 19,4 s |
| s2_b | 19,6 s | 23,8 s |
| s3_a | 24,0 s | 31,3 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
