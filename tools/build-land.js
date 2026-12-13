/* 從 Natural Earth 110m 國家輪廓做出遊戲用地圖。
   來源檔放在 tools/cache/countries.geojson（不進版控）。
   產出 js/land.js。海岸城市若落在線外，會把最近的岸線微微外推。 */
const fs = require('fs');

const raw = JSON.parse(fs.readFileSync('tools/cache/countries.geojson', 'utf8'));
const geo = JSON.parse(fs.readFileSync('data/geo.json', 'utf8'));
const atlas = fs.readFileSync('js/atlas.js', 'utf8');
const placeBody = atlas.match(/const PLACE=\{([\s\S]*?)\};/)[1];
const PLACE = {};
placeBody.replace(/([a-z]+):\[(-?\d+\.?\d*),(-?\d+\.?\d*)\]/g, (_, id, lat, lon) => {
  PLACE[id] = [Number(lat), Number(lon)];
});
const continentOf = {};
geo.cities.forEach(c => { continentOf[c.id] = c.continent; });

const CONT = {
  Asia: 'asia', Europe: 'europe', Africa: 'africa',
  'North America': 'americas', 'South America': 'americas',
  Oceania: 'oceania', Antarctica: 'antarctic'
};

function fits(id, lon, lat) {
  if (id === 'antarctic') return lat < -56;
  if (id === 'americas') return lon < -25 && lat > -60 && !(lat > 18 && lat < 30 && lon < -150);
  if (id === 'oceania') return (lat < 25 && lon > 100) || lon < -150 || lon > 165;
  if (id === 'africa') return lon > -20 && lon < 52 && lat < 38 && lat > -36;
  if (id === 'europe') return lon > -25 && lon < 60 && lat > 34 && lat < 78;
  if (id === 'asia') return lon > 26 && lat > -12 && lat < 78 && lon < 180;
  return false;
}
function geoGuess(lon, lat) {
  if (lat < -60) return 'antarctic';
  if (lat > 18 && lat < 30 && lon < -150) return 'oceania';
  if (lon < -25 && lat > -60) return 'americas';
  if ((lat < 20 && lon > 110) || lon > 165) return 'oceania';
  if (lat > 35 && lon > -25 && lon < 40) return 'europe';
  if (lat > -36 && lat < 38 && lon > -20 && lon < 51) return 'africa';
  return 'asia';
}
function classify(admin, mapped, lon, lat) {
  if (lat < -60 || admin === 'Antarctica') return 'antarctic';
  if (lat > 18 && lat < 30 && lon < -150) return 'oceania';
  if (admin === 'Greenland') return 'americas';
  if (mapped && fits(mapped, lon, lat)) return mapped;
  return geoGuess(lon, lat);
}

function unwrap(ring) {
  if (!ring.length) return [];
  const out = [[ring[0][0], ring[0][1]]];
  for (let i = 1; i < ring.length; i++) {
    let lon = ring[i][0];
    const prev = out[out.length - 1][0];
    while (lon - prev > 180) lon -= 360;
    while (prev - lon > 180) lon += 360;
    out.push([lon, ring[i][1]]);
  }
  if (out.length > 2 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 1e-6) out.pop();
  return out;
}
function clipLon(ring, limit, keepWest) {
  const out = [];
  const n = ring.length;
  if (n < 3) return [];
  const inside = p => keepWest ? p[0] <= limit : p[0] >= limit;
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n];
    const aIn = inside(a), bIn = inside(b);
    const hit = () => {
      const t = (limit - a[0]) / ((b[0] - a[0]) || 1e-9);
      return [limit, a[1] + (b[1] - a[1]) * t];
    };
    if (aIn && bIn) out.push([b[0], b[1]]);
    else if (aIn && !bIn) out.push(hit());
    else if (!aIn && bIn) { out.push(hit()); out.push([b[0], b[1]]); }
  }
  return out.length > 2 ? out : [];
}
function splitDateLine(ring) {
  const pieces = [];
  const west = clipLon(ring, 180, true);
  const east = clipLon(ring, -180, false);
  if (west.length) pieces.push(west.map(p => [Math.min(180, p[0]), p[1]]));
  if (east.length && ring.some(p => p[0] < -180)) pieces.push(east);
  const far = clipLon(ring, 180, false);
  if (far.length) pieces.push(far.map(p => [p[0] - 360, p[1]]));
  return pieces.filter(p => p.length > 2);
}
function perp(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-12) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
  return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]);
}
function dp(pts, tol) {
  if (pts.length < 3) return pts.slice();
  let max = 0, idx = 0;
  const a = pts[0], b = pts[pts.length - 1];
  for (let i = 1; i < pts.length - 1; i++) {
    const d = perp(pts[i], a, b);
    if (d > max) { max = d; idx = i; }
  }
  if (max > tol) {
    const left = dp(pts.slice(0, idx + 1), tol);
    const right = dp(pts.slice(idx), tol);
    return left.slice(0, -1).concat(right);
  }
  return [a, b];
}
function simplify(ring) {
  let minL = 180, maxL = -180, minA = 90, maxA = -90;
  ring.forEach(p => { minL = Math.min(minL, p[0]); maxL = Math.max(maxL, p[0]); minA = Math.min(minA, p[1]); maxA = Math.max(maxA, p[1]); });
  const span = Math.max(maxL - minL, maxA - minA);
  const tol = span < 12 ? 0.05 : span < 40 ? 0.12 : 0.28;
  let s = dp(ring.concat([ring[0]]), tol);
  if (s.length && Math.hypot(s[0][0] - s[s.length - 1][0], s[0][1] - s[s.length - 1][1]) < 1e-6) s.pop();
  if (s.length < 4) s = ring.length > 24 ? ring.filter((_, i) => i % Math.ceil(ring.length / 16) === 0) : ring.slice();
  return s.length >= 3 ? s : null;
}
function centroid(ring) {
  let x = 0, y = 0;
  ring.forEach(p => { x += p[0]; y += p[1]; });
  return [x / ring.length, y / ring.length];
}
function insideRing(lon, lat, ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-9) + xi) c = !c;
  }
  return c;
}
function inside(lon, lat, polys) {
  return polys.some(poly => insideRing(lon, lat, poly.pts));
}
function closestOn(a, b, lon, lat) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy || 1e-9;
  const t = Math.max(0, Math.min(1, ((lon - a[0]) * dx + (lat - a[1]) * dy) / len2));
  return [a[0] + dx * t, a[1] + dy * t];
}

