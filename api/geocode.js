const USER_AGENT = 'LeadFinder/1.0 (https://github.com/lead-finder)';

function parsePhotonFeatures(features) {
  for (const f of features || []) {
    const ext = f.properties?.extent;
    if (Array.isArray(ext) && ext.length === 4) {
      // Photon extent order: [minLon, maxLat, maxLon, minLat]
      const [west, north, east, south] = ext.map(Number);
      if ([south, north, west, east].every(Number.isFinite)) {
        return { south, north, west, east, area: (north - south) * (east - west) };
      }
    }
    const coords = f.geometry?.coordinates;
    if (Array.isArray(coords) && coords.length >= 2) {
      const [lon, lat] = coords.map(Number);
      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        return {
          south: lat - 0.08,
          north: lat + 0.08,
          west: lon - 0.08,
          east: lon + 0.08,
          area: 0.16 * 0.16
        };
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
  const match = data.find(d => d.class === 'boundary' || d.class === 'place') || data[0];
  const [south, north, west, east] = match.boundingbox.map(Number);
  return { south, north, west, east, area: (north - south) * (east - west) };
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
