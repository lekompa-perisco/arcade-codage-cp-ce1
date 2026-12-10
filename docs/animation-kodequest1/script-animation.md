# KodeQuest 1 (CP) · « Le voyage du Professeur Pile Poil »
## Script pour une vraie animation (dessin animé réaliste)

Durée : **1 min 27** (calée sur les voix déjà enregistrées).
Piste voix prête : `docs/animation-kodequest1/piste-voix.mp3` (toutes les répliques de l'histoire, aux bons moments).
Il suffit de fabriquer les images qui vont dessus.

---

## 1. Bible de style (à garder identique dans chaque plan)

**Le Professeur Pile Poil** (référence : `commun/marque/professeur.webp`)
- Vieux savant, cheveux blancs en pétard et grande moustache blanche.
- Bonnet rouge de marin, grosses lunettes d'aviateur.
- Marinière bleu et blanc, blouse blanche, bottes jaunes.
- Gentil, drôle, très expressif : il ouvre grand les bras et les yeux.

**Rendu** : dessin animé 3D réaliste, type long métrage d'animation. Lumière douce et couleurs chaudes et saturées.

**Univers** : espace violet et orange, planètes rondes et brillantes. La fusée est blanche avec un hublot bleu et des ailerons rouges.

**Les savants** : petits personnages ronds aux cheveux pastel (vert, bleu, rose, turquoise), avec des lunettes.

**Prompt de base à coller au début de chaque prompt** (en anglais, les outils vidéo le comprennent mieux) :
> 3D animated feature film style, warm cinematic lighting, soft shadows, vivid saturated colors, for young children, friendly. Professor Pile Poil: an old scientist with wild spiky white hair and a big white mustache, red sailor beanie, large aviator goggles, blue-and-white striped sailor shirt under a white lab coat, yellow rubber boots, very expressive.

---

## 2. Découpage plan par plan

| # | Temps | Voix (fichier) | Image et action | Caméra |
|---|---|---|---|---|
| 1 | 0:00–0:08 | `s1_a` « Bonjour les Kompagnons !… planète des Savants. » | La planète des Savants : sol violet, ciel étoilé, une Terre minuscule au loin. Le Professeur entre en marchant, s'arrête face caméra, fait un grand salut de la main. | Plan large, puis léger zoom vers lui |
| 2 | 0:08–0:16 | `s1_b` « Chez moi, tout le monde se moque… » | Quatre petits savants autour de lui montrent la Terre du doigt et rigolent en se tenant le ventre. Le Professeur croise les bras, vexé. | Plan moyen, petit panoramique sur les savants |
| 3 | 0:16–0:27 | `s2_a` « Mais moi, je ne suis pas d'accord !… » | Gros plan : il lève l'index, les yeux brillent derrière les lunettes. Pendant « j'ai voyagé dans toutes les étoiles », on voit en bulle de souvenir des étoiles filantes et des planètes. | Gros plan, puis fondu sur la bulle |
| 4 | 0:27–0:33 | `s2_b` « Alors, j'ai décidé d'aller sur la Terre… » | Il pointe la Terre au loin, poing levé, déterminé. Les savants le regardent, bouche bée. | Contre-plongée sur lui |
| 5 | 0:33–0:40 | `s3_a` « D'abord, je prépare le chemin de ma fusée… » | Dans le cockpit, il tape sur un écran où apparaissent **4 flèches** l'une après l'autre. Il se gratte la tête, hésitant. | Plan épaule sur l'écran |
| 6 | 0:40–0:46 | `s3_b` « Attention : ma fusée est un robot… » | Gros plan sur la fusée : ses lumières clignotent et un petit visage robot apparaît sur le hublot. Elle fait « bip bip ». | Gros plan, léger tremblement |
| 7 | 0:46–0:51 | `s3_c` « Trois… deux… un… On y go ! » | Compte à rebours sur l'écran, puis la fusée décolle dans un gros nuage de fumée. Le Professeur est collé au siège, les joues qui tremblent. | Plan large, la caméra suit la fusée vers le haut |
| 8 | 0:51–0:56 | `s4_c1` à `s4_c4` « Une ! Deux ! Trois ! Quatre ! » | La fusée avance par **4 bonds**, un par flèche. À chaque nombre, une flèche s'allume en jaune à l'écran. Après la 4e, le moteur s'arrête net. | Plan large de l'espace, travelling latéral |
| 9 | 0:56–1:08 | `s5_a` « Ça y est, je suis arrivé ! Mais… saperlipopette !… » | La fusée se pose sur Saturne et le Professeur sort. Il regarde autour : des anneaux immenses dans le ciel. Sur « saperlipopette », il se tape le front. | Plan large de Saturne, puis plan sur son visage étonné |
| 10 | 1:08–1:15 | `s5_b` « La Terre est encore loin… trois planètes ! » | Une carte de l'espace s'affiche : Saturne → Jupiter → Mars → Terre, reliées par des pointillés. Il compte sur ses doigts : 1, 2, 3. | Plan fixe sur la carte avec lui en médaillon |
| 11 | 1:15–1:27 | `s5_c` « Il y a un bug quelque part !… peux-tu m'aider… » | Une petite coccinelle pixelisée (le « bug ») se cache derrière une flèche de l'écran. Le Professeur se tourne vers la caméra, mains jointes, et demande de l'aide aux enfants. | Il regarde la caméra, zoom lent sur son visage |

---

## 3. Prompts prêts à copier

Pour chaque plan, ajoute le **prompt de base** (section 1) au début.

1. `Wide shot on a purple alien planet under a starry sky, tiny blue Earth far away. The professor walks in, stops facing camera and waves hello with a big smile. Slow push-in.`
2. `Medium shot. Four small round scientists with pastel hair and glasses point at the distant Earth and laugh holding their bellies. The professor crosses his arms, offended.`
3. `Close-up of the professor raising his index finger, eyes shining behind his goggles, then a dreamy thought bubble with shooting stars and planets.`
4. `Low-angle shot. The professor points at the distant Earth, fist raised, determined. The scientists watch with open mouths.`
5. `Over-the-shoulder shot inside a cozy rocket cockpit. The professor taps a screen where four big arrows appear one by one. He scratches his head, unsure.`
6. `Close-up of a white rocket with a blue porthole and red fins; its lights blink and a cute robot face appears in the porthole. Beep beep.`
7. `Countdown 3-2-1 on a screen, then the rocket lifts off in a big cloud of smoke; inside, the professor is pressed into his seat, cheeks wobbling. Camera follows the rocket upward.`
8. `Space, side tracking shot. The rocket moves forward in four clear jumps; each jump lights a yellow arrow on a screen. After the fourth, the engine stops abruptly.`
9. `The rocket lands on Saturn; the professor steps out and looks up at enormous rings in the sky, surprised, then slaps his forehead.`
10. `A glowing space map: Saturn, Jupiter, Mars, Earth linked by dotted lines. The professor counts three on his fingers.`
11. `A tiny cute pixel ladybug hides behind an arrow on the screen. The professor turns to the camera, hands clasped, kindly asking the children for help. Slow zoom on his face.`

---

## 4. Fabrication, étape par étape

1. **Images clés.** Pour chaque plan, génère une image fixe à partir du prompt, en donnant `professeur.webp` comme image de référence pour que le Professeur reste le même d'un plan à l'autre.
2. **Animation.** Transforme chaque image en clip vidéo (image → vidéo) de la durée indiquée dans le tableau. Les plans de plus de 8 s peuvent se faire en 2 clips.
3. **Montage.** Dans un logiciel de montage (CapCut, iMovie, DaVinci…), place les clips dans l'ordre sur `piste-voix.mp3`.
   - Les temps du tableau sont exactement ceux de la piste.
   - Ajoute la musique et les bruitages : décollage, « bip bip », « boing » à chaque bond.
4. **Export.** MP4, 1920×1080, 25 images/s, moins de 50 Mo.
5. **Mise en ligne dans la KodeQuest.**
   - Mets la vidéo dans `seances/cp/seance-1/video/kodequest1.mp4`.
   - Écris dans `seances/cp/seance-1/video.json` : `{"fr": {"url": "video/kodequest1.mp4"}}`.
   - La vidéo remplace alors le dessin animé au début de la KodeQuest. Un lien Vimeo marche aussi.
   - Pour l'anglais, fais la même chose avec les voix `audio/en/` et une clé `"en"`.

### Temps exacts de chaque réplique dans `piste-voix.mp3`

| Réplique | Début | Fin |
|---|---|---|
| s1_a | 1.0 s | 7.8 s |
| s1_b | 8.6 s | 15.1 s |
| s2_a | 16.7 s | 26.3 s |
| s2_b | 27.1 s | 31.4 s |
| s3_a | 33.0 s | 39.8 s |
| s3_b | 40.6 s | 45.3 s |
| s3_c | 46.1 s | 50.0 s |
| s4_c1 → s4_c4 | 51.0 s | 55.4 s |
| s5_a | 57.9 s | 68.3 s |
| s5_b | 69.1 s | 75.1 s |
| s5_c | 75.9 s | 85.1 s |

Si tu régénères les voix, demande-moi de refaire la piste et ce tableau.
