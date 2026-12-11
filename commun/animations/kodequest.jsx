const INK = '#201e1d', PAPER = '#f3f2f2', RED = '#ec3013', NIGHT = '#131834', YEL = '#f6c744', GO_G = '#2f9e5b';
const FONT = "Archivo, sans-serif";
const MOTION = { enter: Easing.easeOutCubic, draw: Easing.easeInOutCubic, pop: Easing.easeOutBack };
const tw = (T, s, e, a, b, ease = MOTION.draw) => animate({ from: a, to: b, start: s, end: e, ease })(T);
const kf = (T, i, o, ease = MOTION.draw) => interpolate(i, o, ease)(T);
const vis = (T, s, e, f = 0.3) => Math.min(tw(T, s, s + f, 0, 1, MOTION.enter), tw(T, e - f, e, 1, 0, MOTION.enter));
const popS = (T, at, d = 0.45) => tw(T, at, at + d, 0, 1, MOTION.pop);
const A = { position: 'absolute' };
const PR = 700 / 997;

const LINES = [
  { at: 0.1, until: 6.9, text: "Bonjour les Kompagnons ! Moi, c’est le Professeur Pile Poil. J’habite très, très loin d’ici, sur la planète des Savants." },
  { at: 7.2, until: 13.7, text: "Chez moi, tout le monde se moque des enfants de la Terre. Les savants disent : « Les Terriens ne sont pas malins ! »" },
  { at: 13.9, until: 23.5, text: "Mais moi, je ne suis pas d’accord ! J’ai deux mille ans, j’ai voyagé dans toutes les étoiles… et je sais que les enfants de la Terre sont les plus malins et les plus rigolos de l’univers !" },
  { at: 23.7, until: 28.1, text: "Alors, j’ai décidé d’aller sur la Terre, pour le prouver à tous mes amis !" },
  { at: 28.3, until: 35.1, text: "D’abord, je prépare le chemin de ma fusée, direction la Terre. J’espère que je me souviens bien du chemin !" },
  { at: 35.3, until: 40.0, text: "Attention : ma fusée est un robot. Elle fait exactement ce que dit son programme !" },
  { at: 40.3, until: 44.2, text: "Ça y est, je suis prêt ! Trois… deux… un… On y go !" },
  { at: 45.4, until: 46.2, text: "Une !", count: true },
  { at: 46.3, until: 47.1, text: "Deux !", count: true },
  { at: 47.2, until: 48.2, text: "Trois !", count: true },
  { at: 48.3, until: 49.0, text: "Quatre !", count: true },
  { at: 50.9, until: 61.2, text: "Ça y est, je suis arrivé ! Mais… saperlipopette ! Ce n’est pas la Terre, ici. Je ne vois pas les océans… et il y a des anneaux ! Je crois que je suis sur Saturne !" },
  { at: 61.5, until: 67.5, text: "La Terre est encore loin. Il faut passer par Jupiter, par Mars, et enfin la Terre. Ça fait trois planètes !" },
  { at: 67.7, until: 76.9, text: "Il y a un bug quelque part ! Un bug, c’est une petite erreur cachée dans le programme. Kompagnon, peux-tu m’aider à trouver la solution, pour aller sur Terre ?" },
];
const speakingAt = (T) => LINES.some(l => !l.count && T >= l.at && T < l.until);

function mkStars(n, seed) {
  let s = seed; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  return Array.from({ length: n }, () => ({ x: r() * 1920, y: r() * 1080, z: r() < 0.15 ? 4 : r() < 0.5 ? 3 : 2, p: r() * 6.28, v: 0.6 + r() * 2 }));
}
const STARS = mkStars(150, 7);
const STAR5 = 'polygon(50% 0,61% 37%,100% 38%,69% 61%,80% 100%,50% 76%,20% 100%,31% 61%,0 38%,39% 37%)';
const BIG = mkStars(14, 31);
function Stars({ T, maxY = 1080 }) {
  return <div style={{ ...A, inset: 0 }}>
    {STARS.filter(s => s.y < maxY).map((s, i) =>
      <div key={i} style={{ ...A, left: s.x, top: s.y, width: s.z, height: s.z, borderRadius: '50%', background: '#fff', opacity: 0.35 + 0.65 * Math.abs(Math.sin(T * s.v + s.p)) }} />)}
    {BIG.filter(s => s.y < maxY - 60).map((s, i) => { const k = 0.75 + 0.25 * Math.sin(T * s.v * 1.5 + s.p), z = 14 + s.z * 4;
      return <div key={'b' + i} style={{ ...A, left: s.x - z, top: s.y - z, width: z * 2, height: z * 2, transform: `scale(${k})` }}>
        <div style={{ ...A, inset: 0, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,250,220,0.55) 0%, rgba(255,250,220,0) 65%)' }} />
        <div style={{ ...A, left: z * 0.55, top: z * 0.55, width: z * 0.9, height: z * 0.9, background: '#fffbea', clipPath: STAR5 }} />
      </div>; })}
  </div>;
}
const SKY = 'radial-gradient(ellipse 50% 35% at 72% 30%, rgba(120,80,190,0.35), rgba(0,0,0,0) 70%), radial-gradient(ellipse 40% 30% at 20% 60%, rgba(60,110,200,0.25), rgba(0,0,0,0) 70%), linear-gradient(180deg, #0b1230 0%, #16245a 60%, #2b3c7c 100%)';

