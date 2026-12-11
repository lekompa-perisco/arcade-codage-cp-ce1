/* Sauvegarde automatique de la progression de l'enfant connecté, au fur et à mesure.
   Chaque changement (KeyQuest, KodeBook, Permis de la Souris) est envoyé en ligne (api/progression) peu après.
   À l'ouverture d'une page, la sauvegarde en ligne est reprise si elle est plus récente que celle de l'appareil :
   l'enfant retrouve son travail sur n'importe quel ordinateur ou tablette.
   Sans connexion internet, rien n'est perdu : l'envoi est refait à la page suivante. */
(function(){
  const API = '/api/progression';
  const PERMIS = ['permisNiveauxFaits', 'permisDebut', 'permisTempsFinal', 'permisEleveInfo', 'permisRetire'];
  const estProg = k => PERMIS.includes(k) || /^arcade-cahier(-[a-z0-9]+)?$/.test(k) || /^arcade-([a-z0-9]+-)?seance\d+$/.test(k);
  const ls = window.localStorage;
  const T = id => 'arcade-sync-' + id;   // heure du dernier changement connu sur cet appareil
  const ATTENTE = 'arcade-sync-attente'; // un envoi n'a pas pu partir
  const set0 = Storage.prototype.setItem, rm0 = Storage.prototype.removeItem;
  const lire = k => { try { return ls.getItem(k); } catch(e) { return null; } };
  const ecrire = (k, v) => { try { v == null ? rm0.call(ls, k) : set0.call(ls, k, v); } catch(e) {} };
  const enfant = () => { try { const e = JSON.parse(lire('arcade-enfant') || 'null'); return e && /^[0-9a-f]{16}$/.test(e.compte || '') ? e : null; } catch(e) { return null; } };
  const instantane = () => { const d = {}; for (let i = 0; i < ls.length; i++){ const k = ls.key(i); if (estProg(k)) d[k] = ls.getItem(k); } return d; };

  let pret = false, sale = false, minuteur = null;

  function envoyer(balise){
    clearTimeout(minuteur); minuteur = null;
    const e = enfant();
    if (!pret || !sale || !e) return;
    sale = false;
    const t = Date.now(), corps = JSON.stringify({compte: e.compte, t, data: instantane()});
    ecrire(T(e.compte), String(t)); ecrire(ATTENTE, e.compte);
    if (balise && navigator.sendBeacon && navigator.sendBeacon(API, new Blob([corps], {type: 'application/json'}))) return;
    fetch(API, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: corps, keepalive: corps.length < 60000})
      .then(r => { if (r.ok && lire(ATTENTE) === e.compte) ecrire(ATTENTE, null); })
      .catch(() => {});
  }
  const planifier = () => { sale = true; if (pret){ clearTimeout(minuteur); minuteur = setTimeout(envoyer, 1500); } };

  Storage.prototype.setItem = function(k, v){ set0.call(this, k, v); if (this === ls && estProg(k) && enfant()) planifier(); };
  Storage.prototype.removeItem = function(k){ rm0.call(this, k); if (this === ls && estProg(k) && enfant()) planifier(); };

  /* Reprend la sauvegarde en ligne si elle est plus récente. Renvoie true si l'appareil a été mis à jour. */
  async function recuperer(){
    pret = false; clearTimeout(minuteur); minuteur = null; sale = false;
    const e = enfant(); let change = false;
    if (e){
      try {
        const r = await Promise.race([fetch(API + '?compte=' + e.compte, {cache: 'no-store'}), new Promise(ok => setTimeout(() => ok(null), 4000))]);
        const j = r && r.ok ? await r.json() : null;
        const local = +(lire(T(e.compte)) || 0);
        if (j && j.data && j.t > local){
          const avant = JSON.stringify(instantane());
          for (let i = ls.length - 1; i >= 0; i--){ const k = ls.key(i); if (estProg(k) && !(k in j.data)) ecrire(k, null); }
          Object.entries(j.data).forEach(([k, v]) => { if (estProg(k)) ecrire(k, v); });
          ecrire(T(e.compte), String(j.t));
          change = JSON.stringify(instantane()) !== avant;
        } else if (r && r.ok && lire(ATTENTE) === e.compte) sale = true;   // un envoi précédent n'était pas parti
        if (!(r && r.ok)) sale = false;   // version en ligne inconnue : on n'écrase rien avec ce qui s'est écrit pendant le chargement
      } catch(err) { sale = false; }
    }
    pret = true;
    if (sale) envoyer();
    return change;
  }

  /* Espace admin : toutes les progressions enregistrées en ligne, {id: {t, data}}. */
  async function tout(motDePasse){
    const r = await fetch(API + '?tous=1', {cache: 'no-store', headers: {'x-admin': motDePasse}});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('Erreur ' + r.status));
    return j;
  }

  window.Sauvegarde = {recuperer, envoyer: () => envoyer(false), tout, estProg};
  window.addEventListener('pagehide', () => envoyer(true));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') envoyer(true); });

  /* À l'ouverture de la page : reprendre la version en ligne si elle est plus récente (la page se recharge alors une fois). */
  window.SAUVEGARDE_PRETE = recuperer().then(change => { if (change && !window.SAUVEGARDE_SANS_RECHARGE) location.reload(); return change; });
})();
