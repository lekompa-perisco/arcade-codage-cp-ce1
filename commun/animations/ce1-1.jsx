const { INK, RED, YEL, MOTION, tw, kf, vis, popS, hop, A, PR, mkTalk, Prof, profMotion, faceCam, DaySky, Hills, Grass, Tree, Rock, Rocket, House, Cam, Burst, Sparkle, mkApp } = window.KQ;
const talk = mkTalk([[1.2, 7.5], [7.8, 14.3], [14.6, 20.5], [20.8, 24.8], [25.1, 32.1], [32.3, 35.0]]);

function Mairie({ x, y, T }) {
  const w = 480, h = 250, rh = 120;
  return <div style={{ ...A, left: x - w / 2, top: y - h - rh - 190, width: w, height: h + rh + 190 }}>
    <div style={{ ...A, left: -20, top: h + rh + 190 - 16, width: w + 40, height: 32, borderRadius: '50%', background: 'rgba(20,40,20,0.3)' }} />
    <div style={{ ...A, left: w / 2 - 3, top: 0, width: 6, height: 200, background: '#5b5f66' }} />
    {[['#2a4fa8', 0], ['#ffffff', 1], [RED, 2]].map(([c, i]) => <div key={i} style={{ ...A, left: w / 2 + 3 + i * 44, top: 8 + Math.sin(T * 5 - i * 0.9) * 6, width: 45, height: 80, background: c, transform: `skewY(${Math.sin(T * 5 - i * 0.9) * 8}deg)`, filter: i === 1 ? 'brightness(0.97)' : 'none' }} />)}
    <div style={{ ...A, left: 0, top: 190, width: w, height: rh, background: 'linear-gradient(90deg,#6a7c98 0,#6a7c98 55%,#4d5d78 55%)', clipPath: 'polygon(10% 0,90% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: w / 2 - 34, top: 205, width: 68, height: 68, borderRadius: '50%', background: '#fff', border: `6px solid #c9a24a`, boxSizing: 'border-box' }}>
      <div style={{ ...A, left: 25, top: 10, width: 6, height: 22, background: INK, transformOrigin: '50% 100%', transform: `rotate(${T * 30}deg)` }} />
    </div>
    <div style={{ ...A, left: 10, top: 190 + rh, width: w - 20, height: h, background: 'linear-gradient(90deg,#f1e7d0 0,#f1e7d0 60%,#dccfb2 60%)' }} />
    {[0, 1, 2, 3].map(i => <div key={i} style={{ ...A, left: 40 + i * 110 + (i > 1 ? 20 : 0), top: 190 + rh + 30, width: 60, height: 80, background: '#9fd3f2', border: '6px solid #fff', boxSizing: 'border-box' }} />)}
    <div style={{ ...A, left: w / 2 - 50, top: 190 + rh + h - 120, width: 100, height: 120, background: '#2a4fa8' }} />
    <div style={{ ...A, left: w / 2 - 2, top: 190 + rh + h - 120, width: 4, height: 120, background: '#1b3576' }} />
    <div style={{ ...A, left: w / 2 - 90, top: 190 + rh + h - 14, width: 180, height: 14, background: '#c9c2b4' }} />
  </div>;
}

function PhotoBody({ x, y, w = 150, rot = 0, s = 1, lens = true, eye = true }) {
  const h = w * 0.66;
  return <div style={{ ...A, left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${s})` }}>
    {eye && <div style={{ ...A, left: w * 0.12, top: -h * 0.22, width: w * 0.28, height: h * 0.26, background: '#4a5568' }} />}
    <div style={{ ...A, left: w * 0.68, top: -h * 0.12, width: w * 0.14, height: h * 0.14, background: RED }} />
    <div style={{ ...A, inset: 0, background: 'linear-gradient(90deg,#3d4757 0,#3d4757 55%,#2a3240 55%)' }} />
    <div style={{ ...A, left: 0, top: h * 0.2, width: w, height: h * 0.14, background: '#8a6a4a' }} />
    {lens ? <Lens x={w / 2} y={h * 0.55} d={h * 0.68} /> : <div style={{ ...A, left: w / 2 - h * 0.26, top: h * 0.29, width: h * 0.52, height: h * 0.52, borderRadius: '50%', background: '#151a22' }} />}
  </div>;
}
function Lens({ x, y, d, rot = 0 }) {
  return <div style={{ ...A, left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: '50%', background: '#1b2230', border: `${d * 0.1}px solid #c9cdd2`, boxSizing: 'border-box', transform: `rotate(${rot}deg)` }}>
    <div style={{ ...A, left: '18%', top: '18%', width: '64%', height: '64%', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #8fd0ff, #2a5a9a 70%)' }} />
    <div style={{ ...A, left: '28%', top: '24%', width: '18%', height: '18%', borderRadius: '50%', background: '#fff' }} />
  </div>;
}
function Eyepiece({ x, y, w, rot = 0 }) {
  return <div style={{ ...A, left: x - w / 2, top: y - w * 0.45, width: w, height: w * 0.9, background: 'linear-gradient(90deg,#5a6578 50%,#4a5568 50%)', transform: `rotate(${rot}deg)` }}>
    <div style={{ ...A, left: '25%', top: '25%', width: '50%', height: '50%', background: '#9fd3f2' }} />
  </div>;
}
function Polaroid({ x, y, s, kind }) {
  const roof = ['#6a7c98', '#d9583a', '#c98a3a'][kind];
  return <div style={{ ...A, left: x - 75, top: y - 85, width: 150, height: 170, background: '#fff', border: `2px solid ${INK}`, boxSizing: 'border-box', transform: `scale(${s}) rotate(${(kind - 1) * 6}deg)` }}>
    <div style={{ ...A, left: 12, top: 12, width: 122, height: 110, background: '#9fd3f2', overflow: 'hidden' }}>
      <div style={{ ...A, left: 0, top: 84, width: 122, height: 30, background: '#7cc35a' }} />
      <div style={{ ...A, left: 26, top: 50, width: 70, height: 40, background: '#f1e7d0' }} />
      <div style={{ ...A, left: 18, top: 26, width: 86, height: 26, background: roof, clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
      {kind === 0 && <div style={{ ...A, left: 59, top: 6, width: 18, height: 12, background: 'linear-gradient(90deg,#2a4fa8 33%,#fff 33% 66%,#ec3013 66%)' }} />}
      {kind === 1 && <div style={{ ...A, left: 54, top: 12, width: 14, height: 14, borderRadius: '50%', background: YEL }} />}
      {kind === 2 && <div style={{ ...A, left: 36, top: 62, width: 50, height: 10, borderRadius: 6, background: '#d9a25a', transform: 'rotate(-12deg)' }} />}
      <div style={{ ...A, left: 52, top: 68, width: 18, height: 22, background: '#3f6db3' }} />
    </div>
  </div>;
}
function Newspaper({ x, y, s = 1, glow = 0 }) {
  return <div style={{ ...A, left: x - 110, top: y - 90, width: 220, height: 150, transform: `scale(${s}) rotate(-6deg)`, transformOrigin: '50% 100%' }}>
    {glow > 0 && <div style={{ ...A, left: -60, top: -60, width: 340, height: 270, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,226,90,${0.6 * glow}), rgba(255,226,90,0) 65%)` }} />}
    <div style={{ ...A, left: -10, top: 140, width: 240, height: 24, borderRadius: '50%', background: 'rgba(20,40,20,0.3)' }} />
    <div style={{ ...A, inset: 0, background: 'linear-gradient(90deg,#f6f3ea 0,#f6f3ea 50%,#e4dfd2 50%)', border: `2px solid ${INK}`, boxSizing: 'border-box' }} />
    <div style={{ ...A, left: 16, top: 14, width: 188, height: 16, background: INK }} />
    <div style={{ ...A, left: 16, top: 42, width: 80, height: 56, background: '#9fb3c8' }} />
    {[42, 58, 74, 90, 106, 122].map((t, i) => <div key={i} style={{ ...A, left: i < 4 ? 108 : 16, top: t, width: i < 4 ? 96 : 188, height: 6, background: '#a8a39a' }} />)}
  </div>;
}

function World() {
  const { T, CUES, authoredTotal } = useComposition();
  const R = CUES.Reporter, S = CUES.Sequence, P = CUES.Appel;
  const H = 500, PY = 920;
  const m = profMotion(T, { x1: 640 });
  const point = vis(T, 7.9, 13.8, 0.4);
  const idea = hop(T, R + 0.1, 40);
  const counts = [R + 6.3, R + 6.9, R + 7.5];
  const breakT = R + 8.4;
  const scratch = vis(T, breakT + 0.4, S, 0.3);
  const seqL = vis(T, S + 1.3, S + 3.0, 0.3), seqR = vis(T, S + 3.1, S + 4.8, 0.3);
  const rot = m.rot + point * 7 + scratch * Math.sin(T * 14) * 4 + seqL * 5 + seqR * 10;
  const bob = m.bob + hop(T, 7.9, 30) + idea + counts.reduce((a, t) => a + hop(T, t, 24), 0) + hop(T, S + 4.0, 22) + hop(T, S + 5.6, 34);
  let cam;
  if (T < P) {
    const ct = [0, 7.8, 9.0, 13.7, R, R + 0.6, S - 0.3, S + 0.6, P];
    cam = { s: kf(T, ct, [1, 1, 1.55, 1.6, 1, 1.22, 1.24, 1.3, 1.33]), ox: kf(T, ct, [960, 960, 1480, 1480, 960, 640, 640, 1100, 1100]), oy: kf(T, ct, [560, 560, 520, 520, 560, 640, 640, 1000, 1000]) };
  } else cam = faceCam(T, P, authoredTotal, 640, PY - 0.7 * H);
  const camY = PY - H - 120;
  const camIn = popS(T, R + 0.6);
  const flash = vis(T, R + 1.7, R + 2.3, 0.1);
  const pieces = [[640, camY, 560, 930], [600, camY - 10, 420, 945], [690, camY - 6, 790, 935]];
  const fall = tw(T, breakT, breakT + 0.9, 0, 1, Easing.easeInQuad || MOTION.draw);
  const back = tw(T, S + 0.1, S + 0.8, 0, 1);
  const camGround = [1000, 880];
  const T1 = [1000, 870], T2 = [1480, 870];
  const seqOn = T >= S && T < P + 0.3 ? tw(T, P, P + 0.3, 1, 0) : 0;
  const tile1 = popS(T, S + 0.2), tile2 = popS(T, S + 0.8), news = popS(T, S + 1.0);
  const shutter = vis(T, S + 1.7, S + 2.2, 0.1);
  const eject = tw(T, S + 1.9, S + 2.4, 0, 1, MOTION.enter);
  const travel = tw(T, S + 2.9, S + 4.0, 0, 1);
  const arrow = tw(T, S + 2.8, S + 3.8, 0, 1, MOTION.enter);
  const frame = tw(T, S + 5.3, S + 6.3, 0, 1);
  const phX = 1000 + (1480 - 1000) * travel, phY = (740 + (870 - 740) * (1 - eject) * (travel > 0 ? 0 : 1)) + (850 - 740) * travel - Math.sin(travel * Math.PI) * 260;
  const phS = (0.3 + 0.5 * eject) * (1 - 0.35 * travel);
  return <div style={{ ...A, inset: 0, overflow: 'hidden', background: '#94d0f3' }}>
    <Cam {...cam}>
      <DaySky T={T} />
      <Hills />
      <Grass />
      <Tree x={520} y={730} s={0.65} sway={Math.sin(T * 1.3)} />
      <Tree x={1110} y={725} s={0.6} sway={Math.sin(T * 1.2)} />
      <House x={230} y={790} w={300} h={210} />
      <Rocket x={1010} y={790} h={300} />
      <Mairie x={1450} y={790} T={T} />
      <House x={1830} y={780} w={240} h={180} wall="#f2d7c4" roof="#c0492f" door="#4f8a3a" />
      <Rock x={1700} y={1030} w={200} h={120} />
      {seqOn > 0 && <div style={{ ...A, inset: 0, opacity: seqOn }}>
        {[[T1, tile1, seqL], [T2, tile2, seqR]].map(([[x, y], sc, hl], i) => sc > 0 && <div key={i} style={{ ...A, left: x - 130, top: y - 115, width: 260, height: 230, background: hl > 0 ? `color-mix(in oklch, #f3f2f2 ${100 - 30 * hl}%, ${YEL})` : '#f3f2f2', border: `2px solid ${INK}`, boxSizing: 'border-box', transform: `scale(${sc})` }} />)}
        {frame > 0 && <div style={{ ...A, left: 838, top: 723, width: 804, height: 294, border: `6px solid ${YEL}`, boxSizing: 'border-box', clipPath: `inset(0 ${(1 - frame) * 100}% 0 0)` }} />}
        {arrow > 0 && <div style={{ ...A, left: 1145, top: 842, width: 190 * arrow, height: 56, background: YEL, border: `2px solid ${INK}`, boxSizing: 'border-box', clipPath: 'polygon(0 30%,72% 30%,72% 0,100% 50%,72% 100%,72% 70%,0 70%)' }} />}
        {T >= S + 0.8 && <PhotoBody x={camGround[0]} y={camGround[1]} w={150} s={1 + 0.12 * seqL} />}
        {news > 0 && <Newspaper x={T2[0]} y={T2[1] + 50} s={news * (1 + 0.1 * seqR)} glow={seqR} />}
        {eject > 0 && <Polaroid x={phX} y={phY} s={phS} kind={0} />}
        {shutter > 0 && <Burst x={1000} y={850} r={90} s={0.6 + 0.4 * shutter} op={shutter} />}
        {[[T1, S + 4.6, '1'], [T2, S + 5.0, '2']].map(([[x, y], at, n]) => T >= at && <div key={n} style={{ ...A, left: x - 158, top: y - 143, width: 56, height: 56, background: RED, color: '#fff', font: '900 34px/56px Archivo, sans-serif', textAlign: 'center', transform: `scale(${popS(T, at, 0.35)})` }}>{n}</div>)}
      </div>}
      <Prof x={m.x + scratch * Math.sin(T * 40) * 3} y={PY - bob} h={H} rot={rot} sy={talk(T)} />
      {back < 1 && fall > 0 && <React.Fragment>
        {pieces.map(([x0, y0, x1, y1], i) => { const f = back > 0 ? 1 : fall; const x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 120;
          const bx = x + (camGround[0] - x) * back, by = y + (camGround[1] - y) * back;
          return i === 0 ? <PhotoBody key={i} x={bx} y={by} w={130} lens={false} eye={false} rot={f * 20 * (1 - back)} />
            : i === 1 ? <Lens key={i} x={bx} y={by} d={60} rot={f * 400} /> : <Eyepiece key={i} x={bx} y={by} w={40} rot={f * -200 * (1 - back)} />; })}
      </React.Fragment>}
      {idea > 0 && <Sparkle x={m.x} y={PY - H - 40 - bob} s={vis(T, R + 0.1, R + 1.0, 0.2) * 1.3} c={YEL} />}
      {flash > 0 && <Burst x={640} y={camY} r={150} s={0.6 + 0.4 * flash} op={flash} />}
      {camIn > 0 && T < breakT && <PhotoBody x={640} y={camY + Math.sin(T * 3) * 6} w={170} s={camIn} />}
      {counts.map((t, i) => { const v = vis(T, t, breakT + 0.2, 0.2); return v > 0 && <Polaroid key={i} x={900 + i * 200} y={330} s={popS(T, t, 0.35) * v} kind={i} />; })}
      {T > breakT && T < breakT + 0.6 && <Burst x={640} y={camY} r={110} s={popS(T, breakT, 0.25)} op={vis(T, breakT, breakT + 0.6, 0.15)} c2="#ffffff" c1={YEL} />}
    </Cam>
    {flash > 0 && <div style={{ ...A, inset: 0, background: '#fff', opacity: flash * 0.7 }} />}
  </div>;
}

window.KodeQuestCE1_1 = mkApp(World, '#94d0f3');
