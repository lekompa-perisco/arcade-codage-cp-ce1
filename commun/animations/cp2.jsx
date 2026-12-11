const INK = '#201e1d', RED = '#ec3013', YEL = '#f6c744';
const MOTION = { enter: Easing.easeOutCubic, draw: Easing.easeInOutCubic, pop: Easing.easeOutBack };
const tw = (T, s, e, a, b, ease = MOTION.draw) => animate({ from: a, to: b, start: s, end: e, ease })(T);
const kf = (T, i, o, ease = MOTION.draw) => interpolate(i, o, ease)(T);
const vis = (T, s, e, f = 0.3) => Math.min(tw(T, s, s + f, 0, 1, MOTION.enter), tw(T, e - f, e, 1, 0, MOTION.enter));
const popS = (T, at, d = 0.45) => tw(T, at, at + d, 0, 1, MOTION.pop);
const A = { position: 'absolute' };
const PIMG = 'assets/professeur-hd.png', PR = 700 / 997;
const LINES = [[1.2, 7.6], [7.9, 12.4], [12.6, 20.7], [21.0, 26.4], [26.7, 30.4]];
const talk = (T) => LINES.some(([a, b]) => T >= a && T < b) ? 1 + 0.012 * Math.sin(T * 20) : 1;

function Prof({ x, y, h, rot = 0, sx = 1, sy = 1, op = 1 }) {
  const w = h * PR;
  return <React.Fragment>
    <div style={{ ...A, left: x - w * 0.3, top: y - h * 0.035, width: w * 1.0, height: h * 0.07, borderRadius: '50%', background: 'radial-gradient(ellipse at 35% 50%, rgba(20,60,20,0.45), rgba(20,60,20,0) 70%)', opacity: op }} />
    <img src={PIMG} style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scale(${sx},${sy})`, opacity: op }} />
  </React.Fragment>;
}

function Cloud({ x, y, s }) {
  const w = 260 * s, h = 110 * s;
  return <div style={{ ...A, left: x, top: y, width: w, height: h }}>
    <div style={{ ...A, inset: 0, background: '#ffffff', clipPath: 'polygon(6% 100%,0 60%,14% 28%,30% 38%,46% 0,66% 14%,80% 40%,96% 46%,100% 100%)' }} />
    <div style={{ ...A, inset: 0, background: '#dbe9f3', clipPath: 'polygon(6% 100%,40% 66%,70% 74%,100% 100%)' }} />
  </div>;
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

function Rock({ x, y, w, h, s = 1 }) {
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `scale(${s})` }}>
    <div style={{ ...A, left: -w * 0.08, top: h * 0.86, width: w * 1.25, height: h * 0.22, borderRadius: '50%', background: 'rgba(20,60,20,0.3)' }} />
    <div style={{ ...A, inset: 0, background: '#8e959d', clipPath: 'polygon(6% 100%,0 58%,16% 18%,46% 0,80% 10%,100% 52%,94% 100%)' }} />
    <div style={{ ...A, inset: 0, background: '#c9cdd2', clipPath: 'polygon(0 58%,16% 18%,46% 0,52% 45%,30% 70%)' }} />
    <div style={{ ...A, inset: 0, background: '#a9afb6', clipPath: 'polygon(46% 0,80% 10%,100% 52%,52% 45%)' }} />
    <div style={{ ...A, inset: 0, background: '#737a83', clipPath: 'polygon(30% 70%,52% 45%,100% 52%,94% 100%,40% 100%)' }} />
  </div>;
}

function Fin({ x, y, w = 60, rot = 0, s = 1 }) {
  const h = w * 2.2;
  return <svg viewBox="0 0 32 72" width={w} height={h} style={{ ...A, left: x - w / 2, top: y - h / 2, overflow: 'visible', transform: `rotate(${rot}deg) scale(${s})` }}>
    <polygon points="24,0 0,50 0,72 32,46" fill={RED} />
    <polygon points="24,0 12,40 0,72 0,50" fill="#b8240e" />
  </svg>;
}

function Rocket({ x, y, h, rot = 0, fins = [1, 1, 1] }) {
  const w = h * 0.55;
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg)` }}>
    <div style={{ ...A, left: -w * 0.1, top: h * 0.92, width: w * 1.4, height: h * 0.08, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 50%, rgba(20,60,20,0.4), rgba(20,60,20,0) 70%)' }} />
    <svg viewBox="0 0 110 200" width={w} height={h} style={{ ...A, left: 0, top: 0, overflow: 'visible' }}>
      {fins[0] ? <polygon points="24,118 0,168 0,190 32,164" fill="#b8240e" /> : null}
      {fins[1] ? <polygon points="86,118 110,168 110,190 78,164" fill={RED} /> : null}
      <polygon points="55,0 25,55 22,170 55,180" fill="#ffffff" />
      <polygon points="55,0 85,55 88,170 55,180" fill="#d9d6d3" />
      <polygon points="55,0 30,48 55,40" fill={RED} />
      <polygon points="55,0 80,48 55,40" fill="#b8240e" />
      <circle cx="55" cy="82" r="18" fill={INK} />
      <circle cx="55" cy="82" r="12.5" fill="#7cc4ee" />
      <polygon points="48,74 60,71 51,86" fill="#c8ecff" />
      <polygon points="38,172 72,172 66,190 44,190" fill={INK} />
      {fins[2] ? <polygon points="55,128 49,186 61,186" fill="#a01f0b" /> : <circle cx="55" cy="150" r="3" fill="#9c9894" />}
    </svg>
  </div>;
}

