#!/usr/bin/env python3
"""
Serveur local Arcade : voix ElevenLabs (français + anglais) et préparation du déploiement.

  1. Mets ce fichier et ton fichier .env à la racine du site (à côté de index.html).
     Dans .env :   ELEVENLABS_API_KEY=ta_clé
                   ELEVENLABS_VOICE_ID=id_de_la_voix            (voix du Professeur)
                   ELEVENLABS_VOICE_ID_EN=id_voix_anglaise      (facultatif, sinon la même voix)
  2. Lance :  python3 server.py
  3. Ouvre :  http://localhost:8000            (le site)
              http://localhost:8000/deploiement.html   (générer toutes les voix + zip à déployer)

La clé reste sur ton ordinateur : elle n'est jamais envoyée au navigateur, ni mise dans le zip.
Aucune installation n'est nécessaire (Python 3 suffit).
"""
import hashlib, json, os, sys, threading, time, urllib.error, urllib.parse, urllib.request, zipfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get('PORT', '8000'))
SETTINGS = os.path.join(ROOT, '.arcade-voix.json')
ZIP_NAME = 'arcade-site.zip'
EXCLUDE = {'server.py', ZIP_NAME, 'deploiement.html'}

# ---------- configuration (.env + réglages choisis dans la page) ----------
def load_env():
    env = {}
    for name in ('.env',):
        p = os.path.join(ROOT, name)
        if os.path.exists(p):
            for line in open(p, encoding='utf-8'):
                line = line.strip()
                if not line or line.startswith('#') or '=' not in line: continue
                k, v = line.split('=', 1)
                k = k.strip(); k = k[7:].strip() if k.startswith('export ') else k
                env[k] = v.strip().strip('"').strip("'")
    env.update({k: v for k, v in os.environ.items() if k.startswith('ELEVEN')})
    return env

def first(env, *names):
    for n in names:
        if env.get(n): return env[n]
    return ''

def api_key(): return first(load_env(), 'ELEVENLABS_API_KEY', 'ELEVEN_API_KEY', 'XI_API_KEY', 'ELEVENLABS_KEY', 'API_KEY')

def settings():
    try: return json.load(open(SETTINGS, encoding='utf-8'))
    except Exception: return {}

def voice_for(lang):
    st, env = settings(), load_env()
    base = first(env, 'ELEVENLABS_VOICE_ID', 'ELEVEN_VOICE_ID', 'VOICE_ID', 'ELEVENLABS_VOICE')
    if lang == 'en':
        return st.get('voice_en') or first(env, 'ELEVENLABS_VOICE_ID_EN', 'VOICE_ID_EN') or st.get('voice_fr') or base
    return st.get('voice_fr') or base

API_BASE = os.environ.get('ELEVENLABS_API_BASE', 'https://api.elevenlabs.io')
MODEL = lambda: first(load_env(), 'ELEVENLABS_MODEL', 'ELEVENLABS_MODEL_ID') or 'eleven_multilingual_v2'

# ---------- fichiers d'une séance ----------
def safe_dir(d):
    d = (d or '').strip('/')
    p = os.path.normpath(os.path.join(ROOT, d))
    if not p.startswith(ROOT) or not os.path.exists(os.path.join(p, 'index.html')):
        raise ValueError('Séance introuvable : ' + (d or '(racine)'))
    return p

def audio_dir(sdir, lang):
    return os.path.join(sdir, 'audio', 'en') if lang == 'en' else os.path.join(sdir, 'audio')

def read_json(p, default):
    try: return json.load(open(p, encoding='utf-8'))
    except Exception: return default

