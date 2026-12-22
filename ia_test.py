"""
« IA de test » : générateur d'exercices de rattrapage, gratuit et sans clé d'API.

Appelé par server.py sur POST /api/exercice quand un enfant termine un atelier.
Il reçoit les notions à approfondir et fabrique un petit exercice jouable dans le cahier :
  - CP / Maternelle (famille "cp") : un quadrillage avec un robot, une étoile et des rochers.
      mode "ecrire"  : écrire le programme de flèches qui mène le robot à l'étoile ;
      mode "reparer" : un programme avec une flèche oubliée (?) ou une flèche fausse à corriger.
  - CM1 / CM2 (famille "cm") : 3 questions à choix (boucles, conditions, variables, débogage).

Plus tard, une vraie IA (Claude) pourra remplacer generer() : elle devra renvoyer le même format.
"""
import random
import time
from collections import deque

FLECHES = {'h': (0, -1), 'b': (0, 1), 'g': (-1, 0), 'd': (1, 0)}


def _chemin(w, h, dep, cible, obstacles):
    """Plus court chemin en flèches (BFS), ou None."""
    prev, q = {dep: None}, deque([dep])
    while q:
        p = q.popleft()
        if p == cible:
            out = []
            while prev[p]:
                p0, f = prev[p]; out.append(f); p = p0
            return out[::-1]
        for f, (dx, dy) in FLECHES.items():
            n = (p[0] + dx, p[1] + dy)
            if 0 <= n[0] < w and 0 <= n[1] < h and n not in obstacles and n not in prev:
                prev[n] = (p, f); q.append(n)
    return None


def _simule(w, h, dep, cible, obstacles, prog):
    x, y = dep
    for f in prog:
        if f not in FLECHES: return False
        dx, dy = FLECHES[f]; x, y = x + dx, y + dy
        if not (0 <= x < w and 0 <= y < h) or (x, y) in obstacles: return False
    return (x, y) == cible


def _grille(rnd, mode, avec_obstacles, oubli):
    w, h = 5, 4
    for _ in range(500):
        cases = [(x, y) for x in range(w) for y in range(h)]
        dep, cible = rnd.sample(cases, 2)
        d = abs(dep[0] - cible[0]) + abs(dep[1] - cible[1])
        if not 3 <= d <= 5: continue
        obstacles = set()
        if avec_obstacles:
            # au moins un rocher sur une ligne droite entre le départ et l'étoile, pour obliger à contourner
            libres = [c for c in cases if c not in (dep, cible)]
            obstacles = set(rnd.sample(libres, rnd.choice([1, 2])))
        ch = _chemin(w, h, dep, cible, obstacles)
        if not ch or not 3 <= len(ch) <= 7: continue
        if avec_obstacles and len(ch) == d and rnd.random() < .7: continue   # on préfère un vrai détour
        ex = {'w': w, 'h': h, 'depart': list(dep), 'cible': list(cible), 'obstacles': [list(o) for o in sorted(obstacles)], 'solution': ch}
        if mode == 'reparer':
            prog, i = list(ch), rnd.randrange(len(ch))
            if oubli:
                prog[i] = None
            else:
                fausses = [f for f in FLECHES if f != ch[i] and not _simule(w, h, dep, cible, obstacles, ch[:i] + [f] + ch[i + 1:])]
                if not fausses: continue
                prog[i] = rnd.choice(fausses)
            ex['programme'], ex['erreur'] = prog, i
        return ex
    return None


