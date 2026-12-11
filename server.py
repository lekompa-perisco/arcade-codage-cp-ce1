#!/usr/bin/env python3
"""
Serveur local Arcade : voix ElevenLabs (français + anglais) et préparation du déploiement.

  1. Mets ce fichier et ton fichier .env à la racine du site (à côté de index.html).
     Dans .env :   ELEVENLABS_API_KEY=ta_clé
                   ELEVENLABS_VOICE_ID=id_de_la_voix            (voix du Professeur)
                   ELEVENLABS_VOICE_ID_EN=id_voix_anglaise      (facultatif, sinon la même voix)
  2. Lance :  python3 server.py
  3. Ouvre :  http://localhost:8000            (le site)
              http://localhost:8000/deploiement.html   (générer les voix puis publier sur GitHub, ou préparer un zip)

Publier = générer les voix manquantes, puis git add + commit + push (Vercel met le site en ligne tout seul).
Le push utilise ta configuration git habituelle (clé SSH du Mac) : lance le serveur depuis ton Terminal.

La clé reste sur ton ordinateur : elle n'est jamais envoyée au navigateur, ni mise dans le zip.
Aucune installation n'est nécessaire (Python 3 suffit).
"""
import hashlib, json, os, re, subprocess, sys, threading, time, urllib.error, urllib.parse, urllib.request, zipfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get('PORT', '8000'))
SETTINGS = os.path.join(ROOT, '.arcade-voix.json')
PROGRESSION = os.path.join(ROOT, '.progression.json')   # sauvegardes des enfants quand le site tourne en local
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

# ---------- comptes des enfants (prénom + code secret à 4 chiffres) ----------
COMPTES_JS = os.path.join(ROOT, 'donnees', 'comptes.js')
CLASSES = ['Maternelle', 'CP', 'CE1', 'CE2', 'CM1', 'CM2']
def norm_prenom(t):
    import unicodedata
    t = unicodedata.normalize('NFD', str(t or '')); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return ''.join(c for c in t.lower() if c.isascii() and c.isalnum())
def empreinte(prenom, code): return hashlib.sha256((norm_prenom(prenom) + ':' + code).encode('utf-8')).hexdigest()
def lire_comptes():
    try: txt = open(COMPTES_JS, encoding='utf-8').read()
    except FileNotFoundError: return []
    i, j = txt.find('['), txt.rfind(']')
    return json.loads(txt[i:j + 1]) if i >= 0 and j > i else []
def ecrire_comptes(lst):
    head = ("/* Comptes des enfants : prénom, classe, code secret à 4 chiffres (affiché dans l'espace admin, onglet Élèves).\n"
            "   Le site vérifie l'empreinte (prénom + code). Attention : ce fichier est public, le code y est lisible.\n"
            "   Ajouter un compte : python3 server.py --compte \"Prénom\" CE1\n"
            "   Retirer un compte : supprimer sa ligne. Classes : Maternelle, CP, CE1, CE2, CM1, CM2. */\n")
    body = ',\n'.join('  ' + json.dumps(c, ensure_ascii=False) for c in lst)
    tmp = COMPTES_JS + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as fh: fh.write(head + 'window.COMPTES = [\n' + body + '\n];\n')
    os.replace(tmp, COMPTES_JS)
