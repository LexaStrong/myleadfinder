(() => {
  const SHEET_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_025250_100df7b8-31fd-4614-aa4a-c1b7d5b6b273.png&w=1600&q=85';
  const SRC = {
    LA: [0, 0.06, 0.47, 0.40],
    RA: [0.53, 0.06, 0.47, 0.40],
    LB: [0, 0.55, 0.47, 0.40],
    RB: [0.53, 0.55, 0.47, 0.40]
  };
  const LOOP = 20;
  const LEVELS = [0, 0.26, 0.52, 0.78, 1];
  const SHEET_ASPECT = (0.40 * 1520) / (0.47 * 2688);

  const hero = document.querySelector('.hero');
  const canvas = document.getElementById('dots');
  if (!hero || !canvas) return;
  const ctx = canvas.getContext('2d');

  const fA = document.createElement('canvas');
  const fB = document.createElement('canvas');
  const fACtx = fA.getContext('2d', { willReadFrequently: true });
  const fBCtx = fB.getContext('2d', { willReadFrequently: true });

  const tiles = {};
  let ready = false;

  let W = 0, H = 0, DPR = 1;
  let step = 7, rowStep = 14.35, cols = 0, rows = 0, R = 3.22;
  let seeds = new Float32Array(0);

  const fract = x => x - Math.floor(x);
  const hash = (a, b) => fract(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
  const clamp = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);
  const smooth = (a, b, x) => {
    const u = clamp((x - a) / (b - a), 0, 1);
    return u * u * (3 - 2 * u);
  };
  const mixAt = (t, on, off, dur) => smooth(on, on + dur, t) * (1 - smooth(off, off + dur, t));

  function sliceTiles(img) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    for (const key in SRC) {
      const [rx, ry, rw, rh] = SRC[key];
      const sx = rx * iw;
      const sy = ry * ih;
      const sw = rw * iw;
      const sh = rh * ih;
      const tw = 420;
      const th = Math.max(1, Math.round(tw * (sh / sw)));
      const c = document.createElement('canvas');
      c.width = tw;
      c.height = th;
      const tCtx = c.getContext('2d');
      tCtx.imageSmoothingEnabled = true;
      tCtx.imageSmoothingQuality = 'high';
      tCtx.drawImage(img, sx, sy, sw, sh, 0, 0, tw, th);
      tiles[key] = c;
    }
    ready = true;
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    W = Math.max(1, rect.width);
    H = Math.max(1, rect.height);
    DPR = Math.min(2, window.devicePixelRatio || 1);

    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);

    step = Math.max(5, W / 205);
    rowStep = step * 2.05;
    cols = Math.ceil(W / step);
    rows = Math.ceil(H / rowStep);
    R = step * 0.46;

    fA.width = cols;
    fA.height = rows;
    fB.width = cols;
    fB.height = rows;

    seeds = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      const rowBias = 0.45 * hash(j * 3.1, 7.7);
      for (let i = 0; i < cols; i++) {
        seeds[j * cols + i] = 0.55 * hash(i, j) + rowBias;
      }
    }
  }

  function drawHand(fCtx, tile, left, a, hw, hh, cy) {
    const ph = left ? 0 : Math.PI;
    const reach = (0.035 * Math.sin(a + ph) + 0.012 * Math.sin(2 * a + 1.3 + ph)) * W;
    const scale = 1 + 0.07 * Math.sin(a + 0.9 + ph);
    const rot = (left ? 1 : -1) * 0.045 * Math.sin(a + 2.1 + ph);
    const x = left ? reach - W * 0.045 : W - hw + W * 0.045 - reach;
    const pivotX = left ? 0 : W;

    fCtx.save();
    fCtx.scale(cols / W, rows / H);
    fCtx.translate(pivotX, cy);
    fCtx.rotate(rot);
    fCtx.scale(scale, scale);
    fCtx.translate(-pivotX, -cy);
    fCtx.drawImage(tile, x, cy - hh / 2, hw, hh);
    fCtx.restore();
  }

  function render(tSec) {
    if (!ready || !cols || !rows) return;
    const t = ((tSec % LOOP) + LOOP) % LOOP;
    const a = (2 * Math.PI * t) / LOOP;
    const portrait = H > W;
    const hw = W * (portrait ? 0.66 : 0.53);
    const hh = hw * SHEET_ASPECT;
    const cy = H * (portrait ? 0.66 : 0.54);

    fACtx.fillStyle = '#ffffff';
    fACtx.fillRect(0, 0, cols, rows);
    drawHand(fACtx, tiles.LA, true, a, hw, hh, cy);
    drawHand(fACtx, tiles.RA, false, a, hw, hh, cy);

    fBCtx.fillStyle = '#ffffff';
    fBCtx.fillRect(0, 0, cols, rows);
    drawHand(fBCtx, tiles.LB, true, a, hw, hh, cy);
    drawHand(fBCtx, tiles.RB, false, a, hw, hh, cy);

    const dataA = fACtx.getImageData(0, 0, cols, rows).data;
    const dataB = fBCtx.getImageData(0, 0, cols, rows).data;

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0d0d0d';

    const mL = mixAt(t, 6.2, 14.6, 1.6);
    const mR = mixAt(t, 2.4, 10.4, 1.6);
    const halfCols = cols / 2;
    const tick = Math.floor(t * 7);
    const qWidth = portrait ? 0.44 : 0.2;
    const qCenterY = portrait ? 0.33 : 0.385;

    const paths = [null, new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const radii = [0, R * 0.38, R * LEVELS[2], R * LEVELS[3], R * LEVELS[4]];

    for (let j = 0; j < rows; j++) {
      const y = (j + 0.5) * rowStep;
      const ey = (y / H - qCenterY) / 0.085;
      const shift = hash(j, tick) > 0.965 ? Math.round((hash(tick, j) - 0.5) * 8) : 0;
      const rowOffset = j * cols;

      for (let i = 0; i < cols; i++) {
        const seed = seeds[rowOffset + i];
        const m = i < halfCols ? mL : mR;
        const sampleI = clamp(i - shift, 0, cols - 1);
        const pixIdx = (rowOffset + sampleI) * 4;
        const lum = (seed < m ? dataB[pixIdx] : dataA[pixIdx]) / 255;

        let v = clamp((1 - lum - 0.16) / 0.42, 0, 1);
        if (v <= 0) continue;

        if (m > 0.001 && m < 0.999) {
          const dist = Math.abs(seed - m);
          if (dist < 0.12) {
            v *= dist / 0.12;
            if (hash(i + tick, j) <= 0.4) v *= 0.3;
          }
        }

        v *= 0.86 + 0.14 * Math.sin(t * 3.2 + seed * 40);

        const cx = Math.abs((i + 0.5) / cols - 0.5);
        v *= smooth(0.035, 0.11, cx);

        const ex = cx / qWidth;
        v *= smooth(0.85, 1.25, Math.hypot(ex, ey));

        let lvl = 0;
        for (let k = LEVELS.length - 1; k >= 1; k--) {
          if (v >= LEVELS[k] - 0.13) {
            lvl = k;
            break;
          }
        }
        if (lvl === 0) continue;

        const x = (i + 0.5) * step;
        const r = radii[lvl];
        const p = paths[lvl];
        p.moveTo(x + r, y);
        p.arc(x, y, r, 0, Math.PI * 2);
      }
    }

    for (let k = 1; k < paths.length; k++) {
      ctx.fill(paths[k]);
    }
  }

  window.__render = render;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    sliceTiles(img);
    render(0);
  };
  img.src = SHEET_URL;

  resize();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(hero);
  } else {
    window.addEventListener('resize', resize);
  }

  const t0 = performance.now();
  function frame(now) {
    if (ready) {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        render((now - t0) / 1000);
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
