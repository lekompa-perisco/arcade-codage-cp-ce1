/* Comptes des enfants : prénom + code secret à 4 chiffres.
   Le code n'est pas écrit ici, seulement une empreinte (prénom + code) : le site vérifie l'empreinte.
   Ajouter un compte : python3 server.py --compte "Prénom" CE1   (le code est affiché une seule fois).
   Retirer un compte : supprimer sa ligne. Classes : Maternelle, CP, CE1, CE2, CM1, CM2. */
window.COMPTES = [
  {"prenom": "TestMat", "classe": "Maternelle", "empreinte": "73fcc92b04904b08b5deb92c88f348a03926537090d281e96f7cfa0a9d692db0", "test": true},
  {"prenom": "TestCP", "classe": "CP", "empreinte": "7ec33f43391c779bc4091a32861822711fa55dff93c015fd7818603fe4f61be7", "test": true},
  {"prenom": "TestCE1", "classe": "CE1", "empreinte": "83750161590f3e5ae7131f659b1a698486c8bd427ba0f79c59ae29458771fbbe", "test": true},
  {"prenom": "TestCE2", "classe": "CE2", "empreinte": "6728140c771028f90e6b5bb04395d5661fce4b6ce2b2975633faccb60b524822", "test": true},
  {"prenom": "TestCM1", "classe": "CM1", "empreinte": "a0305d185d964e73ce7ae8399dec68e5a487bcab09e733e51463d8884577ef06", "test": true},
  {"prenom": "TestCM2", "classe": "CM2", "empreinte": "51fe0292763c52b25f43538f359c64621236ef9c6c00318678081c5a055a00f8", "test": true},
  {"prenom": "Prénom", "classe": "CE1", "empreinte": "6452878dbb00d185c7af92e1967adab282b613a82797a5431b3ecef27bfdd311"},
  {"prenom": "Léa", "classe": "CM1", "empreinte": "d6dc5a3558cd3c20ff3187a5690a7f2b2deb6690277e2b600e8ac865b28036af"}
];
