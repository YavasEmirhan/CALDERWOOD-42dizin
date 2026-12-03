// Footer tree: a 3D tree with a wide root system in the Calderwood colours.
// Branches and roots grow once when the footer comes into view, then the tree sways very slightly.
// Static under prefers-reduced-motion; renders only while visible.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const stage = document.querySelector('[data-footer-tree]');
if (stage) {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); try { init(stage); } catch (_) { stage.classList.add('ftree--off'); } } }, { rootMargin: '300px' });
  io.observe(stage);
}

function init(stage) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = stage.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xfff3d6, 0x0d1a2e, 1.4));
  const key = new THREE.DirectionalLight(0xffe2a8, 2.2); key.position.set(5, 9, 7); scene.add(key);
  const fill = new THREE.DirectionalLight(0x8fa8cc, 0.7); fill.position.set(-6, -2, 4); scene.add(fill);

  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // collect tubes into one merged geometry per material; aG = growth order (0..1)
  const parts = { wood: [], root: [] };
  const MAXB = 6, MAXR = 7;
  function tube(kind, start, dir, len, radius, depth, maxDepth, wobble) {
    const end = start.clone().add(dir.clone().multiplyScalar(len));
    const bend = new THREE.Vector3((rnd() - .5) * wobble, (rnd() - .5) * wobble * .6, (rnd() - .5) * wobble).multiplyScalar(len);
    const curve = new THREE.CatmullRomCurve3([start, start.clone().lerp(end, .5).add(bend), end]);
    const TS = 10, RS = 6;
    const g = new THREE.TubeGeometry(curve, TS, radius, RS, false);
    const pos = g.attributes.position, n = pos.count, aG = new Float32Array(n);
    for (let i = 0; i <= TS; i++) {
      const t = i / TS, c = curve.getPoint(t), k = 1 - t * 0.5;
      for (let j = 0; j <= RS; j++) {
        const v = i * (RS + 1) + j;
        const p = new THREE.Vector3().fromBufferAttribute(pos, v).sub(c).multiplyScalar(k).add(c);
        pos.setXYZ(v, p.x, p.y, p.z);
        aG[v] = (depth + t) / (maxDepth + 1);
      }
    }
    g.setAttribute('aG', new THREE.BufferAttribute(aG, 1));
    parts[kind].push(g);
    return { end, mid: curve.getPoint(.5) };
  }

  const tips = [];
  function branch(start, dir, len, r, d) {
    const { end, mid } = tube('wood', start, dir, len, r, d, MAXB, .35);
    if (d >= MAXB - 1) { tips.push(end, mid); return; }
    if (d >= 3) tips.push(mid);
    const kids = d < 1 ? 3 : 2 + (rnd() > .5 ? 1 : 0);
    for (let k = 0; k < kids; k++) {
      const a = (k / kids) * Math.PI * 2 + rnd() * 1.1, s = .5 + rnd() * .3;
      const nd = dir.clone().multiplyScalar(1 - s).add(new THREE.Vector3(Math.cos(a) * s, .5 + rnd() * .4, Math.sin(a) * s * .6)).normalize();
      branch(end, nd, len * (.68 + rnd() * .1), r * .62, d + 1);
    }
  }
  function root(start, dir, len, r, d) {
    const { end } = tube('root', start, dir, len, r, d, MAXR, .5);
    if (d >= MAXR) return;
    const kids = d < 2 ? 2 : (rnd() > .35 ? 2 : 1);
    for (let k = 0; k < kids; k++) {
      const side = k === 0 ? -1 : 1;
      const nd = new THREE.Vector3(dir.x + side * (.25 + rnd() * .35), dir.y - .1 - rnd() * .25, dir.z + (rnd() - .5) * .5).normalize();
      root(end, nd, len * (.7 + rnd() * .12), r * .66, d + 1);
    }
  }
  const GROUND = -2.2;
  branch(new THREE.Vector3(0, GROUND, 0), new THREE.Vector3(0, 1, 0), 2.7, .28, 0);
  const ROOTS = 9;
  for (let i = 0; i < ROOTS; i++) {
    const a = (i / ROOTS) * Math.PI * 2 + rnd() * .4;
    const dir = new THREE.Vector3(Math.cos(a) * 1.3, -.35 - rnd() * .3, Math.sin(a) * .6).normalize();
    root(new THREE.Vector3(Math.cos(a) * .12, GROUND + .05, Math.sin(a) * .08), dir, 1.15 + rnd() * .4, .14, 0);
  }

  function merge(list) {
    let vCount = 0, iCount = 0;
    for (const g of list) { vCount += g.attributes.position.count; iCount += g.index.count; }
    const P = new Float32Array(vCount * 3), N = new Float32Array(vCount * 3), G = new Float32Array(vCount), I = new Uint32Array(iCount);
    let vo = 0, io = 0;
    for (const g of list) {
      P.set(g.attributes.position.array, vo * 3); N.set(g.attributes.normal.array, vo * 3); G.set(g.attributes.aG.array, vo);
      const idx = g.index.array; for (let k = 0; k < idx.length; k++) I[io + k] = idx[k] + vo;
      vo += g.attributes.position.count; io += idx.length; g.dispose();
    }
    const m = new THREE.BufferGeometry();
    m.setAttribute('position', new THREE.BufferAttribute(P, 3)); m.setAttribute('normal', new THREE.BufferAttribute(N, 3)); m.setAttribute('aG', new THREE.BufferAttribute(G, 1));
    m.setIndex(new THREE.BufferAttribute(I, 1));
    return m;
  }
  const uGrow = { value: reduce ? 1.01 : 0 };
  const growMat = (color, rough) => {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: .08 });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uGrow = uGrow;
      sh.vertexShader = 'attribute float aG; varying float vG;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = aG;');
      sh.fragmentShader = 'uniform float uGrow; varying float vG;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\nif (vG > uGrow) discard;');
    };
    return mat;
  };
  const tree = new THREE.Group(); scene.add(tree);
  const crown = new THREE.Group(); tree.add(crown);
  crown.add(new THREE.Mesh(merge(parts.wood), growMat(0xe6dcc3, .7)));
  tree.add(new THREE.Mesh(merge(parts.root), growMat(0xc8ab62, .6)));

  // ground line
  const line = new THREE.Mesh(new THREE.PlaneGeometry(40, .018), new THREE.MeshBasicMaterial({ color: 0xab8c35, transparent: true, opacity: .55 }));
  line.position.set(0, GROUND + .02, 1.2); scene.add(line);

  // leaves
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.bezierCurveTo(.16, .12, .2, .42, .02, .72); s.bezierCurveTo(-.14, .44, -.1, .16, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(s, 5);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xab8c35, emissive: 0x2a2006, roughness: .45, metalness: .25, side: THREE.DoubleSide });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: 0xd8c27e, roughness: .5, metalness: .1, side: THREE.DoubleSide });
  const PER = 8, L = [];
  for (const t of tips) for (let k = 0; k < PER; k++) L.push({ light: rnd() < .3, pos: t.clone().add(new THREE.Vector3((rnd() - .5) * .8, (rnd() - .3) * .6, (rnd() - .5) * .8)), rot: new THREE.Euler(rnd() * 6.3, rnd() * 6.3, rnd() * 6.3), size: .45 + rnd() * .5, ph: rnd() * 6.3 });
  const A = new THREE.InstancedMesh(leafGeo, leafMat, L.length), B = new THREE.InstancedMesh(leafGeo, leafMat2, L.length);
  let ai = 0, bi = 0; for (const l of L) { l.mesh = l.light ? B : A; l.i = l.light ? bi++ : ai++; }
  A.count = ai; B.count = bi; A.frustumCulled = false; B.frustumCulled = false; crown.add(A, B);

  // frame tree + roots
  const box = new THREE.Box3().setFromObject(tree); for (const l of L) box.expandByPoint(l.pos); box.expandByScalar(.4);
  const ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  function frame() {
    const vf = THREE.MathUtils.degToRad(camera.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
    const d = Math.max((size.y / 2) / Math.tan(vf / 2), (size.x / 2) / Math.tan(hf / 2)) + size.z / 2;
    camera.position.set(ctr.x, ctr.y + size.y * .04, ctr.z + d); camera.lookAt(ctr);
  }

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3();
  const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  const t0 = performance.now();
  function update(now) {
    const t = now / 1000, g = reduce ? 1 : Math.min((now - t0) / 2400, 1);
    uGrow.value = reduce ? 1.01 : ease(g) * 1.02;
    const sway = reduce ? 0 : Math.sin(t * .55) * .012;
    crown.rotation.set(0, 0, sway); crown.position.x = sway * 1.5;
    tree.rotation.y = .5 + (reduce ? 0 : Math.sin(t * .18) * .06);
    for (const l of L) {
      const local = ease(g * 1.7 - .6 - (l.pos.y + 2) / 14);
      const w = reduce ? 0 : Math.sin(t * 1.1 + l.ph) * .05;
      e.set(l.rot.x + w, l.rot.y, l.rot.z + w * .5); q.setFromEuler(e); sc.setScalar(l.size * local);
      m4.compose(l.pos, q, sc); l.mesh.setMatrixAt(l.i, m4);
    }
    A.instanceMatrix.needsUpdate = true; B.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); frame(); update(performance.now()); }
  let raf = 0, run = false, vis = true;
  const loop = (now) => { update(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (!run && vis && !document.hidden && !reduce) { run = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { run = false; cancelAnimationFrame(raf); };
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; vis ? start() : stop(); }).observe(stage);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  resize(); start();
  stage.classList.add('ftree--on');
}
