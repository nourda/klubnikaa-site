// Map point picker (Leaflet + OpenStreetMap). Loaded only when first opened.
// pickPoint({ start, labels }) -> Promise<{lat, lng} | null>
// The pin stays in the middle of the map; the person moves the map under it.

const LEAFLET = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4";
let loading = null;

function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = `${LEAFLET}/leaflet.css`;
    document.head.append(css);
    const js = document.createElement("script");
    js.src = `${LEAFLET}/leaflet.js`;
    js.onload = () => resolve(window.L);
    js.onerror = () => { loading = null; reject(new Error("leaflet")); };
    document.head.append(js);
  });
  return loading;
}

function dialog(labels) {
  let dlg = document.getElementById("mapDlg");
  if (dlg) return dlg;
  dlg = document.createElement("dialog");
  dlg.id = "mapDlg";
  dlg.className = "mapdlg";
  dlg.innerHTML = `
    <div class="map-head">
      <span class="map-title"></span>
      <button type="button" class="x" data-act="close" aria-label="close">×</button>
    </div>
    <div class="map-wrap">
      <div class="map-box"></div>
      <div class="map-pin" aria-hidden="true">
        <svg viewBox="0 0 24 34" width="34" height="48"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.4 12 34 12 34s12-13.6 12-22.3C24 5.2 18.6 0 12 0z" fill="#c8202f"/><circle cx="12" cy="11.5" r="4.6" fill="#fff"/></svg>
      </div>
      <button type="button" class="map-locate" data-act="locate"></button>
    </div>
    <p class="map-msg" hidden></p>
    <div class="map-foot">
      <button type="button" class="btn" data-act="ok"></button>
    </div>`;
  document.body.append(dlg);
  return dlg;
}

export async function pickPoint({ start, labels }) {
  const dlg = dialog(labels);
  dlg.querySelector(".map-title").textContent = labels.hint;
  dlg.querySelector("[data-act=locate]").textContent = "◎ " + labels.myLocation;
  dlg.querySelector("[data-act=ok]").textContent = labels.confirm;
  const msg = dlg.querySelector(".map-msg");
  msg.hidden = true;
  dlg.showModal();

  let L;
  try {
    L = await loadLeaflet();
  } catch {
    msg.textContent = labels.mapError;
    msg.hidden = false;
    return new Promise((res) => { dlg.querySelector("[data-act=close]").onclick = () => { dlg.close(); res(null); }; });
  }

  if (!dlg._map) {
    dlg._map = L.map(dlg.querySelector(".map-box"), { zoomControl: true, attributionControl: true })
      .setView([start.lat, start.lng], 15);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
    }).addTo(dlg._map);
    dlg._map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank">Leaflet</a>');
  } else {
    dlg._map.setView([start.lat, start.lng], Math.max(dlg._map.getZoom(), 15));
  }
  setTimeout(() => dlg._map.invalidateSize(), 50);
  const map = dlg._map;

  return new Promise((resolve) => {
    const done = (v) => { dlg.close(); resolve(v); };
    dlg.querySelector("[data-act=close]").onclick = () => done(null);
    dlg.oncancel = (e) => { e.preventDefault(); done(null); };
    dlg.querySelector("[data-act=ok]").onclick = () => {
      const c = map.getCenter();
      done({ lat: Math.round(c.lat * 1e6) / 1e6, lng: Math.round(c.lng * 1e6) / 1e6 });
    };
    dlg.querySelector("[data-act=locate]").onclick = () => {
      if (!navigator.geolocation) { msg.textContent = labels.geoError; msg.hidden = false; return; }
      msg.hidden = true;
      navigator.geolocation.getCurrentPosition(
        (pos) => map.setView([pos.coords.latitude, pos.coords.longitude], 17),
        () => { msg.textContent = labels.geoError; msg.hidden = false; },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };
  });
}