def creer_compte(prenom, classe, code=None, test=False):
    import secrets
    prenom = str(prenom).strip()
    if not norm_prenom(prenom): raise ValueError('prénom vide')
    classe = next((c for c in CLASSES if c.lower() == str(classe).strip().lower()), None)
    if not classe: raise ValueError('classe inconnue : choisis parmi ' + ', '.join(CLASSES))
    lst = lire_comptes(); pris = {c.get('empreinte') for c in lst}
    if code is not None:
        code = str(code)
        if not (len(code) == 4 and code.isdigit()): raise ValueError('le code doit faire 4 chiffres')
        if empreinte(prenom, code) in pris: raise ValueError('ce prénom a déjà ce code')
    else:
        while True:
            code = f'{secrets.randbelow(10000):04d}'
            if empreinte(prenom, code) not in pris and len(set(code)) > 1: break
    c = {'prenom': prenom, 'classe': classe, 'empreinte': empreinte(prenom, code), 'code': code}
    if test: c['test'] = True
    lst.append(c); ecrire_comptes(lst)
    return code, classe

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
    """Les séances du site : celles de seances.json, plus tout dossier qui contient index.html + voix.json
    (une nouvelle séance est donc trouvée toute seule). Les langues viennent de voix.json."""
    lst = [s for s in read_json(os.path.join(ROOT, 'donnees', 'seances.json'), []) if os.path.exists(os.path.join(ROOT, s['dir'], 'index.html'))]
    known = {s['dir'] for s in lst}
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = sorted(d for d in dirs if not d.startswith('.') and d not in ('audio', 'node_modules', '__pycache__'))
        if base.count(os.sep) - ROOT.count(os.sep) >= 3: dirs[:] = []
        if base != ROOT and 'index.html' in files and 'voix.json' in files:
            d = os.path.relpath(base, ROOT).replace(os.sep, '/')
            if d not in known: lst.append({'dir': d}); known.add(d)
    for s in lst:
        vx = read_json(os.path.join(ROOT, s['dir'], 'voix.json'), {})
        s['langs'] = [l for l in ('fr', 'en') if vx.get(l)] or s.get('langs') or ['fr']
    return lst

def credits():
    """Caractères ElevenLabs encore disponibles (None si inconnu)."""
    key = api_key()
    if not key: raise RuntimeError('Clé ElevenLabs introuvable dans .env')
    req = urllib.request.Request(API_BASE + '/v1/user/subscription', headers={'xi-api-key': key})
    try:
        with urllib.request.urlopen(req, timeout=20) as r: d = json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError('ElevenLabs refuse la clé' if e.code == 401 else f'ElevenLabs a répondu {e.code}')
    except urllib.error.URLError as e:
        raise RuntimeError(f'Connexion à ElevenLabs impossible : {e.reason}')
    used, limit = d.get('character_count'), d.get('character_limit')
    return {'remaining': max(0, limit - used) if isinstance(used, int) and isinstance(limit, int) else None, 'used': used, 'limit': limit}

def chars_needed():
    return sum(r['chars'] for r in site_status())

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

# ---------- publication sur GitHub (git add + commit + push) ----------
SECRETS = {'.env', 'server.py', ZIP_NAME, os.path.basename(SETTINGS)}
def git(*args, timeout=120):
    env = dict(os.environ, GIT_TERMINAL_PROMPT='0')   # jamais de question bloquante dans le terminal
    try:
        r = subprocess.run(['git', *args], cwd=ROOT, capture_output=True, text=True, timeout=timeout, env=env)
    except FileNotFoundError: raise RuntimeError("git n'est pas installé sur cet ordinateur")
    except subprocess.TimeoutExpired: raise RuntimeError(f'git {args[0]} ne répond pas (connexion à GitHub ?)')
    out = (r.stdout + r.stderr).strip()
    if out: JOB['log'].append('git ' + ' '.join(a for a in args if not a.startswith('-m')) + '\n' + out)
    if r.returncode: raise RuntimeError(f'git {args[0]} a échoué : ' + (r.stderr.strip() or r.stdout.strip())[:500])
    return r.stdout

# ---------- voix posées sur les vidéos muettes (vidéos faites avec Claude Design, par exemple) ----------
def ffmpeg_bin(nom='ffmpeg'):
    import shutil
    for p in (shutil.which(nom), f'/opt/homebrew/bin/{nom}', f'/usr/local/bin/{nom}'):
        if p and os.path.exists(p): return p
    return None

