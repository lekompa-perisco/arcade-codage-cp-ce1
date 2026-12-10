# L'Arcade · Cahier de code

Le site des ateliers de code : chaque enfant entre son prénom et sa classe, puis avance de séance en séance sur sa carte.
Le site est publié sur Vercel à chaque envoi sur GitHub.

## Le dossier

```
index.html            Le cahier : accueil (prénom + classe), carte de progression, espace admin
deploiement.html      Générer les voix (ElevenLabs) et publier le site · seulement sur l'ordinateur
server.py             Le serveur local : python3 server.py, puis http://localhost:8000
vercel.json           Redirections des anciennes adresses (/seance-1/, /cm/…, /permis-souris/)

commun/               Partagé par toutes les pages
  arcade-theme.css      Le thème L'Arcade (couleurs, polices, boutons)
  editeur.js            L'éditeur en direct de l'admin (textes, images, thème)
  marque/               Logo, borne, Professeur Pile Poil
  polices/              Bungee et Hubot Sans

donnees/              Le contenu, modifiable
  comptes.js            Les comptes des enfants (prénom + empreinte du code secret)
  parcours.js           La liste des séances de chaque niveau (titres, résumés, étapes)
  parcours-perso.js     Les modifications faites dans l'espace admin (écrit par le serveur)
  apparence.json        Les modifications de l'éditeur en direct (écrit par le serveur)
  seances.json          Les dossiers de séance et leurs langues, pour les voix
  images/               Les images importées depuis l'admin

seances/              Une séance = un dossier (index.html + voix.json + audio/)
  permis-souris/        Le Permis de la Souris : 1er bloc des maternelles et des CP
  cp/seance-1…3/        Parcours maternelle → CE2
  cm/seance-1…3/        Parcours CM1 · CM2
```

Chaque dossier de séance contient :
- `index.html` : la séance ;
- `voix.json` : le texte de chaque voix ;
- `audio/` (et `audio/en/`) : les voix enregistrées ;
- s'ils existent, `texts.json` (Script oral modifié) et `video.json` (vidéo de l'histoire).

## Au quotidien

- **Lancer le site sur l'ordinateur :** `python3 server.py`, puis ouvrir http://localhost:8000.
- **Tout modifier en direct :** « Vous êtes admin ? » sur l'accueil, puis le bouton **✎ Éditeur** en bas à droite.
- **Changer ce que dit le Professeur :** dans une séance, menu ⚙ → « Script oral ».
- **Publier :** menu ⚙ → « Générer les voix et publier » (page deploiement.html).
- **Faire un zip du site :** `python3 server.py --export`.
- **Créer le compte d'un enfant :** `python3 server.py --compte "Prénom" CE1` (le code s'affiche une seule fois).

## Ajouter une séance

1. Copier un dossier de séance dans `seances/cp/` ou `seances/cm/` (par exemple `seances/cp/seance-4/`) et mettre `SEANCE_N = 4` dans son `index.html`.
2. Ajouter la séance dans `donnees/parcours.js` (le mode d'emploi est en haut du fichier).
3. Générer les voix et publier.

La clé ElevenLabs est dans `.env` (jamais publiée).
