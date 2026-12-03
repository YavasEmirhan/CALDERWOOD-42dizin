// The Calderwood CW emblem as a 3D sculpture (footer and opening screen).
// The mesh (logo3d.bin, built by src/tools/make-logo3d.mjs from the vector logo) is the emblem inflated into rounded,
// pillow-like shapes; from the front it reads as the logo, turning it shows depth: the gold strokes sit slightly in
// front of the navy ones. Lacquered navy, satin gold, studio reflections, soft shadows.
// Calm motion: a slow swing that follows the pointer a little. Static under prefers-reduced-motion.
// three.js and the mesh are only downloaded when the emblem is about to be shown.
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
const PALETTES = {
  site: { navy: 0x1b3357, gold: 0xab8c35 },        // brand guide colors, for light backgrounds
  light: { navy: 0xe9e2d0, gold: 0xb8963a }        // ivory and gold for navy backgrounds, like the white logo
};
const S = 0.02; // world units per model unit
let assets;
const load = () => assets || (assets = Promise.all([import(THREE_URL), fetch(new URL('./logo3d.bin', import.meta.url)).then(r => { if (!r.ok) throw new Error('mesh'); return r.arrayBuffer(); })]));

const root = document.documentElement;
const intro = document.querySelector('.intro');
if (intro && root.classList.contains('has-intro')) {
  // opening screen: flat mark first, the 3D emblem as soon as it is ready, then the page
  let done = false;
  const close = () => { if (done) return; done = true; intro.classList.add('intro--out'); setTimeout(() => { intro.remove(); root.classList.remove('has-intro'); }, 700); };
  const cap = setTimeout(close, 2200);
  intro.addEventListener('click', close);
  init(intro.querySelector('[data-logo3d]')).then(() => { if (done) return; clearTimeout(cap); intro.classList.add('intro--3d'); setTimeout(close, 1900); }).catch(close);
}
for (const stage of document.querySelectorAll('[data-logo3d]:not([data-eager])')) {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); init(stage).catch(() => stage.classList.add('logo3d--off')); } }, { rootMargin: '400px' });
  io.observe(stage);
}

