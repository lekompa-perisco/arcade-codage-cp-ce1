# KodeQuest 3 (CM1-CM2) · « Le grand examen des Savants »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 37 s** (0:33,6 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : L'espace près de **Saturne** et de ses anneaux, avec la planète des Savants (violette) au loin. Puis le labo dans l'espace.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 5 plans)

### Scène 1 · Saturne (0:00,0 → 0:09,7)
Décor : Espace étoilé, Saturne au centre, la planète des Savants petite en haut à droite.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:04,4 | La fusée arrive par la gauche (« bip ») et s'arrête devant Saturne et ses anneaux. | **s1_a** · « Bravo les Kompagnons ! Nous voilà près de Saturne et de ses magnifiques anneaux. » |
| 2 | 0:04,6 → 0:09,7 | Zoom lent vers la planète des Savants, tout au bout. Le Professeur, ému, la montre du doigt. | **s1_b** · « Et là-bas, tout au bout… ma planète, la planète des Savants ! Nous y sommes presque ! » |

### Scène 2 · L'examen (0:10,0 → 0:23,1)
Décor : Le labo, grand écran « MESSAGE DE LA PLANÈTE DES SAVANTS » avec 4 savants sérieux.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:10,0 → 0:16,3 | L'écran s'allume (« bip »). Les 4 savants, sérieux, lèvent la main : « Halte ! ». On voit 4 épreuves (4 étoiles). | **s2_a** · « « Halte, Professeur ! Pour atterrir chez nous, ton programme doit réussir le grand examen des Savants : quatre épreuves ! » » |
| 4 | 0:16,6 → 0:23,1 | Les savants hochent la tête, solennels. | **s2_b** · « « Si tes Terriens réussissent, nous reconnaîtrons que ce sont de vrais programmeurs. Et nous ne nous moquerons plus jamais d'eux. » » |

### Scène 3 · C'est parti ! (0:23,3 → 0:33,3)
Décor : Retour devant Saturne.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 5 | 0:23,3 → 0:33,3 | Le Professeur, confiant, se balance. Il énumère sur ses doigts : boucles, conditions, variables, débogage. Puis il se tourne vers la caméra : « C'est parti ! ». | **s3_a** · « Un examen ? Pas de problème : j'ai avec moi les meilleurs programmeurs de la Terre ! Kompagnon, on révise tout : boucles, conditions, variables et débogage. C'est parti ! » |

| Fin | 0:33,6 → 0:36,6 | Le Professeur devant Saturne, qui se balance en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [4 s] `Deep space, the planet Saturn with magnificent rings in the center, a small purple planet far away top right. The white rocket flies in from the left and stops in front of Saturn.`
2. [5 s] `Slow zoom toward the small purple planet far away; the professor, moved, points at it.`
3. [6 s] `Inside the space lab, a big screen lights up: four small round scientists with pastel hair, serious, raise their hands to say stop; four stars appear for four tests.`
4. [7 s] `The four scientists nod solemnly on the screen.`
5. [10 s] `In front of Saturn, the confident professor counts four on his fingers, then turns to the camera with a big smile and a thumbs up.`
Fin. [3 s] `The professor in front of Saturn, gently swaying, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/cm/seance-3/video/` (ou sur Vimeo), puis écris dans `seances/cm/seance-3/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 0,2 s | 4,4 s |
| s1_b | 4,6 s | 9,7 s |
| s2_a | 10,0 s | 16,3 s |
| s2_b | 16,6 s | 23,1 s |
| s3_a | 23,3 s | 33,3 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
