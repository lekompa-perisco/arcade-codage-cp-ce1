const { INK, RED, YEL, MOTION, tw, kf, vis, popS, hop, A, mkTalk, Prof, profMotion, faceCam, DaySky, Rock, Rocket, Cam, Burst, Sparkle, mkApp } = window.KQ;
const talk = mkTalk([[1.2, 5.5], [5.8, 10.1], [10.4, 17.6], [17.8, 23.0], [23.3, 27.3], [27.6, 31.7]]);
const GRANITE = ['#9a9184', '#cfc6b6', '#b3a998', '#7d7468'];

function Lighthouse({ x, y, T }) {
  const w = 90, h = 300;
  return <div style={{ ...A, left: x - 80, top: y - h - 90, width: 160, height: h + 90 }}>
    <div style={{ ...A, left: 80 - w / 2, top: 90, width: w, height: h, clipPath: 'polygon(18% 0,82% 0,100% 100%,0 100%)', background: `repeating-linear-gradient(180deg, #ffffff 0 50px, ${RED} 50px 100px)` }} />
    <div style={{ ...A, left: 80, top: 90, width: w / 2, height: h, clipPath: 'polygon(0 0,64% 0,100% 100%,0 100%)', background: 'rgba(40,30,60,0.16)' }} />
    <div style={{ ...A, left: 40, top: 80, width: 80, height: 14, background: INK }} />
    <div style={{ ...A, left: 52, top: 30, width: 56, height: 50, background: '#fff6c8', boxShadow: `0 0 40px 14px rgba(255,236,150,${0.55 + 0.25 * Math.sin(T * 5)})` }} />
    <div style={{ ...A, left: 44, top: 0, width: 72, height: 32, background: RED, clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
  </div>;
}
function Boat({ x, y, T, lit }) {
  return <div style={{ ...A, left: x - 60, top: y - 90 + Math.sin(T * 2) * 5, width: 120, height: 100, transform: `rotate(${Math.sin(T * 1.6) * 4}deg)` }}>
    {lit > 0 && <div style={{ ...A, left: -60, top: -40, width: 240, height: 180, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,240,160,${0.7 * lit}), rgba(255,240,160,0) 65%)` }} />}
    <div style={{ ...A, left: 56, top: 0, width: 5, height: 70, background: '#6b4a2e' }} />
    <div style={{ ...A, left: 62, top: 6, width: 44, height: 58, background: '#fff', clipPath: 'polygon(0 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: 16, top: 16, width: 38, height: 48, background: '#f2e6c8', clipPath: 'polygon(100% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: 0, top: 68, width: 120, height: 28, background: 'linear-gradient(90deg,#2a4fa8 50%,#1d3a80 50%)', clipPath: 'polygon(0 0,100% 0,85% 100%,15% 100%)' }} />
  </div>;
}
function Compass({ x, y, d = 90, rot = 0, s = 1, part = -1 }) {
  const sectors = ['polygon(50% 50%,50% -20%,120% -20%,120% 70%)', 'polygon(50% 50%,120% 70%,120% 120%,-20% 120%,-20% 90%)', 'polygon(50% 50%,-20% 90%,-20% -20%,50% -20%)'];
  return <div style={{ ...A, left: x - d / 2, top: y - d / 2, width: d, height: d, transform: `rotate(${rot}deg) scale(${s})`, clipPath: part >= 0 ? sectors[part] : 'none' }}>
    <div style={{ ...A, inset: 0, borderRadius: '50%', background: 'linear-gradient(135deg,#e8c25a 50%,#c99a32 50%)' }} />
    <div style={{ ...A, inset: d * 0.1, borderRadius: '50%', background: '#fbf7ec' }} />
    <div style={{ ...A, left: d * 0.44, top: d * 0.16, width: d * 0.12, height: d * 0.34, background: RED, clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: d * 0.44, top: d * 0.5, width: d * 0.12, height: d * 0.34, background: '#2a4fa8', clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
    <div style={{ ...A, left: d * 0.46, top: d * 0.46, width: d * 0.08, height: d * 0.08, borderRadius: '50%', background: INK }} />
  </div>;
}
function Rose({ x, y, s, lit, T }) {
  const L = 170;
  const arms = [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'O']];
  return <div style={{ ...A, left: x, top: y, width: 0, height: 0, transform: `scale(${s})` }}>
    <div style={{ ...A, left: -L * 1.15, top: -L * 1.15, width: L * 2.3, height: L * 2.3, borderRadius: '50%', border: '6px solid rgba(255,255,255,0.85)', boxSizing: 'border-box' }} />
    {[45, 135, 225, 315].map(a => <div key={a} style={{ ...A, left: -18, top: -L * 0.62, width: 36, height: L * 0.62, transformOrigin: '50% 100%', transform: `rotate(${a}deg)`, background: 'linear-gradient(90deg,#d6dbe2 50%,#a9b2be 50%)', clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />)}
    {arms.map(([a, k], i) => <div key={k} style={{ ...A, left: -34, top: -L, width: 68, height: L, transformOrigin: '50% 100%', transform: `rotate(${a}deg)`, background: lit[i] > 0 ? `linear-gradient(90deg,${YEL} 50%,#e0a92a 50%)` : `linear-gradient(90deg,#ffffff 50%,${i === 0 ? '#f2b4a8' : '#c9cfd8'} 50%)`, clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />)}
    <div style={{ ...A, left: -14, top: -14, width: 28, height: 28, borderRadius: '50%', background: INK }} />
    {arms.map(([a, k], i) => { const r = L + 58, px = Math.sin(a * Math.PI / 180) * r, py = -Math.cos(a * Math.PI / 180) * r, on = lit[i];
      return <div key={'l' + k} style={{ ...A, left: px - 38, top: py - 38, width: 76, height: 76, background: on > 0 ? YEL : '#ffffff', border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `900 48px/1 Archivo, sans-serif`, color: on > 0 ? INK : '#5b5f66', transform: `scale(${1 + 0.3 * on})`, boxShadow: on > 0 ? `0 0 0 ${8 + 4 * Math.sin(T * 8)}px rgba(246,199,68,0.4)` : 'none' }}>{k}</div>; })}
  </div>;
}

function World() {
  const { T, CUES, authoredTotal } = useComposition();
  const C = CUES.Crac, Ro = CUES.Rose, P = CUES.Appel;
  const H = 500, PY = 920;
  const m = profMotion(T, { x1: 760 });
  const point = vis(T, 5.9, 9.8, 0.4);
  const drop = C + 0.4, hit = C + 1.0;
  const tremble = vis(T, hit + 0.3, Ro - 0.1, 0.3);
  const litAt = [Ro + 0.9, Ro + 5.9, Ro + 3.2, Ro + 7.7];
  const lit = litAt.map((t, i) => T >= t && T < P + 0.4 ? vis(T, t, P + 0.4, 0.2) : 0);
  const pUp = vis(T, litAt[0], litAt[0] + 1.6), pDown = vis(T, litAt[2], litAt[2] + 1.6), pRight = vis(T, litAt[1], litAt[1] + 1.6), pLeft = vis(T, litAt[3], litAt[3] + 1.6);
  const rot = m.rot + point * 8 + tremble * Math.sin(T * 60) * 3 + pRight * 8 - pLeft * 8 + pDown * 3;
  const bob = m.bob + hop(T, 5.9, 26) + hop(T, litAt[0], 44) + hop(T, litAt[1], 22) + hop(T, litAt[2], 22) + hop(T, litAt[3], 22);
  const sx = pLeft > 0.5 ? -1 : 1;
  let cam;
  if (T < P) {
    const ct = [0, 5.6, 6.6, 9.8, C, C + 0.6, Ro - 0.6, Ro, P];
    cam = { s: kf(T, ct, [1, 1, 1.3, 1.32, 1, 1.12, 1.14, 1, 1]), ox: kf(T, ct, [960, 960, 1300, 1300, 960, 960, 960, 960, 960]), oy: kf(T, ct, [560, 560, 420, 420, 560, 760, 760, 560, 560]) };
  } else cam = faceCam(T, P, authoredTotal, 760, PY - 0.7 * H);
  const beam = vis(T, 5.8, 10.3, 0.5);
  const beamA = 158 + Math.sin((T - 5.8) * 0.9) * 24;
  const boatLit = beam * Math.max(0, 1 - Math.abs(beamA - 149) / 8);
  const fly = tw(T, drop, hit, 0, 1, Easing.easeInQuad || MOTION.draw);
  const parts = [[560, 1000], [1000, 1010], [1440, 980]];
  const rockC = [1120, 870];
  const rose = popS(T, Ro + 0.2, 0.6) * tw(T, P + 0.1, P + 0.6, 1, 0);
  return <div style={{ ...A, inset: 0, overflow: 'hidden', background: '#94d0f3' }}>
    <Cam {...cam}>
      <DaySky T={T} />
      <div style={{ ...A, left: -300, top: 560, width: 2520, height: 200, background: 'linear-gradient(180deg,#3d8fd0 0%,#2f7bc0 100%)' }} />
      {[0, 1, 2, 3, 4].map(i => <div key={i} style={{ ...A, left: -300 + ((i * 431 + T * 20) % 2600), top: 590 + i * 22, width: 120 + i * 20, height: 5, background: 'rgba(255,255,255,0.55)' }} />)}
      <div style={{ ...A, left: 1300, top: 380, width: 800, height: 420, background: 'linear-gradient(100deg,#a7a08f 0,#a7a08f 40%,#857e70 40%)', clipPath: 'polygon(0 100%,12% 40%,30% 18%,55% 8%,100% 0,100% 100%)' }} />
      <div style={{ ...A, left: 1330, top: 360, width: 760, height: 80, background: '#7cbf5a', clipPath: 'polygon(6% 100%,28% 30%,55% 10%,100% 0,100% 40%,20% 100%)' }} />
      <Lighthouse x={1640} y={445} T={T} />
      {beam > 0 && <div style={{ ...A, left: 1640, top: 245 - 70, width: 1400, height: 140, transformOrigin: '0 50%', transform: `rotate(${beamA}deg)`, opacity: beam * 0.75, background: 'linear-gradient(90deg, rgba(255,246,190,0.9), rgba(255,246,190,0))', clipPath: 'polygon(0 45%,100% 0,100% 100%,0 55%)' }} />}
      <Boat x={980} y={640} T={T} lit={boatLit} />
      <div style={{ ...A, left: -300, top: 700, width: 2520, height: 500, background: 'linear-gradient(180deg,#f3dfae 0%,#e9cf94 100%)' }} />
      <div style={{ ...A, left: -300, top: 700, width: 2520, height: 500, background: '#f7e7c0', clipPath: 'polygon(0 0,40% 0,15% 60%)', opacity: 0.8 }} />
      <div style={{ ...A, left: -300, top: 690, width: 2520, height: 24, background: `repeating-linear-gradient(90deg, #ffffff 0 60px, #e7f3fb 60px 120px)`, transform: `translateX(${Math.sin(T * 1.5) * 20}px)`, clipPath: 'polygon(0 40%,100% 40%,100% 100%,0 100%)' }} />
      <Rocket x={360} y={850} h={300} />
      <Rock x={rockC[0]} y={900} w={220} h={140} tint={GRANITE} />
      <Rock x={rockC[0] + 150} y={910} w={130} h={90} tint={GRANITE} />
      {T >= hit + 0.2 && parts.map(([px, py], i) => { const f = tw(T, hit + 0.2, hit + 1.4, 0, 1, MOTION.enter); const x = rockC[0] + (px - rockC[0]) * f, y = rockC[1] + (py - rockC[1]) * f - Math.sin(f * Math.PI) * 300;
        const g = T > Ro ? 0.4 + 0.3 * Math.sin(T * 3 + i) : 0;
        return <React.Fragment key={i}>
          {g > 0 && <div style={{ ...A, left: px - 70, top: py - 70, width: 140, height: 140, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,226,90,${g}), rgba(255,226,90,0) 65%)` }} />}
          <Compass x={x} y={y} d={120} part={i} rot={f * 540 + i * 40} />
        </React.Fragment>; })}
      <div style={{ ...A, left: -300, top: 1000, width: 2520, height: 200, background: '#2f86c8', clipPath: `polygon(0 ${30 + 10 * Math.sin(T * 2)}%,20% ${20 + 10 * Math.sin(T * 2 + 1)}%,40% ${32 + 10 * Math.sin(T * 2 + 2)}%,60% ${18 + 10 * Math.sin(T * 2 + 3)}%,80% ${30 + 10 * Math.sin(T * 2 + 4)}%,100% ${22 + 10 * Math.sin(T * 2 + 5)}%,100% 100%,0 100%)` }} />
      <Prof x={m.x + tremble * Math.sin(T * 70) * 4} y={PY - bob} h={H} rot={rot} sx={sx} sy={talk(T) * (1 + pUp * 0.03)} />
      {tremble > 0 && [-1, 1].map(sd => [0, 1, 2].map(k => <div key={sd + '' + k} style={{ ...A, left: m.x + sd * (190 + k * 6) - 15, top: PY - 380 + k * 70, width: 30, height: 6, background: INK, opacity: tremble * (Math.floor(T * 12 + k) % 2), transform: `rotate(${sd * (k - 1) * 20}deg)` }} />))}
      {fly > 0 && T < hit + 0.2 && <Compass x={860 + (rockC[0] - 860) * fly} y={720 + (rockC[1] - 40 - 720) * fly - Math.sin(fly * Math.PI) * 200} d={80} rot={fly * 360} />}
      {T >= hit && T < hit + 0.9 && <Burst x={rockC[0]} y={rockC[1] - 60} r={140} s={popS(T, hit, 0.25)} op={vis(T, hit, hit + 0.9, 0.15)} c2="#ffffff" c1={YEL} />}
      {rose > 0 && <Rose x={1180} y={300} s={rose * 0.85} lit={lit} T={T} />}
    </Cam>
  </div>;
}

window.KodeQuestCE1_2 = mkApp(World, '#94d0f3');
