/* Le Professeur Pile Poil en pixel art (style jeu de course 16 bits), animé comme un dessin animé :
   - sa bouche bouge pendant qu'il parle (voix ElevenLabs ou voix de secours) ;
   - il cligne des yeux de temps en temps ;
   - il sautille en marchant, s'écrase un peu en s'arrêtant, respire au repos et gesticule en parlant ;
   - les déplacements sont souples et les objets flottent, comme dans un dessin animé.
   Images : commun/marque/prof-pixel*.png. Chargé à la fin des pages des KodeQuests. */
(function(){
  const F = {base: '/commun/marque/prof-pixel.png', parle: '/commun/marque/prof-pixel-parle.png', cligne: '/commun/marque/prof-pixel-cligne.png'};
  Object.values(F).forEach(u => { const i = new Image(); i.src = u; });
  const st = document.createElement('style');
  st.textContent = `img[src*="prof-pixel"]{image-rendering:pixelated;image-rendering:crisp-edges;transform-origin:50% 100%}
/* Dessin animé : déplacements souples (accélère puis ralentit) au lieu de sauts image par image */
.layers .actor{transition:left 1.4s cubic-bezier(.45,.05,.35,1),top 1.4s cubic-bezier(.45,.05,.35,1)!important}
/* au repos : il respire (léger écrasement / étirement, pieds au sol) */
img[src*="prof-pixel"].bob{animation:profRespire 2.6s ease-in-out infinite}
@keyframes profRespire{0%,100%{transform:scale(1,1)}50%{transform:scale(1.025,.975) translateY(.5%)}}
/* quand il parle : il hoche la tête et fait des gestes */
img[src*="prof-pixel"].dit{animation:profParle .9s ease-in-out infinite}
@keyframes profParle{0%,100%{transform:rotate(0) scale(1,1)}25%{transform:rotate(-2.5deg) scale(1.02,.98)}50%{transform:rotate(0) scale(.99,1.02) translateY(-1.5%)}75%{transform:rotate(2deg) scale(1.02,.98)}}
/* en marchant : il sautille, penché vers l'avant */
img[src*="prof-pixel"].marche{animation:profMarche .42s ease-in-out infinite}
@keyframes profMarche{0%,100%{transform:translateY(0) rotate(-5deg) scale(1.04,.96)}50%{transform:translateY(-9%) rotate(5deg) scale(.97,1.04)}}
/* à l'arrivée : petit écrasement, comme un personnage de dessin animé qui s'arrête */
img[src*="prof-pixel"].arrive{animation:profArrive .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes profArrive{0%{transform:scale(1.12,.86)}60%{transform:scale(.96,1.05)}100%{transform:scale(1,1)}}
/* les objets flottent doucement, les apparitions rebondissent */
.layers .actor.pop{animation:popRebond .5s cubic-bezier(.3,1.7,.5,1) both!important}
@keyframes popRebond{0%{transform:scale(0) rotate(-12deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
.layers span.actor:not(.pop){animation:objFlotte 3.2s ease-in-out infinite}
@keyframes objFlotte{0%,100%{transform:translateY(0)}50%{transform:translateY(-4%)}}
.layers .actor.shake{animation:profTremble .12s ease-in-out 8!important}
@keyframes profTremble{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-3%) rotate(-3deg)}75%{transform:translateX(3%) rotate(3deg)}}
/* portrait des dialogues : il respire, et bouge en parlant */
.dialog .portrait{transform-origin:50% 100%;animation:profRespire 2.8s ease-in-out infinite}
.dialog.talking .portrait{animation:profParle .9s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){img[src*="prof-pixel"],.layers .actor,.dialog .portrait{animation:none!important;transition:none!important}}`;
  document.head.appendChild(st);

  let parle = 0, bouche = false, cligne = 0, prochain = Date.now() + 2500;
  if (typeof window.voice === 'function'){
    const v = window.voice;
    window.voice = function(id, onStart){
      const p = v.call(this, id, () => { parle++; if (onStart) onStart(); });
      let compte = true;
      Promise.resolve(p).finally(() => { if (compte){ compte = false; parle = Math.max(0, parle - 1); } });
      return p;
    };
  }
  setInterval(() => {
    const now = Date.now();
    if (now > prochain){ cligne = 2; prochain = now + 2500 + Math.random() * 3500; }
    bouche = parle > 0 ? (bouche ? Math.random() < .35 : true) : false;
    const f = cligne > 0 ? F.cligne : bouche ? F.parle : F.base;
    if (cligne > 0) cligne--;
    document.querySelectorAll('img[src*="prof-pixel"]').forEach(im => { if (!im.src.endsWith(f)) im.src = f; im.classList.toggle('dit', parle > 0 && !im.classList.contains('marche')); });
  }, 130);
  // marche : pendant que le Professeur se déplace (transition de left/top), il sautille
  document.addEventListener('transitionrun', e => { const t = e.target; if (t.tagName === 'IMG' && /prof-pixel/.test(t.src) && /left|top/.test(e.propertyName)) t.classList.add('marche'); });
  const stop = e => { const t = e.target; if (t.tagName === 'IMG' && /prof-pixel/.test(t.src) && t.classList.contains('marche')){ t.classList.remove('marche'); t.classList.add('arrive'); setTimeout(() => t.classList.remove('arrive'), 460); } };
  document.addEventListener('transitionend', stop); document.addEventListener('transitioncancel', stop);
})();