def write_json(p, data):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    tmp = p + '.tmp'
    json.dump(data, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    os.replace(tmp, p)

plain = lambda t: str(t or '').replace('**', '').replace('\n', ' ').strip()
ver = lambda t: hashlib.sha1(plain(t).encode('utf-8')).hexdigest()[:10]

def items_for(sdir, lang):
    """Toutes les phrases dites d'une séance : textes par défaut (voix.json) + textes modifiés dans le Script oral."""
    vx = read_json(os.path.join(sdir, 'voix.json'), {}).get(lang, {})
    over = read_json(os.path.join(sdir, 'texts_en.json' if lang == 'en' else 'texts.json'), {})
    out = {k: over.get(k, v) for k, v in vx.items()}
    for c in over.get('_custom', []) or []:
        if c.get('type') == 'dit' and c.get('k') in over: out[c['k']] = over[c['k']]
    return out

def plan(sdir, lang, items):
    ad = audio_dir(sdir, lang); done = read_json(os.path.join(ad, '.textes.json'), {})
    missing, stale = [], []
    for k, t in items.items():
        if not plain(t): continue
        if not os.path.exists(os.path.join(ad, k + '.mp3')): missing.append(k)
        elif k in done and done[k] != plain(t): stale.append(k)
    return missing, stale

_file_lock = threading.Lock()
def tts(sdir, lang, key_id, text, force=False):
    """Génère audio/<id>.mp3 (ou audio/en/<id>.mp3). Renvoie True si la voix existait déjà (rien à faire)."""
    ad = audio_dir(sdir, lang); mp3 = os.path.join(ad, key_id + '.mp3')
    done_p = os.path.join(ad, '.textes.json')
    with _file_lock: done = read_json(done_p, {})
    if not force and os.path.exists(mp3) and done.get(key_id, plain(text)) == plain(text):
        return True
    key, voice = api_key(), voice_for(lang)
    if not key: raise RuntimeError('Clé ElevenLabs introuvable : ajoute ELEVENLABS_API_KEY=ta_clé dans le fichier .env')
    if not voice: raise RuntimeError("Choisis d'abord une voix (ou ajoute ELEVENLABS_VOICE_ID dans .env)")
    body = json.dumps({'text': plain(text), 'model_id': MODEL()}).encode('utf-8')
    url = f"{API_BASE}/v1/text-to-speech/{urllib.parse.quote(voice)}?output_format=mp3_44100_128"
    for attempt in range(4):
        req = urllib.request.Request(url, data=body, method='POST', headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
        try:
            with urllib.request.urlopen(req, timeout=90) as r: audio = r.read()
            break
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')[:300]
            if e.code == 401: raise RuntimeError('ElevenLabs refuse la clé (vérifie ELEVENLABS_API_KEY dans .env)')
            if e.code in (429, 500, 502, 503) and attempt < 3: time.sleep(2 + attempt * 3); continue
            raise RuntimeError(f'ElevenLabs a répondu {e.code} : {msg}')
        except urllib.error.URLError as e:
            if attempt < 3: time.sleep(2); continue
            raise RuntimeError(f'Connexion à ElevenLabs impossible : {e.reason}')
    os.makedirs(ad, exist_ok=True)
    open(mp3, 'wb').write(audio)
    with _file_lock:
        done = read_json(done_p, {}); done[key_id] = plain(text); write_json(done_p, done)
        man_p = os.path.join(ad, 'manifest.json'); man = read_json(man_p, {}); man[key_id] = ver(text); write_json(man_p, man)
    return False

def site_list():
    lst = read_json(os.path.join(ROOT, 'seances.json'), [])
    return [s for s in lst if os.path.exists(os.path.join(ROOT, s['dir'], 'index.html'))]

def site_status():
    rows = []
    for s in site_list():
        sdir = os.path.join(ROOT, s['dir'])
        for lang in s.get('langs', ['fr']):
            items = items_for(sdir, lang); missing, stale = plan(sdir, lang, items)
            todo = missing + stale
            rows.append({'dir': s['dir'], 'lang': lang, 'total': len(items), 'missing': len(missing), 'stale': len(stale),
                         'chars': sum(len(plain(items[k])) for k in todo)})
    return rows

def export_zip():
    """Zip du site prêt à déployer : tout sauf la clé, le serveur et les fichiers de travail."""
    dest = os.path.join(ROOT, ZIP_NAME); tmp = dest + '.tmp'; n_voices = 0
    with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, dirs, files in os.walk(ROOT):
            dirs[:] = sorted(d for d in dirs if not d.startswith('.') and d != '__pycache__' and d != 'node_modules')
            for f in sorted(files):
                rel = os.path.relpath(os.path.join(base, f), ROOT)
                if f.startswith('.') or f in EXCLUDE or f.endswith(('.py', '.tmp', '.zip')): continue
                z.write(os.path.join(base, f), rel)
                if f.endswith('.mp3'): n_voices += 1
    os.replace(tmp, dest)
    missing, stale = [], []
    for r in site_status():
        if r['missing']: missing.append(f"{r['dir']} ({r['lang']}) : {r['missing']}")
        if r['stale']: stale.append(f"{r['dir']} ({r['lang']}) : {r['stale']}")
    return {'dest': dest, 'url': '/' + ZIP_NAME, 'voices': n_voices, 'missing': missing, 'stale': stale}

# ---------- génération de tout le site, en arrière-plan ----------
JOB = {'running': False}
JOB_LOCK = threading.Lock()
def deploy_job(force, langs):
    try:
        todo = []
        for s in site_list():
            sdir = os.path.join(ROOT, s['dir'])
            for lang in s.get('langs', ['fr']):
                if langs and lang not in langs: continue
                items = items_for(sdir, lang)
                keys = [k for k, t in items.items() if plain(t)] if force else sum(plan(sdir, lang, items), [])
                todo += [(s['dir'], sdir, lang, k, items[k]) for k in keys]
        JOB.update(total=len(todo), done=0, phase='voix')
        for d, sdir, lang, k, text in todo:
            JOB['current'] = f'{d} · {lang} · {k}'
            try: tts(sdir, lang, k, text, force=force)
            except Exception as e:
                JOB['errors'].append(f'{d} · {lang} · {k} : {e}')
                if 'refuse la clé' in str(e) or 'Choisis' in str(e) or 'introuvable' in str(e): break
            JOB['done'] += 1
        JOB.update(phase='zip', current='Préparation du zip…')
        JOB['result'] = export_zip()
        JOB['phase'] = 'fini'
    except Exception as e:
        JOB['errors'].append(str(e)); JOB['phase'] = 'erreur'
    finally:
        JOB['running'] = False

# ---------- serveur ----------
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw): super().__init__(*a, directory=ROOT, **kw)
    def log_message(self, fmt, *args):
        if args and '/api/' in str(args[0]): return
        sys.stderr.write('  ' + (fmt % args) + '\n')
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def send_json(self, data, code=200):
        b = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(code); self.send_header('Content-Type', 'application/json; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def blocked(self):
        parts = urllib.parse.urlparse(self.path).path.strip('/').split('/')
        return any(p.startswith('.') for p in parts if p) or parts[-1] == 'server.py' or parts[-1].endswith('.py')
    def q(self):
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        return (qs.get('dir', [''])[0], qs.get('lang', ['fr'])[0] if qs.get('lang', ['fr'])[0] in ('fr', 'en') else 'fr')
    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if path.startswith('/api/'):
            try: return self.api_get(path)
            except Exception as e: return self.send_json({'error': str(e)}, 400)
        if self.blocked(): return self.send_error(404)
        return super().do_GET()
    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        try:
            n = int(self.headers.get('Content-Length') or 0)
            body = json.loads(self.rfile.read(n) or b'{}') if n else {}
            return self.api_post(path, body)
        except Exception as e:
            return self.send_json({'error': str(e)}, 400)
    def api_get(self, path):
        d, lang = self.q()
        if path == '/api/status': return self.send_json({'key': bool(api_key()), 'voice_id': voice_for(lang), 'voice_fr': voice_for('fr'), 'voice_en': voice_for('en'), 'model': MODEL()})
        if path == '/api/voices':
            key = api_key()
            if not key: return self.send_json({'error': 'Clé ElevenLabs introuvable dans .env'}, 400)
            req = urllib.request.Request(API_BASE + '/v1/voices', headers={'xi-api-key': key})
            try:
                with urllib.request.urlopen(req, timeout=30) as r: data = json.load(r)
            except urllib.error.HTTPError as e:
                return self.send_json({'error': 'ElevenLabs refuse la clé' if e.code == 401 else f'ElevenLabs a répondu {e.code}'}, 400)
            voices = [{'id': v.get('voice_id'), 'name': v.get('name'), 'lang': (v.get('labels') or {}).get('language') or (v.get('labels') or {}).get('accent') or '',
                       'desc': (v.get('labels') or {}).get('description') or (v.get('labels') or {}).get('use_case') or ''} for v in data.get('voices', [])]
            return self.send_json({'voices': voices})
        if path == '/api/site': return self.send_json({'rows': site_status(), 'job': JOB})
        if path == '/api/deploy/status': return self.send_json(JOB)
        return self.send_json({'error': 'inconnu'}, 404)
    def api_post(self, path, body):
        d, lang = self.q()
        if path == '/api/settings':
            st = settings(); st['voice_en' if lang == 'en' else 'voice_fr'] = body.get('voice_id', ''); write_json(SETTINGS, st)
            return self.send_json({'ok': True})
        if path == '/api/tts':
            sdir = safe_dir(d); k = str(body.get('id', ''))
            if not k or '/' in k or k.startswith('.'): raise ValueError('identifiant de phrase invalide')
            cached = tts(sdir, lang, k, body.get('text', ''), force=bool(body.get('force')))
            return self.send_json({'cached': cached})
        if path == '/api/plan':
            sdir = safe_dir(d); missing, stale = plan(sdir, lang, body.get('items') or items_for(sdir, lang))
            return self.send_json({'missing': missing, 'stale': stale})
        if path == '/api/texts':
            sdir = safe_dir(d); write_json(os.path.join(sdir, 'texts_en.json' if lang == 'en' else 'texts.json'), body)
            return self.send_json({'ok': True})
        if path == '/api/export': return self.send_json(export_zip())
        if path == '/api/deploy/start':
            with JOB_LOCK:
                if JOB.get('running'): return self.send_json({'error': 'Une génération est déjà en cours.'}, 409)
                JOB.clear(); JOB.update(running=True, phase='préparation', done=0, total=0, current='', errors=[], result=None, started=time.time())
            threading.Thread(target=deploy_job, args=(bool(body.get('force')), body.get('langs')), daemon=True).start()
            return self.send_json({'ok': True})
        return self.send_json({'error': 'inconnu'}, 404)

if __name__ == '__main__':
    print(f"Arcade · serveur local sur http://localhost:{PORT}")
    print(f"  Clé ElevenLabs : {'trouvée' if api_key() else 'introuvable (ajoute ELEVENLABS_API_KEY dans .env)'}")
    print(f"  Voix français : {voice_for('fr') or '—'} · voix anglais : {voice_for('en') or '—'}")
    print(f"  Préparer le déploiement : http://localhost:{PORT}/deploiement.html")
    print("  (Ctrl+C pour arrêter)")
    try: ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
    except KeyboardInterrupt: pass
