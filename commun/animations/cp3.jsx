const INK = '#201e1d', RED = '#ec3013', YEL = '#f6c744';
const MOTION = { enter: Easing.easeOutCubic, draw: Easing.easeInOutCubic, pop: Easing.easeOutBack };
const tw = (T, s, e, a, b, ease = MOTION.draw) => animate({ from: a, to: b, start: s, end: e, ease })(T);
const kf = (T, i, o, ease = MOTION.draw) => interpolate(i, o, ease)(T);
const vis = (T, s, e, f = 0.3) => Math.min(tw(T, s, s + f, 0, 1, MOTION.enter), tw(T, e - f, e, 1, 0, MOTION.enter));
const popS = (T, at, d = 0.45) => tw(T, at, at + d, 0, 1, MOTION.pop);
const A = { position: 'absolute' };
const PIMG = 'assets/professeur-hd.png', PR = 700 / 997;
const LINES = [[1.2, 7.2], [7.4, 14.4], [14.7, 19.4], [19.6, 23.8], [24.0, 31.3]];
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

function Rocket({ x, y, h, rot = 0, fins = [1, 1, 1], dark = true }) {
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
      <circle cx="55" cy="82" r="12.5" fill={dark ? "#141a2e" : "#7cc4ee"} />
      <polygon points="48,74 60,71 51,86" fill={dark ? "#2c3550" : "#c8ecff"} />
      <polygon points="38,172 72,172 66,190 44,190" fill={INK} />
      {fins[2] ? <polygon points="55,128 49,186 61,186" fill="#a01f0b" /> : <circle cx="55" cy="150" r="3" fill="#9c9894" />}
    </svg>
  </div>;
}

