const { INK, RED, YEL, MOTION, tw, kf, vis, popS, hop, A, mkTalk, Prof, profMotion, DaySky, Hills, Tree, House, Cam, Burst, Thought, mkApp } = window.KQ;
const talk = mkTalk([[1.2, 8.0], [8.3, 14.1], [14.3, 19.2], [19.4, 23.8], [24.1, 27.3], [27.5, 31.3]]);
const GREEN = '#2f9e5b', BLUE = '#2a4fa8', NAVY = '#1d3170', HAIR = ['#7a4a2a', '#5a3219'];
const PY = 960, CX = 1000;

function Colette({ x, y, h = 420, rot = 0, arm = 0, armL = 0, sy = 1, T = 0, mouth = 'smile' }) {
  const w = h * 0.56, pony = Math.sin(T * 3) * 8;
  return <div style={{ ...A, left: x - w / 2, top: y - h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scaleY(${sy})` }}>
    <div style={{ ...A, left: -w * 0.2, top: h * 0.965, width: w * 1.5, height: h * 0.07, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 50%, rgba(30,30,40,0.4), rgba(30,30,40,0) 70%)' }} />
    {[0.3, 0.52].map((lx, i) => <React.Fragment key={i}>
      <div style={{ ...A, left: w * lx, top: h * 0.76, width: w * 0.18, height: h * 0.19, background: i ? '#16255a' : NAVY }} />
      <div style={{ ...A, left: w * (lx - 0.04), top: h * 0.925, width: w * 0.27, height: h * 0.06, background: 'linear-gradient(180deg,#3a3330 40%,#1e1a18 40%)', clipPath: 'polygon(10% 0,90% 0,100% 100%,0 100%)' }} />
    </React.Fragment>)}
    <div style={{ ...A, left: w * 0.05, top: h * 0.5, width: w * 0.15, height: h * 0.25, background: 'linear-gradient(90deg,#3d68c9 50%,#2c4ea6 50%)', transformOrigin: '50% 6%', transform: `rotate(${12 + armL}deg)` }}>
      <div style={{ ...A, left: '-5%', top: '90%', width: '110%', height: '26%', borderRadius: '45%', background: '#f0c4a4' }} />
    </div>
    <div style={{ ...A, left: w * 0.16, top: h * 0.47, width: w * 0.68, height: h * 0.32, background: BLUE, clipPath: 'polygon(14% 0,86% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: w * 0.16, top: h * 0.47, width: w * 0.68, height: h * 0.32, background: '#3d68c9', clipPath: 'polygon(14% 0,40% 0,30% 100%,0 100%)' }} />
    <div style={{ ...A, left: w * 0.16, top: h * 0.47, width: w * 0.68, height: h * 0.32, background: '#22408f', clipPath: 'polygon(70% 0,86% 0,100% 100%,76% 100%)' }} />
    <div style={{ ...A, left: w * 0.38, top: h * 0.47, width: w * 0.24, height: h * 0.1, background: YEL, clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
    <div style={{ ...A, left: w * 0.42, top: h * 0.47, width: w * 0.16, height: h * 0.075, background: '#fff', clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
    {[0.62, 0.69].map((t, i) => <div key={i} style={{ ...A, left: w * 0.47, top: h * t, width: w * 0.06, height: w * 0.06, background: YEL }} />)}
    <div style={{ ...A, left: w * 0.2, top: h * 0.46, width: w * 0.07, height: h * 0.36, background: '#e0a92a', transformOrigin: '50% 0', transform: 'rotate(-38deg)' }} />
    <div style={{ ...A, left: w * 0.56, top: h * 0.63, width: w * 0.5, height: h * 0.18, background: `linear-gradient(90deg,${YEL} 0,${YEL} 55%,#e0a92a 55%)` }}>
      <div style={{ ...A, left: 0, top: 0, width: '100%', height: '42%', background: '#e8b52c', clipPath: 'polygon(0 0,100% 0,100% 70%,50% 100%,0 70%)' }} />
      <div style={{ ...A, left: '38%', top: '50%', width: '26%', height: '34%', background: '#fff' }}>
        <div style={{ ...A, inset: 0, background: BLUE, clipPath: 'polygon(0 0,100% 0,50% 60%)' }} />
      </div>
    </div>
    <div style={{ ...A, left: w * 0.8, top: h * 0.5, width: w * 0.15, height: h * 0.25, background: 'linear-gradient(90deg,#2c4ea6 50%,#22408f 50%)', transformOrigin: '50% 6%', transform: `rotate(${-12 - arm}deg)` }}>
      <div style={{ ...A, left: '-5%', top: '90%', width: '110%', height: '26%', borderRadius: '45%', background: '#f0c4a4' }} />
    </div>
    <div style={{ ...A, left: w * 0.74, top: h * 0.15, width: w * 0.22, height: h * 0.27, background: `linear-gradient(100deg,${HAIR[0]} 50%,${HAIR[1]} 50%)`, clipPath: 'polygon(30% 0,100% 20%,80% 70%,50% 100%,10% 60%)', transformOrigin: '30% 0', transform: `rotate(${pony}deg)` }} />
    <div style={{ ...A, left: w * 0.04, top: h * 0.06, width: w * 0.92, height: h * 0.4, background: `linear-gradient(105deg,${HAIR[0]} 0,${HAIR[0]} 52%,${HAIR[1]} 52%)`, clipPath: 'polygon(18% 0,82% 0,100% 30%,96% 100%,4% 100%,0 30%)' }} />
    <div style={{ ...A, left: w * 0.13, top: h * 0.11, width: w * 0.74, height: h * 0.34, background: 'linear-gradient(100deg,#f8d8bc 0,#f8d8bc 56%,#ebc09e 56%)', clipPath: 'polygon(14% 0,86% 0,100% 28%,96% 70%,68% 100%,32% 100%,4% 70%,0 28%)' }} />
    <div style={{ ...A, left: w * 0.11, top: h * 0.1, width: w * 0.78, height: h * 0.12, background: `linear-gradient(105deg,${HAIR[0]} 0,${HAIR[0]} 55%,${HAIR[1]} 55%)`, clipPath: 'polygon(0 0,100% 0,100% 70%,80% 100%,64% 50%,46% 100%,30% 45%,12% 95%,0 70%)' }} />
    {[0.27, 0.58].map((ex, i) => <React.Fragment key={i}>
      <div style={{ ...A, left: w * ex, top: h * 0.205, width: w * 0.14, height: h * 0.018, background: HAIR[1], transform: `rotate(${i ? 6 : -6}deg)` }} />
      <div style={{ ...A, left: w * ex, top: h * 0.235, width: w * 0.15, height: w * 0.17, borderRadius: '50%', background: '#fff' }}>
        <div style={{ ...A, left: '22%', top: '18%', width: '62%', height: '66%', borderRadius: '50%', background: '#4a2e1e' }}>
          <div style={{ ...A, left: '18%', top: '14%', width: '34%', height: '30%', borderRadius: '50%', background: '#fff' }} />
        </div>
      </div>
    </React.Fragment>)}
    {[0.2, 0.7].map((ex, i) => <div key={'c' + i} style={{ ...A, left: w * ex, top: h * 0.33, width: w * 0.11, height: w * 0.06, borderRadius: '50%', background: '#f2a08e', opacity: 0.8 }} />)}
    {mouth === 'o'
      ? <div style={{ ...A, left: w * 0.45, top: h * 0.355, width: w * 0.1, height: w * 0.11, borderRadius: '50%', background: '#8a2a1e' }} />
      : <div style={{ ...A, left: w * 0.41, top: h * 0.355, width: w * 0.18, height: w * 0.09, borderRadius: '0 0 50% 50% / 0 0 100% 100%', background: '#8a2a1e', overflow: 'hidden' }}>
          <div style={{ ...A, left: '25%', top: '45%', width: '50%', height: '60%', borderRadius: '50%', background: '#e8707a' }} />
        </div>}
    <div style={{ ...A, left: w * 0.1, top: -h * 0.01, width: w * 0.8, height: h * 0.12, background: `linear-gradient(100deg,#27408a 0,#27408a 50%,${NAVY} 50%)`, clipPath: 'polygon(6% 100%,12% 15%,50% 0,88% 15%,94% 100%)' }} />
    <div style={{ ...A, left: w * 0.12, top: h * 0.085, width: w * 0.76, height: h * 0.025, background: YEL }} />
    <div style={{ ...A, left: w * 0.45, top: h * 0.02, width: w * 0.1, height: w * 0.1, background: YEL, clipPath: 'polygon(50% 0,100% 50%,50% 100%,0 50%)' }} />
    <div style={{ ...A, left: w * 0.06, top: h * 0.105, width: w * 0.88, height: h * 0.045, background: '#0f1a40', clipPath: 'polygon(0 0,100% 0,88% 100%,12% 100%)' }} />
  </div>;
}

function Letter({ x, y, w = 80, rot = 0, s = 1, flip = 1 }) {
  const h = w * 0.66;
  return <div style={{ ...A, left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${s * flip},${s})` }}>
    <div style={{ ...A, inset: 0, background: '#fbf9f2', border: `2px solid ${INK}`, boxSizing: 'border-box' }} />
    <div style={{ ...A, left: 2, top: 2, width: w - 4, height: h * 0.55, background: '#e6e1d4', clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
    <div style={{ ...A, left: w * 0.72, top: h * 0.12, width: w * 0.16, height: w * 0.16, background: RED }} />
  </div>;
}
function Poste({ x, y }) {
  const w = 440, h = 300;
  return <div style={{ ...A, left: x - w / 2, top: y - h - 40, width: w, height: h + 40 }}>
    <div style={{ ...A, left: 0, top: 0, width: w, height: 40, background: 'linear-gradient(90deg,#5a6a86 55%,#465572 55%)', clipPath: 'polygon(4% 0,96% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: 10, top: 40, width: w - 20, height: h, background: 'linear-gradient(90deg,#f7cf3a 0,#f7cf3a 60%,#e4b628 60%)' }} />
    <div style={{ ...A, left: w / 2 - 110, top: 62, width: 220, height: 64, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: 64, height: 42, background: '#fff' }}>
        <div style={{ ...A, left: 0, top: 0, width: 64, height: 24, background: '#c9d4ee', clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
      </div>
    </div>
    {[50, 330].map((l, i) => <div key={i} style={{ ...A, left: l, top: 150, width: 60, height: 80, background: '#9fd3f2', border: '6px solid #fff', boxSizing: 'border-box' }} />)}
    <div style={{ ...A, left: w / 2 - 60, top: 40 + h - 150, width: 120, height: 150, background: '#9fd3f2', border: `8px solid ${BLUE}`, boxSizing: 'border-box' }} />
    <div style={{ ...A, left: w / 2 - 4, top: 40 + h - 150, width: 8, height: 150, background: BLUE }} />
  </div>;
}
function Mailbox({ x, y, glow = 0 }) {
  return <div style={{ ...A, left: x - 45, top: y - 190, width: 90, height: 190 }}>
    <div style={{ ...A, left: -10, top: 180, width: 110, height: 16, borderRadius: '50%', background: 'rgba(30,30,40,0.25)' }} />
    <div style={{ ...A, left: 38, top: 90, width: 14, height: 100, background: '#5b5f66' }} />
    <div style={{ ...A, left: 0, top: 0, width: 90, height: 100, background: `linear-gradient(90deg,${YEL} 55%,#e0a92a 55%)`, boxShadow: glow ? `0 0 30px 10px rgba(255,226,90,${glow})` : 'none' }} />
    <div style={{ ...A, left: 18, top: 24, width: 54, height: 8, background: INK }} />
    <div style={{ ...A, left: 22, top: 52, width: 46, height: 30, background: BLUE }} />
  </div>;
}
function Lamp({ x, y }) {
  return <div style={{ ...A, left: x - 40, top: y - 400, width: 80, height: 400 }}>
    <div style={{ ...A, left: 35, top: 60, width: 10, height: 340, background: 'linear-gradient(90deg,#4a505c 50%,#363b45 50%)' }} />
    <div style={{ ...A, left: 14, top: 20, width: 52, height: 46, background: 'linear-gradient(90deg,#fff3c4 50%,#f1dc9a 50%)', clipPath: 'polygon(20% 0,80% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: 6, top: 6, width: 68, height: 18, background: '#363b45', clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
  </div>;
}

function Rider({ T }) {
  const t = T * 9, b = Math.abs(Math.sin(t)) * 8, S = '#7a5a3a', S2 = '#5e4329';
  return <div style={{ ...A, left: 200, top: 130 - b, width: 240, height: 180 }}>
    {[[50, 0], [70, Math.PI], [150, Math.PI / 2], [170, -Math.PI / 2]].map(([lx, ph], i) => <div key={i} style={{ ...A, left: lx, top: 100, width: 12, height: 64, background: i % 2 ? S2 : S, transformOrigin: '50% 0', transform: `rotate(${Math.sin(t + ph) * 30}deg)` }} />)}
    <div style={{ ...A, left: 30, top: 60, width: 170, height: 60, background: S, borderRadius: '40% 45% 40% 40%' }} />
    <div style={{ ...A, left: 170, top: 10, width: 50, height: 80, background: S, transform: 'rotate(28deg)', clipPath: 'polygon(0 30%,60% 0,100% 20%,80% 100%,20% 100%)' }} />
    <div style={{ ...A, left: 0, top: 56, width: 40, height: 14, background: S2, transform: `rotate(${-20 + Math.sin(t) * 10}deg)`, transformOrigin: '100% 50%' }} />
    <div style={{ ...A, left: 90, top: 6, width: 34, height: 60, background: S2 }} />
    <div style={{ ...A, left: 92, top: -26, width: 30, height: 30, borderRadius: '50%', background: S2 }} />
    <div style={{ ...A, left: 84, top: -30, width: 46, height: 10, background: S2 }} />
    <div style={{ ...A, left: 60, top: 34, width: 40, height: 34, background: '#a07a4a' }} />
  </div>;
}

const LTARGET = [[330, 845, -14], [1360, 394, 8], [1770, 770, -20]];
function Street({ T, CUES, cam }) {
  const L = CUES.Lettres, E = CUES.Ensemble;
  const m = profMotion(T, { x1: 560 });
  const present = vis(T, 3.3, 5.6, 0.4);
  const post = tw(T, 4.4, 5.3, 0, 1);
  const trip = kf(T, [L + 0.3, L + 0.6, L + 1.2, L + 1.8], [0, 24, 18, 0]);
  const both = vis(T, E, CUES.Fin + 0.3, 0.3);
  const rot = m.rot + present * 7;
  const bob = m.bob + hop(T, L + 0.7, 34) + hop(T, E + 0.3, 30) + hop(T, E + 2.2, 24);
  const cBob = hop(T, 2.6, 18) + hop(T, E + 0.35, 28) + hop(T, E + 2.25, 20) + hop(T, 5.5, 16);
  const cArm = kf(T, [3.8, 4.4, 5.4, 5.8], [0, 75, 75, 0]) + both * (60 + Math.sin(T * 7) * 40);
  const cArmL = kf(T, [L + 0.3, L + 0.6, L + 1.6, L + 2.0], [0, -60, -60, 0]);
  const memory = vis(T, 8.4, 14.0, 0.5);
  const letterT = [L + 0.65, L + 0.8, L + 0.95];
  return <div style={{ ...A, inset: 0, overflow: 'hidden', background: '#94d0f3' }}>
    <Cam {...cam}>
      <DaySky T={T} />
      <Hills top={420} />
      <div style={{ ...A, left: -300, top: 650, width: 2520, height: 90, background: '#7cbf5a' }} />
      <Tree x={880} y={722} s={0.55} sway={Math.sin(T * 1.3)} />
      <House x={200} y={722} w={290} h={200} wall="#f2e0c8" roof="#c0492f" />
      <House x={620} y={722} w={220} h={160} wall="#e3ecf0" roof="#5a6a86" door="#2f9e5b" />
      <Poste x={1380} y={722} />
      <House x={1840} y={722} w={260} h={190} wall="#f4d9c6" roof="#d9583a" door={BLUE} />
      <div style={{ ...A, left: -300, top: 720, width: 2520, height: 50, background: 'linear-gradient(180deg,#dcd7ce 0,#dcd7ce 80%,#b9b2a6 80%)' }} />
      <div style={{ ...A, left: -300, top: 770, width: 2520, height: 130, background: '#5d6472' }} />
      <div style={{ ...A, left: -300, top: 770, width: 2520, height: 130, background: '#6a7180', clipPath: 'polygon(0 0,35% 0,20% 100%,0 100%)' }} />
      <div style={{ ...A, left: -300, top: 831, width: 2520, height: 8, background: 'repeating-linear-gradient(90deg,#f3f2f2 0 90px,transparent 90px 180px)' }} />
      <div style={{ ...A, left: -300, top: 900, width: 2520, height: 12, background: '#b9b2a6' }} />
      <div style={{ ...A, left: -300, top: 912, width: 2520, height: 300, background: 'repeating-linear-gradient(90deg,#e8e3da 0 158px,#d6d0c5 158px 160px)' }} />
      <Lamp x={1580} y={940} />
      <Mailbox x={1200} y={PY} glow={vis(T, 5.1, 5.9, 0.2) * 0.6} />
      <Tree x={1790} y={1010} s={0.95} sway={Math.sin(T * 1.2)} />
      <Colette x={CX} y={PY - cBob} h={420} T={T} rot={trip + Math.sin(T * 2.1) * 1.5} arm={cArm} armL={cArmL} mouth={T > L + 0.5 && T < L + 3 ? 'o' : 'smile'} sy={1 - 0.04 * vis(T, L + 1.2, L + 1.6, 0.15)} />
      <Prof x={m.x} y={PY - bob} h={500} rot={rot} sy={talk(T)} />
      {post > 0 && post < 1 && <Letter x={CX + 95 + (1200 - CX - 95) * post} y={760 + (800 - 760) * post} w={56} s={1 - post * 0.5} />}
      {LTARGET.map(([lx, ly, lr], i) => { const f = tw(T, letterT[i], letterT[i] + 1.6, 0, 1, MOTION.enter); if (f <= 0) return null;
        const x0 = CX + 90, y0 = PY - 150, x = x0 + (lx - x0) * f, y = y0 + (ly - y0) * f - Math.sin(f * Math.PI) * (380 + i * 90);
        const landed = f >= 1, g = landed ? 0.4 + 0.25 * Math.sin(T * 3 + i) : 0;
        return <React.Fragment key={i}>
          {g > 0 && <div style={{ ...A, left: lx - 80, top: ly - 80, width: 160, height: 160, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,226,90,${g}), rgba(255,226,90,0) 65%)` }} />}
          <Letter x={x} y={y} w={84} rot={landed ? lr : f * 540} flip={landed ? 1 : Math.cos(f * 14)} />
        </React.Fragment>; })}
      {T > L + 0.5 && T < L + 1.5 && <Burst x={CX + 140} y={PY - 440} r={110} s={popS(T, L + 0.5, 0.25)} op={vis(T, L + 0.5, L + 1.5, 0.15)} />}
      {memory > 0 && <Thought x={420} y={30} w={760} h={360} op={memory} tail={[[260, 30], [230, 80]]}>
        <div style={{ ...A, inset: 0, background: '#f0dfbf', overflow: 'hidden' }}>
          <div style={{ ...A, left: -((T * 180) % 700), top: 170, width: 2100, height: 200, background: '#d9c29a', clipPath: 'polygon(0 40%,8% 20%,17% 45%,25% 15%,33% 40%,42% 20%,50% 45%,58% 15%,67% 40%,75% 20%,83% 45%,92% 15%,100% 40%,100% 100%,0 100%)' }} />
          <div style={{ ...A, left: 0, top: 290, width: 760, height: 60, background: '#cdb489' }} />
          {[0, 1, 2].map(k => { const x = 760 - ((T * 260 + k * 280) % 860); return <div key={k} style={{ ...A, left: x, top: 220, width: 40, height: 80, background: '#a88a5e', clipPath: 'polygon(50% 0,100% 70%,60% 70%,60% 100%,40% 100%,40% 70%,0 70%)' }} />; })}
          <div style={{ ...A, left: 40, top: 50, width: 0, height: 0 }}><Rider T={T} /></div>
        </div>
      </Thought>}
    </Cam>
  </div>;
}

const DIR = { R: 'M5 12h14M12 5l7 7-7 7', U: 'M12 19V5M5 12l7-7 7 7', D: 'M12 5v14M19 12l-7 7-7-7', L: 'M19 12H5M12 19l-7-7 7-7' };
function ArrowCard({ x, y, d, size, fixed = 0, gap = false, pulse = 0, s = 1 }) {
  if (gap) return <div style={{ ...A, left: x, top: y, width: size, height: size, border: `4px dashed ${RED}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `900 ${size * 0.55}px/1 Archivo, sans-serif`, color: RED, transform: `scale(${s * (1 + 0.08 * pulse)})`, background: `rgba(236,48,19,${0.06 + 0.12 * pulse})` }}>?</div>;
  return <div style={{ ...A, left: x, top: y, width: size, height: size, background: fixed ? GREEN : '#fff', border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})` }}>
    <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6} fill="none" stroke={fixed ? '#fff' : INK} strokeWidth="2.6" strokeLinecap="square"><path d={DIR[d]} /></svg>
    {fixed > 0 && <div style={{ ...A, right: -18, top: -18, width: 46, height: 46, background: '#fff', border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${fixed})` }}>
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke={GREEN} strokeWidth="3.4" strokeLinecap="square"><path d="M5 12l5 5 9-10" /></svg></div>}
  </div>;
}
const ROUTE = ['R', 'R', 'D', 'R', 'U', 'R'], GAPS = [2, 4], FIX = 2;
const PC = [[0, 1], [1, 1], [2, 1], [2, 2], [3, 2], [3, 1], [4, 1]];
const MW = 1380, MH = 420, CW = MW / 7, CH = MH / 3;
const mc = ([c, r]) => [c * CW + CW / 2, r * CH + CH / 2];
function MiniHouse({ c, r, roof = '#c0492f', wall = '#f2e0c8', door = BLUE }) {
  const [x, y] = mc([c, r]);
  return <div style={{ ...A, left: x - 40, top: y - 44, width: 80, height: 84 }}>
    <div style={{ ...A, left: 8, top: 34, width: 64, height: 48, background: wall, border: `2px solid ${INK}`, boxSizing: 'border-box' }} />
    <div style={{ ...A, left: 0, top: 2, width: 80, height: 36, background: roof, clipPath: 'polygon(50% 0,100% 100%,0 100%)' }} />
    <div style={{ ...A, left: 32, top: 56, width: 16, height: 26, background: door }} />
  </div>;
}
function Seg({ k, p, color, dashed }) {
  if (p <= 0) return null;
  const [x0, y0] = mc(PC[k]), [x1, y1] = mc(PC[k + 1]), th = 16;
  const horiz = y0 === y1, len = (horiz ? Math.abs(x1 - x0) : Math.abs(y1 - y0)) * p;
  const left = horiz ? Math.min(x0, x0 + (x1 - x0) * p) : x0 - th / 2, top = horiz ? y0 - th / 2 : Math.min(y0, y0 + (y1 - y0) * p);
  return <div style={{ ...A, left: horiz ? left - (x1 < x0 ? 0 : 0) : left, top, width: horiz ? len : th, height: horiz ? th : len, background: dashed ? `repeating-linear-gradient(${horiz ? 90 : 0}deg, ${RED} 0 14px, transparent 14px 26px)` : color }} />;
}
function RouteMap({ T, CUES }) {
  const L = CUES.Lettres, D = CUES.Debug, E = CUES.Ensemble;
  const t0 = L + 5.0;
  const unfold = tw(T, t0 + 0.1, t0 + 0.9, 0, 1, MOTION.enter);
  const sc = 0.34 + 0.66 * unfold;
  const cardAt = (i) => t0 + 1.0 + i * 0.15;
  const pathP = tw(T, t0 + 1.8, t0 + 3.2, 0, 1, Easing.linear);
  const known = ROUTE.map((_, k) => k).filter(k => !GAPS.includes(k));
  const profX = kf(T, [D, D + 0.6], [-420, 150], MOTION.enter);
  const point = vis(T, D + 0.5, E, 0.3);
  const slide = tw(T, D + 0.9, D + 1.5, 0, 1, MOTION.enter);
  const fixed = popS(T, D + 1.6, 0.35);
  const fixSeg = tw(T, D + 1.8, D + 2.4, 0, 1);
  const PX = 210, PYp = 90, PW = 1500, PH = 770;
  const camS = tw(T, t0, E, 1, 1.04, Easing.linear);
  const CX0 = 225, CS = 150, CG = 180, CY = 545;
  return <Shot from={t0} to={E}>
    <div style={{ ...A, inset: 0, overflow: 'hidden', background: 'linear-gradient(180deg,#8fc7ea 0%,#b9dcef 45%,#d6d0c5 45%,#c9c2b6 100%)' }}>
      <Cam s={camS} ox={960} oy={540}>
        <div style={{ ...A, left: PX, top: PYp, width: PW, height: PH, transformOrigin: '50% 50%', transform: `rotate(-1.2deg) scaleX(${sc})` }}>
          <div style={{ ...A, left: 14, top: 20, width: PW, height: PH, background: 'rgba(40,40,60,0.22)' }} />
          <div style={{ ...A, inset: 0, background: '#fbf7ea', border: `2px solid ${INK}`, boxSizing: 'border-box' }} />
          {[1, 2].map(i => <div key={i} style={{ ...A, left: PW * i / 3 - 2, top: 0, width: 4, height: PH, background: 'rgba(120,100,70,0.16)' }} />)}
          {unfold > 0.6 && <div style={{ ...A, inset: 0, opacity: tw(T, t0 + 0.6, t0 + 1.0, 0, 1) }}>
            <div style={{ ...A, left: 60, top: 50, width: MW, height: MH, background: '#e9f2dc', border: `2px solid ${INK}`, boxSizing: 'border-box' }}>
              {Array.from({ length: 21 }, (_, i) => <div key={i} style={{ ...A, left: (i % 7) * CW, top: Math.floor(i / 7) * CH, width: CW, height: CH, boxShadow: 'inset 0 0 0 1px #c8d6b4' }} />)}
              <MiniHouse c={1} r={0} /><MiniHouse c={3} r={0} roof="#5a6a86" wall="#e3ecf0" door={GREEN} /><MiniHouse c={6} r={0} roof="#d9583a" />
              <MiniHouse c={0} r={2} roof="#5a6a86" wall="#e3ecf0" /><MiniHouse c={5} r={2} /><MiniHouse c={6} r={2} roof="#5a6a86" wall="#f4d9c6" />
              {(() => { const [x, y] = mc(PC[0]); return <div style={{ ...A, left: x - 46, top: y - 40, width: 92, height: 80, background: YEL, border: `2px solid ${INK}`, boxSizing: 'border-box' }}>
                <div style={{ ...A, left: 24, top: 22, width: 44, height: 30, background: '#fff' }}><div style={{ ...A, inset: 0, background: BLUE, clipPath: 'polygon(0 0,100% 0,50% 60%)' }} /></div></div>; })()}
              {known.map((k, j) => <Seg key={k} k={k} p={Math.max(0, Math.min(1, pathP * known.length - j))} color={YEL} />)}
              {GAPS.map(k => pathP >= 1 && <Seg key={'g' + k} k={k} p={1} dashed />)}
              {fixSeg > 0 && <Seg k={FIX} p={fixSeg} color={GREEN} />}
              {(() => { const [x, y] = mc(PC[PC.length - 1]); const g = 0.5 + 0.5 * Math.sin(T * 4); return <div style={{ ...A, left: x - 54, top: y - 54, width: 108, height: 108, background: '#fff', border: `4px solid ${RED}`, boxSizing: 'border-box', boxShadow: `0 0 0 ${6 + 4 * g}px rgba(236,48,19,0.2)` }}>
                <div style={{ ...A, left: 26, top: 30, width: 48, height: 32, background: '#fbf9f2', border: `2px solid ${INK}` }}><div style={{ ...A, inset: 0, background: '#e6e1d4', clipPath: 'polygon(0 0,100% 0,50% 60%)' }} /></div></div>; })()}
              {(() => { const [x, y] = mc(PC[0]); return <div style={{ ...A, left: x - 12, top: y + 46, width: 24, height: 24, background: RED, transform: `scale(${1 + 0.15 * Math.sin(T * 6)})` }} />; })()}
            </div>
            <div style={{ ...A, left: 60, top: 505, width: MW, height: 2, background: INK }} />
            {ROUTE.map((d, i) => { const s = popS(T, cardAt(i), 0.35); if (s <= 0) return null; const x = CX0 + i * CG;
              if (!GAPS.includes(i)) return <ArrowCard key={i} x={x} y={CY} d={d} size={CS} s={s} />;
              return <React.Fragment key={i}>
                {!(i === FIX && slide >= 1) && <ArrowCard x={x} y={CY} gap size={CS} s={s} pulse={(i === FIX ? point : 0.4) * (0.5 + 0.5 * Math.sin(T * 9))} />}
                {i === FIX && slide > 0 && <ArrowCard x={x} y={CY + (1 - slide) * 420} d={d} size={CS} fixed={fixed} />}
              </React.Fragment>; })}
          </div>}
        </div>
        {[[PX + PW / 2 - (PW / 2 - 70) * sc, -1], [PX + PW / 2 + (PW / 2 - 70) * sc, 1]].map(([hx, sd], i) => <React.Fragment key={i}>
          <div style={{ ...A, left: hx - 60, top: PYp + PH - 10, width: 120, height: 200, background: `linear-gradient(90deg,#3d68c9 50%,#2c4ea6 50%)`, transform: `rotate(${sd * -8}deg)` }} />
          <div style={{ ...A, left: hx - 62, top: PYp + PH - 60, width: 124, height: 90, borderRadius: '45%', background: 'linear-gradient(100deg,#f4ccae 55%,#e6b996 55%)' }} />
        </React.Fragment>)}
        {T >= D && <Prof x={profX - 40} y={1300} h={700} rot={8 + point * (6 + Math.sin(T * 6) * 2)} sy={talk(T)} />}
        {T >= D + 1.6 && T < D + 2.4 && [0, 1, 2, 3, 4, 5].map(k => { const a = k / 6 * Math.PI * 2, p = tw(T, D + 1.6, D + 2.4, 0, 1, MOTION.enter), [cx, cy] = [PX + CX0 + FIX * CG + CS / 2, PYp + CY + CS / 2];
          return <div key={k} style={{ ...A, left: cx + Math.cos(a) * (90 + 70 * p) - 8, top: cy + Math.sin(a) * (90 + 70 * p) - 8, width: 16, height: 16, background: k % 2 ? YEL : GREEN, opacity: 1 - p }} />; })}
      </Cam>
    </div>
  </Shot>;
}

function World() {
  const { T, CUES, authoredTotal } = useComposition();
  const L = CUES.Lettres, E = CUES.Ensemble, F = CUES.Fin;
  const t0 = L + 5.0;
  let cam1;
  { const ct = [0, 8.0, 8.4, 14.0, L, L + 2.4, L + 4.4, t0];
    cam1 = { s: kf(T, ct, [1, 1, 1, 1, 1, 1, 1.25, 1.3]), ox: kf(T, ct, [960, 960, 960, 960, 960, 960, CX + 60, CX + 60]), oy: kf(T, ct, [560, 560, 560, 560, 560, 560, 640, 640]) }; }
  const s0 = 1.55, fx = 780, fy = 560, ox = (960 - s0 * fx) / (1 - s0), oy = (540 - s0 * fy) / (1 - s0);
  const ct2 = [E, F, F + 1.3, authoredTotal];
  const cam2 = { s: kf(T, ct2, [1.5, 1.6, 1, 1.02]), ox: kf(T, ct2, [ox, ox, 960, 960]), oy: kf(T, ct2, [oy, oy, 600, 600]) };
  return <div style={{ ...A, inset: 0, overflow: 'hidden', background: '#94d0f3' }}>
    <Shot from={0} to={t0}><Street T={T} CUES={CUES} cam={cam1} /></Shot>
    <RouteMap T={T} CUES={CUES} />
    <Shot from={E} to={authoredTotal + 1}><Street T={T} CUES={CUES} cam={cam2} /></Shot>
  </div>;
}

window.KodeQuestCE1_3 = mkApp(World, '#94d0f3');
