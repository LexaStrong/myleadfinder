const USER_AGENT = 'LeadFinder/1.0 (https://github.com/lead-finder)';
const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.private.coffee/api/interpreter'
];

function extractXmlError(text) {
  const m = text.match(/<remark>([\s\S]*?)<\/remark>/i) ||
            text.match(/<error>([\s\S]*?)<\/error>/i) ||
            text.match(/<p>([\s\S]*?)<\/p>/i);
  if (!m) return '';
  return m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let query = '';
  if (typeof req.body === 'string') {
    const trimmed = req.body.trim();
    if (trimmed.startsWith('{')) {
      try { query = JSON.parse(trimmed).query || ''; } catch { query = ''; }
    } else {
      query = new URLSearchParams(trimmed).get('data') || '';
    }
  } else if (req.body && typeof req.body === 'object') {
    query = req.body.query || req.body.data || '';
  }

  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Missing Overpass query.' });
  }

  let lastStatus = 502;
  let lastMsg = 'OpenStreetMap query failed.';
  const deadline = Date.now() + 8200;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    const remaining = deadline - Date.now();
    if (remaining < 1200) break;
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': USER_AGENT
        },
        body: 'data=' + encodeURIComponent(query),
        signal: AbortSignal.timeout(Math.min(4500, remaining))
      });
      const text = await r.text();
      if (!r.ok) {
        lastStatus = r.status;
        const detail = extractXmlError(text);
        lastMsg = detail ? `OpenStreetMap error (${r.status}): ${detail}` : `OpenStreetMap query failed (${r.status}).`;
        continue;
      }

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        const detail = extractXmlError(text);
        lastStatus = 504;
        lastMsg = detail ? `OpenStreetMap server message: ${detail}` : 'OpenStreetMap returned XML instead of JSON.';
        continue;
      }

      if (data.remark && /timed out|memory|out of|rate|busy|slot/i.test(data.remark) && !(data.elements && data.elements.length)) {
        lastStatus = 504;
        lastMsg = `OpenStreetMap overloaded: ${data.remark}`;
        continue;
      }

      return res.status(200).json({ elements: data.elements || [] });
    } catch (err) {
      lastStatus = err.name === 'TimeoutError' || err.name === 'AbortError' ? 504 : 502;
      lastMsg = err.message || 'OpenStreetMap proxy timeout.';
    }
  }

  return res.status(lastStatus).json({ error: lastMsg });
};
