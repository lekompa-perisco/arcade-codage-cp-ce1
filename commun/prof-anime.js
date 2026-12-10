/* Le Professeur Pile Poil en pixel art (style jeu de course 16 bits), animé comme un dessin animé :
   - sa bouche bouge pendant qu'il parle (voix ElevenLabs ou voix de secours) ;
   - il cligne des yeux de temps en temps ;
   - il sautille en marchant quand il se déplace dans l'histoire.
   Images : commun/marque/prof-pixel*.png. Chargé à la fin des pages des KodeQuests. */
(function(){
  const F = {base: '/commun/marque/prof-pixel.png', parle: '/commun/marque/prof-pixel-parle.png', cligne: '/commun/marque/prof-pixel-cligne.png'};
  Object.values(F).forEach(u => { const i = new Image(); i.src = u; });
  const st = document.createElement('style');
  st.textContent = `img[src*="prof-pixel"]{image-rendering:pixelated;image-rendering:crisp-edges}
img[src*="prof-pixel"].marche{animation:profMarche .3s steps(2) infinite}
@keyframes profMarche{0%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-7%) rotate(4deg)}}`;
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
    document.querySelectorAll('img[src*="prof-pixel"]').forEach(im => { if (!im.src.endsWith(f)) im.src = f; });
  }, 130);
  // marche : pendant que le Professeur se déplace (transition de left/top), il sautille
  document.addEventListener('transitionrun', e => { const t = e.target; if (t.tagName === 'IMG' && /prof-pixel/.test(t.src) && /left|top/.test(e.propertyName)) t.classList.add('marche'); });
  const stop = e => { const t = e.target; if (t.tagName === 'IMG' && /prof-pixel/.test(t.src)) t.classList.remove('marche'); };
  document.addEventListener('transitionend', stop); document.addEventListener('transitioncancel', stop);
})();