def _qcm_cm(rnd, txt, famille='cm'):
    qs = []
    def choix(bonne, autres):
        l = [str(bonne)] + list(dict.fromkeys(str(a) for a in autres if str(a) != str(bonne)))[:2]
        rnd.shuffle(l); return l
    def boucle():
        n, k = rnd.randint(2, 5), rnd.randint(2, 4)
        return {'q': f'Le robot fait : répète {n} fois [ avance de {k} pas ]. Combien de pas fait-il en tout ?', 'choix': choix(n * k, [n + k, n * k + k, n * k - 1]), 'bonne': str(n * k)}
    def boucle_cp():
        n, k = rnd.randint(2, 3), rnd.randint(1, 2)
        s = 's' if k > 1 else ''
        return {'q': f'Le robot fait : répète {n} fois [ avance de {k} case{s} ]. De combien de cases avance-t-il ?', 'choix': choix(n * k, [n + k, n * k + 1, n * k + 2]), 'bonne': str(n * k)}
    def imbriquee():
        a, b = rnd.randint(2, 4), rnd.randint(2, 4)
        return {'q': f'Répète {a} fois [ répète {b} fois [ saute ] ]. Combien de sauts en tout ?', 'choix': choix(a * b, [a + b, a * b + a, b]), 'bonne': str(a * b)}
    def condition():
        devant = rnd.random() < .5
        bonne = 'Il tourne' if devant else 'Il avance'
        return {'q': f'Si un astéroïde est devant, alors le vaisseau tourne, sinon il avance. {"Il y a un astéroïde devant." if devant else "Il n’y a rien devant."} Que fait le vaisseau ?', 'choix': choix(bonne, ['Il avance' if devant else 'Il tourne', 'Il s’arrête']), 'bonne': bonne}
    def variable():
        a, b, c = rnd.randint(2, 9), rnd.randint(1, 6), rnd.randint(1, 4)
        r = a + b - c
        return {'q': f'carburant = {a}. Ensuite : ajouter {b} à carburant, puis ajouter -{c} à carburant. Combien vaut carburant ?', 'choix': choix(r, [a + b + c, a + b, r + 1]), 'bonne': str(r)}
    def debug():
        n = rnd.randint(3, 6)
        return {'q': f'Le vaisseau doit avancer de {n} cases. Le programme dit : répète {n + 1} fois [ avance ]. Où est le bug ?', 'choix': choix('Le nombre de tours', ['L’instruction avance', 'Il n’y a pas de bug']), 'bonne': 'Le nombre de tours'}
    if famille == 'cp': return [boucle_cp() for _ in range(3)]
    pool = []
    if 'imbriqu' in txt or 'dans une boucle' in txt: pool.append(imbriquee)
    if 'boucle' in txt or 'répète' in txt: pool.append(boucle)
    if 'condition' in txt or 'capteur' in txt or 'si…' in txt: pool.append(condition)
    if 'variable' in txt or 'ajoute' in txt: pool.append(variable)
    if 'bug' in txt or 'débog' in txt: pool.append(debug)
    if not pool: pool = [boucle, condition, variable]
    while len(qs) < 3:
        qs.append(pool[len(qs) % len(pool)]())
    return qs


def generer(body):
    rnd = random.Random()
    notions = [str(x)[:240] for x in (body.get('notions') or []) if x][:6]
    famille = 'cm' if body.get('famille') == 'cm' else 'cp'
    txt = ' '.join(notions).lower()
    base = {'id': f'{int(time.time() * 1000):x}{rnd.randrange(4096):03x}', 'genere': int(time.time() * 1000), 'source': 'ia-test', 'notions': notions}
    if famille == 'cm':
        return dict(base, type='qcm', titre='Exercice du jour', consigne='Réponds juste aux 3 questions pour continuer ton aventure.', questions=_qcm_cm(rnd, txt))
    if 'boucle' in txt and not any(w in txt for w in ('bug', 'débog', 'debug')):   # CP → CE2, notion de boucle : 3 questions très courtes
        return dict(base, type='qcm', titre='Exercice du jour', consigne='Réponds juste aux 3 questions pour continuer ton aventure.', questions=_qcm_cm(rnd, txt, 'cp'))
    reparer = any(w in txt for w in ('bug', 'débog', 'debug', 'oubli', 'manqu', 'répar'))
    oubli = any(w in txt for w in ('oubli', 'manqu')) or (reparer and rnd.random() < .5)
    obstacles = any(w in txt for w in ('obstacle', 'contourn', 'rocher', 'météorite')) or rnd.random() < .5
    mode = 'reparer' if reparer else 'ecrire'
    g = _grille(rnd, mode, obstacles, oubli) or _grille(rnd, 'ecrire', False, False)
    if mode == 'reparer' and 'programme' not in g: mode = 'ecrire'
    consigne = ('Écris le programme de flèches qui amène le robot jusqu’à l’étoile' + (', sans toucher les rochers.' if g['obstacles'] else '.')) if mode == 'ecrire' else \
               ('Il manque une flèche dans ce programme (?). Touche-la et choisis la bonne flèche.' if None in g['programme'] else 'Ce programme a un bug : une flèche est fausse. Touche-la et remplace-la.')
    return dict(base, type='grille', mode=mode, titre='Exercice du jour', consigne=consigne, **g)


if __name__ == '__main__':   # essai rapide : python3 ia_test.py
    import json
    for n in (['Bug : une flèche oubliée'], ['Séquences multiples avec 1 obstacle : contourner.'], ['Boucle : « répète N fois »', 'Variable']):
        print(json.dumps(generer({'notions': n, 'famille': 'cm' if 'Boucle' in n[0] else 'cp'}), ensure_ascii=False))