async function init(stage) {
  const [THREE, buf] = await load();
  const hl = new DataView(buf).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
  const nv = head.pieces.reduce((a, p) => a + p.nv, 0), ni = head.pieces.reduce((a, p) => a + p.ni, 0);
  const xy = new Int16Array(buf, 4 + hl, nv * 2), ix = new Uint16Array(buf, 4 + hl + nv * 4, ni), dd = new Uint8Array(buf, 4 + hl + nv * 4 + ni * 2, nv);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = stage.querySelector('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);

  // studio environment for reflections: a dark room with a few soft light panels
  {
    const es = new THREE.Scene();
    es.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: new THREE.Color(.10, .11, .13), side: THREE.BackSide })));
    const panel = (w, h, x, y, z, r, g, b) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); };
    panel(9, 9, 0, 11, 2, 5, 5, 5);            // top softbox
    panel(7, 9, -10, 4, 7, 9, 8.2, 7);         // warm key, front left
    panel(4, 10, 11, 2, 3, 3.2, 3.8, 5);       // cool rim, right
    panel(12, 5, 0, 3, -12, 2, 2, 2.2);        // back
    panel(14, 14, 0, -12, 0, 1.6, 1.5, 1.35);  // floor bounce
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(es, 0.035).texture; pm.dispose();
  }
  const key = new THREE.DirectionalLight(0xfff2de, 2.4); key.position.set(-3.2, 6, 6.5);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; key.shadow.radius = 5;
  scene.add(key);
  scene.add(new THREE.HemisphereLight(0xdfe8f5, 0x8a7f6a, .55));

  const light = stage.dataset.palette === 'light';
  const pal = PALETTES[stage.dataset.palette] || PALETTES.site;
  const mats = {
    navy: new THREE.MeshPhysicalMaterial({ color: pal.navy, roughness: light ? .36 : .3, metalness: .05, clearcoat: 1, clearcoatRoughness: .14, envMapIntensity: light ? .8 : .9 }),
    gold: new THREE.MeshPhysicalMaterial({ color: pal.gold, roughness: .3, metalness: .78, clearcoat: .5, clearcoatRoughness: .25, envMapIntensity: 1.2 })
  };

  const tree = new THREE.Group(); scene.add(tree);
  let vo = 0, io = 0, navySeen = 0;
  for (const p of head.pieces) {
    const pos = new Float32Array(p.nv * 2 * 3), back = new Int32Array(p.nv); let n = p.nv;
    for (let k = 0; k < p.nv; k++) {
      const x = (xy[(vo + k) * 2] / head.q - p.cx) * S, y = (xy[(vo + k) * 2 + 1] / head.q - p.cy) * S, t = dd[vo + k] / 255;
      const z = p.R * S * (.68 * Math.sin(t * Math.PI / 2) + .32 * Math.sqrt(1 - (1 - t) * (1 - t)));
      pos.set([x, y, z], k * 3);
      if (dd[vo + k] === 0) back[k] = k; else { back[k] = n; pos.set([x, y, -z], n * 3); n++; }
    }
    const index = new Uint32Array(p.ni * 2);
    for (let k = 0; k < p.ni; k += 3) {
      const a = ix[io + k], b = ix[io + k + 1], c = ix[io + k + 2];
      index.set([a, b, c], k); index.set([back[a], back[c], back[b]], p.ni + k);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, n * 3), 3));
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mats[p.color]); mesh.castShadow = mesh.receiveShadow = true;
    // layered depth: the big navy C at the back, the navy leaf in the middle, the gold strokes in front
    const z = p.color === 'gold' ? .06 : (navySeen++ ? .02 : -.03);
    mesh.position.set(p.cx * S, p.cy * S, z); tree.add(mesh);
    vo += p.nv; io += p.ni;
  }
  const W = head.w * S, H = head.h * S;
  // soft contact shadow under the trunk
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sx = sc.getContext('2d');
  const sg = sx.createRadialGradient(128, 128, 0, 128, 128, 128);
  const ink = light ? '4,10,20' : '18,35,61';
  sg.addColorStop(0, `rgba(${ink},${light ? .7 : .3})`); sg.addColorStop(.35, `rgba(${ink},${light ? .35 : .14})`); sg.addColorStop(1, `rgba(${ink},0)`);
  sx.fillStyle = sg; sx.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(sc); shadowTex.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -H / 2 - .05, 0); floor.scale.set(W * .95, .8, 1); tree.add(floor);

  let px = 0, py = 0, yaw = reduce ? -.42 : -.75, pitch = 0;
  if (!reduce) addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2)); }, { passive: true });

  function draw(now) {
    const t = now / 1000;
    if (!reduce) {
      yaw += (Math.sin(t * .32) * .5 + px * .35 - yaw) * .04;
      pitch += (py * .1 - pitch) * .04;
    }
    tree.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const vf = THREE.MathUtils.degToRad(camera.fov), needH = H + .8, needW = W + .7;
    const d = Math.max(needH / 2 / Math.tan(vf / 2), needW / 2 / (Math.tan(vf / 2) * camera.aspect));
    camera.position.set(0, .4, d); camera.lookAt(0, -.03, 0); camera.updateProjectionMatrix();
    draw(performance.now());
  }
  let raf = 0, run = false, vis = true;
  const loop = (now) => { draw(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (!run && vis && !document.hidden && !reduce && stage.isConnected) { run = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { run = false; cancelAnimationFrame(raf); };
  new ResizeObserver(() => { if (stage.isConnected) resize(); else { stop(); renderer.dispose(); } }).observe(stage);
  new IntersectionObserver(([en]) => { vis = en.isIntersecting && stage.isConnected; vis ? start() : stop(); }).observe(stage);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  resize(); start();
  stage.classList.add('logo3d--on');
}
