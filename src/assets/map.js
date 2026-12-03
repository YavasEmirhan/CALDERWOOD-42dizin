// Office map: Leaflet + CARTO light tiles, loaded only when the section comes near the screen.
{
  const box = document.querySelector('[data-map]');
  if (box) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '400px' });
    io.observe(box);
  }
  function load() {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
    const js = document.createElement('script'); js.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    js.onload = draw; js.onerror = () => box.classList.add('map--off'); document.head.appendChild(js);
  }
  function draw() {
    const lat = +box.dataset.lat, lng = +box.dataset.lng;
    const wide = innerWidth > 1023;
    const map = L.map(box.querySelector('.map__canvas'), { scrollWheelZoom: false, zoomControl: false, attributionControl: true, dragging: !L.Browser.mobile, tap: false })
      .setView([lat, wide ? lng - 0.006 : lng], 16);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19, subdomains: 'abcd',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
    const icon = L.divIcon({ className: 'pin', iconSize: [56, 68], iconAnchor: [28, 66], html: `<span class="pin__dot"><img src="${box.querySelector('.map__mark').src}" alt=""></span>` });
    L.marker([lat, lng], { icon, title: box.dataset.label, keyboard: false }).addTo(map);
    box.classList.add('map--on');
  }
}