function Cam({ s, ox, oy, dx = 0, dy = 0, children }) {
  return <div style={{ ...A, left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${ox}px ${oy}px`, transform: `translate(${dx}px,${dy}px) scale(${s})` }}>{children}</div>;
}


const NIGHT = 'brightness(0.5) saturate(0.85) hue-rotate(12deg)';
function mkStars(n, seed) { let q = seed; const r = () => { q = (q * 16807) % 2147483647; return q / 2147483647; };
  return Array.from({ length: n }, () => ({ x: r() * 1920, y: r() * 560, z: r() < 0.15 ? 4 : r() < 0.5 ? 3 : 2, p: r() * 6.28, v: 0.6 + r() * 2 })); }
const STARS = mkStars(120, 11), BIG = mkStars(10, 29);
const STAR5 = 'polygon(50% 0,61% 37%,100% 38%,69% 61%,80% 100%,50% 76%,20% 100%,31% 61%,0 38%,39% 37%)';
function NightSky({ T }) {
  return <React.Fragment>
    {STARS.map((s, i) => <div key={i} style={{ ...A, left: s.x, top: s.y, width: s.z, height: s.z, borderRadius: '50%', background: '#fff', opacity: 0.35 + 0.65 * Math.abs(Math.sin(T * s.v + s.p)) }} />)}
    {BIG.map((s, i) => { const z = 12 + s.z * 3; return <div key={'b' + i} style={{ ...A, left: s.x - z / 2, top: s.y - z / 2, width: z, height: z, background: '#fffbea', clipPath: STAR5, transform: `scale(${0.75 + 0.25 * Math.sin(T * s.v * 1.5 + s.p)})` }} />; })}
    <div style={{ ...A, left: 1490, top: 30, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,236,200,0.45), rgba(244,236,200,0) 65%)' }} />
    <div style={{ ...A, left: 1560, top: 100, width: 160, height: 160, borderRadius: '50%', background: 'linear-gradient(135deg,#fbf5dc 0,#fbf5dc 50%,#e6dcb4 50%)', overflow: 'hidden' }}>
      {[[30, 40, 28], [90, 80, 36], [50, 110, 18]].map(([x, y, d], i) => <div key={i} style={{ ...A, left: x, top: y, width: d, height: d, background: '#d6cba2', clipPath: 'polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)' }} />)}
    </div>
  </React.Fragment>;
}
function Battery({ x, y, w = 46, rot = 0, s = 1, empty = false, glow = 0 }) {
  const h = w * 1.9;
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scale(${s})` }}>
    {!empty && <div style={{ ...A, left: -w * 1.2, top: -h * 0.2, width: w * 3.4, height: h * 1.4, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,226,90,${0.35 + 0.45 * glow}), rgba(255,226,90,0) 65%)` }} />}
    <div style={{ ...A, left: w * 0.3, top: 0, width: w * 0.4, height: h * 0.1, background: empty ? '#6d7178' : '#3a3634' }} />
    <div style={{ ...A, left: 0, top: h * 0.08, width: w, height: h * 0.92, background: empty ? 'linear-gradient(90deg,#b6babf 50%,#9298a0 50%)' : 'linear-gradient(90deg,#ffd84a 50%,#f0b62a 50%)' }} />
    <div style={{ ...A, left: 0, top: h * 0.62, width: w, height: h * 0.38, background: empty ? 'linear-gradient(90deg,#7d838b 50%,#666c74 50%)' : 'linear-gradient(90deg,#3a3634 50%,#25221f 50%)' }} />
    {empty ? <div style={{ ...A, left: w * 0.3, top: h * 0.5, width: w * 0.4, height: h * 0.06, background: RED }} />
      : <svg viewBox="0 0 24 24" width={w * 0.6} height={w * 0.6} style={{ ...A, left: w * 0.2, top: h * 0.2 }}><polygon points="13,2 5,14 11,14 9,22 19,9 13,9" fill="#3a3634" /></svg>}
  </div>;
}
function Sparkle({ x, y, s }) {
  return <div style={{ ...A, left: x, top: y, width: 0, height: 0, transform: `scale(${s})` }}>
    <div style={{ ...A, left: -3, top: -22, width: 6, height: 44, background: '#fff7c2' }} />
    <div style={{ ...A, left: -22, top: -3, width: 44, height: 6, background: '#fff7c2' }} />
  </div>;
}

const BATS = [[260, 990], [990, 1010], [1330, 1005]];
function ParkWorld({ T, CUES }) {
  const C = CUES.Cockpit, Pi = CUES.Piles, Ch = CUES.Chemin, P = CUES.Appel;
  const walk = Math.min(tw(T, 0.2, 0.4, 0, 1), tw(T, 2.4, 2.8, 1, 0));
  const px = kf(T, [0.2, 2.7], [-260, 760], MOTION.enter);
  const hop = (at, amp) => Math.sin(Math.min(1, Math.max(0, (T - at) / 0.45)) * Math.PI) * amp;
  const wave = vis(T, 2.9, 4.5);
  const skyLook = vis(T, 5.0, 7.2, 0.5);
  const search = vis(T, Pi + 0.2, Pi + 1.7, 0.2);
  const popAt = [Pi + 1.9, Pi + 2.4, Pi + 2.9];
  const countAt = [Pi + 5.7, Pi + 6.3, Pi + 6.9];
  const sx = search > 0.5 && Math.floor((T - Pi) * 3) % 2 ? -1 : 1;
  const rot = walk * Math.sin(T * 16) * 7 + (1 - walk) * Math.sin(T * 2.4) * 2.5 + wave * Math.sin((T - 2.9) * 12) * 6 - skyLook * 7 + search * Math.sin(T * 40) * 4;
  const bob = walk * Math.abs(Math.sin(T * 16)) * 18 + hop(3.0, 36) + hop(3.6, 24) + countAt.reduce((a, t) => a + hop(t, 26), 0) + search * Math.abs(Math.sin(T * 20)) * 8;
  const H = 520, PY = 900;
  let cam;
  if (T < P) {
    const ct = [0, 4.8, 6.0, 7.3, Pi, Pi + 5.0, Pi + 7.6, Pi + 8.2, Ch];
    cam = { s: kf(T, ct, [1, 1, 1.25, 1.25, 1, 1, 1, 1.25, 1.25]), ox: kf(T, ct, [960, 960, 1400, 1400, 960, 960, 960, 1500, 1500]), oy: kf(T, ct, [560, 560, 120, 120, 560, 560, 560, 900, 900]) };
  } else {
    const ct = [P, P + 1.4, P + 2.5, P + 4.6];
    cam = { s: kf(T, ct, [2.45, 2.55, 1, 1.03]), ox: kf(T, ct, [627, 627, 960, 960]), oy: kf(T, ct, [533, 533, 600, 600]) };
  }
  const batOn = (i) => T >= popAt[i] || T >= P;
  const batS = (i) => T >= P ? 1 : popS(T, popAt[i]);
  const glow = (i) => vis(T, countAt[i], countAt[i] + 0.9, 0.15);
  return <div style={{ ...A, inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg,#0a1230 0%,#16245a 55%,#2a3d78 100%)' }}>
    <Cam {...cam}>
      <NightSky T={T} />
      <div style={{ ...A, inset: 0, filter: NIGHT }}>
        <div style={{ ...A, left: -100, top: 470, width: 2120, height: 300, background: 'linear-gradient(100deg,#9ccf7c 0,#9ccf7c 50%,#86bd66 50%)', clipPath: 'polygon(0 60%,12% 25%,26% 50%,40% 15%,55% 45%,70% 10%,86% 40%,100% 20%,100% 100%,0 100%)' }} />
        <div style={{ ...A, left: -100, top: 560, width: 2120, height: 220, background: 'linear-gradient(80deg,#7cbf5a 0,#7cbf5a 45%,#68ad4c 45%)', clipPath: 'polygon(0 50%,18% 20%,34% 55%,52% 25%,68% 50%,84% 18%,100% 45%,100% 100%,0 100%)' }} />
        <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: 'linear-gradient(180deg,#6dba50 0%,#5aa843 100%)' }} />
        <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: '#7cc45a', clipPath: 'polygon(0 0,30% 0,8% 70%)' }} />
        <div style={{ ...A, left: -200, top: 680, width: 2320, height: 600, background: '#4f9a3c', clipPath: 'polygon(55% 0,100% 0,100% 50%,78% 100%,62% 100%)', opacity: 0.7 }} />
        <Tree x={480} y={720} s={0.7} sway={Math.sin(T * 1.3)} />
        <Tree x={1250} y={705} s={0.6} sway={Math.sin(T * 1.3)} />
        <Rock x={920} y={745} w={90} h={60} />
        <Rock x={420} y={770} w={150} h={100} />
        <Tree x={1800} y={860} s={1.1} sway={Math.sin(T * 1.2)} />
        <Rock x={1160} y={935} w={220} h={150} />
      </div>
      <div style={{ ...A, inset: 0, filter: 'brightness(0.72) saturate(0.9)' }}><Rocket x={1480} y={880} h={380} /></div>
      <div style={{ ...A, inset: 0, filter: 'brightness(0.85)' }}>
        <Prof x={px} y={PY - bob} h={H} rot={rot} sx={sx} sy={talk(T)} />
      </div>
      {[0, 1, 2].map(i => batOn(i) && <React.Fragment key={i}>
        <Battery x={BATS[i][0]} y={BATS[i][1]} rot={[-70, 80, -84][i]} s={batS(i) * (1 + 0.25 * glow(i))} glow={glow(i)} />
        {T < P && <Sparkle x={BATS[i][0]} y={BATS[i][1] - 50} s={vis(T, popAt[i], popAt[i] + 0.8, 0.2) + glow(i)} />}
      </React.Fragment>)}
      <div style={{ ...A, inset: 0, filter: NIGHT }}>
        <Tree x={130} y={920} s={1.35} sway={Math.sin(T * 1.1) * 1.2} />
        <Rock x={1770} y={1020} w={260} h={170} />
      </div>
      {search > 0 && <div style={{ ...A, left: px + 60, top: PY - H * 0.42, width: 70, height: 46, border: '4px dashed #c9cdea', boxSizing: 'border-box', opacity: search * (0.5 + 0.5 * Math.sin(T * 10)) }} />}
    </Cam>
  </div>;
}

function Cockpit({ T, CUES }) {
  const C = CUES.Cockpit, Pi = CUES.Piles;
  const cam = tw(T, C, Pi, 1, 1.08, Easing.linear);
  const show = popS(T, C + 2.6);
  const sad = vis(T, C + 4.0, Pi, 0.5);
  const flick = T > C + 0.6 && T < C + 2.2 && Math.floor((T - C) * 8) % 3 === 0;
  return <Shot from={C} to={Pi}>
    <div style={{ ...A, inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg,#0a1230 0%,#16245a 60%,#2a3d78 100%)' }}>
      <Cam s={cam} ox={1200} oy={500}>
        <NightSky T={T} />
        <div style={{ ...A, left: 0, top: 900, width: 1920, height: 300, background: '#2f5a2a' }} />
        <div style={{ ...A, inset: 0, filter: 'brightness(0.75)' }}><Rocket x={1250} y={1490} h={1600} /></div>
        {flick && <div style={{ ...A, left: 1250 - 95, top: 1490 - 1600 + 0.41 * 1600 - 95, width: 190, height: 190, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,226,90,0.55), rgba(255,226,90,0) 70%)' }} />}
        <div style={{ ...A, inset: 0, filter: 'brightness(0.88)' }}>
          <Prof x={430} y={1120} h={840} rot={Math.sin(T * 2.2) * 2 - sad * 5} sy={talk(T) * (1 - sad * 0.03)} />
        </div>
        {show > 0 && [0, 1].map(i => <Battery key={i} x={700 + i * 90} y={640 + Math.sin(T * 3 + i) * 8} w={64} rot={-10 + i * 18} s={show} empty />)}
      </Cam>
    </div>
  </Shot>;
}

const CELL = 150, COLS = 8, ROWS = 5, TILT = 34;
const PROF_C = [0, 1], ROCKET_C = [0, 4];
const ROCKS = [[2, 1], [5, 2]];
const BATS_C = [[3, 0], [6, 2], [4, 4]];
const PATH = [[0, 1], [1, 1], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [5, 4], [4, 4], [3, 4], [2, 4], [1, 4], [0, 4]];
const REACH = [4, 9, 13, 17];
const cc = ([c, r]) => [c * CELL + CELL / 2, r * CELL + CELL / 2];
function Stand({ at, w, h, children }) {
  const [x, y] = cc(at);
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotateX(${-TILT}deg)` }}>{children}</div>;
}
function ParkBoard({ T, CUES }) {
  const Ch = CUES.Chemin, P = CUES.Appel;
  const rockAt = [Ch + 0.5, Ch + 1.0];
  const p0 = Ch + 1.8, p1 = P - 0.4;
  const segs = PATH.length - 1;
  const prog = tw(T, p0, p1, 0, 1, Easing.linear);
  const camS = tw(T, Ch, P, 0.95, 1.03, Easing.linear);
  const dots = [];
  for (let s = 0; s < segs; s++) { const [x0, y0] = cc(PATH[s]), [x1, y1] = cc(PATH[s + 1]); for (let k = 0; k < 3; k++) { const f = k / 3; dots.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, (s + f) / segs]); } }
  const reachT = REACH.map(r => p0 + (p1 - p0) * r / segs);
  const sprites = [
    ...BATS_C.map((b, i) => ({ r: b[1], el: <Stand key={'b' + i} at={b} w={60} h={110}><Battery x={30} y={100} w={44} s={1 + 0.3 * vis(T, reachT[i], reachT[i] + 0.5, 0.12)} glow={T >= reachT[i] ? 1 : 0.3 + 0.3 * Math.sin(T * 4 + i)} /></Stand> })),
    ...ROCKS.map((r, i) => ({ r: r[1], el: <Stand key={'r' + i} at={r} w={150} h={120}><Rock x={75} y={110} w={140} h={105} s={popS(T, rockAt[i])} /></Stand> })),
    { r: ROCKET_C[1], el: <Stand key="k" at={ROCKET_C} w={140} h={260}><div style={{ ...A, inset: 0, filter: 'brightness(0.8)' }}><Rocket x={70} y={255} h={240} /></div></Stand> },
    { r: PROF_C[1], el: <Stand key="p" at={PROF_C} w={250 * PR} h={250}><img src={PIMG} style={{ ...A, left: 0, top: 0, width: 250 * PR, height: 250, filter: 'brightness(0.88)', transformOrigin: '50% 100%', transform: `rotate(${Math.sin(T * 2.4) * 2}deg) scaleY(${talk(T)})` }} /></Stand> },
  ].sort((a, b) => a.r - b.r);
  return <Shot from={Ch} to={P}>
    <div style={{ ...A, inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg,#0a1230 0%,#16245a 24%,#24481f 24%,#1c3a18 100%)' }}>
      <div style={{ ...A, left: 0, top: 0, width: 1920, height: 260, overflow: 'hidden' }}><NightSky T={T} /></div>
      <div style={{ ...A, inset: 0, perspective: '1800px', perspectiveOrigin: '50% 10%' }}>
        <div style={{ ...A, left: 360, top: 230, width: COLS * CELL, height: ROWS * CELL, transformStyle: 'preserve-3d', transformOrigin: '50% 60%', transform: `rotateX(${TILT}deg) scale(${camS})` }}>
          <div style={{ ...A, left: -400, top: -300, width: COLS * CELL + 800, height: ROWS * CELL + 600, background: '#2c5426' }} />
          {Array.from({ length: COLS * ROWS }, (_, i) => { const c = i % COLS, r = Math.floor(i / COLS);
            return <div key={i} style={{ ...A, left: c * CELL, top: r * CELL, width: CELL, height: CELL, background: (c + r) % 2 ? '#3f7434' : '#386a2e', boxShadow: 'inset 0 0 0 1px #24481f' }} />; })}
          <div style={{ ...A, left: -4, top: -4, width: COLS * CELL + 8, height: ROWS * CELL + 8, border: '4px solid #1c3a18', boxSizing: 'border-box' }} />
          {dots.map(([x, y, f], i) => f <= prog && <div key={i} style={{ ...A, left: x - 9, top: y - 9, width: 18, height: 18, background: YEL, boxShadow: '0 0 12px 2px rgba(246,199,68,0.6)' }} />)}
          {REACH.map((r, i) => { const [x, y] = cc(PATH[r]); return T >= reachT[i] && <div key={i} style={{ ...A, left: x - CELL / 2 + 6, top: y - CELL / 2 + 6, width: CELL - 12, height: CELL - 12, border: `6px solid ${YEL}`, boxSizing: 'border-box', transform: `scale(${popS(T, reachT[i], 0.35)})` }} />; })}
          <Stand at={[-1.1, 0.6]} w={180} h={300}><div style={{ ...A, inset: 0, filter: NIGHT }}><Tree x={90} y={300} s={0.75} /></div></Stand>
          <Stand at={[-1.2, 4.0]} w={200} h={320}><div style={{ ...A, inset: 0, filter: NIGHT }}><Tree x={100} y={320} s={0.85} /></div></Stand>
          <Stand at={[8.2, 0.3]} w={200} h={320}><div style={{ ...A, inset: 0, filter: NIGHT }}><Tree x={100} y={320} s={0.85} /></div></Stand>
          <Stand at={[8.3, 4.2]} w={180} h={300}><div style={{ ...A, inset: 0, filter: NIGHT }}><Tree x={90} y={300} s={0.75} /></div></Stand>
          {sprites.map(o => o.el)}
        </div>
      </div>
    </div>
  </Shot>;
}

function Piece() {
  const { T, CUES, authoredTotal } = useComposition();
  return <div data-screen-label={`t=${Math.floor(T)}s`} style={{ ...A, inset: 0, overflow: 'hidden', background: '#0a1230' }}>
    <Shot from={0} to={CUES.Cockpit}><ParkWorld T={T} CUES={CUES} /></Shot>
    <Cockpit T={T} CUES={CUES} />
    <Shot from={CUES.Piles} to={CUES.Chemin}><ParkWorld T={T} CUES={CUES} /></Shot>
    <ParkBoard T={T} CUES={CUES} />
    <Shot from={CUES.Appel} to={authoredTotal + 1}><ParkWorld T={T} CUES={CUES} /></Shot>
  </div>;
}

function KodeQuestCP3() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  return <div style={{ position: 'fixed', inset: 0, background: '#000' }}>
    <CompositionStage width={1920} height={1080} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg="#0a1230">
      <Piece />
    </CompositionStage>
    <TweaksPanel>
      <TweakSection label="Vidéo" />
      <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
    </TweaksPanel>
  </div>;
}
window.KodeQuestCP3 = KodeQuestCP3;