function Continents({ r }) {
  return <div style={{ ...A, inset: 0, borderRadius: '50%', overflow: 'hidden' }}>
    <div style={{ ...A, left: '18%', top: '14%', width: '34%', height: '42%', background: '#5fae55', clipPath: 'polygon(10% 0,70% 5%,100% 30%,80% 55%,60% 100%,35% 80%,20% 45%,0 25%)' }} />
    <div style={{ ...A, left: '55%', top: '22%', width: '30%', height: '56%', background: '#7ab55c', clipPath: 'polygon(20% 0,90% 10%,100% 40%,70% 60%,55% 100%,30% 75%,0 35%)' }} />
    <div style={{ ...A, left: '60%', top: '28%', width: '14%', height: '16%', background: '#cdb874', clipPath: 'polygon(0 20%,100% 0,80% 100%,20% 80%)' }} />
    <div style={{ ...A, left: '25%', top: '62%', width: '22%', height: '24%', background: '#5fae55', clipPath: 'polygon(30% 0,100% 20%,70% 100%,0 70%)' }} />
    <div style={{ ...A, inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 70% 75%, rgba(10,15,45,0.55), rgba(10,15,45,0) 55%)' }} />
  </div>;
}
function Planet({ x, y, r, c1, c2, ring, glow, earth }) {
  return <div style={{ ...A, left: x - r, top: y - r, width: r * 2, height: r * 2 }}>
    <div style={{ ...A, inset: 0, borderRadius: '50%', background: `radial-gradient(circle at 34% 30%, ${c1} 0%, ${c1} 30%, ${c2} 75%, ${c2} 100%)`, boxShadow: `${glow ? `0 0 ${r * 1.4}px ${r * 0.4}px ${glow}, ` : ''}inset ${-r * 0.35}px ${-r * 0.3}px ${r * 0.5}px rgba(10,15,45,0.55)` }} />
    {earth && <Continents r={r} />}
    {ring && <div style={{ ...A, left: -r * 0.7, top: r * 0.72, width: r * 3.4, height: r * 0.56, borderRadius: '50%', border: `${Math.max(3, r * 0.12)}px solid ${ring}`, transform: 'rotate(-14deg)', boxSizing: 'border-box' }} />}
  </div>;
}
const EARTH = { c1: '#4aa3f0', c2: '#1d5fb0', earth: true };

function Prof({ x, y, h, rot = 0, sx = 1, sy = 1, op = 1, shadow = true }) {
  const w = h * PR;
  return <React.Fragment>
    {shadow && <div style={{ ...A, left: x - w * 0.25, top: y - h * 0.035, width: w * 1.0, height: h * 0.07, borderRadius: '50%', background: 'radial-gradient(ellipse at 30% 50%, rgba(10,10,40,0.45), rgba(10,10,40,0) 70%)', opacity: op }} />}
    <img src="assets/professeur.png" style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scale(${sx},${sy})`, opacity: op }} />
  </React.Fragment>;
}

function Tag({ x, y, children, s = 1, bg = PAPER, fg = INK, size = 28, op = 1, origin = '0% 100%' }) {
  return <div style={{ ...A, left: x, top: y, transform: `scale(${s})`, transformOrigin: origin, opacity: op, background: bg, color: fg, border: `2px solid ${INK}`, padding: `${size * 0.25}px ${size * 0.45}px`, font: `800 ${size}px/1 ${FONT}`, whiteSpace: 'nowrap', display: 'flex', gap: size * 0.4, alignItems: 'center' }}>{children}</div>;
}

function Sparkle({ x, y, s }) {
  return <div style={{ ...A, left: x, top: y, width: 0, height: 0, transform: `scale(${s})` }}>
    <div style={{ ...A, left: -3, top: -18, width: 6, height: 36, background: '#fff' }} />
    <div style={{ ...A, left: -18, top: -3, width: 36, height: 6, background: '#fff' }} />
  </div>;
}

function Savant({ x, y, hair, bounce = 0, mouth = 'smile', arm = 0, q = 0 }) {
  const d = 110, body = `color-mix(in oklch, ${hair} 45%, #f4e6dc)`;
  return <div style={{ ...A, left: x - d / 2, top: y - d * 1.5 - bounce, width: d, height: d * 1.5 }}>
    <div style={{ ...A, left: -d * 0.05, top: d * 1.5 + bounce - 10, width: d * 1.2, height: 20, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 50%, rgba(10,10,40,0.45), rgba(10,10,40,0) 70%)', transform: `scale(${1 - bounce / 120})` }} />
    {[0.35, 0.55].map((lx, i) => <div key={i} style={{ ...A, left: d * lx, top: d * 1.34, width: d * 0.1, height: d * 0.14, borderRadius: '30%', background: `color-mix(in oklch, ${hair} 55%, #8a7a70)` }} />)}
    {arm > 0 && <div style={{ ...A, left: d * 0.66, top: d * 1.08, width: d * 0.38, height: d * 0.08, borderRadius: d, background: body, transformOrigin: '0 50%', transform: `rotate(${-50 * arm}deg)` }} />}
    <div style={{ ...A, left: d * 0.27, top: d * 0.98, width: d * 0.46, height: d * 0.4, borderRadius: '42% 42% 34% 34%', background: `radial-gradient(circle at 35% 30%, #fff8f0 0%, ${body} 60%)` }} />
    <div style={{ ...A, left: -d * 0.05, top: 0, width: d * 1.1, height: d * 1.05, borderRadius: '50%', background: `radial-gradient(circle at 35% 28%, color-mix(in oklch, ${hair} 55%, white) 0%, ${hair} 45%, color-mix(in oklch, ${hair} 70%, #2a2050) 100%)` }} />
    <div style={{ ...A, left: d * 0.14, top: d * 0.3, width: d * 0.72, height: d * 0.72, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #fbe3d0, #e9bfa2 80%)' }} />
    <div style={{ ...A, left: d * 0.08, top: d * 0.1, width: d * 0.84, height: d * 0.38, borderRadius: '50% 50% 45% 45% / 80% 80% 40% 40%', background: `radial-gradient(circle at 35% 30%, color-mix(in oklch, ${hair} 55%, white) 0%, ${hair} 60%)` }} />
    <div style={{ ...A, left: d * 0.44, top: -d * 0.07, width: d * 0.16, height: d * 0.18, borderRadius: '50% 50% 50% 10%', background: hair, transform: 'rotate(-20deg)' }} />
    {[0.2, 0.54].map((gx, i) => <div key={i} style={{ ...A, left: d * gx, top: d * 0.5, width: d * 0.26, height: d * 0.26, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', border: `3px solid ${INK}`, boxSizing: 'border-box' }}>
      <div style={{ ...A, left: '30%', top: '26%', width: '42%', height: '42%', borderRadius: '50%', background: '#3a2a20' }}>
        <div style={{ ...A, left: '20%', top: '15%', width: '35%', height: '35%', borderRadius: '50%', background: '#fff' }} /></div></div>)}
    {mouth === 'smile' && <div style={{ ...A, left: d * 0.42, top: d * 0.8, width: d * 0.16, height: d * 0.07, borderBottom: `3px solid ${INK}`, borderRadius: '0 0 50% 50%' }} />}
    {mouth === 'laugh' && <div style={{ ...A, left: d * 0.38, top: d * 0.8, width: d * 0.24, height: d * 0.13, background: '#7a1a10', borderRadius: '10% 10% 50% 50%' }} />}
    {mouth === 'o' && <div style={{ ...A, left: d * 0.45, top: d * 0.8, width: d * 0.1, height: d * 0.12, background: '#7a1a10', borderRadius: '50%' }} />}
    {q > 0 && <div style={{ ...A, left: d * 0.32, top: -d * 0.72, font: `900 70px/1 ${FONT}`, color: PAPER, transform: `scale(${q})`, transformOrigin: '50% 100%' }}>?</div>}
  </div>;
}

function Rocket({ x, y, h, rot = 0, lights = [0, 0, 0], flame = 0, T = 0, origin = '50% 85%' }) {
  const w = h * 0.55;
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: origin, transform: `rotate(${rot}deg)` }}>
    {flame > 0 && <div style={{ ...A, left: '28%', top: '90%', width: '44%', height: `${45 * flame * (0.85 + 0.15 * Math.sin(T * 40))}%`, background: YEL, clipPath: 'polygon(0 0,100% 0,50% 100%)' }}>
      <div style={{ ...A, left: '25%', top: 0, width: '50%', height: '60%', background: RED, clipPath: 'polygon(0 0,100% 0,50% 100%)' }} /></div>}
    <svg viewBox="0 0 110 200" width={w} height={h} style={{ ...A, left: 0, top: 0, overflow: 'visible' }}>
      <polygon points="24,118 0,168 0,190 32,164" fill="#b8240e" />
      <polygon points="86,118 110,168 110,190 78,164" fill={RED} />
      <polygon points="55,0 25,55 22,170 55,180" fill="#ffffff" />
      <polygon points="55,0 85,55 88,170 55,180" fill="#d9d6d3" />
      <polygon points="55,0 30,48 55,40" fill={RED} />
      <polygon points="55,0 80,48 55,40" fill="#b8240e" />
      <circle cx="55" cy="82" r="18" fill={INK} />
      <circle cx="55" cy="82" r="12.5" fill="#7cc4ee" />
      <polygon points="48,74 60,71 51,86" fill="#c8ecff" />
      {[0, 1, 2].map(i => <rect key={i} x={40 + i * 12} y="118" width="7" height="7" fill={lights[i] ? YEL : '#9c9894'} />)}
      <polygon points="38,172 72,172 66,190 44,190" fill={INK} />
      <polygon points="55,128 49,186 61,186" fill="#a01f0b" />
    </svg>
  </div>;
}

const ArrowSvg = ({ dir, color, size }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="square">
  {dir === 'L' ? <path d="M19 12H5M12 19l-7-7 7-7" /> : <path d="M12 5v14M19 12l-7 7-7-7" />}
</svg>;

function Card({ x, y, size, type, state = 'idle', s = 1, op = 1 }) {
  let bg = '#fff', fg = INK, border = INK;
  if (type === 'go') { bg = GO_G; fg = '#fff'; }
  if (state === 'lit') { bg = type === 'go' ? '#3fc472' : YEL; }
  if (state === 'done' && type !== 'go') bg = '#fbeec0';
  if (type === 'empty') { bg = state === 'err' ? RED : 'transparent'; border = state === 'err' ? RED : '#9c9894'; }
  return <div style={{ ...A, left: x, top: y, width: size, height: size, background: bg, border: `${type === 'empty' ? 3 : 2}px ${type === 'empty' && state !== 'err' ? 'dashed' : 'solid'} ${border}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: op, boxShadow: state === 'lit' ? `0 0 0 6px ${type === 'go' ? 'rgba(63,196,114,0.35)' : 'rgba(246,199,68,0.45)'}` : 'none' }}>
    {type === 'go' && <span style={{ font: `900 ${size * 0.36}px/1 ${FONT}`, color: fg }}>GO</span>}
    {(type === 'L' || type === 'D') && <ArrowSvg dir={type} color={fg} size={size * 0.6} />}
    {type === 'empty' && state === 'err' && <span style={{ font: `900 ${size * 0.5}px/1 ${FONT}`, color: '#fff' }}>?</span>}
  </div>;
}
const PROG = ['go', 'L', 'D', 'L', 'D'];

function Ladybug({ x, y, rot = 0, s = 1 }) {
  return <div style={{ ...A, left: x - 22, top: y - 22, width: 44, height: 44, transform: `rotate(${rot}deg) scale(${s})` }}>
    <div style={{ ...A, left: 12, top: -6, width: 20, height: 16, borderRadius: '50% 50% 0 0', background: INK }} />
    <div style={{ ...A, inset: 0, borderRadius: '50%', background: RED, border: `3px solid ${INK}`, boxSizing: 'border-box' }} />
    <div style={{ ...A, left: 20, top: 2, width: 3, height: 40, background: INK }} />
    {[[8, 12], [28, 10], [10, 26], [28, 26]].map(([a, b], i) => <div key={i} style={{ ...A, left: a, top: b, width: 8, height: 8, borderRadius: '50%', background: INK }} />)}
  </div>;
}

function Cam({ s, ox, oy, children }) {
  return <div style={{ ...A, left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${ox}px ${oy}px`, transform: `translateY(-60px) scale(${s})` }}>{children}</div>;
}

/* ---------- Scenes 1 & 2 : la planète des Savants ---------- */
const SAV = [{ x: 1180, hair: '#8fd694' }, { x: 1330, hair: '#8cbcf0' }, { x: 1480, hair: '#f2a7c3' }, { x: 1630, hair: '#7fd8d0' }];
function SavantsWorld({ T, CUES }) {
  const a = CUES.Savants, b = CUES.Desaccord, c = CUES.Programme;
  const ct = [a, a + 7.0, a + 7.5, b, b + 0.12, b + 1.2, b + 1.9, b + 3.1, b + 3.9, b + 9.6, b + 9.95, c];
  const cam = { s: kf(T, ct, [1, 1.07, 1.15, 1.17, 1.9, 1.92, 1, 1, 1.28, 1.3, 1.2, 1.25]), ox: kf(T, ct, [960, 960, 1080, 1080, 760, 760, 960, 960, 680, 680, 900, 900]), oy: kf(T, ct, [560, 560, 700, 700, 470, 470, 560, 560, 420, 420, 1000, 1000]) };
  const walk = tw(T, a + 1.0, a + 1.45, 1, 0);
  const px = kf(T, [a + 0.1, a + 1.3], [-280, 760], MOTION.enter);
  const hop = (at, amp) => Math.sin(Math.min(1, Math.max(0, (T - at) / 0.5)) * Math.PI) * amp;
  const wave = vis(T, a + 2.0, a + 3.8);
  const vexed = vis(T, a + 7.6, b + 0.1);
  const decided = tw(T, b + 9.8, b + 10.3, 0, 1, MOTION.pop);
  const rot = walk * Math.sin(T * 16) * 7 + (1 - walk) * Math.sin(T * 2.4) * 2.5 + wave * Math.sin((T - 2) * 12) * 5 - vexed * 7 + decided * 5;
  const bob = walk * Math.abs(Math.sin(T * 16)) * 18 + hop(a + 2.0, 34) + hop(b + 9.9, 40);
  const sy = 1 + (speakingAt(T) ? 0.012 * Math.sin(T * 20) : 0);
  const H = 520, PY = 880, w = H * PR;
  const laugh = T >= a + 7.2 && T < b;
  const qS = popS(T, b + 1.5) * tw(T, b + 9.4, b + 9.8, 1, 0);
  const bub = vis(T, b + 3.5, b + 8.5, 0.4);
  const line = tw(T, b + 10.0, b + 10.9, 0, 1, MOTION.enter);
  const hx = px + w * 0.39, hy = PY - H * 0.26;
  return <Shot from={a} to={c}>
    <div style={{ ...A, inset: 0, background: SKY, overflow: 'hidden' }}>
      <Cam {...cam}>
        <Stars T={T} maxY={800} />
        <Planet x={250} y={170} r={46} c1="#f0a35a" c2="#d9803a" ring="#f3cf9c" />
        <Planet x={1150} y={110} r={16} c1="#f2a7c3" c2="#d784a5" />
        <Planet x={620} y={270} r={10} c1="#7fd8d0" c2="#58b8ae" />
        <Planet x={1660} y={170} r={24 * (1 + 0.04 * Math.sin(T * 3))} {...EARTH} glow="rgba(124,196,238,0.55)" />
        <div style={{ ...A, left: -1100, top: 740, width: 4120, height: 1500, borderRadius: '50%', background: 'linear-gradient(180deg,#8a68c2 0%,#6a4aa3 8%,#4b2f7a 30%)' }} />
        <div style={{ ...A, left: -1100, top: 860, width: 4120, height: 1500, borderRadius: '50%', background: 'linear-gradient(180deg,#5b3d8e,#3a2463 25%)', opacity: 0.8 }} />
        {[[40, 790, 220], [1500, 770, 280]].map(([x, y, cw], i) => <div key={'cr' + i} style={{ ...A, left: x, top: y, width: cw, height: cw * 0.22, borderRadius: '50%', background: 'linear-gradient(180deg,#3f2866,#6a4aa3)', border: '6px solid #9a7bd0', boxSizing: 'border-box' }} />)}
        {[[140, 770, 120, 50, '#6e4fa6'], [520, 800, 70, 30, '#3f2866'], [1780, 790, 150, 60, '#6e4fa6'], [960, 960, 180, 70, '#3f2866'], [300, 990, 110, 45, '#6e4fa6']].map(([x, y, rw, rh, col], i) =>
          <div key={i} style={{ ...A, left: x, top: y, width: rw, height: rh, clipPath: 'polygon(0 100%,18% 30%,45% 0,72% 20%,100% 100%)', background: `linear-gradient(110deg, #9a7bd0 0%, #9a7bd0 45%, ${col} 45%)` }} />)}
        {line > 0 && <svg width="1920" height="1080" style={{ ...A, left: 0, top: 0, opacity: tw(T, c - 0.5, c, 1, 0) }}>
          <line x1={hx} y1={hy} x2={hx + (1630 - hx) * line} y2={hy + (190 - hy) * line} stroke={PAPER} strokeWidth="5" strokeDasharray="4 18" strokeLinecap="square" />
        </svg>}
        {SAV.map((s, i) => <Savant key={i} x={s.x} y={880} hair={s.hair}
          bounce={laugh ? Math.abs(Math.sin((T - 7.2) * 7 + i * 0.9)) * 28 : 0}
          arm={laugh ? vis(T, a + 7.3, b - 0.1) : 0}
          mouth={laugh ? 'laugh' : (T >= b + 9.8 ? 'o' : 'smile')} q={qS} />)}
        {[0, 1, 2, 3, 4].map(k => { const at = a + 7.2 + 0.9 * k, p = tw(T, at, at + 0.85, 0, 1, MOTION.enter); const v = vis(T, at, at + 0.85, 0.15);
          return v > 0 && <div key={k} style={{ ...A, left: SAV[k % 4].x - 50 + (k % 2) * 30, top: 660 - 50 * p, font: `800 34px/1 ${FONT}`, color: PAPER, opacity: v, transform: `scale(${0.6 + 0.4 * popS(T, at, 0.3)})` }}>hi-hi</div>; })}
        <Prof x={px} y={PY - bob} h={H} rot={rot} sy={sy} />
        {vexed > 0 && <Tag x={px - w * 0.55} y={PY - H * 0.98} s={popS(T, a + 8.6) * vexed} size={30}>Hmpf !</Tag>}
        {[0.44, 0.63].map((fx, i) => { const v = vis(T, b + 0.2, b + 9.4); return v > 0 && <Sparkle key={i} x={px - w / 2 + w * fx} y={PY - bob - H + H * 0.27} s={v * (0.5 + 0.5 * Math.abs(Math.sin(T * 4 + i)))} />; })}
        {bub > 0 && <div style={{ ...A, inset: 0, opacity: bub }}>
          <div style={{ ...A, left: 630, top: 318, width: 22, height: 22, borderRadius: '50%', background: PAPER, border: `2px solid ${INK}` }} />
          <div style={{ ...A, left: 588, top: 268, width: 36, height: 36, borderRadius: '50%', background: PAPER, border: `2px solid ${INK}` }} />
          <div style={{ ...A, left: 190, top: 40, width: 440, height: 250, borderRadius: '50%', background: PAPER, border: `2px solid ${INK}`, overflow: 'hidden', transform: `scale(${0.85 + 0.15 * bub})` }}>
            <div style={{ ...A, inset: 14, borderRadius: '50%', background: '#1d2448', overflow: 'hidden' }}>
              <Planet x={110 + (T - b) * 6} y={120} r={30} c1="#f0a35a" c2="#d9803a" ring="#f3cf9c" />
              <Planet x={300 - (T - b) * 5} y={80} r={18} c1="#8cbcf0" c2="#5f95d1" />
              <Planet x={250} y={170} r={12} c1="#f2a7c3" c2="#d784a5" />
              {[0, 1, 2].map(k => { const ph = ((T - b) * 0.8 + k * 0.33) % 1; return <div key={k} style={{ ...A, left: -60 + ph * 520, top: 20 + k * 50 + ph * 70, width: 70, height: 4, background: '#fff', transform: 'rotate(18deg)', opacity: Math.sin(ph * Math.PI) }} />; })}
            </div>
          </div>
        </div>}
      </Cam>
    </div>
  </Shot>;
}

/* ---------- Scène 3 : le labo ---------- */
function Lab({ T, CUES }) {
  const c = CUES.Programme, d = CUES.Vol;
  const ct = [c, c + 6.8, c + 7.4, c + 11.6, c + 12.2, d];
  const cam = { s: kf(T, ct, [1, 1.04, 2.3, 2.42, 1, 1.03]), ox: kf(T, ct, [900, 900, 760, 760, 900, 900]), oy: kf(T, ct, [540, 540, 650, 650, 540, 540]) };
  const cardT = PROG.map((_, i) => c + 0.9 * i);
  const tap = Math.max(...cardT.map(t => vis(T, t - 0.15, t + 0.3, 0.12)));
  const scratch = vis(T, c + 5.2, c + 7.0);
  const climb = tw(T, c + 12.3, c + 13.3, 0, 1);
  const sy = 1 + (speakingAt(T) ? 0.012 * Math.sin(T * 20) : 0);
  const px = 360 + climb * 340, ps = 1 - climb * 0.45;
  const rot = Math.sin(T * 2.4) * 2 + tap * 5 + scratch * Math.sin(T * 10) * 4;
  const blink = T >= c + 7.0 && T < c + 12.2 ? Math.floor((T - c) * 3) % 3 : -1;
  const count = T >= c + 13.6 && T < c + 15.3;
  const lights = count ? [1, 1, 1] : [0, 1, 2].map(i => i === blink ? 1 : 0);
  const flame = tw(T, c + 13.6, c + 14.0, 0, 0.55, MOTION.enter) + tw(T, c + 15.2, c + 15.5, 0, 0.6, MOTION.enter);
  const shake = count ? Math.sin(T * 55) * 1.2 : 0;
  const lift = tw(T, c + 15.3, d, 0, -1100, Easing.easeInCubic);
  const cd = [['3', c + 13.6, c + 14.2], ['2', c + 14.2, c + 14.8], ['1', c + 14.8, c + 15.3], ['On y go !', c + 15.3, d + 0.1]];
  return <Shot from={c} to={d}>
    <div style={{ ...A, inset: 0, background: PAPER, overflow: 'hidden' }}>
      <Cam {...cam}>
        {[320, 640, 960].map(x => <div key={x} style={{ ...A, left: x, top: 0, width: 2, height: 868, background: '#d3d0ce' }} />)}
        <div style={{ ...A, left: 0, top: 100, width: 1920, height: 2, background: '#d3d0ce' }} />
        <div style={{ ...A, left: 110, top: 160, width: 420, height: 380, background: SKY, border: `12px solid ${INK}`, overflow: 'hidden' }}>
          <div style={{ ...A, left: -110, top: -160, width: 1920, height: 1080 }}><Stars T={T} /></div>
          <Planet x={300} y={110} r={14} {...EARTH} glow="rgba(124,196,238,0.5)" />
          <Planet x={90} y={260} r={34} c1="#f0a35a" c2="#d9803a" ring="#f3cf9c" />
        </div>
        <div style={{ ...A, left: 0, top: 868, width: 1920, height: 400, background: '#dedbd8', borderTop: `2px solid ${INK}` }} />
        <div style={{ ...A, left: 630, top: 868, width: 260, height: 22, background: INK }} />
        <div style={{ ...A, left: 1000, top: 140, width: 830, height: 520, background: '#fff', border: `2px solid ${INK}` }}>
          <div style={{ ...A, left: 0, top: 0, right: 0, height: 84, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px' }}>
            <span style={{ font: `800 34px/1 ${FONT}`, color: INK, letterSpacing: '0.02em' }}>PROGRAMME DE LA FUSÉE</span>
            <div style={{ width: 18, height: 18, background: Math.floor(T * 2) % 2 ? RED : '#f2b4a8' }} />
          </div>
          {PROG.map((t, i) => <div key={i} style={{ ...A, left: 36 + i * 132, top: 140, width: 112, height: 112, border: '3px dashed #c9c6c4', boxSizing: 'border-box' }} />)}
          {PROG.map((t, i) => { const p = popS(T, cardT[i]); return p > 0 && <Card key={i} x={36 + i * 132} y={140} size={112} type={t} s={p} state={count || T > c + 15.3 ? 'lit' : 'idle'} />; })}
          {cd.map(([txt, s, e]) => { const v = vis(T, s, e, 0.08); return v > 0 && <div key={txt} style={{ ...A, left: 36, top: 290, font: `900 ${txt.length > 1 ? 120 : 190}px/1 ${FONT}`, color: RED, opacity: v, transform: `scale(${0.7 + 0.3 * popS(T, s, 0.3)})`, transformOrigin: '0 50%' }}>{txt}</div>; })}
        </div>
        {[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const st = c + 14.9 + k * 0.08, p = tw(T, st, st + 1.2, 0, 1, MOTION.enter); const side = k % 2 ? 1 : -1;
          return p > 0 && <div key={k} style={{ ...A, left: 760 + side * (30 + p * (90 + k * 22)) - 70 * (0.3 + p), top: 860 - 40 * p - (k % 3) * 25 - 70 * (0.3 + p), width: 140 * (0.3 + p), height: 140 * (0.3 + p), borderRadius: '50%', background: '#fff', border: '2px solid #cfccca', opacity: 1 - tw(T, st + 0.9, d, 0, 0.6) }} />; })}
        <Rocket x={760} y={868 + lift} h={380} rot={shake} lights={lights} flame={flame} T={T} />
        {climb < 1 && <Prof x={px} y={880 - climb * 120} h={520 * ps} rot={rot} sy={sy} op={tw(T, c + 13.0, c + 13.4, 1, 0)} shadow={climb < 0.5} />}
        {scratch > 0 && <div style={{ ...A, left: 420, top: 300, font: `900 90px/1 ${FONT}`, color: RED, transform: `scale(${popS(T, c + 5.2) * scratch})` }}>?</div>}
      </Cam>
    </div>
  </Shot>;
}

/* ---------- Scène 4 : le vol ---------- */
const CELL = 180, BX = 120, BY = 130;
const cxy = (col, row) => [BX + col * CELL + CELL / 2, BY + row * CELL + CELL / 2];
const PATH = [[5, 0], [4, 0], [4, 1], [3, 1], [3, 2]];
const BPLANETS = [
  { cell: [5, 0], name: 'SAVANTS', c1: '#7a58b8', c2: '#5a3d8f', r: 50 },
  { cell: [3, 2], name: 'SATURNE', c1: '#e6b880', c2: '#c48a52', r: 46, ring: '#f3dcb4' },
  { cell: [2, 3], name: 'JUPITER', c1: '#e3a46c', c2: '#b8764a', r: 56 },
  { cell: [1, 3], name: 'MARS', c1: '#e0694a', c2: '#b44a30', r: 36 },
  { cell: [0, 3], name: 'TERRE', ...EARTH, r: 42 },
];
function Board({ T, CUES }) {
  const d = CUES.Vol, e = CUES.Saturne;
  const jt = [d + 0.9, d + 1.8, d + 2.7, d + 3.8];
  let pos = cxy(...PATH[0]), hopK = 0;
  jt.forEach((t, k) => { const p = tw(T, t, t + 0.5, 0, 1); const A0 = cxy(...PATH[k]), B0 = cxy(...PATH[k + 1]);
    if (p > 0) pos = [A0[0] + (B0[0] - A0[0]) * p, A0[1] + (B0[1] - A0[1]) * p]; if (p > 0 && p < 1) hopK = Math.sin(p * Math.PI); });
  const ang = kf(T, [jt[1] - 0.25, jt[1] - 0.05, jt[2] - 0.25, jt[2] - 0.05, jt[3] - 0.25, jt[3] - 0.05], [-90, -180, -180, -90, -90, -180]);
  const err = T >= d + 4.8;
  const errOn = err && Math.floor((T - (d + 4.8)) * 5) % 2 === 0;
  const jit = err ? Math.sin(T * 60) * 3 * tw(T, d + 4.8, e, 1, 0) : 0;
  const cardState = (i) => {
    if (i === 0) return T < jt[0] ? 'lit' : 'done';
    const s = jt[i - 1], n = i < 4 ? jt[i] : d + 4.8;
    return T < s ? 'idle' : T < n ? 'lit' : 'done';
  };
  const visited = PATH.filter((_, k) => k === 0 || T >= jt[k - 1] + 0.5);
  return <Shot from={d} to={e}>
    <div style={{ ...A, inset: 0, background: SKY, overflow: 'hidden' }}>
      <Cam s={tw(T, d, e, 1, 1.04, Easing.linear)} ox={700} oy={500}>
        <Stars T={T} />
        {Array.from({ length: 7 }, (_, i) => <div key={'v' + i} style={{ ...A, left: BX + i * CELL - 1, top: BY, width: 2, height: CELL * 4, background: '#3a4170' }} />)}
        {Array.from({ length: 5 }, (_, i) => <div key={'h' + i} style={{ ...A, left: BX, top: BY + i * CELL - 1, width: CELL * 6, height: 2, background: '#3a4170' }} />)}
        {visited.slice(1).map(([cc, rr], i) => <div key={i} style={{ ...A, left: BX + cc * CELL + 2, top: BY + rr * CELL + 2, width: CELL - 4, height: CELL - 4, background: 'rgba(246,199,68,0.12)' }} />)}
        {BPLANETS.map(p => { const [x, y] = cxy(...p.cell); return <React.Fragment key={p.name}>
          <Planet x={x} y={y - 12} r={p.r * 0.85} c1={p.c1} c2={p.c2} ring={p.ring} glow={p.name === 'TERRE' ? 'rgba(124,196,238,0.5)' : null} />
          <div style={{ ...A, left: x - CELL / 2 + 12, top: y + CELL / 2 - 34, font: `700 18px/1 ${FONT}`, color: '#c9cdea', letterSpacing: '0.08em' }}>{p.name}</div>
        </React.Fragment>; })}
        <div style={{ ...A, left: pos[0] + jit, top: pos[1] - 10, width: 0, height: 0, transform: `scale(${1 + 0.35 * hopK})` }}>
          <div style={{ ...A, left: 0, top: 0, width: 0, height: 0, transform: `rotate(${ang}deg)` }}>
            <Rocket x={0} y={55} h={110} origin="50% 50%" lights={errOn ? [1, 1, 1] : [0, 0, 0]} />
          </div>
        </div>
        {jt.map((t, k) => { const v = vis(T, t, t + 0.85, 0.12); const [x, y] = cxy(...PATH[k + 1]); return v > 0 && <Tag key={k} x={x + 30} y={y - 110} s={popS(T, t, 0.3)} op={v} bg={RED} fg="#fff" size={40}>{k + 1}</Tag>; })}
      </Cam>
      <div style={{ ...A, left: 1340, top: 130, width: 460, height: 720, background: PAPER, border: `2px solid ${INK}`, boxSizing: 'border-box' }}>
        <div style={{ ...A, left: 30, top: 32, font: `700 16px/1 ${FONT}`, color: RED, letterSpacing: '0.12em' }}>FUSÉE → TERRE</div>
        <div style={{ ...A, left: 30, top: 58, font: `800 40px/1 ${FONT}`, color: INK }}>PROGRAMME</div>
        <div style={{ ...A, left: 0, right: 0, top: 124, height: 2, background: INK }} />
        {[...PROG, 'empty'].map((t, i) => <Card key={i} x={30 + (i % 3) * 140} y={170 + Math.floor(i / 3) * 140} size={120} type={t}
          state={t === 'empty' ? (errOn ? 'err' : 'idle') : cardState(i)} s={t === 'empty' && errOn ? 1.06 : 1} />)}
      </div>
    </div>
  </Shot>;
}

/* ---------- Scène 5 : Saturne ---------- */
const LBL = [{ n: 1, name: 'JUPITER', x: 590, y: 250, c1: '#e3a46c', c2: '#b8764a', r: 40 }, { n: 2, name: 'MARS', x: 390, y: 180, c1: '#e0694a', c2: '#b44a30', r: 28 }, { n: 3, name: 'TERRE', x: 180, y: 120, ...EARTH, r: 34 }];
function Saturn({ T, CUES, total }) {
  const e = CUES.Saturne, end = total;
  const ct = [e, e + 5, e + 7, e + 16.4, e + 19.2, e + 26.0, e + 26.9, end];
  const cam = { s: kf(T, ct, [1, 1, 1.08, 1.08, 1, 2.35, 1.12, 1.14]), ox: kf(T, ct, [960, 960, 900, 900, 960, 820, 860, 860]), oy: kf(T, ct, [600, 600, 380, 380, 600, 532, 640, 640]) };
  const land = tw(T, e, e + 0.6, -900, 0, MOTION.enter);
  const out = tw(T, e + 0.9, e + 1.9, 0, 1);
  const H = 540, PY = 900, w = H * PR;
  const px = 1300 - out * 480;
  const tremble = vis(T, e + 1.9, e + 3.4, 0.1);
  const slap = vis(T, e + 3.5, e + 3.9, 0.12);
  const up = vis(T, e + 5, e + 9.5, 0.6);
  const look = T > e + 2.6 && T < e + 3.3 ? -1 : 1;
  const sway = Math.sin(T * 2.2) * 2.5;
  const rot = sway + tremble * Math.sin(T * 50) * 2.5 - up * 4;
  const sy = (1 - slap * 0.07) * (1 + (speakingAt(T) ? 0.012 * Math.sin(T * 20) : 0));
  const prog = kf(T, [e + 10.4, e + 10.6, e + 11.7, e + 11.9, e + 13.0, e + 13.2], [0, 0.33, 0.33, 0.66, 0.66, 1], Easing.linear);
  const lblOut = tw(T, e + 18.4, e + 19.0, 1, 0);
  const pts = [[px, PY - H - 30], ...LBL.map(l => [l.x, l.y])];
  const dots = [];
  for (let s = 0; s < 3; s++) { const [x0, y0] = pts[s], [x1, y1] = pts[s + 1]; for (let k = 0; k < 9; k++) { const f = k / 9; dots.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 40, (s + f) / 3]); } }
  const fingers = [e + 14.0, e + 14.6, e + 15.2];
  const fi = fingers.filter(t => T >= t).length;
  const panel = vis(T, e + 16.8, e + 26.4, 0.4);
  const bug = tw(T, e + 17.6, e + 19.4, 0, 1);
  const pcx = (i) => 1190 + i * 98;
  return <Shot from={e} to={end + 1}>
    <div style={{ ...A, inset: 0, background: SKY, overflow: 'hidden' }}>
      <Cam {...cam}>
        <Stars T={T} maxY={700} />
        <div style={{ ...A, left: 1100 - 1650, top: 300 - 330, width: 3300, height: 660, borderRadius: '50%', border: '10px solid #f1dcb6', opacity: 0.6, transform: 'rotate(-10deg)', boxSizing: 'border-box' }} />
        <div style={{ ...A, left: 1100 - 1500, top: 300 - 280, width: 3000, height: 560, borderRadius: '50%', border: '30px solid #e9c99a', transform: 'rotate(-10deg)', boxSizing: 'border-box' }} />
        <div style={{ ...A, left: 1100 - 1380, top: 300 - 245, width: 2760, height: 490, borderRadius: '50%', border: '14px solid #c99a62', transform: 'rotate(-10deg)', boxSizing: 'border-box' }} />
        <div style={{ ...A, left: 0, top: 690, width: 1920, height: 500, background: 'linear-gradient(180deg,#e2b47c,#c9915a)' }} />
        <div style={{ ...A, left: 0, top: 660, width: 1920, height: 120, background: '#e6b880', clipPath: 'polygon(0 60%,20% 30%,42% 55%,63% 20%,85% 50%,100% 35%,100% 100%,0 100%)' }} />
        <div style={{ ...A, left: 0, top: 840, width: 1920, height: 320, background: '#c48a52', clipPath: 'polygon(0 40%,25% 15%,50% 35%,78% 5%,100% 30%,100% 100%,0 100%)' }} />
        {[[200, 780, 140, 60], [1600, 800, 120, 50], [1050, 960, 160, 60]].map(([x, y, rw, rh], i) => <div key={i} style={{ ...A, left: x, top: y, width: rw, height: rh, background: '#a8723f', clipPath: 'polygon(0 100%,18% 30%,45% 0,72% 20%,100% 100%)' }} />)}
        {[0, 1, 2, 3].map(k => { const p = tw(T, e + 0.55, e + 1.6, 0, 1, MOTION.enter); return p > 0 && p < 1 && <div key={k} style={{ ...A, left: 1300 + (k - 1.5) * 90 * p - 40, top: 860 - 30 * p, width: 80, height: 50, borderRadius: '50%', background: '#f0d2a6', opacity: 1 - p }} />; })}
        <Rocket x={1320} y={880 + land} h={360} rot={16} T={T} />
        {LBL.map((l, i) => { const at = e + 10.6 + i * 1.3, s = popS(T, at); return s > 0 && <React.Fragment key={l.n}>
          <div style={{ opacity: lblOut }}>
            <div style={{ transform: `scale(${s})`, transformOrigin: `${l.x}px ${l.y}px`, ...A, inset: 0 }}>
              <Planet x={l.x} y={l.y} r={l.r} c1={l.c1} c2={l.c2} glow={l.name === 'TERRE' ? 'rgba(124,196,238,0.5)' : null} />
            </div>
            <Tag x={l.x - 40} y={l.y + l.r + 14} s={s} size={26} origin="0% 0%"><span style={{ color: RED }}>{l.n}</span>{l.name}</Tag>
          </div></React.Fragment>; })}
        {dots.map(([x, y, f], i) => f <= prog && <div key={i} style={{ ...A, left: x - 4, top: y - 4, width: 8, height: 8, background: PAPER, opacity: lblOut }} />)}
        <Prof x={px + tremble * Math.sin(T * 70) * 5} y={PY} h={H * (0.6 + 0.4 * out)} rot={rot} sx={look} sy={sy} op={tw(T, e + 0.9, e + 1.2, 0, 1)} />
        {slap > 0 && <Tag x={px - w * 0.62} y={PY - H * 1.02} s={popS(T, e + 3.5, 0.3)} bg={RED} fg="#fff" size={56}>!</Tag>}
        {fi > 0 && <Tag x={px + w * 0.32} y={PY - H * 0.5} s={popS(T, fingers[fi - 1], 0.35)} op={tw(T, e + 16.3, e + 16.8, 1, 0)} size={64}>{fi}</Tag>}
        {panel > 0 && <div style={{ ...A, inset: 0, opacity: panel }}>
          <div style={{ ...A, left: 1160, top: 110, width: 660, height: 230, background: PAPER, border: `2px solid ${INK}`, boxSizing: 'border-box' }}>
            <div style={{ ...A, left: 28, top: 26, font: `800 26px/1 ${FONT}`, color: INK }}>PROGRAMME</div>
          </div>
          {[...PROG, 'empty'].map((t, i) => <Card key={i} x={pcx(i)} y={196} size={84} type={t} state={t === 'empty' && Math.floor(T * 3) % 2 ? 'err' : 'idle'} />)}
          <Ladybug x={pcx(1) + 42 + bug * (pcx(5) - pcx(1)) + (T > e + 19.4 ? 30 : 0)} y={196 + (T > e + 19.4 ? 0 : 42) - Math.abs(Math.sin(bug * Math.PI * 6)) * 6} rot={90 + Math.sin(T * 14) * 10} s={T > e + 19.4 ? 0.8 : 1} />
          {T > e + 18.2 && <Tag x={1700} y={128} s={popS(T, e + 18.2, 0.35)} bg={RED} fg="#fff" size={22} origin="50% 50%">BUG</Tag>}
        </div>}
      </Cam>
    </div>
  </Shot>;
}

function CaptionBar({ T, size }) {
  const on = LINES.some(l => T >= l.at - 0.3 && T < l.until + 0.3);
  const k = on ? 1 : 0;
  const cur = [...LINES].reverse().find(l => T >= l.at);
  const tv = cur ? vis(T, cur.at, cur.until, 0.15) : 0;
  const barIn = Math.max(...LINES.map(l => vis(T, l.at - 0.3, l.until + 0.3, 0.3)));
  if (!k && barIn <= 0) return null;
  return <div style={{ ...A, left: 0, right: 0, bottom: 0, background: PAPER, borderTop: `2px solid ${INK}`, padding: '24px 96px 34px', transform: `translateY(${(1 - barIn) * 100}%)` }}>
    <div style={{ font: `700 16px/1 ${FONT}`, color: RED, letterSpacing: '0.12em', marginBottom: 12 }}>PROFESSEUR PILE POIL</div>
    <div style={{ font: `500 ${cur && cur.count ? size * 1.5 : size}px/1.25 ${FONT}`, color: INK, maxWidth: 1650, opacity: tv, textWrap: 'pretty', minHeight: size * 1.25 }}>{cur ? cur.text : ''}</div>
  </div>;
}

function Piece({ tweaks }) {
  const { T, CUES, authoredTotal } = useComposition();
  return <div data-screen-label={`t=${Math.floor(T)}s`} style={{ ...A, inset: 0, overflow: 'hidden', background: NIGHT, fontFamily: FONT }}>
    <SavantsWorld T={T} CUES={CUES} />
    <Lab T={T} CUES={CUES} />
    <Board T={T} CUES={CUES} />
    <Saturn T={T} CUES={CUES} total={authoredTotal} />
  </div>;
}

function KodeQuestApp() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  return <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
    <CompositionStage width={1920} height={1080} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg={NIGHT}>
      <Piece tweaks={t} />
    </CompositionStage>
    <TweaksPanel>
      <TweakSection label="Vidéo" />
      <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
    </TweaksPanel>
  </div>;
}
window.KodeQuestApp = KodeQuestApp;
