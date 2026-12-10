/* Comptes des enfants : prénom, classe, code secret à 4 chiffres (affiché dans l'espace admin, onglet Élèves).
   Le site vérifie l'empreinte (prénom + code). Attention : ce fichier est public, le code y est lisible.
   Ajouter un compte : python3 server.py --compte "Prénom" CE1
   Retirer un compte : supprimer sa ligne. Classes : Maternelle, CP, CE1, CE2, CM1, CM2. */
window.COMPTES = [
  {"prenom": "KOMPA", "classe": "CP", "empreinte": "73a75c4fc4f52069d72b5e6c6082ca28fd83fc812b9e0e3dfdf5f56cbeb84605", "code": "1111", "test": true, "permis": true},
  {"prenom": "KOMPA", "classe": "CE1", "empreinte": "fad66a5333bd9c661fac510dcf1fac5c0aca1fcbf031d996e78267dec3dead81", "code": "2222", "test": true, "permis": true},
  {"prenom": "KOMPA", "classe": "CE2", "empreinte": "22119e8c606558747145dd0aac89aa2226aa10c188b883e60dfa51ffad76f3d3", "code": "3333", "test": true, "permis": true},
  {"prenom": "KOMPA", "classe": "CM1", "empreinte": "b40f9ce2bf95b1f2cd8fe7b283460e85406811d042a491282fd8327b8debcd7b", "code": "4444", "test": true, "permis": true},
  {"prenom": "KOMPA", "classe": "CM2", "empreinte": "5763f04808e86059de2eca1e0d47032222f1f1f6653ddc5aab5c4caa4eda168a", "code": "5555", "test": true, "permis": true},
  {"prenom": "Néo", "classe": "CP", "empreinte": "503a1097c695787a54a063ab105dcf2b885435f7308d81f16ba8923183263796", "code": "0203"},
  {"prenom": "Zoé", "classe": "Maternelle", "empreinte": "95f07d5c48261e5f41465e5cb4351b6e647ae81f192bff05a1a7bef1c82f3c99", "code": "2106"}
];
