// Footer landscape: layered misty mountains, pine forests on both sides, a foreground hill with one tree and a family.
// One colour family (Calderwood navy) from pale haze to the footer navy. Static inline SVG, generated once at build time.

const W = 1600, H = 560;
let s = 20240611;
const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const f = (n) => Math.round(n * 10) / 10;

// jagged ridge by midpoint displacement
function ridge(y0, amp, rough, levels, ymin) {
  const n = 2 ** levels, ys = new Array(n + 1);
  ys[0] = y0 + (r() - .5) * amp; ys[n] = y0 + (r() - .5) * amp;
  let a = amp;
  for (let step = n; step > 1; step /= 2) {
    for (let i = 0; i < n; i += step) { const m = i + step / 2; ys[m] = (ys[i] + ys[i + step]) / 2 + (r() - .5) * a; }
    a *= rough;
  }
  const pts = ys.map((y, i) => `${f(i / n * W)},${f(Math.max(ymin, y))}`);
  return `M0,${H} L${pts.join(' L')} L${W},${H} Z`;
}

// smooth hill through control heights
function hill(ctrl) {
  let d = `M0,${H + 40} L0,${ctrl[0][1]}`;
  for (let i = 1; i < ctrl.length; i++) {
    const [x0, y0] = ctrl[i - 1], [x1, y1] = ctrl[i], mx = (x0 + x1) / 2;
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return d + ` L${W},${H + 40} L0,${H + 40} Z`;
}

function pine(x, base, h) {
  const w = h * (.34 + r() * .08), tiers = 7 + Math.floor(r() * 3), R = [], L = [];
  for (let i = 1; i <= tiers; i++) {
    const t = i / tiers, y = base - h + h * .86 * t, out = w / 2 * t * (.85 + r() * .3), inn = out * .5;
    R.push([x + inn, y - h * .045], [x + out, y + h * .02]);
    L.unshift([x - out, y + h * .02], [x - inn, y - h * .045]);
  }
  const trunk = [[x + w * .04, base - h * .1], [x + w * .05, base], [x - w * .05, base], [x - w * .04, base - h * .1]];
  return 'M' + [[x, base - h], ...R, ...trunk, ...L].map(([a, b]) => `${f(a)},${f(b)}`).join(' L') + ' Z';
}
function forest(x0, x1, base, hMin, hMax, gap) {
  let d = '';
  for (let x = x0; x < x1; x += gap * (.6 + r() * .8)) d += pine(x, base + r() * 14, hMin + r() * (hMax - hMin)) + ' ';
  return d;
}

// broad-crowned tree on the hill: tapered trunk, spreading limbs, crown built from many small leaf clusters
function bigTree(x, base, h) {
  let d = `M${f(x - 7)},${base} C${f(x - 5)},${f(base - h * .25)} ${f(x - 6)},${f(base - h * .45)} ${f(x - 2.5)},${f(base - h * .66)} L${f(x + 2.5)},${f(base - h * .66)} C${f(x + 4)},${f(base - h * .45)} ${f(x + 6)},${f(base - h * .25)} ${f(x + 9)},${base} Z `;
  const limbs = [[-.5, .7, .45], [-.3, .84, .5], [-.08, .95, .62], [.16, .9, .58], [.38, .8, .5], [.55, .7, .42]];
  const tips = [];
  for (const [dx, dy, from] of limbs) {
    const sx = x + dx * 6, sy = base - h * from, ex = x + dx * h * .78, ey = base - dy * h, w = 2.6 - Math.abs(dx) * 1.5;
    d += `M${f(sx - w)},${f(sy)} Q${f((sx + ex) / 2 - w)},${f(sy - (sy - ey) * .7)} ${f(ex)},${f(ey)} Q${f((sx + ex) / 2 + w)},${f(sy - (sy - ey) * .6)} ${f(sx + w)},${f(sy + 3)} Z `;
    tips.push([ex, ey]);
  }
  const clusters = [...tips, [x - h * .2, base - h * .9], [x + h * .05, base - h], [x + h * .3, base - h * .93], [x - h * .42, base - h * .8], [x + h * .48, base - h * .78]];
  for (const [cx, cy] of clusters) {
    const cw = h * (.14 + r() * .08), ch = cw * .42;
    for (let k = 0; k < 46; k++) {
      const px = cx + (r() - .5) * cw * 2.1, py = cy - ch * .15 + (r() - .5) * ch * 1.5 * (1 - Math.abs(px - cx) / (cw * 1.15));
      const rr = h * (.009 + r() * .017);
      d += `M${f(px - rr)},${f(py)} a${f(rr)},${f(rr * .75)} 0 1,0 ${f(rr * 2)},0 a${f(rr)},${f(rr * .75)} 0 1,0 ${f(-rr * 2)},0 Z `;
    }
  }
  return d;
}

// simple standing figures
function person(x, base, h, kind) {
  const hr = h * .085, hy = base - h + hr;
  let d = `M${f(x - hr)},${f(hy)} a${f(hr)},${f(hr)} 0 1,0 ${f(hr * 2)},0 a${f(hr)},${f(hr)} 0 1,0 ${f(-hr * 2)},0 Z `;
  const sh = base - h * .8, sw = h * (kind === 'man' ? .15 : kind === 'woman' ? .12 : .13), hip = base - h * .46;
  if (kind === 'woman') {
    d += `M${f(x - sw)},${f(sh + 2)} Q${f(x)},${f(sh - 3)} ${f(x + sw)},${f(sh + 2)} L${f(x + h * .17)},${f(base - h * .24)} L${f(x - h * .17)},${f(base - h * .24)} Z `;
    d += `M${f(x - h * .07)},${f(base - h * .25)} h${f(h * .04)} v${f(h * .25)} h${f(-h * .04)} Z M${f(x + h * .03)},${f(base - h * .25)} h${f(h * .04)} v${f(h * .25)} h${f(-h * .04)} Z `;
  } else {
    d += `M${f(x - sw)},${f(sh + 2)} Q${f(x)},${f(sh - 3)} ${f(x + sw)},${f(sh + 2)} L${f(x + sw * .78)},${f(hip)} L${f(x - sw * .78)},${f(hip)} Z `;
    const lw = h * .065, g = h * .012;
    d += `M${f(x - g - lw)},${f(hip - 1)} h${f(lw)} v${f(base - hip + 1)} h${f(-lw)} Z M${f(x + g)},${f(hip - 1)} h${f(lw)} v${f(base - hip + 1)} h${f(-lw)} Z `;
  }
  const aw = h * .045;
  d += `M${f(x - sw - aw * .2)},${f(sh + 2)} l${f(-aw)},${f(h * .34)} l${f(aw * .9)},0 l${f(aw * .5)},${f(-h * .3)} Z `;
  d += `M${f(x + sw + aw * .2)},${f(sh + 2)} l${f(aw)},${f(h * .34)} l${f(-aw * .9)},0 l${f(-aw * .5)},${f(-h * .3)} Z `;
  return d;
}

export function footerScene() {
  s = 20240611;
  const fog = (id, a, b, y1 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="${y1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const hillCtrl = [[0, 468], [360, 462], [700, 448], [990, 404], [1260, 428], [1600, 446]];
  const yAt = (x) => { for (let i = 1; i < hillCtrl.length; i++) { const [x0, y0] = hillCtrl[i - 1], [x1, y1] = hillCtrl[i]; if (x <= x1) { const t = (x - x0) / (x1 - x0), e = t * t * (3 - 2 * t); return y0 + (y1 - y0) * e; } } return 444; };
  const family = person(912, yAt(912) + 2, 70, 'man') + person(938, yAt(938) + 2, 42, 'kid') + person(958, yAt(958) + 2, 34, 'kid') + person(984, yAt(984) + 2, 64, 'woman');
  return `<svg class="fscene__art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" role="presentation" focusable="false">
<defs>
${fog('fs-sky', '#EFEEE8', '#F7F5EF')}
${fog('fs-1', '#C5CED6', '#EEF0EE')}
${fog('fs-2', '#A4B2C0', '#E4E8E9')}
${fog('fs-3', '#7F92A7', '#D3DADE')}
${fog('fs-pf', '#5F7590', '#C3CDD4')}
${fog('fs-4', '#4A6080', '#9EADBB')}
${fog('fs-pn', '#2B4262', '#3E5574')}
<linearGradient id="fs-under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E5574" stop-opacity="0"/><stop offset=".2" stop-color="#3E5574"/></linearGradient>
${fog('fs-hill', '#1D3556', '#12233D', .6)}
<linearGradient id="fs-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F5EF" stop-opacity="0"/><stop offset=".55" stop-color="#F7F5EF" stop-opacity=".55"/><stop offset="1" stop-color="#F7F5EF" stop-opacity="0"/></linearGradient>
<filter id="fs-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .07  0 0 0 0 .14  0 0 0 0 .24  0 0 0 .09 0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#fs-sky)"/>
<path d="${ridge(190, 300, .56, 8, 40)}" fill="url(#fs-1)"/>
<path d="${ridge(250, 230, .55, 8, 90)}" fill="url(#fs-2)"/>
<rect y="230" width="${W}" height="150" fill="url(#fs-mist)"/>
<path d="${ridge(320, 160, .52, 8, 160)}" fill="url(#fs-3)"/>
<path d="${forest(-20, 520, 425, 80, 170, 16) + forest(1120, 1620, 420, 80, 180, 16)}" fill="url(#fs-pf)"/>
<rect y="330" width="${W}" height="120" fill="url(#fs-mist)"/>
<path d="${ridge(400, 80, .5, 7, 300)}" fill="url(#fs-4)"/>
<rect x="-30" y="430" width="1660" height="130" fill="url(#fs-under)"/>
<path d="${forest(-30, 340, 480, 140, 290, 20) + forest(1360, 1630, 472, 150, 300, 20)}" fill="url(#fs-pn)"/>
<rect width="${W}" height="${H}" filter="url(#fs-grain)"/>
<path d="${hill(hillCtrl)}" fill="url(#fs-hill)"/>
<path d="${bigTree(1075, yAt(1075) + 4, 200)}" fill="#1D3556"/>
<path d="${family}" fill="#1D3556" stroke="#1D3556" stroke-width="1" stroke-linejoin="round"/>
</svg>`;
}
