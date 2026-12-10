# KodeQuest 1 (CE1) · « Le robot reporter »
## Déroulé exact du dessin animé, pour générer la vidéo par IA

**Durée : 38 s** (0:35,2 d'histoire, puis 3 s sur l'image finale).
Ce déroulé reprend **exactement** ce que joue la KodeQuest : mêmes répliques, mêmes temps, mêmes actions.

**Audio** : utilise ta piste. Les temps ci-dessous sont ceux de la KodeQuest ; si ta piste est calée autrement, garde l'ordre des plans et cale chaque plan sur sa réplique.

⚠️ La réplique **s2_b** a été réécrite pour l'appareil photo à monter. Sa voix doit encore être régénérée (« Publier ») : la nouvelle voix sera plus longue que les 4 s mesurées ici, et tout ce qui suit sera décalé d'autant. Cale les plans sur ta piste finale.

---

## 1. Style

Même style que la KodeQuest 1 CP : dessin animé 3D « low poly » (facettes comme du papier plié). La bible de style complète et les images de référence sont dans [`../animation-kodequest1/script-animation.md`](../animation-kodequest1/script-animation.md) et [`../animation-kodequest1/references/`](../animation-kodequest1/references/).
Donne `professeur-low-poly-pied.jpg` comme image de référence pour chaque plan.

**Univers de cet épisode** : Un joli village de France en plein jour : herbe verte, maisons, et une **mairie** avec un drapeau bleu-blanc-rouge. La fusée posée près du village.

**Prompt de base à coller au début de chaque prompt** :
> 3D animated feature film, low-poly faceted cartoon style like folded paper, soft cinematic lighting, gentle shadows, for young children, friendly. Professor Pile Poil: big-headed old scientist with short legs, wild spiky faceted white hair, thick grey eyebrows, triangular white mustache, red sailor beanie, large grey diving goggles with light-blue lenses, navy-and-white striped sailor shirt under a white lab coat, black trousers, yellow rubber boots; joyful, opens his arms wide, waddles when he walks. Keep the character exactly as in the reference image. 16:9.

---

## 2. Déroulé seconde par seconde (3 scènes, 6 plans)

### Scène 1 · Le village (0:00,0 → 0:14,3)
Décor : Village : une maison à gauche, la mairie et une maison à droite, la fusée au milieu.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 1 | 0:00,0 → 0:07,5 | Le Professeur entre par la gauche (« bip »), s'arrête et se balance. Il salue. | **s1_a** · « Bonjour les Kompagnons ! Moi, c'est le Professeur Pile Poil. Ma fusée s'est posée à côté d'un joli village de France. » |
| 2 | 0:07,8 → 0:14,3 | Il montre la mairie du doigt ; le drapeau bleu-blanc-rouge flotte. | **s1_b** · « Regarde ce grand bâtiment avec un drapeau bleu, blanc, rouge : c'est la mairie. C'est là que travaille le maire du village. » |

### Scène 2 · Le reporter (0:14,6 → 0:24,8)
Décor : Même village.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 3 | 0:14,6 → 0:20,5 | Il a une idée (index levé). Un **appareil photo** apparaît au-dessus de lui, avec une bulle « CLIC ! » et un flash. | **s2_a** · « J'ai une idée ! Je vais devenir reporter, et écrire un article pour le journal de la planète des Savants. » |
| 4 | 0:20,8 → 0:24,8 | Il compte 3 photos sur ses doigts (mairie, école, boulangerie). Puis l'appareil tombe en **3 pièces** : le cadre, la lentille, l'œil (le viseur). Il se gratte la tête. | **s2_b** · « Il me faut trois photos : la mairie, l'école et la boulangerie. Mais mon appareil photo est en pièces ! Le cadre, la lentille et l'œil : il faut tout remonter. » |

### Scène 3 · Une séquence (0:25,1 → 0:35,0)
Décor : Même village.

| Plan | Temps | Ce qu'on voit | Voix (texte exact) |
|---|---|---|---|
| 5 | 0:25,1 → 0:32,1 | Un **journal** apparaît dans l'herbe. Le Professeur montre l'ordre : d'abord l'appareil photo, ensuite le journal (flèche entre les deux). | **s3_a** · « Mais attention : pour aller prendre une photo, puis l'apporter au journal, il faut faire les choses dans le bon ordre. C'est une séquence ! » |
| 6 | 0:32,3 → 0:35,0 | Il se tourne vers la caméra et demande de l'aide aux enfants. | **s3_b** · « Kompagnon, aide-moi à programmer mes trajets de reporter ! » |

| Fin | 0:35,2 → 0:38,2 | Le Professeur devant la mairie, qui se balance en attendant. (Dans la KodeQuest, le bouton pour commencer apparaît ici : ne pas le mettre dans la vidéo.) | — |

---

## 3. Prompts prêts à copier

Pour chaque plan, mets le **prompt de base** (section 1) au début. La durée à demander à l'outil est entre crochets.

1. [8 s] `Wide shot of a pretty French village on a sunny day, green grass, small houses, a town hall with a blue-white-red French flag on the right, a white rocket with red fins parked nearby. The professor walks in from the left, stops, sways happily and waves hello.`
2. [7 s] `The professor points at the town hall; the blue-white-red French flag waves in the wind. Gentle push-in on the building.`
3. [6 s] `The professor raises his index finger with a bright idea; a camera pops up above him with a flash and a comic CLICK speech bubble.`
4. [4 s] `The professor counts three on his fingers; then the camera falls apart into three pieces: the body frame, the round lens and the eyepiece. He scratches his head.`
5. [7 s] `A newspaper appears on the grass. The professor shows the order with his hands: first the camera, then the newspaper, a big arrow appearing between them.`
6. [3 s] `The professor turns to the camera, hands clasped, kindly asking the children for help. Slow zoom on his face.`
Fin. [3 s] `The professor in front of the town hall, gently swaying, waiting.`

---

## 4. Fabrication et mise en ligne

1. **Images clés** : une image fixe par plan, avec l'image de référence du Professeur.
2. **Animation** : image → vidéo, de la durée indiquée. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage** sur ta piste audio : cale le début de chaque plan sur le début de sa réplique, ajoute musique et bruitages.
4. **Export** : MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne** : mets la vidéo dans `seances/ce1/seance-1/video/` (ou sur Vimeo), puis écris dans `seances/ce1/seance-1/video.json` : `{"fr": {"url": "video/kodequest.mp4"}}` (ou le lien Vimeo, comme pour la KodeQuest 1 CP). La vidéo remplace alors le dessin animé.

### Temps exacts de chaque réplique (dans la KodeQuest)

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 1,2 s | 7,5 s |
| s1_b | 7,8 s | 14,3 s |
| s2_a | 14,6 s | 20,5 s |
| s2_b | 20,8 s | 24,8 s |
| s3_a | 25,1 s | 32,1 s |
| s3_b | 32,3 s | 35,0 s |

Ces temps ont été mesurés en jouant le dessin animé de la KodeQuest avec ses vraies voix (une pause de 0,25 s après chaque réplique).