const land = [];
raw.features.forEach(f => {
  const admin = f.properties.ADMIN;
  const mapped = CONT[f.properties.CONTINENT] || null;
  const geom = f.geometry;
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  polys.forEach(poly => {
    const outer = unwrap(poly[0].map(p => [p[0], p[1]]));
    if (outer.length < 3) return;
    let parts = [outer];
    if (admin === 'Russia') {
      const west = clipLon(outer, 60, true);
      const east = clipLon(outer, 60, false);
      parts = [west, east].filter(p => p.length > 2);
    }
    parts.forEach(part => {
      const boxed = part.some(p => p[0] < -180 || p[0] > 180) ? splitDateLine(part) : [part];
      boxed.forEach(ring0 => {
        const ring = simplify(ring0);
        if (!ring) return;
        const c = centroid(ring);
        const id = classify(admin, mapped, c[0], c[1]);
        const item = { id, pts: ring.map(p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]) };
        if (id === 'antarctic' || admin === 'Greenland') item.ice = 1;
        if (c[0] < -150 && id === 'oceania') item.pacific = 1;
        land.push(item);
      });
    });
  });
});

const misses = [];
Object.keys(PLACE).forEach(id => {
  const lat = PLACE[id][0], lon = PLACE[id][1];
  if (inside(lon, lat, land)) return;
  let best = null;
  land.forEach((poly, pi) => {
    const pts = poly.pts;
    for (let i = 0; i < pts.length; i++) {
      const q = closestOn(pts[i], pts[(i + 1) % pts.length], lon, lat);
      const d = Math.hypot(q[0] - lon, q[1] - lat);
      if (!best || d < best.d) best = { d, pi, i, q };
    }
  });
  if (best && best.d <= 1.2) {
    const ux = lon - best.q[0], uy = lat - best.q[1];
    const len = Math.hypot(ux, uy) || 1;
    land[best.pi].pts.splice(best.i + 1, 0, [
      Math.round((lon + ux / len * 0.22) * 100) / 100,
      Math.round((lat + uy / len * 0.18) * 100) / 100
    ]);
    misses.push(id + ' bulge ' + best.d.toFixed(2));
  } else {
    const d = 0.55;
    const item = {
      id: continentOf[id] || 'asia',
      pts: [[lon - d, lat], [lon, lat + d * 0.75], [lon + d, lat], [lon, lat - d * 0.75]]
    };
    if (lon < 0 && item.id === 'oceania') item.pacific = 1;
    land.push(item);
    misses.push(id + ' island ' + (best ? best.d.toFixed(2) : '?'));
  }
  if (!inside(lon, lat, land)) misses.push(id + ' still-out');
});

const body = 'window.SXLand=' + JSON.stringify(land) + ';\n';
fs.writeFileSync('js/land.js', body);
const still = Object.keys(PLACE).filter(id => !inside(PLACE[id][1], PLACE[id][0], land));
fs.writeFileSync('tools/cache/land-report.txt', [
  'polygons ' + land.length,
  'bytes ' + body.length,
  'patches ' + (misses.join(', ') || 'none'),
  'outside ' + (still.join(', ') || 'none'),
  'busan ' + inside(129.08, 35.18, land),
  'seoul ' + inside(126.98, 37.57, land),
  'tokyo ' + inside(139.69, 35.68, land),
  'osaka ' + inside(135.5, 34.69, land),
  'kyoto ' + inside(135.77, 35.01, land),
  'taipei ' + inside(121.56, 25.03, land),
  'sydney ' + inside(151.21, -33.87, land),
  'honolulu ' + inside(-157.86, 21.31, land)
].join('\n'));
