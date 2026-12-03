// Calderwood hero tree: a 3D tree in the brand colours (navy #1B3357 branches, gold #AB8C35 leaves).
// Grows once on load, sways, follows the pointer a little, drops a few gold leaves.
// Rests fully grown under prefers-reduced-motion; pauses when off screen.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const stage = document.querySelector('[data-tree]');
if (stage) {
  try { init(stage); } catch (e) { stage.classList.add('tree--off'); }
}

function init(stage) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = stage.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 2.2, 13.5);
  camera.lookAt(0, 2.4, 0);

  scene.add(new THREE.HemisphereLight(0xfff6e2, 0x1b3357, 1.25));
  const sun = new THREE.DirectionalLight(0xffe7b0, 2.1); sun.position.set(4, 8, 6); scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9fb6d8, 0.8); rim.position.set(-6, 3, -4); scene.add(rim);

  // seeded random so the tree is the same on every visit
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const tree = new THREE.Group(); scene.add(tree);
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x1b3357, roughness: 0.75, metalness: 0.05 });
  const branches = []; // {mesh, count}
  const tips = [];     // {pos, dir, depth}

  function branch(start, dir, len, radius, depth) {
    const end = start.clone().add(dir.clone().multiplyScalar(len));
    const bend = new THREE.Vector3((rnd() - .5) * .35, (rnd() - .2) * .25, (rnd() - .5) * .35).multiplyScalar(len);
    const mid = start.clone().lerp(end, .5).add(bend);
    const curve = new THREE.CatmullRomCurve3([start, mid, end]);
    const geo = new THREE.TubeGeometry(curve, 16, radius, 8, false);
    // taper: shrink rings toward the end
    const pos = geo.attributes.position; const ring = 9;
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, c = curve.getPoint(t), k = 1 - t * 0.45;
      for (let j = 0; j < ring; j++) { const v = i * ring + j; const p = new THREE.Vector3().fromBufferAttribute(pos, v).sub(c).multiplyScalar(k).add(c); pos.setXYZ(v, p.x, p.y, p.z); }
    }
    const mesh = new THREE.Mesh(geo, barkMat); tree.add(mesh);
    branches.push({ mesh, count: geo.index.count, depth });
    if (depth >= 5) { tips.push({ pos: end, dir, depth }); tips.push({ pos: mid, dir, depth }); return; }
    if (depth >= 3) tips.push({ pos: mid, dir, depth });
    const kids = depth < 2 ? 3 : 2 + (rnd() > .45 ? 1 : 0);
    for (let k = 0; k < kids; k++) {
      const a = (k / kids) * Math.PI * 2 + rnd() * 1.2;
      const spread = 0.55 + rnd() * 0.35;
      const nd = dir.clone().multiplyScalar(1 - spread).add(new THREE.Vector3(Math.cos(a) * spread, 0.5 + rnd() * .4, Math.sin(a) * spread * .7)).normalize();
      branch(end, nd, len * (0.66 + rnd() * .12), radius * 0.62, depth + 1);
    }
  }
  branch(new THREE.Vector3(0, -2.2, 0), new THREE.Vector3(0, 1, 0), 2.6, 0.26, 0);

  // leaf shape, like the leaves in the Calderwood monogram
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.bezierCurveTo(0.16, 0.12, 0.2, 0.42, 0.02, 0.72); s.bezierCurveTo(-0.14, 0.44, -0.1, 0.16, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(s, 6);
  const gold = new THREE.MeshStandardMaterial({ color: 0xab8c35, emissive: 0x3a2c08, roughness: 0.5, metalness: 0.15, side: THREE.DoubleSide });
  const navy = new THREE.MeshStandardMaterial({ color: 0x2c4c7a, roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide });
  const PER = 6;
  const total = tips.length * PER;
  const leavesG = new THREE.InstancedMesh(leafGeo, gold, total);
  const leavesN = new THREE.InstancedMesh(leafGeo, navy, total);
  tree.add(leavesG, leavesN);
  const leafData = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3();
  let gi = 0, ni = 0;
  for (const t of tips) for (let k = 0; k < PER; k++) {
    const isNavy = rnd() < 0.15;
    const off = new THREE.Vector3((rnd() - .5) * .9, (rnd() - .3) * .7, (rnd() - .5) * .9);
    leafData.push({ mesh: isNavy ? leavesN : leavesG, i: isNavy ? ni++ : gi++, pos: t.pos.clone().add(off), rot: new THREE.Euler(rnd() * 6.28, rnd() * 6.28, rnd() * 6.28), size: 0.4 + rnd() * 0.45, phase: rnd() * 6.28, h: t.pos.y });
  }
  leavesG.count = gi; leavesN.count = ni;

  // falling leaves
  const FALL = 12;
  const fall = new THREE.InstancedMesh(leafGeo, gold, FALL); scene.add(fall);
  const drops = Array.from({ length: FALL }, () => newDrop(true));
  function newDrop(initial) { const r = 1.5 + rnd() * 2.8, a = rnd() * 6.28; return { x: Math.cos(a) * r, y: initial ? -2 + rnd() * 7 : 4.5 + rnd() * 1.5, z: Math.sin(a) * r * .6, vy: 0.35 + rnd() * .35, spin: rnd() * 6.28, sway: rnd() * 6.28 }; }

  const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  const minY = -2.2, maxY = Math.max(...leafData.map(l => l.h));
  let grow = reduce ? 1 : 0;
  const t0 = performance.now();
  let mx = 0, my = 0, rx = 0, ry = 0;

  function update(time) {
    const t = time / 1000;
    if (!reduce) grow = Math.min((time - t0) / 2200, 1);
    for (const b of branches) {
      const local = ease((grow * 1.9) - b.depth * 0.18);
      b.mesh.geometry.setDrawRange(0, Math.floor(b.count * local / 3) * 3);
    }
    for (const l of leafData) {
      const local = ease((grow * 1.8) - 0.55 - ((l.h - minY) / (maxY - minY)) * 0.5);
      const sw = reduce ? 0 : Math.sin(t * 1.3 + l.phase) * 0.12;
      e.set(l.rot.x + sw, l.rot.y + sw * .6, l.rot.z);
      q.setFromEuler(e); sc.setScalar(l.size * local); p.copy(l.pos);
      m.compose(p, q, sc); l.mesh.setMatrixAt(l.i, m);
    }
    leavesG.instanceMatrix.needsUpdate = true; leavesN.instanceMatrix.needsUpdate = true;
    const dt = 1 / 60;
    drops.forEach((d, i) => {
      if (!reduce && grow >= 1) { d.y -= d.vy * dt; d.spin += dt * 1.4; d.sway += dt; if (d.y < -2.6) Object.assign(d, newDrop(false)); }
      e.set(d.spin, d.spin * .7, Math.sin(d.sway) * .8); q.setFromEuler(e);
      sc.setScalar(grow >= 1 && !reduce ? 0.7 : 0); p.set(d.x + Math.sin(d.sway) * .4, d.y, d.z);
      m.compose(p, q, sc); fall.setMatrixAt(i, m);
    });
    fall.instanceMatrix.needsUpdate = true;
    rx += (my * 0.08 - rx) * 0.05; ry += (mx * 0.35 - ry) * 0.05;
    tree.rotation.set(rx, (reduce ? 0.4 : t * 0.06) + ry, 0);
    renderer.render(scene, camera);
  }

  // frame the whole tree, leaves included
  const box = new THREE.Box3();
  box.expandByPoint(new THREE.Vector3(0, -2.2, 0));
  for (const l of leafData) box.expandByPoint(l.pos);
  box.expandByScalar(0.6);
  const center = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  const radiusXZ = Math.max(size.x, size.z) / 2;
  function frame() {
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const distH = (size.y / 2) / Math.tan(vfov / 2);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const distW = radiusXZ / Math.tan(hfov / 2);
    const d = Math.max(distH, distW) * 1.0 + radiusXZ * 0.45;
    camera.position.set(center.x, center.y + size.y * 0.06, center.z + d);
    camera.lookAt(center);
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); frame();
    if (reduce || !running) update(performance.now());
  }
  let running = false, visible = true, raf = 0;
  const loop = (time) => { update(time); raf = requestAnimationFrame(loop); };
  const start = () => { if (!running && visible && !document.hidden && !reduce) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(stage);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  addEventListener('pointermove', (ev) => { mx = ev.clientX / innerWidth - .5; my = ev.clientY / innerHeight - .5; }, { passive: true });
  resize(); update(performance.now()); start();
  stage.classList.add('tree--on');
}
