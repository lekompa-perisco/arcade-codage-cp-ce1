(function () {
const INK = '#201e1d', RED = '#ec3013', YEL = '#f6c744';
const MOTION = { enter: Easing.easeOutCubic, draw: Easing.easeInOutCubic, pop: Easing.easeOutBack };
const tw = (T, s, e, a, b, ease = MOTION.draw) => animate({ from: a, to: b, start: s, end: e, ease })(T);
const kf = (T, i, o, ease = MOTION.draw) => interpolate(i, o, ease)(T);
const vis = (T, s, e, f = 0.3) => Math.min(tw(T, s, s + f, 0, 1, MOTION.enter), tw(T, e - f, e, 1, 0, MOTION.enter));
const popS = (T, at, d = 0.45) => tw(T, at, at + d, 0, 1, MOTION.pop);
const hop = (T, at, amp, d = 0.45) => Math.sin(Math.min(1, Math.max(0, (T - at) / d)) * Math.PI) * amp;
const A = { position: 'absolute' };
const PIMG = 'assets/professeur-hd.png', PR = 700 / 997;
const mkTalk = (lines) => (T) => lines.some(([a, b]) => T >= a && T < b) ? 1 + 0.012 * Math.sin(T * 20) : 1;

function Prof({ x, y, h, rot = 0, sx = 1, sy = 1, op = 1 }) {
  const w = h * PR;
  return <React.Fragment>
    <div style={{ ...A, left: x - w * 0.3, top: y - h * 0.035, width: w, height: h * 0.07, borderRadius: '50%', background: 'radial-gradient(ellipse at 35% 50%, rgba(30,40,20,0.45), rgba(30,40,20,0) 70%)', opacity: op }} />
    <img src={PIMG} style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scale(${sx},${sy})`, opacity: op }} />
  </React.Fragment>;
}
// Standard walk-in + idle motion for the Professeur
function profMotion(T, { x0 = -260, x1 = 760, t0 = 0.2, t1 = 2.7 } = {}) {
  const walk = Math.min(tw(T, t0, t0 + 0.2, 0, 1), tw(T, t1 - 0.3, t1 + 0.1, 1, 0));
  const x = kf(T, [t0, t1], [x0, x1], MOTION.enter);
  const wave = vis(T, t1 + 0.2, t1 + 1.8);
  const rot = walk * Math.sin(T * 16) * 7 + (1 - walk) * Math.sin(T * 2.4) * 2.5 + wave * Math.sin((T - t1) * 12) * 6;
  const bob = walk * Math.abs(Math.sin(T * 16)) * 18 + hop(T, t1 + 0.3, 36) + hop(T, t1 + 0.9, 24);
  return { x, rot, bob };
}
// Close-up on the face then zoom out (Appel shot)
function faceCam(T, P, end, fx, fy, hold = 3.7) {
  const s0 = 2.5, ox = (960 - s0 * fx) / (1 - s0), oy = (540 - s0 * fy) / (1 - s0);
  const ct = [P, P + hold, P + hold + 0.2, P + hold + 1.4, end];
  return { s: kf(T, ct, [2.42, 2.6, 2.6, 1, 1.03]), ox: kf(T, ct, [ox, ox, ox, 960, 960]), oy: kf(T, ct, [oy, oy, oy, 600, 600]) };
}

function Cloud({ x, y, s }) {
  const w = 260 * s, h = 110 * s;
  return <div style={{ ...A, left: x, top: y, width: w, height: h }}>
    <div style={{ ...A, inset: 0, background: '#ffffff', clipPath: 'polygon(6% 100%,0 60%,14% 28%,30% 38%,46% 0,66% 14%,80% 40%,96% 46%,100% 100%)' }} />
    <div style={{ ...A, inset: 0, background: '#dbe9f3', clipPath: 'polygon(6% 100%,40% 66%,70% 74%,100% 100%)' }} />
  </div>;
}
const CLOUDS = [{ x: 120, y: 110, s: 1, v: 14 }, { x: 760, y: 220, s: 0.7, v: 9 }, { x: 1180, y: 80, s: 1.2, v: 12 }, { x: 1780, y: 250, s: 0.8, v: 16 }];
function DaySky({ T, sun = true, drift = 0 }) {
  return <React.Fragment>
    <div style={{ ...A, left: -400, top: -400, width: 2720, height: 1900, background: 'linear-gradient(180deg,#4fa8e6 0%,#94d0f3 40%,#d3eefb 60%)' }} />
    {sun && <React.Fragment>
      <div style={{ ...A, left: 1560, top: 70, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,240,170,0.8), rgba(255,240,170,0) 65%)' }} />
      <div style={{ ...A, left: 1630, top: 140, width: 120, height: 120, background: '#ffe27a', clipPath: 'polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)', transform: `rotate(${T * 6}deg)` }} />
    </React.Fragment>}
    {CLOUDS.map((c, i) => { const x = ((c.x - T * c.v - drift * (1 + i * 0.2)) % 2400 + 2400) % 2400 - 300; return <Cloud key={i} x={x} y={c.y} s={c.s} />; })}
  </React.Fragment>;
}
function Hills({ top = 470 }) {
  return <React.Fragment>
    <div style={{ ...A, left: -100, top, width: 2120, height: 300, background: 'linear-gradient(100deg,#9ccf7c 0,#9ccf7c 50%,#86bd66 50%)', clipPath: 'polygon(0 60%,12% 25%,26% 50%,40% 15%,55% 45%,70% 10%,86% 40%,100% 20%,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: -100, top: top + 90, width: 2120, height: 220, background: 'linear-gradient(80deg,#7cbf5a 0,#7cbf5a 45%,#68ad4c 45%)', clipPath: 'polygon(0 50%,18% 20%,34% 55%,52% 25%,68% 50%,84% 18%,100% 45%,100% 100%,0 100%)' }} />
  </React.Fragment>;
}
function Grass({ top = 680, c = ['#86cc62', '#6dba50', '#5aa843'] }) {
  return <React.Fragment>
    <div style={{ ...A, left: -200, top, width: 2320, height: 700, background: `linear-gradient(180deg,${c[0]} 0%,${c[1]} 40%,${c[2]} 100%)` }} />
    <div style={{ ...A, left: -200, top, width: 2320, height: 700, background: '#93d46e', clipPath: 'polygon(0 0,30% 0,8% 70%)', opacity: 0.8 }} />
    <div style={{ ...A, left: -200, top, width: 2320, height: 700, background: '#62b049', clipPath: 'polygon(55% 0,100% 0,100% 50%,78% 100%,62% 100%)', opacity: 0.6 }} />
  </React.Fragment>;
}
function Tree({ x, y, s = 1, sway = 0 }) {
  const W = 240 * s, H = 340 * s;
  return <div style={{ ...A, left: x - W / 2, top: y - H, width: W, height: H }}>
    <div style={{ ...A, left: W * 0.15, top: H * 0.96, width: W * 0.9, height: H * 0.08, borderRadius: '50%', background: 'rgba(20,60,20,0.28)' }} />
    <div style={{ ...A, left: W / 2 - 14 * s, top: H * 0.55, width: 28 * s, height: H * 0.45, background: 'linear-gradient(90deg,#9a6a44 50%,#744a2c 50%)' }} />
    <div style={{ ...A, left: 0, top: 0, width: W, height: H * 0.72, transformOrigin: '50% 100%', transform: `skewX(${sway}deg)` }}>
      <div style={{ ...A, left: 0, top: H * 0.22, width: W, height: H * 0.5, background: 'linear-gradient(105deg,#6cc04f 0,#6cc04f 50%,#469a3c 50%)', clipPath: 'polygon(50% 0,100% 40%,90% 100%,10% 100%,0 40%)' }} />
      <div style={{ ...A, left: W * 0.15, top: 0, width: W * 0.7, height: H * 0.42, background: 'linear-gradient(105deg,#86d466 0,#86d466 50%,#56ad46 50%)', clipPath: 'polygon(50% 0,100% 55%,85% 100%,15% 100%,0 55%)' }} />
    </div>
  </div>;
}
function Rock({ x, y, w, h, s = 1, tint = ['#8e959d', '#c9cdd2', '#a9afb6', '#737a83'] }) {
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `scale(${s})` }}>
    <div style={{ ...A, left: -w * 0.08, top: h * 0.86, width: w * 1.25, height: h * 0.22, borderRadius: '50%', background: 'rgba(20,40,20,0.3)' }} />
    <div style={{ ...A, inset: 0, background: tint[0], clipPath: 'polygon(6% 100%,0 58%,16% 18%,46% 0,80% 10%,100% 52%,94% 100%)' }} />
    <div style={{ ...A, inset: 0, background: tint[1], clipPath: 'polygon(0 58%,16% 18%,46% 0,52% 45%,30% 70%)' }} />
    <div style={{ ...A, inset: 0, background: tint[2], clipPath: 'polygon(46% 0,80% 10%,100% 52%,52% 45%)' }} />
    <div style={{ ...A, inset: 0, background: tint[3], clipPath: 'polygon(30% 70%,52% 45%,100% 52%,94% 100%,40% 100%)' }} />
  </div>;
}
function Rocket({ x, y, h, rot = 0 }) {
  const w = h * 0.55;
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg)` }}>
    <div style={{ ...A, left: -w * 0.1, top: h * 0.92, width: w * 1.4, height: h * 0.08, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 50%, rgba(20,40,20,0.4), rgba(20,40,20,0) 70%)' }} />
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
      <polygon points="38,172 72,172 66,190 44,190" fill={INK} />
      <polygon points="55,128 49,186 61,186" fill="#a01f0b" />
    </svg>
  </div>;
}
function House({ x, y, w = 300, h = 220, wall = '#f4e3c4', roof = '#d9583a', door = '#3f6db3' }) {
  const rh = h * 0.6;
  return <div style={{ ...A, left: x - w / 2, top: y - h - rh, width: w, height: h + rh }}>
    <div style={{ ...A, left: -w * 0.05, top: h + rh - 14, width: w * 1.1, height: 28, borderRadius: '50%', background: 'rgba(20,40,20,0.28)' }} />
    <div style={{ ...A, left: w * 0.06, top: rh, width: w * 0.88, height: h, background: `linear-gradient(90deg, ${wall} 0, ${wall} 62%, color-mix(in oklch, ${wall} 82%, #6a5a4a) 62%)` }} />
    <div style={{ ...A, left: 0, top: 0, width: w, height: rh + 4, background: `linear-gradient(90deg, ${roof} 0, ${roof} 50%, color-mix(in oklch, ${roof} 75%, black) 50%)`, clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: w * 0.62, top: rh * 0.1, width: w * 0.1, height: rh * 0.5, background: '#8a5040' }} />
    <div style={{ ...A, left: w * 0.42, top: rh + h * 0.45, width: w * 0.18, height: h * 0.55, background: door }} />
    {[0.16, 0.7].map((fx, i) => <div key={i} style={{ ...A, left: w * fx, top: rh + h * 0.2, width: w * 0.16, height: w * 0.16, background: '#9fd3f2', border: '6px solid #fff', boxSizing: 'border-box' }} />)}
  </div>;
}
function Cam({ s, ox, oy, dx = 0, dy = 0, children }) {
  return <div style={{ ...A, left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${ox}px ${oy}px`, transform: `translate(${dx}px,${dy}px) scale(${s})` }}>{children}</div>;
}
// Comic burst (no text) — replaces "CLIC !", "CRAC !", "OUPS !"
function Burst({ x, y, r = 120, s = 1, c1 = '#fff', c2 = YEL, op = 1 }) {
  const pts = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, rr = i % 2 ? 0.55 : 1; return `${50 + 50 * rr * Math.cos(a)}% ${50 + 50 * rr * Math.sin(a)}%`; }).join(',');
  return <div style={{ ...A, left: x - r, top: y - r, width: r * 2, height: r * 2, transform: `scale(${s})`, opacity: op }}>
    <div style={{ ...A, inset: 0, background: INK, clipPath: `polygon(${pts})` }} />
    <div style={{ ...A, inset: 8, background: c2, clipPath: `polygon(${pts})` }} />
    <div style={{ ...A, inset: r * 0.45, background: c1, clipPath: `polygon(${pts})` }} />
  </div>;
}
function Sparkle({ x, y, s, c = '#fff' }) {
  return <div style={{ ...A, left: x, top: y, width: 0, height: 0, transform: `scale(${s})` }}>
    <div style={{ ...A, left: -3, top: -22, width: 6, height: 44, background: c }} />
    <div style={{ ...A, left: -22, top: -3, width: 44, height: 6, background: c }} />
  </div>;
}
function Thought({ x, y, w, h, op, children, tail = [[-40, 40], [-80, 80]] }) {
  return <div style={{ ...A, inset: 0, opacity: op }}>
    {tail.map(([dx, dy], i) => <div key={i} style={{ ...A, left: x + dx - (16 - i * 5), top: y + h + dy - (16 - i * 5), width: (16 - i * 5) * 2, height: (16 - i * 5) * 2, borderRadius: '50%', background: '#fff', border: `2px solid ${INK}` }} />)}
    <div style={{ ...A, left: x, top: y, width: w, height: h, borderRadius: '50%', background: '#fff', border: `2px solid ${INK}`, overflow: 'hidden', transform: `scale(${0.85 + 0.15 * op})` }}>
      <div style={{ ...A, inset: 14, borderRadius: '50%', overflow: 'hidden' }}>{children}</div>
    </div>
  </div>;
}
function mkApp(Piece, bg) {
  return function KQApp() {
    const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
    return <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
      <CompositionStage width={1920} height={1080} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg={bg}>
        <Piece />
      </CompositionStage>
      <TweaksPanel>
        <TweakSection label="Vidéo" />
        <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
      </TweaksPanel>
    </div>;
  };
}
window.KQ = { INK, RED, YEL, MOTION, tw, kf, vis, popS, hop, A, PIMG, PR, mkTalk, Prof, profMotion, faceCam, Cloud, DaySky, Hills, Grass, Tree, Rock, Rocket, House, Cam, Burst, Sparkle, Thought, mkApp };
})();
