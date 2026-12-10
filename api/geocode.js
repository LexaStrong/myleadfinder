const USER_AGENT = 'LeadFinder/1.0 (https://github.com/lead-finder)';

function ensureMinBBox(bbox, minSpan = 0.18) {
  let { south, north, west, east } = bbox;
  if (north - south < minSpan) {
    const mid = (south + north) / 2;
    south = mid - minSpan / 2;
    north = mid + minSpan / 2;
  }
  if (east - west < minSpan) {
    const mid = (west + east) / 2;
    west = mid - minSpan / 2;
    east = mid + minSpan / 2;
  }
  return { south, north, west, east, area: (north - south) * (east - west) };
}

function parsePhotonFeatures(features) {
  for (const f of features || []) {
    const ext = f.properties?.extent;
    if (Array.isArray(ext) && ext.length === 4) {
      // Photon extent order: [minLon, maxLat, maxLon, minLat]
      const [west, north, east, south] = ext.map(Number);
      if ([south, north, west, east].every(Number.isFinite)) {
        return ensureMinBBox({ south, north, west, east });
      }
    }
    const coords = f.geometry?.coordinates;
    if (Array.isArray(coords) && coords.length >= 2) {
      const [lon, lat] = coords.map(Number);
      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        return ensureMinBBox({ south: lat, north: lat, west: lon, east: lon }, 0.22);
      }
    }
  }
  return null;
}

async function geocodeNominatim(q) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`;
  const r = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, 'Accept': 'application/json' },
    signal: AbortSignal.timeout(4200)
  });
  if (!r.ok) throw new Error(`Nominatim ${r.status}`);
  const data = await r.json();
  if (!Array.isArray(data) || !data.length) return null;
  const candidates = data.filter(d => d.class === 'boundary' || d.class === 'place');
  const pool = candidates.length ? candidates : data;
  let best = null;
  let bestArea = -1;
  for (const d of pool) {
    const [south, north, west, east] = d.boundingbox.map(Number);
    const area = (north - south) * (east - west);
    if (area > bestArea) {
      bestArea = area;
      best = { south, north, west, east };
    }
  }
  return best ? ensureMinBBox(best) : null;
}

async function geocodePhoton(q) {
  const url = `https://photon.komoot.io/api?q=${encodeURIComponent(q)}&limit=5`;
  const r = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, 'Accept': 'application/json' },
    signal: AbortSignal.timeout(4200)
  });
  if (!r.ok) throw new Error(`Photon ${r.status}`);
  const data = await r.json();
  return parsePhotonFeatures(data.features);
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const q = String(req.query?.q || new URL(req.url || '/', 'http://localhost').searchParams.get('q') || '').trim();
  if (!q) {
    return res.status(400).json({ error: 'Missing query parameter q.' });
  }

  let bbox = null;
  const errors = [];

  try {
    bbox = await geocodeNominatim(q);
  } catch (err) {
    errors.push(err.message);
  }

  if (!bbox) {
    try {
      bbox = await geocodePhoton(q);
    } catch (err) {
      errors.push(err.message);
    }
  }

  if (bbox) {
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=3600');
    return res.status(200).json(bbox);
  }

  if (errors.length === 2) {
    return res.status(502).json({ error: 'Location lookup failed. Try again shortly.' });
  }
  return res.status(404).json({ error: `Couldn't find "${q}". Add a state or country.` });
};