function Cam({ s, ox, oy, dx = 0, dy = 0, children }) {
  return <div style={{ ...A, left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${ox}px ${oy}px`, transform: `translate(${dx}px,${dy}px) scale(${s})` }}>{children}</div>;
}

const CLOUDS = [{ x: 120, y: 110, s: 1, v: 14 }, { x: 760, y: 220, s: 0.7, v: 9 }, { x: 1180, y: 80, s: 1.2, v: 12 }, { x: 1780, y: 250, s: 0.8, v: 16 }];
const WIND = Array.from({ length: 16 }, (_, i) => ({ y: 120 + ((i * 137) % 840), ph: (i * 577) % 2600, sp: 0.8 + ((i * 37) % 10) / 12, w: 160 + ((i * 53) % 200) }));
const LEAVES = Array.from({ length: 14 }, (_, i) => ({ y: 260 + ((i * 211) % 680), ph: (i * 389) % 2400, sp: 0.6 + ((i * 29) % 10) / 15, c: i % 2 ? '#6cc04f' : '#469a3c' }));
const ROCKET = { x: 1480, y: 880, h: 380 };
const FIN_FROM = [[1406, 804], [1554, 804], [1480, 813]];
const FIN_TO = [[300, 995], [1060, 1012], [590, 772]];
const FIN_W = [60, 60, 34];

function ParkWorld({ T, CUES }) {
  const V = CUES.Vent, R = CUES.Rochers, P = CUES.Appel;
  const g = vis(T, V + 0.1, V + 8.0, 0.5);
  const gustX = tw(T, V, R, 0, 900, Easing.linear);
  // Professeur
  const walk = Math.min(tw(T, 0.2, 0.4, 0, 1), tw(T, 2.4, 2.8, 1, 0));
  const px = kf(T, [0.2, 2.7], [-260, 760], MOTION.enter);
  const hop = (at, amp) => Math.sin(Math.min(1, Math.max(0, (T - at) / 0.45)) * Math.PI) * amp;
  const wave = vis(T, 2.9, 4.6);
  const look = kf(T, [8.2, 8.6, 9.6, 10.0, 11.4, 11.8], [0, -6, -6, 6, 6, 0]);
  const sx = T > 9.8 && T < 11.6 ? -1 : 1;
  const tremble = vis(T, V + 0.2, V + 8.0, 0.3);
  const rot = walk * Math.sin(T * 16) * 7 + (1 - walk) * Math.sin(T * 2.4) * 2.5 + wave * Math.sin((T - 2.9) * 12) * 6 + look + tremble * (5 + Math.sin(T * 45) * 2.5);
  const bob = walk * Math.abs(Math.sin(T * 16)) * 18 + hop(3.0, 36) + hop(3.6, 24) + hop(8.0, 30);
  const H = 520, PY = 900;
  // Caméra
  let cam;
  if (T < R) {
    const ct = [0, 7.9, 8.5, 9.6, 10.2, 11.6, 12.2, V + 0.2, V + 6, V + 8.3];
    cam = { s: kf(T, ct, [1, 1.02, 1.3, 1.3, 1.3, 1.3, 1, 1, 1.08, 1.08]), ox: kf(T, ct, [960, 960, 260, 260, 1500, 1500, 960, 960, 900, 900]), oy: kf(T, ct, [560, 560, 640, 640, 720, 720, 560, 560, 760, 760]) };
  } else {
    const ct = [P, P + 3.7, P + 3.9, P + 5.1, P + 7.4];
    cam = { s: kf(T, ct, [2.45, 2.62, 2.62, 1, 1.03]), ox: kf(T, ct, [627, 627, 627, 960, 960]), oy: kf(T, ct, [533, 533, 533, 600, 600]) };
  }
  const shake = g * 4;
  const det = [V + 1.0, V + 1.6, V + 2.2];
  const fins = det.map(d => T < d ? 1 : 0);
  const rRot = vis(T, V + 0.3, V + 3.6) * Math.sin(T * 30) * 1.8;
  const sway = g * (7 + Math.sin(T * 9) * 4) + Math.sin(T * 1.3) * 1;
  return <div style={{ ...A, inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg,#4fa8e6 0%,#94d0f3 55%,#d3eefb 100%)' }}>
    <Cam {...cam} dx={Math.sin(T * 37) * shake} dy={Math.cos(T * 29) * shake}>
      <div style={{ ...A, left: 1560, top: 70, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,240,170,0.8), rgba(255,240,170,0) 65%)' }} />
      <div style={{ ...A, left: 1630, top: 140, width: 120, height: 120, background: '#ffe27a', clipPath: 'polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)', transform: `rotate(${T * 6}deg)` }} />
      {CLOUDS.map((c, i) => { const x = ((c.x - T * c.v - gustX * (1 + i * 0.2)) % 2400 + 2400) % 2400 - 300; return <Cloud key={i} x={x} y={c.y} s={c.s} />; })}
      <div style={{ ...A, left: -100, top: 470, width: 2120, height: 300, background: 'linear-gradient(100deg,#9ccf7c 0,#9ccf7c 50%,#86bd66 50%)', clipPath: 'polygon(0 60%,12% 25%,26% 50%,40% 15%,55% 45%,70% 10%,86% 40%,100% 20%,100% 100%,0 100%)' }} />
      <div style={{ ...A, left: -100, top: 560, width: 2120, height: 220, background: 'linear-gradient(80deg,#7cbf5a 0,#7cbf5a 45%,#68ad4c 45%)', clipPath: 'polygon(0 50%,18% 20%,34% 55%,52% 25%,68% 50%,84% 18%,100% 45%,100% 100%,0 100%)' }} />
      <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: 'linear-gradient(180deg,#86cc62 0%,#6dba50 40%,#5aa843 100%)' }} />
      <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: '#93d46e', clipPath: 'polygon(0 0,30% 0,8% 70%)' }} />
      <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: '#62b049', clipPath: 'polygon(55% 0,100% 0,100% 50%,78% 100%,62% 100%)', opacity: 0.7 }} />
      <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: '#7cc45a', clipPath: 'polygon(30% 0,45% 0,38% 100%,20% 100%)', opacity: 0.6 }} />
      <Tree x={480} y={720} s={0.7} sway={sway * 0.8} />
      <Tree x={1250} y={705} s={0.6} sway={sway * 0.8} />
      <Rock x={920} y={745} w={90} h={60} />
      <Rock x={420} y={770} w={150} h={100} />
      <Tree x={1800} y={860} s={1.1} sway={sway} />
      <Rock x={1160} y={935} w={220} h={150} />
      {[0, 1, 2].map(i => T > det[i] + 1.6 && i === 2 && <Fin key={i} x={FIN_TO[i][0]} y={FIN_TO[i][1] - 14} w={FIN_W[i] * (1 + popS(T, det[i] + 1.6, 0.3) * 0)} rot={75} />)}
      <Rocket x={ROCKET.x} y={ROCKET.y} h={ROCKET.h} rot={rRot} fins={fins} />
      <Prof x={px + tremble * Math.sin(T * 70) * 4} y={PY - bob} h={H} rot={rot} sx={sx} sy={talk(T)} />
      <Tree x={130} y={920} s={1.35} sway={sway * 1.1} />
      <Rock x={1770} y={1020} w={260} h={170} />
      {[0, 1].map(i => T > det[i] + 1.6 && <Fin key={i} x={FIN_TO[i][0]} y={FIN_TO[i][1] - 14} w={FIN_W[i]} rot={75 + i * 20} />)}
      {[0, 1, 2].map(i => { const p = tw(T, det[i], det[i] + 1.6, 0, 1, Easing.easeOutCubic); if (p <= 0 || p >= 1) return null;
        const [x0, y0] = FIN_FROM[i], [x1, y1] = FIN_TO[i];
        return <Fin key={'f' + i} x={x0 + (x1 - x0) * p} y={y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 480} w={FIN_W[i]} rot={p * 795} />; })}
      {[0, 1, 2].map(i => { const t0 = det[i] + 1.6, p = tw(T, t0, t0 + 0.6, 0, 1, MOTION.enter); if (p <= 0 || p >= 1) return null;
        return [0, 1, 2, 3].map(k => <div key={i + '-' + k} style={{ ...A, left: FIN_TO[i][0] + (k - 1.5) * 50 * p - 25, top: FIN_TO[i][1] - 20 * p, width: 50, height: 26, borderRadius: '50%', background: '#c9e8b4', opacity: 1 - p }} />); })}
    </Cam>
    {g > 0 && <div style={{ ...A, inset: 0, opacity: g }}>
      {WIND.map((w, i) => { const x = 2100 - (((T - V) * 1500 * w.sp + w.ph) % 2700); return <div key={i} style={{ ...A, left: x, top: w.y + Math.sin(T * 3 + i) * 14, width: w.w, height: 5, background: 'rgba(255,255,255,0.85)' }} />; })}
      {LEAVES.map((l, i) => { const x = 2000 - (((T - V) * 1100 * l.sp + l.ph) % 2400); return <div key={'l' + i} style={{ ...A, left: x, top: l.y + Math.sin(T * 4 + i) * 40, width: 22, height: 14, background: l.c, clipPath: 'polygon(0 50%,50% 0,100% 50%,50% 100%)', transform: `rotate(${T * 400 + i * 40}deg)` }} />; })}
    </div>}
  </div>;
}

/* ---------- Scène 3 : le parc vu d'en haut ---------- */
const CELL = 150, COLS = 8, ROWS = 5, TILT = 34;
const PROF_C = [0, 2];
const ROCKS = [[2, 2], [4, 1], [6, 3]];
const FINS_C = [[4, 0], [7, 2], [5, 4]];
const PATH = [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0], [4, 0]];
const cc = ([c, r]) => [c * CELL + CELL / 2, r * CELL + CELL / 2];
function Stand({ at, w, h, children }) {
  const [x, y] = cc(at);
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotateX(${-TILT}deg)` }}>{children}</div>;
}
function ParkBoard({ T, CUES }) {
  const R = CUES.Rochers, P = CUES.Appel;
  const rockAt = ROCKS.map((_, i) => R + 0.8 + i * 0.5);
  const warn = vis(T, R + 2.6, R + 4.0, 0.15);
  const no = vis(T, R + 2.8, R + 3.9, 0.15);
  const prog = tw(T, R + 4.0, R + 5.6, 0, 1, Easing.linear);
  const camS = tw(T, R, P, 0.95, 1.03, Easing.linear);
  const pRot = Math.sin(T * 2.4) * 2 + no * Math.sin((T - R) * 22) * 9;
  const dots = [];
  for (let s = 0; s < PATH.length - 1; s++) { const [x0, y0] = cc(PATH[s]), [x1, y1] = cc(PATH[s + 1]); for (let k = 0; k < 5; k++) { const f = k / 5; dots.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, (s + f) / (PATH.length - 1)]); } }
  const [px, py] = cc(PROF_C), [rx, ry] = cc(ROCKS[0]);
  const redLen = tw(T, R + 2.6, R + 3.1, 0, 1, MOTION.enter);
  return <Shot from={R} to={P}>
    <div style={{ ...A, inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg,#94d0f3 0%,#cbeaf8 24%,#6dba50 24%,#4f9a3c 100%)' }}>
      <div style={{ ...A, inset: 0, perspective: '1800px', perspectiveOrigin: '50% 10%' }}>
        <div style={{ ...A, left: 360, top: 230, width: COLS * CELL, height: ROWS * CELL, transformStyle: 'preserve-3d', transformOrigin: '50% 60%', transform: `rotateX(${TILT}deg) scale(${camS})` }}>
          <div style={{ ...A, left: -400, top: -300, width: COLS * CELL + 800, height: ROWS * CELL + 600, background: '#62ad48' }} />
          {Array.from({ length: COLS * ROWS }, (_, i) => { const c = i % COLS, r = Math.floor(i / COLS);
            return <div key={i} style={{ ...A, left: c * CELL, top: r * CELL, width: CELL, height: CELL, background: (c + r) % 2 ? '#86cc62' : '#7ac159', boxShadow: 'inset 0 0 0 1px #4f9a3c' }} />; })}
          <div style={{ ...A, left: -4, top: -4, width: COLS * CELL + 8, height: ROWS * CELL + 8, border: '4px solid #3f7a30', boxSizing: 'border-box' }} />
          {warn > 0 && <div style={{ ...A, left: rx - CELL / 2, top: ry - CELL / 2, width: CELL, height: CELL, background: `rgba(236,48,19,${0.45 * warn * (0.6 + 0.4 * Math.sin(T * 14))})` }} />}
          {redLen > 0 && warn > 0 && <div style={{ ...A, left: px + 40, top: py - 4, width: (rx - px - 100) * redLen, height: 8, opacity: warn, background: `repeating-linear-gradient(90deg, ${RED} 0 18px, transparent 18px 30px)` }} />}
          {dots.map(([x, y, f], i) => f <= prog && <div key={i} style={{ ...A, left: x - 9, top: y - 9, width: 18, height: 18, background: YEL, boxShadow: '0 0 0 3px #fff7d6' }} />)}
          {prog >= 1 && <div style={{ ...A, left: cc(PATH[PATH.length - 1])[0] - CELL / 2 + 6, top: cc(PATH[PATH.length - 1])[1] - CELL / 2 + 6, width: CELL - 12, height: CELL - 12, border: `6px solid ${YEL}`, boxSizing: 'border-box', transform: `scale(${popS(T, R + 5.6, 0.35)})` }} />}
          {FINS_C.map((f, i) => { const [x, y] = cc(f); const k = 0.5 + 0.5 * Math.sin(T * 4 + i);
            return <div key={i} style={{ ...A, left: x - 55, top: y - 55, width: 110, height: 110, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,226,122,${0.35 + 0.35 * k}), rgba(255,226,122,0) 70%)` }} />; })}
          <Stand at={[-1.1, 0.6]} w={180} h={300}><Tree x={90} y={300} s={0.75} /></Stand>
          <Stand at={[-1.2, 3.8]} w={200} h={320}><Tree x={100} y={320} s={0.85} /></Stand>
          <Stand at={[8.2, 0.3]} w={200} h={320}><Tree x={100} y={320} s={0.85} /></Stand>
          <Stand at={[8.3, 4.2]} w={180} h={300}><Tree x={90} y={300} s={0.75} /></Stand>
          <Stand at={[-1.1, 2.1]} w={140} h={260}><Rocket x={70} y={260} h={250} fins={[0, 0, 0]} /></Stand>
          {[...FINS_C.map((f, i) => ({ k: 'f' + i, r: f[1], el: <Stand key={'f' + i} at={f} w={60} h={110}><Fin x={30} y={62} w={44} rot={-8 + Math.sin(T * 3 + i) * 4} /></Stand> })),
            ...ROCKS.map((r, i) => ({ k: 'r' + i, r: r[1], el: <Stand key={'r' + i} at={r} w={150} h={120}><Rock x={75} y={110} w={140} h={105} s={popS(T, rockAt[i])} /></Stand> })),
            { k: 'p', r: PROF_C[1], el: <Stand key="p" at={PROF_C} w={250 * PR} h={250}><img src={PIMG} style={{ ...A, left: 0, top: 0, width: 250 * PR, height: 250, transformOrigin: '50% 100%', transform: `rotate(${pRot}deg) scaleY(${talk(T)})` }} /></Stand> }]
            .sort((a, b) => a.r - b.r).map(o => o.el)}
          {no > 0 && <Stand at={[ROCKS[0][0], ROCKS[0][1] - 0.15]} w={80} h={190}>
            <div style={{ ...A, left: 0, top: 0, width: 80, height: 80, background: RED, transform: `scale(${popS(T, R + 2.8, 0.3)})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="square"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </div></Stand>}
        </div>
      </div>
    </div>
  </Shot>;
}

function Piece() {
  const { T, CUES, authoredTotal } = useComposition();
  return <div data-screen-label={`t=${Math.floor(T)}s`} style={{ ...A, inset: 0, overflow: 'hidden', background: '#94d0f3' }}>
    <Shot from={0} to={CUES.Rochers}><ParkWorld T={T} CUES={CUES} /></Shot>
    <ParkBoard T={T} CUES={CUES} />
    <Shot from={CUES.Appel} to={authoredTotal + 1}><ParkWorld T={T} CUES={CUES} /></Shot>
  </div>;
}

function KodeQuestCP2() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  return <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
    <CompositionStage width={1920} height={1080} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg="#94d0f3">
      <Piece />
    </CompositionStage>
    <TweaksPanel>
      <TweakSection label="Vidéo" />
      <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
    </TweaksPanel>
  </div>;
}
window.KodeQuestCP2 = KodeQuestCP2;
