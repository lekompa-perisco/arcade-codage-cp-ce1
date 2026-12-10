# KodeQuest 3 (CE1) · « L'itinéraire du facteur »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 35 s** (0:31,6 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

Colette est un **nouveau personnage** : génère d'abord une image de référence d'elle seule (prompt : `friendly postwoman in a blue uniform and cap with a big yellow satchel, low-poly faceted style, full body, plain background`) et donne-la à l'outil pour chaque plan où elle apparaît, comme pour le Professeur.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : Un quartier de petite ville en plein jour : maisons, **La Poste** (bâtiment jaune avec le logo), boîtes aux lettres. **Colette, la factrice** : uniforme bleu, casquette, grande sacoche jaune.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 6 plans)

### Scène 1 · Colette la factrice (0:00,0 → 0:14,1)
Décor : Quartier : une maison à gauche, la Poste et une maison à droite. Colette au milieu.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:08,0 | Le Professeur entre par la gauche (« bip »), s'arrête à côté de Colette et la présente d'un geste. Colette met une lettre dans une boîte aux lettres. | **s1_a** · « Bonjour les Kompagnons ! Je vous présente Colette. Elle est factrice : chaque jour, elle apporte le courrier dans les boîtes aux lettres. » |
| 2 | 0:08,3 → 0:14,1 | Bulle de souvenir : autrefois, un cavalier porte le courrier au galop d'une ville à l'autre. | **s1_b** · « Vous savez, il y a très longtemps, avant les voitures, le courrier voyageait à cheval, de ville en ville ! » |

### Scène 2 · Les lettres envolées (0:14,3 → 0:23,8)
Décor : Même rue.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:14,3 → 0:19,2 | Bulle « OUPS ! » : Colette trébuche, **3 lettres** s'envolent de sa sacoche et retombent à 3 endroits du quartier. | **s2_a** · « Oh non ! Colette a trébuché. Trois lettres se sont envolées dans le quartier ! » |
| 4 | 0:19,4 → 0:23,8 | Elle déplie son itinéraire : une suite de flèches avec des trous (« ? ») à la place de certaines flèches. | **s2_b** · « Et son itinéraire, le programme qui dit par où passer, a des bugs : il manque des flèches ! » |

### Scène 3 · Déboguer (0:24,1 → 0:31,3)
Décor : Même rue.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 5 | 0:24,1 → 0:27,3 | Le Professeur pointe un « ? », une flèche vient se placer dedans et la case devient verte ✓. | **s3_a** · « Un bon programmeur trouve l'erreur, et la répare. C'est déboguer ! » |
| 6 | 0:27,5 → 0:31,3 | Le Professeur et Colette se tournent vers la caméra et demandent de l'aide aux enfants. | **s3_b** · « Kompagnon, aide-nous à réparer l'itinéraire, et à retrouver les trois lettres ! » |

| Fin | 0:31,6 → 0:34,6 | Le Professeur devant la Poste, qui se balance en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [8 s] `Wide shot of a small town street on a sunny day: houses, a yellow post office, letterboxes. A friendly postwoman named Colette in a blue uniform and cap with a big yellow satchel puts a letter in a letterbox. The professor walks in from the left, stops next to her and introduces her with a wave.`
2. [6 s] `A dreamy sepia thought bubble: long ago, a rider on a horse gallops from town to town carrying a bag of mail.`
3. [5 s] `The postwoman trips; a comic OOPS speech bubble; three letters fly out of her satchel and land in three spots around the street.`
4. [4 s] `The postwoman unfolds her route map: a row of arrow cards with gaps marked with question marks where arrows are missing.`
5. [3 s] `The professor points at a question mark on the route map; an arrow card slides into the gap and it turns green with a check mark.`
6. [4 s] `The professor and the postwoman turn to the camera together, hands clasped, kindly asking the children for help.`
Fin. [3 s] `The professor in front of the post office, gently swaying, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/ce1/seance-3/video/` (ou sur Vimeo), puis écris dans `seances/ce1/seance-3/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 1,2 s | 8,0 s |
| s1_b | 8,3 s | 14,1 s |
| s2_a | 14,3 s | 19,2 s |
| s2_b | 19,4 s | 23,8 s |
| s3_a | 24,1 s | 27,3 s |
| s3_b | 27,5 s | 31,3 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
