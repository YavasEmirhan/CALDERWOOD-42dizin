// Footer tree: the canopy sits in the top band of the footer; the root system spreads behind the whole footer.
// Brand colours: cream wood, gold roots and leaves on the navy footer. Roots and crown sway slightly (vertex shader).
// Grows once when the footer comes into view; static under prefers-reduced-motion; renders only while visible.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const stage = document.querySelector('[data-footer-tree]');
if (stage) {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); try { init(stage); } catch (_) { stage.classList.add('ftree--off'); } } }, { rootMargin: '400px' });
  io.observe(stage);
}

function init(stage) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const footer = stage.parentElement;
  const canvas = stage.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 50);
  camera.position.set(0, 0, 10);
  scene.add(new THREE.HemisphereLight(0xfff3d6, 0x0b1626, 1.5));
  const key = new THREE.DirectionalLight(0xffe2a8, 2.4); key.position.set(4, 6, 8); scene.add(key);
  const fill = new THREE.DirectionalLight(0x7f97bf, 0.6); fill.position.set(-5, -4, 5); scene.add(fill);

  const uGrow = { value: reduce ? 2 : 0 };
  const uTime = { value: 0 };
  const uSway = { value: reduce ? 0 : 1 };
  function growMat(color, opts = {}) {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: opts.rough ?? .65, metalness: .08, transparent: !!opts.opacity, opacity: opts.opacity ?? 1, depthWrite: !opts.opacity });
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uGrow, uTime, uSway });
      sh.vertexShader = 'attribute float aG; varying float vG; uniform float uTime; uniform float uSway;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>
        vG = aG;
        float amp = uSway * ${opts.amp ?? '0.05'} * aG;
        transformed.x += sin(uTime * 0.7 + position.y * 0.9 + aG * 5.0) * amp;
        transformed.y += cos(uTime * 0.55 + position.x * 0.8) * amp * 0.35;`);
      sh.fragmentShader = 'uniform float uGrow; varying float vG;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\nif (vG > uGrow) discard;');
    };
    return mat;
  }

  let group = null, leaves = [], L = [], seed = 23;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  function build(W, H) {
    if (group) { scene.remove(group); group.traverse(o => o.geometry?.dispose?.()); }
    seed = 23; group = new THREE.Group(); scene.add(group);
    const top = H / 2, left = -W / 2, right = W / 2, bottom = -H / 2;
    const pad = parseFloat(getComputedStyle(footer).paddingTop) || 400;
    const band = Math.min(pad / 100 - .2, H * 0.45);   // canopy band = footer's top padding (1 unit = 100px)
    const G = top - band;                    // ground line
    const parts = { wood: [], root: [] };

    function tube(kind, start, end, radius, g0, g1, wobble, TS = 8, RS = 6) {
      const len = start.distanceTo(end);
      const bend = new THREE.Vector3((rnd() - .5) * wobble, (rnd() - .5) * wobble, (rnd() - .5) * wobble * .4).multiplyScalar(len);
      const curve = new THREE.CatmullRomCurve3([start, start.clone().lerp(end, .5).add(bend), end]);
      const geo = new THREE.TubeGeometry(curve, TS, radius, RS, false);
      const pos = geo.attributes.position, aG = new Float32Array(pos.count);
      for (let i = 0; i <= TS; i++) {
        const t = i / TS, c = curve.getPoint(t), k = 1 - t * .45;
        for (let j = 0; j <= RS; j++) { const v = i * (RS + 1) + j; const p = new THREE.Vector3().fromBufferAttribute(pos, v).sub(c).multiplyScalar(k).add(c); pos.setXYZ(v, p.x, p.y, p.z); aG[v] = g0 + (g1 - g0) * t; }
      }
      geo.setAttribute('aG', new THREE.BufferAttribute(aG, 1));
      parts[kind].push(geo);
      return curve;
    }

    // crown
    const tips = [];
    const crownH = band * .66;
    function branch(start, dir, len, r, d, g) {
      const end = start.clone().add(dir.clone().multiplyScalar(len));
      const c = tube('wood', start, end, r, g, g + .12, .3);
      if (d >= 5) { tips.push(end, c.getPoint(.5)); return; }
      if (d >= 3) tips.push(c.getPoint(.5));
      const kids = d < 1 ? 3 : 2 + (rnd() > .5 ? 1 : 0);
      for (let k = 0; k < kids; k++) {
        const a = (k / kids) * Math.PI * 2 + rnd(), s = .45 + rnd() * .3;
        const nd = dir.clone().multiplyScalar(1 - s).add(new THREE.Vector3(Math.cos(a) * s * 1.2, .55 + rnd() * .35, Math.sin(a) * s * .4)).normalize();
        branch(end, nd, len * (.7 + rnd() * .08), r * .62, d + 1, g + .12);
      }
    }
    branch(new THREE.Vector3(0, G, 0), new THREE.Vector3(0, 1, 0), crownH * .3, .2, 0, 0);

    // roots: fan out from the trunk base to every edge of the footer
    const ROOTS = Math.max(14, Math.round(W * 1.3 + H * .5));
    const MAXD = 7;
    function root(start, dir, len, r, d, g) {
      const end = start.clone().add(dir.clone().multiplyScalar(len));
      end.x = Math.max(left - .4, Math.min(right + .4, end.x)); end.y = Math.max(bottom - .4, end.y);
      tube('root', start, end, r, g, g + 1 / MAXD, .45, 6, 5);
      if (d >= MAXD) return;
      // fine rootlets along the way for detail
      if (d >= 2 && rnd() < .55) {
        const a = Math.atan2(dir.y, dir.x) + (rnd() < .5 ? -1 : 1) * (.9 + rnd() * .5);
        const rd = new THREE.Vector3(Math.cos(a), Math.min(Math.sin(a), -.1), 0).normalize();
        const s = start.clone().lerp(end, .3 + rnd() * .4);
        tube('root', s, s.clone().add(rd.multiplyScalar(len * (.25 + rnd() * .2))), Math.max(r * .35, .004), g + .5 / MAXD, g + 1.2 / MAXD, .6, 4, 4);
      }
      const kids = d < 2 ? 2 : (rnd() > .3 ? 2 : 1);
      for (let k = 0; k < kids; k++) {
        const ang = Math.atan2(dir.y, dir.x) + (k === 0 ? -1 : 1) * (.25 + rnd() * .45);
        const nd = new THREE.Vector3(Math.cos(ang), Math.sin(ang) - .12, (rnd() - .5) * .3);
        if (nd.y > -.05) nd.y = -.05 - rnd() * .1;
        root(end, nd.normalize(), len * (.72 + rnd() * .1), Math.max(r * .68, .005), d + 1, g + 1 / MAXD);
      }
    }
    for (let i = 0; i < ROOTS; i++) {
      const f = (i + .5) / ROOTS;
      const ang = -Math.PI * (.03 + .94 * f) + (rnd() - .5) * .12;   // right edge → straight down → left edge
      const dir = new THREE.Vector3(Math.cos(ang), Math.sin(ang), (rnd() - .5) * .2).normalize();
      const tx = dir.x !== 0 ? Math.abs((dir.x > 0 ? right : left) / dir.x) : Infinity;
      const ty = Math.abs((bottom - G) / dir.y);
      const reach = Math.min(tx, ty);
      root(new THREE.Vector3(dir.x * .15, G - .05, 0), dir, reach * .3, .085, 0, 0);
    }

    function merge(list) {
      let vc = 0, ic = 0; for (const g of list) { vc += g.attributes.position.count; ic += g.index.count; }
      const P = new Float32Array(vc * 3), N = new Float32Array(vc * 3), A = new Float32Array(vc), I = new Uint32Array(ic);
      let vo = 0, io = 0;
      for (const g of list) { P.set(g.attributes.position.array, vo * 3); N.set(g.attributes.normal.array, vo * 3); A.set(g.attributes.aG.array, vo); const idx = g.index.array; for (let k = 0; k < idx.length; k++) I[io + k] = idx[k] + vo; vo += g.attributes.position.count; io += idx.length; g.dispose(); }
      const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(P, 3)); m.setAttribute('normal', new THREE.BufferAttribute(N, 3)); m.setAttribute('aG', new THREE.BufferAttribute(A, 1)); m.setIndex(new THREE.BufferAttribute(I, 1));
      return m;
    }
    group.add(new THREE.Mesh(merge(parts.wood), growMat(0xe6dcc3, { amp: '0.035' })));
    group.add(new THREE.Mesh(merge(parts.root), growMat(0xab8c35, { amp: '0.06', opacity: .42, rough: .55 })));

    const line = new THREE.Mesh(new THREE.PlaneGeometry(W, .012), new THREE.MeshBasicMaterial({ color: 0xab8c35, transparent: true, opacity: .6 }));
    line.position.set(0, G, 2); group.add(line);

    // leaves
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.bezierCurveTo(.16, .12, .2, .42, .02, .72); s.bezierCurveTo(-.14, .44, -.1, .16, 0, 0);
    const lg = new THREE.ShapeGeometry(s, 5);
    const A = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ color: 0xab8c35, emissive: 0x2a2006, roughness: .45, metalness: .25, side: THREE.DoubleSide }), tips.length * 7);
    const B = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ color: 0xd8c27e, roughness: .5, metalness: .1, side: THREE.DoubleSide }), tips.length * 7);
    A.frustumCulled = B.frustumCulled = false;
    L = []; let ai = 0, bi = 0;
    for (const t of tips) for (let k = 0; k < 7; k++) { const light = rnd() < .3; L.push({ mesh: light ? B : A, i: light ? bi++ : ai++, pos: t.clone().add(new THREE.Vector3((rnd() - .5) * .7, (rnd() - .3) * .5, (rnd() - .5) * .5)), rot: new THREE.Euler(rnd() * 6.3, rnd() * 6.3, rnd() * 6.3), size: (.3 + rnd() * .35) * Math.min(1, band / 3.6), ph: rnd() * 6.3 }); }
    A.count = ai; B.count = bi; group.add(A, B); leaves = [A, B];
  }

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3();
  const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  let t0 = 0;
  function update(now) {
    if (!t0) t0 = now;
    const t = now / 1000, g = reduce ? 1 : Math.min((now - t0) / 3200, 1);
    uTime.value = t;
    uGrow.value = reduce ? 2 : ease(g) * 1.05;
    for (const l of L) {
      const local = ease(g * 1.6 - .55);
      const w = reduce ? 0 : Math.sin(t * 1.1 + l.ph) * .05;
      e.set(l.rot.x + w, l.rot.y, l.rot.z + w * .5); q.setFromEuler(e); sc.setScalar(l.size * local);
      p.copy(l.pos); if (!reduce) p.x += Math.sin(t * .7 + l.pos.y * .9) * .03;
      m4.compose(p, q, sc); l.mesh.setMatrixAt(l.i, m4);
    }
    for (const m of leaves) m.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }

  let lastW = 0, lastH = 0, timer = 0;
  function resize() {
    const w = footer.clientWidth, h = footer.clientHeight;
    renderer.setSize(w, h, false);
    const W = w / 100, H = h / 100;
    Object.assign(camera, { left: -W / 2, right: W / 2, top: H / 2, bottom: -H / 2 }); camera.updateProjectionMatrix();
    if (Math.abs(w - lastW) > 40 || Math.abs(h - lastH) > 60) { clearTimeout(timer); timer = setTimeout(() => { build(W, H); lastW = w; lastH = h; update(performance.now()); }, 200); }
    update(performance.now());
  }
  let raf = 0, run = false, vis = true;
  const loop = (now) => { update(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (!run && vis && !document.hidden && !reduce) { run = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { run = false; cancelAnimationFrame(raf); };
  build(footer.clientWidth / 100, footer.clientHeight / 100); lastW = footer.clientWidth; lastH = footer.clientHeight;
  new ResizeObserver(resize).observe(footer);
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; vis ? start() : stop(); }).observe(footer);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  resize(); start();
  stage.classList.add('ftree--on');
}
