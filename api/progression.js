/* Sauvegarde en ligne de la progression des enfants (fonction Vercel).
   Stockage : Upstash Redis, ajouté au projet depuis Vercel (Storage → Upstash → Redis, région Francfort).
   Vercel fournit alors tout seul KV_REST_API_URL et KV_REST_API_TOKEN : aucune clé n'est écrite ici.

   POST /api/progression            {compte, t, data}  → garde la progression d'un compte (la plus récente gagne)
   GET  /api/progression?compte=…   → la progression d'un compte
   GET  /api/progression?tous=1     (en-tête x-admin : mot de passe de l'espace admin) → toutes les progressions */
const crypto = require('crypto');
const ADMIN_HASH = '9af15b336e6a9619928537df30b2e6a2376569fcf9d7e773eccede65606529a0';   // même empreinte que dans index.html (elle y est déjà publique)
const DB_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const CLE = 'arcade:progression';

async function redis(cmd){
  const r = await fetch(DB_URL, {method: 'POST', headers: {Authorization: 'Bearer ' + DB_TOKEN, 'Content-Type': 'application/json'}, body: JSON.stringify(cmd)});
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

let comptes = null, comptesT = 0;
async function comptesValides(req){   // les comptes de donnees/comptes.js (id = 16 premiers caractères de l'empreinte)
  if (comptes && Date.now() - comptesT < 60000) return comptes;
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const txt = await (await fetch(proto + '://' + req.headers.host + '/donnees/comptes.js', {cache: 'no-store'})).text();
  comptes = new Map();   // id → date de remise à zéro (champ "remise" de comptes.js), 0 sinon
  for (const ligne of txt.split('\n')){
    const m = /"empreinte":\s*"([0-9a-f]{64})"/.exec(ligne); if (!m) continue;
    const r = /"remise":\s*"([^"]+)"/.exec(ligne);
    comptes.set(m[1].slice(0, 16), r ? (Date.parse(r[1]) || 0) : 0);
  }
  comptesT = Date.now();
  return comptes;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!DB_URL || !DB_TOKEN) return res.status(503).json({error: 'Sauvegarde en ligne pas encore installée (Vercel → Storage → Upstash Redis).'});
  try {
    if (req.method === 'POST'){
      let b = req.body; if (typeof b === 'string') b = JSON.parse(b || '{}');
      const id = String((b && b.compte) || '');
      const cs = await comptesValides(req);
      if (!/^[0-9a-f]{16}$/.test(id) || !cs.has(id)) return res.status(403).json({error: 'Compte inconnu.'});
      const t = Number(b.t) || Date.now(), data = b.data && typeof b.data === 'object' ? b.data : {};
      const ok = Object.entries(data).every(([k, v]) => typeof k === 'string' && k.length < 80 && typeof v === 'string');
      const txt = JSON.stringify({t, data});
      if (!ok || txt.length > 900000) return res.status(400).json({error: 'Données refusées.'});
      const avant = await redis(['HGET', CLE, id]);
      if (t < cs.get(id)) return res.json({ok: true, ignore: true});   // travail d'avant la remise à zéro du compte
      if (avant){ try { const a = JSON.parse(avant); if (a.t > t && a.t >= cs.get(id)) return res.json({ok: true, ignore: true}); } catch(e) {} }   // une sauvegarde plus récente existe déjà
      await redis(['HSET', CLE, id, txt]);
      return res.json({ok: true, t});
    }
    const q = req.query || {};
    if (q.tous){
      const pw = String(req.headers['x-admin'] || '');
      if (crypto.createHash('sha256').update(pw).digest('hex') !== ADMIN_HASH) return res.status(403).json({error: 'Réservé à l\'espace admin.'});
      const a = await redis(['HGETALL', CLE]) || [], out = {};
      const cs = await comptesValides(req);
      for (let i = 0; i + 1 < a.length; i += 2){ try { const v = JSON.parse(a[i + 1]); if (cs.has(a[i]) && v.t >= cs.get(a[i])) out[a[i]] = v; } catch(e) {} }
      return res.json(out);
    }
    const id = String(q.compte || '');
    if (!/^[0-9a-f]{16}$/.test(id)) return res.status(400).json({error: 'Compte manquant.'});
    const v = await redis(['HGET', CLE, id]), cs = await comptesValides(req), j = v ? JSON.parse(v) : null;
    return res.json(j && j.t >= (cs.get(id) || 0) ? j : {t: 0, data: null});
  } catch(e) {
    return res.status(500).json({error: 'Sauvegarde indisponible : ' + e.message});
  }
};