def video_muette(fp):
    """Vrai si la vidéo n'a pas de piste son, ou une piste son silencieuse."""
    ff = ffmpeg_bin()
    r = subprocess.run([ff, '-v', 'info', '-i', fp, '-map', '0:a:0?', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True, timeout=300)
    m = [l for l in r.stderr.splitlines() if 'max_volume' in l]
    if not m: return True                       # aucune piste son
    try: return float(m[-1].split('max_volume:')[1].split('dB')[0]) < -60
    except Exception: return False

def poser_voix(sdir, lang, url):
    """Si la vidéo locale de l'histoire est muette, y pose les voix de la séance, chacune au début de sa réplique
    (temps dans histoire-temps.json). L'original muet est gardé dans video/.muet/ (jamais publié) : si les voix
    changent, la vidéo est refaite à partir de lui à la publication suivante."""
    temps = read_json(os.path.join(sdir, 'histoire-temps.json'), {}).get(lang)
    if not temps or not url.startswith('video/') or not url.lower().endswith(('.mp4', '.m4v', '.mov', '.webm')): return None   # une animation HTML reçoit ses voix pendant la lecture
    fp = os.path.join(sdir, url)
    if not os.path.exists(fp): return None
    if not ffmpeg_bin(): raise RuntimeError('ffmpeg introuvable : installe-le (brew install ffmpeg) pour ajouter les voix aux vidéos')
    ad = audio_dir(sdir, lang)
    voix = [(t, os.path.join(ad, k + '.mp3')) for k, t in sorted(temps.items(), key=lambda kv: kv[1]) if os.path.exists(os.path.join(ad, k + '.mp3'))]
    if not voix: return None
    sig = hashlib.sha1(json.dumps([[t, hashlib.sha1(open(p, 'rb').read()).hexdigest()] for t, p in voix]).encode()).hexdigest()[:12]
    muet = os.path.join(sdir, 'video', '.muet', os.path.basename(fp))
    vp = os.path.join(sdir, 'video.json'); cfg = read_json(vp, {}); entree = cfg.get(lang) or {}
    if os.path.exists(muet):
        if entree.get('voix') == sig and os.path.getmtime(fp) >= os.path.getmtime(muet): return None   # déjà à jour
        if not video_muette(fp) and entree.get('voix') is None: return None                          # remplacée à la main par une vidéo avec son
        src = muet
    elif video_muette(fp):
        os.makedirs(os.path.dirname(muet), exist_ok=True); os.replace(fp, muet); src = muet
    else:
        return None                                                                                    # la vidéo a déjà son propre son
    cmd = [ffmpeg_bin(), '-v', 'error', '-y', '-i', src]
    for t, p in voix: cmd += ['-i', p]
    f = ''.join(f'[{n+1}:a]adelay={int(t*1000)}:all=1[a{n}];' for n, (t, p) in enumerate(voix))
    f += ''.join(f'[a{n}]' for n in range(len(voix))) + f'amix=inputs={len(voix)}:normalize=0:duration=longest,apad[aout]'
    tmp = fp + '.tmp.mp4'
    cmd += ['-filter_complex', f, '-map', '0:v', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', tmp]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
    if r.returncode:
        if not os.path.exists(fp): os.replace(muet, fp)
        raise RuntimeError('ffmpeg : ' + r.stderr.strip()[-300:])
    os.replace(tmp, fp)
    entree['voix'] = sig; cfg[lang] = entree; write_json(vp, cfg)
    return len(voix)

def poser_voix_partout():
    for s in site_list():
        sdir = os.path.join(ROOT, s['dir'])
        cfg = read_json(os.path.join(sdir, 'video.json'), {})
        for lang, e in cfg.items():
            url = (e or {}).get('url', '') if isinstance(e, dict) else ''
            if not url.startswith('video/'): continue
            JOB['current'] = f"Voix sur la vidéo · {s['dir']} · {lang}"
            try:
                n = poser_voix(sdir, lang, url)
                if n: JOB.setdefault('log', []).append(f"{s['dir']} ({lang}) : {n} voix ajoutées à {url}")
            except Exception as ex:
                JOB.setdefault('errors', []).append(f"{s['dir']} ({lang}) · vidéo : {ex}")

def publish():
    if not os.path.isdir(os.path.join(ROOT, '.git')): raise RuntimeError("Ce dossier n'est pas relié à GitHub (pas de dossier .git)")
    JOB.update(phase='video', current='Voix sur les vidéos…')
    poser_voix_partout()
    JOB.update(phase='git', current='Préparation du commit…')
    git('add', '-A')
    staged = [p for p in git('diff', '--cached', '--name-only', '-z').split('\0') if p]
    bad = [p for p in staged if os.path.basename(p) in SECRETS or os.path.basename(p).startswith('.env')]
    if bad:
        git('reset', '-q', '--', *bad)
        raise RuntimeError('Publication arrêtée : ces fichiers ne doivent jamais aller sur GitHub : ' + ', '.join(bad))
    if staged:
        git('commit', '-q', '-m', f"Mise à jour Arcade · {time.strftime('%d/%m/%Y %H:%M')} ({len(staged)} fichier{'s' if len(staged) > 1 else ''})")
    JOB['current'] = 'Envoi sur GitHub…'
    branch = git('rev-parse', '--abbrev-ref', 'HEAD').strip()
    git('push', 'origin', 'HEAD', timeout=300)
    return {'files': len(staged), 'branch': branch, 'remote': git('remote', 'get-url', 'origin').strip()}

# ---------- génération de tout le site, en arrière-plan ----------
JOB = {'running': False}
JOB_LOCK = threading.Lock()
def deploy_job(mode='zip', force=False, langs=None):
    """mode 'voices' : génère les voix manquantes (seul mode qui consomme des crédits ElevenLabs).
       mode 'publish' : git add + commit + push, sans générer de voix.  mode 'zip' : prépare le zip, sans générer de voix."""
    try:
        if mode == 'voices':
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
                    if any(w in str(e) for w in ('refuse la clé', 'Choisis', 'introuvable', '401', '402', 'quota', 'credits')): break
                JOB['done'] += 1
        elif mode == 'publish':
            JOB['published'] = publish()
        else:
            JOB.update(phase='zip', current='Préparation du zip…')
            JOB['result'] = export_zip()
        JOB['phase'] = 'fini'
    except Exception as e:
        JOB['errors'].append(str(e)); JOB['phase'] = 'erreur'
    finally:
        JOB['running'] = False

# ---------- serveur ----------

def traduire(texte, de='fr', vers='en'):
    """Traduit un texte court avec MyMemory (gratuit, sans clé). Lève une erreur si le service ne répond pas."""
    texte = texte.strip()
    if not texte:
        return ''
    morceaux, cur = [], ''
    for phrase in texte.replace('\n', ' \n ').split('. '):   # MyMemory : 500 caractères max par appel
        if cur and len(cur) + len(phrase) > 450:
            morceaux.append(cur); cur = ''
        cur += (('. ' if cur else '') + phrase)
    if cur:
        morceaux.append(cur)
    sortie = []
    for m in morceaux:
        url = 'https://api.mymemory.translated.net/get?' + urllib.parse.urlencode({'q': m, 'langpair': de + '|' + vers})
        with urllib.request.urlopen(url, timeout=12) as r:
            d = json.loads(r.read().decode('utf-8'))
        t = ((d or {}).get('responseData') or {}).get('translatedText') or ''
        if not t or int(d.get('responseStatus') or 200) != 200:
            raise RuntimeError('Traduction indisponible pour le moment.')
        sortie.append(t)
    return '. '.join(sortie).replace(' \n ', '\n')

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
        if path.lower().endswith(('.mp4', '.webm', '.m4v')) and self.send_range(): return
        return super().do_GET()
    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        try:
            n = int(self.headers.get('Content-Length') or 0)
            if path == '/api/upload': return self.upload(n)
            if path == '/api/upload_video': return self.upload_video(n)
            body = json.loads(self.rfile.read(n) or b'{}') if n else {}
            if path == '/api/progression': return self.progression_post(body)
            return self.api_post(path, body)
        except Exception as e:
            return self.send_json({'error': str(e)}, 400)
    def upload(self, n):
        """Image importée depuis l'espace admin → donnees/images/<nom>."""
        if n <= 0 or n > 5_000_000: return self.send_json({'error': 'Image vide ou trop lourde (5 Mo maximum).'}, 400)
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        name = os.path.basename(qs.get('name', ['image.png'])[0]).lower()
        base, ext = os.path.splitext(name)
        if ext not in ('.png', '.jpg', '.jpeg', '.webp', '.gif'): return self.send_json({'error': 'Format accepté : PNG, JPG, WEBP ou GIF.'}, 400)
        base = ''.join(c if c.isalnum() or c in '-_' else '-' for c in base).strip('-') or 'image'
        idir = os.path.join(ROOT, 'donnees', 'images'); os.makedirs(idir, exist_ok=True)
        dest, i = os.path.join(idir, base + ext), 1
        while os.path.exists(dest): dest = os.path.join(idir, f'{base}-{i}{ext}'); i += 1
        data = self.rfile.read(n)
        with open(dest, 'wb') as fh: fh.write(data)
        return self.send_json({'url': 'donnees/images/' + os.path.basename(dest)})
    # sauvegarde de la progression des enfants, en local (en ligne : api/progression.js sur Vercel)
    def progression_get(self):
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query); db = read_json(PROGRESSION, {})
        if qs.get('tous'):
            h = re.search(r"ADMIN_HASH = '([0-9a-f]{64})'", open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read())
            if not h or hashlib.sha256((self.headers.get('x-admin') or '').encode()).hexdigest() != h.group(1):
                return self.send_json({'error': "Réservé à l'espace admin."}, 403)
            return self.send_json(db)
        return self.send_json(db.get(qs.get('compte', [''])[0]) or {'t': 0, 'data': None})
    def progression_post(self, b):
        cid = str(b.get('compte', ''))
        ids = {c.get('empreinte', '')[:16] for c in lire_comptes()}
        if not re.fullmatch(r'[0-9a-f]{16}', cid) or cid not in ids: return self.send_json({'error': 'Compte inconnu.'}, 403)
        with _file_lock:
            db = read_json(PROGRESSION, {}); t = b.get('t') or time.time() * 1000
            if (db.get(cid) or {}).get('t', 0) > t: return self.send_json({'ok': True, 'ignore': True})
            db[cid] = {'t': t, 'data': b.get('data') or {}}; write_json(PROGRESSION, db)
        return self.send_json({'ok': True, 't': t})
    def upload_video(self, n):
        """Vidéo (ou animation HTML) de l'histoire importée depuis le Script oral → <séance>/video/<nom>.mp4 ou .html (lue en continu, jamais gardée en mémoire)."""
        if n <= 0: return self.send_json({'error': 'Fichier vide.'}, 400)
        if n > 95_000_000: return self.send_json({'error': 'Vidéo trop lourde (95 Mo maximum, limite de GitHub) : mets-la sur Vimeo et colle le lien.'}, 400)
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        sdir = safe_dir(qs.get('dir', [''])[0])
        name = os.path.basename(qs.get('name', ['histoire.mp4'])[0]).lower()
        base, ext = os.path.splitext(name)
        if ext == '.htm': ext = '.html'
        if ext not in ('.mp4', '.webm', '.m4v', '.html'): return self.send_json({'error': 'Formats acceptés : vidéo MP4 (ou WEBM), ou animation HTML.'}, 400)
        base = ''.join(c if c.isalnum() or c in '-_' else '-' for c in base).strip('-') or 'histoire'
        vdir = os.path.join(sdir, 'video'); os.makedirs(vdir, exist_ok=True)
        dest, i = os.path.join(vdir, base + ext), 1
        while os.path.exists(dest): dest = os.path.join(vdir, f'{base}-{i}{ext}'); i += 1
        tmp, left = dest + '.tmp', n
        with open(tmp, 'wb') as fh:
            while left > 0:
                chunk = self.rfile.read(min(1 << 20, left))
                if not chunk: break
                fh.write(chunk); left -= len(chunk)
        if left: os.remove(tmp); return self.send_json({'error': 'Import interrompu.'}, 400)
        # même vidéo déjà importée (ou déjà munie des voix) : on reprend celle-là au lieu d'en faire une copie « -1 »
        empreinte_f = lambda p: hashlib.sha1(open(p, 'rb').read()).hexdigest()
        h_new = empreinte_f(tmp)
        for f in sorted(os.listdir(vdir)):
            p = os.path.join(vdir, f)
            for cand in (p, os.path.join(vdir, '.muet', f)):
                if f.endswith(ext) and os.path.isfile(cand) and os.path.getsize(cand) == os.path.getsize(tmp) and empreinte_f(cand) == h_new:
                    os.remove(tmp); return self.send_json({'url': 'video/' + f})
        os.replace(tmp, dest)
        return self.send_json({'url': 'video/' + os.path.basename(dest)})
    def send_range(self):
        """Lecture des vidéos par morceaux (nécessaire pour Safari / iPad)."""
        fp = self.translate_path(self.path)
        if not os.path.isfile(fp): return False
        size = os.path.getsize(fp)
        rng = self.headers.get('Range', '')
        start, end = 0, size - 1
        if rng.startswith('bytes='):
            a, _, b = rng[6:].split(',')[0].partition('-')
            try:
                if a: start = int(a); end = int(b) if b else size - 1
                else: start = max(0, size - int(b))
            except ValueError: start, end = 0, size - 1
            end = min(end, size - 1)
            if start > end: self.send_response(416); self.send_header('Content-Range', f'bytes */{size}'); self.end_headers(); return True
            self.send_response(206); self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        else: self.send_response(200)
        self.send_header('Content-Type', 'video/webm' if fp.endswith('.webm') else 'video/mp4')
        self.send_header('Accept-Ranges', 'bytes'); self.send_header('Content-Length', str(end - start + 1)); self.end_headers()
        with open(fp, 'rb') as fh:
            fh.seek(start); left = end - start + 1
            try:
                while left > 0:
                    chunk = fh.read(min(1 << 20, left))
                    if not chunk: break
                    self.wfile.write(chunk); left -= len(chunk)
            except (BrokenPipeError, ConnectionResetError): pass
        return True
    def api_get(self, path):
        d, lang = self.q()
        if path == '/api/progression': return self.progression_get()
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
        if path == '/api/credits': return self.send_json(credits())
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
        if path == '/api/video':   # vidéo de l'histoire du Professeur (lien Vimeo, lien MP4 ou fichier importé)
            sdir = safe_dir(d); url = str(body.get('url', '')).strip()[:500]
            vp = os.path.join(sdir, 'video.json'); cfg = read_json(vp, {}); cfg[lang] = {'url': url}
            write_json(vp, cfg)
            return self.send_json({'ok': True})
        if path == '/api/texts':
            sdir = safe_dir(d); write_json(os.path.join(sdir, 'texts_en.json' if lang == 'en' else 'texts.json'), body)
            return self.send_json({'ok': True})
        if path == '/api/perso':   # modifications de l'espace admin (blocs, séances)
            if not isinstance(body, dict): raise ValueError('contenu invalide')
            data = json.dumps(body, ensure_ascii=False, indent=1)
            if len(data) > 500_000: raise ValueError('contenu trop gros')
            p = os.path.join(ROOT, 'donnees', 'parcours-perso.js'); tmp = p + '.tmp'
            with open(tmp, 'w', encoding='utf-8') as fh:
                fh.write("/* Modifications faites dans l'espace admin (écrit par le serveur local). */\nwindow.PARCOURS_PERSO = " + data + ";\n")
            os.replace(tmp, p)
            return self.send_json({'ok': True})
        if path == '/api/traduire':   # traduction FR -> EN des textes de l'éditeur (service gratuit MyMemory, sans clé)
            return self.send_json({'texte': traduire(str((body or {}).get('texte', ''))[:2000])})
        if path == '/api/exercice':   # exercice de rattrapage : « IA de test » gratuite, sans clé (ia_test.py)
            import ia_test
            return self.send_json(ia_test.generer(body if isinstance(body, dict) else {}))
        if path == '/api/apparence':   # éditeur en direct : thème, textes et images de tout le site
            if not isinstance(body, dict): raise ValueError('contenu invalide')
            out = {'theme': body.get('theme') if isinstance(body.get('theme'), dict) else {},
                   'textes': {l: v for l, v in (body.get('textes') or {}).items() if l in ('fr', 'en') and isinstance(v, dict)},
                   'images': body.get('images') if isinstance(body.get('images'), dict) else {},
                   'masques': {pg: [k for k in l if isinstance(k, str)] for pg, l in (body.get('masques') or {}).items() if isinstance(pg, str) and isinstance(l, list) and l}}
            if len(json.dumps(out, ensure_ascii=False)) > 3_000_000: raise ValueError('contenu trop gros')
            write_json(os.path.join(ROOT, 'donnees', 'apparence.json'), out)
            return self.send_json({'ok': True})
        if path == '/api/export': return self.send_json(export_zip())
        if path == '/api/deploy/start':
            mode = body.get('mode') if body.get('mode') in ('voices', 'publish', 'zip') else 'zip'
            if mode == 'voices':   # jamais de crédits dépensés sans accord explicite sur le coût
                need = chars_needed()
                if not need: return self.send_json({'error': 'Toutes les voix sont déjà à jour : rien à générer.'}, 400)
                ok = body.get('confirm_chars')
                if not isinstance(ok, (int, float)) or need > ok:
                    return self.send_json({'error': f'Le coût a changé ({need} caractères) : recharge la page et confirme à nouveau.'}, 409)
                try: rem = credits().get('remaining')
                except Exception: rem = None
                if rem is not None and need > rem:
                    return self.send_json({'error': f'Pas assez de crédits ElevenLabs : il faut {need} caractères, il en reste {rem}. Rien n\'a été lancé.'}, 402)
            with JOB_LOCK:
                if JOB.get('running'): return self.send_json({'error': 'Une tâche est déjà en cours.'}, 409)
                JOB.clear(); JOB.update(running=True, phase='préparation', done=0, total=0, current='', errors=[], log=[], result=None, published=None, mode=mode, started=time.time())
            threading.Thread(target=deploy_job, args=(mode,), daemon=True).start()
            return self.send_json({'ok': True})
        return self.send_json({'error': 'inconnu'}, 404)

if __name__ == '__main__':
    if '--compte' in sys.argv[1:]:   # python3 server.py --compte "Prénom" CLASSE [CODE]
        a = [x.encode('utf-8', 'surrogateescape').decode('utf-8', 'replace') for x in sys.argv[sys.argv.index('--compte') + 1:]]   # accents tapés dans un terminal mal réglé
        if len(a) < 2: print('Utilisation : python3 server.py --compte "Prénom" CLASSE   (classes : ' + ', '.join(CLASSES) + ')'); sys.exit(1)
        try: code, classe = creer_compte(a[0], a[1], a[2] if len(a) > 2 else None)
        except ValueError as e: print('Compte non créé :', e); sys.exit(1)
        print(f"Compte créé : {a[0].strip()} ({classe}) · code secret : {code}")
        print("  Il est aussi affiché dans l'espace admin (onglet Élèves). Publie le site pour que le compte marche en ligne.")
        sys.exit(0)
    if '--export' in sys.argv[1:]:   # zip du site prêt à déployer, sans lancer le serveur
        r = export_zip()
        print(f"Arcade · export prêt : {r['dest']}")
        print(f"  {r['voices']} fichiers de voix inclus")
        for m in r['missing']: print(f"  Voix manquantes : {m}")
        for m in r['stale']: print(f"  Voix à régénérer : {m}")
        sys.exit(0)
    try: srv = ThreadingHTTPServer(('127.0.0.1', PORT), Handler)
    except OSError as e:
        if e.errno in (48, 98):
            print(f"Le port {PORT} est déjà utilisé : le serveur de l'Arcade tourne sûrement déjà (ouvre http://localhost:{PORT}).")
            print(f"  Pour l'arrêter : lsof -ti :{PORT} | xargs kill   · ou lance sur un autre port : PORT=8001 python3 server.py")
            sys.exit(1)
        raise
    print(f"Arcade · serveur local sur http://localhost:{PORT}")
    print(f"  Clé ElevenLabs : {'trouvée' if api_key() else 'introuvable (ajoute ELEVENLABS_API_KEY dans .env)'}")
    print(f"  Voix français : {voice_for('fr') or '—'} · voix anglais : {voice_for('en') or '—'}")
    print(f"  Générer les voix et publier : http://localhost:{PORT}/deploiement.html")
    print("  (Ctrl+C pour arrêter)")
    try: srv.serve_forever()
    except KeyboardInterrupt: pass
