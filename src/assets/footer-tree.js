// Footer scene: "where clouds take root".
// Top band: sky (CSS), a distant hazy hill, a soft green hill with one small round tree on its crest, a white cloud above it.
// Below the grass the hill turns into soil that fades into the navy footer; a realistic root system spreads from the tree
// through the soil behind the whole footer: thick lateral roots under the surface, thin wavy roots hanging down from them.
// Calm motion: roots grow once when the footer comes into view and then rest; the cloud drifts slowly; the crown barely moves.
// Static under prefers-reduced-motion; renders only while visible.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const stage = document.querySelector('[data-footer-tree]');
if (stage) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    try { init(stage); } catch (_) { stage.parentElement.classList.add('closing--flat'); stage.classList.add('ftree--off'); }
  }, { rootMargin: '500px' });
  io.observe(stage);
}

function init(stage) {
  const footer = stage.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = stage.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 50);
  camera.position.set(0, 0, 10);
  scene.add(new THREE.HemisphereLight(0xe4edf0, 0x25321f, 1.25));
  const sun = new THREE.DirectionalLight(0xfff1d8, 2.1); sun.position.set(-3, 6, 5); scene.add(sun);

  const uGrow = { value: reduce ? 2 : 0 };
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const lerp = (a, b, t) => a + (b - a) * t;

  // soft puff texture for the cloud
  const puffTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 62);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    let s = 3; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 46; i++) {
      const a = r() * 6.283, d = r() * 34, px = 64 + Math.cos(a) * d, py = 64 + Math.sin(a) * d, rad = 8 + r() * 16;
      const gg = x.createRadialGradient(px, py, 0, px, py, rad);
      gg.addColorStop(0, 'rgba(255,255,255,.35)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gg; x.fillRect(0, 0, 128, 128);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();

  const rootMat = new THREE.MeshStandardMaterial({ color: 0x9a7848, emissive: 0x2b1e0e, roughness: .8, metalness: 0, transparent: true, opacity: .46, depthWrite: false });
  rootMat.onBeforeCompile = (sh) => {
    sh.uniforms.uGrow = uGrow;
    sh.vertexShader = 'attribute float aG; varying float vG;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = aG;');
    sh.fragmentShader = 'uniform float uGrow; varying float vG;\n' + sh.fragmentShader
      .replace('void main() {', 'void main() {\nif (vG > uGrow) discard;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= 1.0 - smoothstep(0.55, 1.0, vG) * 0.45;');
  };

  let group = null, cloud = null, crown = null;

  function build(W, H) {
    if (group) { scene.remove(group); group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== rootMat) o.material.dispose(); }); }
    seed = 7; group = new THREE.Group(); scene.add(group);
    const top = H / 2, bottom = -H / 2, left = -W / 2, right = W / 2;
    const pad = parseFloat(getComputedStyle(footer).paddingTop) || 400;
    const G = top - pad / 100 + .45;                 // hill height at the edges (45px above the footer content)
    const band = top - G;
    const k = Math.min(1.1, Math.max(.62, band / 3.75)); // scale for tree and cloud
    const wide = W > 9;
    const cx = wide ? -W * .08 : 0;
    const hH = band * .38, sig = W * (wide ? .26 : .45);
    const bump = (x) => Math.exp(-((x - cx) ** 2) / (2 * sig * sig));
    const surf = (x) => G + hH * bump(x);
    const sTop = surf(cx);

    // ---------- hills ----------
    const hillShader = (frag) => new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
    vertexShader: `attribute float aD; attribute float aB; varying float vD; varying float vB; varying vec2 vP;
        void main(){ vD = aD; vB = aB; vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying float vD; varying float vB; varying vec2 vP;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        void main(){ ${frag} }`
    });
    function hillMesh(sFn, bFn, bottomY, mat, z) {
      const NX = Math.ceil(W * 14), NY = 30;
      const pos = [], aD = [], aB = [], idx = [];
      for (let i = 0; i <= NX; i++) {
        const x = left - .2 + (W + .4) * i / NX, s = sFn(x);
        for (let j = 0; j <= NY; j++) { const f = (j / NY) ** 2.2, y = lerp(s, bottomY, f); pos.push(x, y, z); aD.push(s - y); aB.push(bFn(x)); }
      }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const a = i * (NY + 1) + j, b = a + NY + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('aD', new THREE.Float32BufferAttribute(aD, 1));
      g.setAttribute('aB', new THREE.Float32BufferAttribute(aB, 1));
      g.setIndex(idx);
      return new THREE.Mesh(g, mat);
    }
    // distant hazy hill
    const fx = wide ? W * .28 : W * .3, fsig = W * .32;
    const farB = (x) => Math.exp(-((x - fx) ** 2) / (2 * fsig * fsig));
    group.add(hillMesh((x) => G + .18 + hH * .55 * farB(x), farB, G - .6, hillShader(`
      vec3 c = mix(vec3(.43,.55,.50), vec3(.62,.71,.70), smoothstep(0.0, .9, vD));
      c *= 1.0 + (n(vP*vec2(4.0,9.0)) - .5) * .04;
      gl_FragColor = vec4(c, 1.0);`), -6));
    // near hill: grass -> soil -> navy footer
    group.add(hillMesh(surf, bump, bottom - .6, hillShader(`
      float gT = .16 + .24 * vB;
      vec3 lit = mix(vec3(.25,.37,.18), vec3(.36,.49,.25), vB);
      vec3 c = mix(lit, vec3(.17,.26,.13), smoothstep(0.0, gT, vD));
      float mott = n(vP*vec2(6.0,14.0)) * .6 + n(vP*vec2(23.0,41.0)) * .4;
      c *= 1.0 + (mott - .5) * .16;
      c += vec3(.10,.12,.06) * (1.0 - smoothstep(0.0, .025, vD)) * (.35 + .65*vB);
      vec3 soil = vec3(.10,.15,.20) * (1.0 + (n(vP*8.0) - .5) * .25);
      c = mix(c, soil, smoothstep(gT*.75, gT + .08, vD));
      c = mix(c, vec3(18.0,35.0,61.0)/255.0, smoothstep(gT + .05, gT + .5, vD));
      gl_FragColor = vec4(c, 1.0);`), -4));
    // grass layer drawn in front of the roots so roots start under the turf
    const turf = hillMesh(surf, bump, G - .9, hillShader(`
      float gT = .16 + .24 * vB;
      vec3 lit = mix(vec3(.25,.37,.18), vec3(.36,.49,.25), vB);
      vec3 c = mix(lit, vec3(.17,.26,.13), smoothstep(0.0, gT, vD));
      float mott = n(vP*vec2(6.0,14.0)) * .6 + n(vP*vec2(23.0,41.0)) * .4;
      c *= 1.0 + (mott - .5) * .16;
      c += vec3(.10,.12,.06) * (1.0 - smoothstep(0.0, .025, vD)) * (.35 + .65*vB);
      float a = 1.0 - smoothstep(gT*.55, gT*.95, vD);
      if (a < .01) discard;
      gl_FragColor = vec4(c, a);`), 3);
    turf.material.transparent = true; turf.material.depthWrite = false; turf.renderOrder = 2;
    group.add(turf);

    // ---------- roots ----------
    const tubes = [];
    function tube(points, r0, r1, g0, g1, RS) {
      if (points.length < 2) return;
      const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
      const TS = Math.max(3, (points.length - 1) * 2);
      const geo = new THREE.TubeGeometry(curve, TS, r0, RS, false);
      const pos = geo.attributes.position, aG = new Float32Array(pos.count), v = new THREE.Vector3();
      for (let i = 0; i <= TS; i++) {
        const t = i / TS, c = curve.getPointAt(t), s = lerp(1, r1 / r0, t);
        for (let j = 0; j <= RS; j++) { const q = i * (RS + 1) + j; v.fromBufferAttribute(pos, q).sub(c).multiplyScalar(s).add(c); pos.setXYZ(q, v.x, v.y, v.z); aG[q] = lerp(g0, g1, t); }
      }
      geo.setAttribute('aG', new THREE.BufferAttribute(aG, 1));
      geo.deleteAttribute('uv');
      tubes.push(geo);
    }
    const Dmax = W * .5 + (sTop - bottom) * .9;
    function wander(p0, ang, steps, step, jit, pull, depth) {
      const pts = [p0.clone()], dist = [0], angs = [ang];
      const p = p0.clone(); let d = 0;
      for (let n = 0; n < steps; n++) {
        ang += (rnd() - .5) * jit;
        ang += (-Math.PI / 2 - ang) * pull;
        const q = new THREE.Vector3(p.x + Math.cos(ang) * step, p.y + Math.sin(ang) * step, (rnd() - .5) * .12);
        if (depth != null) { const lim = surf(q.x) - depth; if (q.y > lim) q.y = lim; }
        d += q.distanceTo(p); p.copy(q); pts.push(q); dist.push(d); angs.push(ang);
        if (q.x < left - .4 || q.x > right + .4 || q.y < bottom - .2) break;
      }
      return { pts, dist, angs };
    }
    function hairs(path, r, g0, every) {
      for (let i = 1; i < path.pts.length; i++) if (rnd() < every) {
        const a = path.angs[i] + (rnd() < .5 ? -1 : 1) * (.7 + rnd() * .7);
        const h = wander(path.pts[i], a, 3 + Math.floor(rnd() * 4), .07 + rnd() * .05, 1.1, .1, .06);
        const g = g0 + path.dist[i] / Dmax;
        tube(h.pts, Math.max(r * .45, .0045), .0018, g, g + .05, 3);
      }
    }
    function drop(p, ang, r, d, g0) {
      const room = Math.max(.6, p.y - bottom);
      const steps = Math.floor(room / .2 * (d ? (.25 + .45 * rnd()) : (.35 + .65 * rnd()))) + 3;
      const path = wander(p, ang, steps, .2, .55, .1, .06);
      const len = path.dist[path.dist.length - 1];
      tube(path.pts, r, Math.max(.003, r * .2), g0, g0 + len / Dmax, r > .02 ? 5 : 4);
      hairs(path, r * .5, g0, .3);
      if (d < 2) for (let i = 2; i < path.pts.length - 2; i++) if (rnd() < .09) {
        const t = i / path.pts.length;
        drop(path.pts[i], path.angs[i] + (rnd() < .5 ? -1 : 1) * (.45 + rnd() * .5), Math.max(.004, lerp(r, r * .2, t) * .7), d + 1, g0 + path.dist[i] / Dmax);
      }
    }
    const base = new THREE.Vector3(cx, sTop - .06, .05);
    const perSide = Math.max(4, Math.round(3 + W * .28));
    for (const side of [-1, 1]) {
      for (let i = 0; i < perSide; i++) {
        const dep = .1 + i * .085 + rnd() * .04;
        const a0 = side > 0 ? -.12 - i * .1 : -Math.PI + .12 + i * .1;
        const steps = Math.ceil((W * .6 + 2) / .3);
        const path = wander(base, a0, steps, .3, .22, .012 + i * .012, dep);
        const r0 = (.07 - i * .006) * (.85 + rnd() * .3);
        const len = path.dist[path.dist.length - 1];
        tube(path.pts, r0, .008, 0, len / Dmax, 6);
        hairs(path, r0 * .3, 0, .25);
        for (let j = 2; j < path.pts.length; j += 2 + Math.floor(rnd() * 3)) {
          if (rnd() > .78) continue;
          const t = path.dist[j] / len;
          drop(path.pts[j], -Math.PI / 2 + side * (.15 + rnd() * .35), Math.max(.006, lerp(r0, .008, t) * .55), 0, path.dist[j] / Dmax);
        }
      }
    }
    for (let i = 0; i < 4; i++) drop(base, -Math.PI / 2 + (i - 1.5) * .28, .055, 0, 0);

    // merge root tubes into one mesh
    let vc = 0, ic = 0; for (const g of tubes) { vc += g.attributes.position.count; ic += g.index.count; }
    const P = new Float32Array(vc * 3), N = new Float32Array(vc * 3), A = new Float32Array(vc), I = new Uint32Array(ic);
    let vo = 0, io = 0;
    for (const g of tubes) {
      P.set(g.attributes.position.array, vo * 3); N.set(g.attributes.normal.array, vo * 3); A.set(g.attributes.aG.array, vo);
      const ix = g.index.array; for (let q = 0; q < ix.length; q++) I[io + q] = ix[q] + vo;
      vo += g.attributes.position.count; io += ix.length; g.dispose();
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(P, 3)); rg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); rg.setAttribute('aG', new THREE.BufferAttribute(A, 1)); rg.setIndex(new THREE.BufferAttribute(I, 1));
    const roots = new THREE.Mesh(rg, rootMat); roots.position.z = 1; group.add(roots);

    // ---------- tree ----------
    const tree = new THREE.Group(); tree.position.set(cx, sTop - .05, 4); group.add(tree);
    crown = new THREE.Group(); tree.add(crown);
    const bark = new THREE.MeshStandardMaterial({ color: 0x3b2c1e, roughness: .95 });
    const trunkPts = (pts, r0, r1) => { const c = new THREE.CatmullRomCurve3(pts); const g = new THREE.TubeGeometry(c, 10, r0, 6, false); const p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i <= 10; i++) { const cc = c.getPointAt(i / 10), s = lerp(1, r1 / r0, i / 10); for (let j = 0; j <= 6; j++) { const q = i * 7 + j; v.fromBufferAttribute(p, q).sub(cc).multiplyScalar(s).add(cc); p.setXYZ(q, v.x, v.y, v.z); } } return new THREE.Mesh(g, bark); };
    crown.add(trunkPts([new THREE.Vector3(0, 0, 0), new THREE.Vector3(.01 * k, .22 * k, 0), new THREE.Vector3(-.01 * k, .46 * k, 0)], .045 * k, .026 * k));
    for (const s of [-1, 1]) crown.add(trunkPts([new THREE.Vector3(0, .36 * k, 0), new THREE.Vector3(s * .1 * k, .5 * k, .02), new THREE.Vector3(s * .2 * k, .62 * k, 0)], .022 * k, .01 * k));
    const blob = new THREE.IcosahedronGeometry(1, 1);
    const LC = 260;
    const leaves = new THREE.InstancedMesh(blob, new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0 }), LC);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), pv = new THREE.Vector3(), col = new THREE.Color();
    const dark = new THREE.Color().setRGB(.15, .24, .11, THREE.SRGBColorSpace), light = new THREE.Color().setRGB(.42, .55, .28, THREE.SRGBColorSpace);
    for (let i = 0; i < LC; i++) {
      let dx = rnd() * 2 - 1, dy = rnd() * 2 - 1, dz = rnd() * 2 - 1; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
      if (dy < -.4) dy *= .55;
      const rr = .55 + .45 * Math.sqrt(rnd());
      pv.set(dx * .44 * k * rr, .68 * k + dy * .32 * k * rr, dz * .3 * k * rr);
      e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e); sc.setScalar((.06 + .055 * rnd()) * k);
      m4.compose(pv, q, sc); leaves.setMatrixAt(i, m4);
      const hgt = (dy + 1) / 2;
      col.copy(dark).lerp(light, Math.min(1, hgt * .75 + rnd() * .25 + (-dx) * .08)); leaves.setColorAt(i, col);
    }
    leaves.frustumCulled = false; crown.add(leaves);

    // ---------- cloud ----------
    cloud = new THREE.Group(); cloud.position.set(cx + .38 * k, top - band * .2, -3); group.add(cloud);
    const PC = 130, puffs = [];
    for (let i = 0; i < PC; i++) {
      const u = rnd() * 2 - 1, prof = Math.pow(1 - u * u, .7);
      const y = Math.pow(rnd(), .7) * .5 * prof + (rnd() < .25 ? .1 * prof : 0);
      const x = u * 1.25 + (rnd() - .5) * .1, z = (rnd() - .5) * .4;
      const r = (.15 + .2 * rnd()) * (.6 + .4 * prof);
      const b = .76 + .22 * Math.min(1, y / (.5 * prof + .01)) + (rnd() - .5) * .04;
      puffs.push({ x, y, z, r, b });
    }
    puffs.sort((a, b) => a.b - b.b);
    const pm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, toneMapped: false }), PC);
    puffs.forEach((p, i) => {
      pv.set(p.x * k, (p.y - .2) * k, p.z); q.identity(); sc.setScalar(p.r * 2.1 * k);
      m4.compose(pv, q, sc); pm.setMatrixAt(i, m4);
      pm.setColorAt(i, col.setRGB(Math.min(1, p.b * .95), Math.min(1, p.b * .97), Math.min(1, p.b), THREE.SRGBColorSpace));
    });
    pm.frustumCulled = false; cloud.add(pm);
    cloud.userData.x0 = cloud.position.x;
  }

  const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  let t0 = 0;
  function update(now) {
    if (!t0) t0 = now;
    const t = now / 1000;
    uGrow.value = reduce ? 2 : ease((now - t0) / 3800) * 1.05;
    if (!reduce && cloud) cloud.position.x = cloud.userData.x0 + Math.sin(t * .045) * .22;
    if (!reduce && crown) crown.rotation.z = Math.sin(t * .5) * .006;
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
