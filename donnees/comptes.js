/* Comptes des enfants : prénom, classe, code secret à 4 chiffres (affiché dans l'espace admin, onglet Élèves).
   Le site vérifie l'empreinte (prénom + code). Attention : ce fichier est public, le code y est lisible.
   Ajouter un compte : python3 server.py --compte "Prénom" CE1
   Retirer un compte : supprimer sa ligne. Classes : Maternelle, CP, CE1, CE2, CM1, CM2. */
window.COMPTES = [
  {"prenom": "KOMPA", "classe": "CP", "empreinte": "73a75c4fc4f52069d72b5e6c6082ca28fd83fc812b9e0e3dfdf5f56cbeb84605", "code": "1111", "test": true, "permis": true, "remise": "2026-12-11"},
  {"prenom": "KOMPA", "classe": "CE1", "empreinte": "fad66a5333bd9c661fac510dcf1fac5c0aca1fcbf031d996e78267dec3dead81", "code": "2222", "test": true, "permis": true, "remise": "2026-12-11"},
  {"prenom": "KOMPA", "classe": "CE2", "empreinte": "22119e8c606558747145dd0aac89aa2226aa10c188b883e60dfa51ffad76f3d3", "code": "3333", "test": true, "permis": true},
  {"prenom": "KOMPA", "classe": "CM1", "empreinte": "b40f9ce2bf95b1f2cd8fe7b283460e85406811d042a491282fd8327b8debcd7b", "code": "4444", "test": true, "permis": true},
  {"prenom": "KOMPA", "classe": "CM2", "empreinte": "5763f04808e86059de2eca1e0d47032222f1f1f6653ddc5aab5c4caa4eda168a", "code": "5555", "test": true, "permis": true},
  {"prenom": "Néo", "classe": "CP", "empreinte": "503a1097c695787a54a063ab105dcf2b885435f7308d81f16ba8923183263796", "code": "0203"},
  {"prenom": "Zoé", "classe": "Maternelle", "empreinte": "95f07d5c48261e5f41465e5cb4351b6e647ae81f192bff05a1a7bef1c82f3c99", "code": "2106"},
  {"prenom": "Thiam", "classe": "CP", "empreinte": "1308c5e0a744804b4f0eedc1ef8570be406c09710a3e1cb4f5649d68ebcfb1e9", "code": "6122"},
  {"prenom": "Nael", "classe": "CP", "empreinte": "fd6fbbc853bba4d234bdede92c41070037ce5b479030b05e4292ec36d22c9489", "code": "6038"},
  {"prenom": "Ahmed", "classe": "CP", "empreinte": "6fc5ec1527bf68cfaa75e23c2213f8bfe638239b77311c5ae1744106e89c3d81", "code": "7308"},
  {"prenom": "Gabriel", "classe": "CP", "empreinte": "61589f264daff98ecc8dea384e6eecc9f4de0c6612019cf276462fdb0dd28ed1", "code": "7769"},
  {"prenom": "Chloe", "classe": "CP", "empreinte": "603fe95673457c50a9c46f102aad8c24374d946b803c4d185ffb4f52ac0f477f", "code": "9679"},
  {"prenom": "Lou", "classe": "CP", "empreinte": "11a70e1f7dee26f067dc8c3bd858232a663ee6cfa7a7ac5c2da9af042150f56d", "code": "9871"},
  {"prenom": "Alice", "classe": "CE1", "empreinte": "e22029804b8c3128437a5441f135d326671a91902cd4b7d7445af8f6a8b2fa10", "code": "8002"},
  {"prenom": "Arthur", "classe": "CE1", "empreinte": "0b1b7085c6e75f133e3cd19be5ef3451baaec3b5ad732b3fb5fbfef42459e71f", "code": "7680"},
  {"prenom": "Paul", "classe": "CE1", "empreinte": "33be9d0d768ea9b0e397eeab424364290be17abe59f85706ca3a99e26d423e31", "code": "0995"},
  {"prenom": "Nehaa", "classe": "CE1", "empreinte": "4b3afec9ba2a48003cc193c435a5a64df25b876e1b8d1dc07f71097d71c3178d", "code": "5505"},
  {"prenom": "Gaetan", "classe": "CE1", "empreinte": "e544c242fdc6efb759fcee34317768fa7c3f3fe825d5e7b4e7396c27d960193f", "code": "6898"},
  {"prenom": "Malo", "classe": "CE1", "empreinte": "d71bab4ad89efa1ae830a76f0a5c699472864f6db82cf866ae245972ad1b8b59", "code": "1923"},
  {"prenom": "Romeo", "classe": "CE1", "empreinte": "83177eadc37bf296ecfecd4405a9435c0c224358c5e0f99c0e0272bf6a3cdcbb", "code": "2561"},
  {"prenom": "Alice", "classe": "CE1", "empreinte": "5d8ad91854d024427d0696ab0b37b8bdeb4916e04c6a455a505f3765f87f7a27", "code": "0031"},
  {"prenom": "fadwa", "classe": "CP", "empreinte": "230972327c2621c8f1f26bd064a784c1c2ac50065aefc12b1f80cb7829fafdf7", "code": "0001", "test": true},
  {"prenom": "fadwa", "classe": "CE1", "empreinte": "ae207086f2e455deb4882e1e95ea150f350fadd74cd1975171fe46dfb675c08a", "code": "0002", "test": true}
];
