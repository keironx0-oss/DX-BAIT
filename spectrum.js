/* DX-BAIT 3.0 — Panorama Spectrum Analyzer
 * Synthetic-only spectrum and waterfall renderer.
 * No receiver, RF, serial, USB, Bluetooth, GPS or network APIs.
 */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const plot = byId('spectrumPlot');
  const waterfall = byId('waterfallCanvas');
  if (!plot || !waterfall) return;

  const plotCtx = plot.getContext('2d');
  const waterCtx = waterfall.getContext('2d');
  const controls = {
    scale: byId('scale'), palette: byId('palette'), history: byId('history'),
    historyValue: byId('historyValue'), peakHold: byId('peakHold'),
    pause: byId('pauseWater'), clear: byId('clearWater'), resetPeak: byId('resetPeak')
  };
  const readouts = {
    center: byId('centerReadout'), peak: byId('peakLevel'),
    frequency: byId('peakFrequency'), span: byId('spanReadout'),
    rate: byId('sweepRate'), state: byId('waterfallState'), status: byId('analyzerStatus')
  };
  const spans = {wide: 25, medium: 12.5, narrow: 5};
  const palettes = {
    blue: [[2, 8, 18], [4, 45, 83], [12, 125, 184], [80, 210, 255], [225, 250, 255]],
    ice: [[2, 10, 20], [8, 55, 92], [35, 145, 180], [135, 225, 240], [245, 255, 255]],
    mono: [[0, 0, 0], [45, 55, 65], [105, 125, 140], [190, 205, 215], [255, 255, 255]],
    amber: [[12, 5, 0], [75, 30, 2], [165, 83, 8], [245, 165, 45], [255, 245, 190]]
  };
  const state = {paused: false, bins: 512, samples: [], peak: [], lastSweep: 0, timer: 0, width: 0, dpr: 1};
  const centerMHz = 145.500;

  function resizeCanvas(canvas, ctx, logicalHeight) {
    const width = Math.max(280, Math.floor(canvas.getBoundingClientRect().width || 900));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(logicalHeight * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return {width, height: logicalHeight, dpr};
  }

  function resize() {
    const size = resizeCanvas(plot, plotCtx, 260);
    state.width = size.width;
    state.dpr = size.dpr;
    resizeCanvas(waterfall, waterCtx, 210);
    drawPlot();
    clearWaterfall();
  }

  function gaussian(x, center, width) {
    const d = (x - center) / width;
    return Math.exp(-0.5 * d * d);
  }

  function sweep() {
    const t = performance.now() / 1000;
    const scale = spans[controls.scale.value] || spans.wide;
    const wobble = Math.sin(t * 0.42) * 0.018;
    const next = [];
    for (let i = 0; i < state.bins; i++) {
      const x = i / (state.bins - 1);
      let db = -111 + Math.random() * 4.8;
      db += gaussian(x, 0.19 + wobble, 0.014) * 53;
      db += gaussian(x, 0.48, 0.026) * 37;
      db += gaussian(x, 0.77 - wobble * 0.7, 0.009) * 61;
      db += gaussian(x, 0.88, 0.018) * 22;
      db = Math.max(-120, Math.min(-28, db));
      next.push(db);
    }
    state.samples = next;
    if (!state.peak.length || !controls.peakHold.checked) state.peak = next.slice();
    else state.peak = next.map((value, i) => Math.max(value, state.peak[i]));
    const maxDb = Math.max(...next);
    const peakIndex = next.indexOf(maxDb);
    const peakMHz = centerMHz - scale / 2 + (peakIndex / (next.length - 1)) * scale;
    readouts.center.textContent = centerMHz.toFixed(3) + ' MHz';
    readouts.peak.textContent = maxDb.toFixed(1) + ' dB';
    readouts.frequency.textContent = peakMHz.toFixed(3) + ' MHz';
    readouts.span.textContent = scale.toFixed(1) + ' MHz';
    readouts.rate.textContent = (1000 / intervalMs()).toFixed(1) + ' Hz';
    drawPlot();
    drawWaterfallRow(next);
    state.lastSweep = performance.now();
  }

  function yForDb(db, height) {
    return height - ((db + 120) / 100) * height;
  }

  function drawPlot() {
    const width = state.width;
    if (!width) return;
    const height = 260;
    plotCtx.clearRect(0, 0, width, height);
    plotCtx.fillStyle = '#030d18';
    plotCtx.fillRect(0, 0, width, height);
    plotCtx.lineWidth = 1;
    plotCtx.strokeStyle = 'rgba(91,153,196,.17)';
    plotCtx.fillStyle = '#5f87a9';
    plotCtx.font = '9px ui-monospace, monospace';
    for (let db = -120; db <= -20; db += 20) {
      const y = yForDb(db, height);
      plotCtx.beginPath(); plotCtx.moveTo(37, y); plotCtx.lineTo(width - 8, y); plotCtx.stroke();
      plotCtx.fillText(String(db), 3, y - 3);
    }
    for (let i = 0; i <= 10; i++) {
      const x = 38 + (width - 48) * i / 10;
      plotCtx.beginPath(); plotCtx.moveTo(x, 0); plotCtx.lineTo(x, height); plotCtx.stroke();
    }
    const left = 38, usable = width - 48;
    if (!state.samples.length) return;
    const points = state.samples.map((db, i) => ({x: left + usable * i / (state.bins - 1), y: yForDb(db, height)}));
    const gradient = plotCtx.createLinearGradient(0, 0, 0, height);
    const palette = controls.palette.value;
    const tint = palette === 'amber' ? '255,177,73' : palette === 'mono' ? '205,224,235' : palette === 'ice' ? '120,225,255' : '61,178,255';
    gradient.addColorStop(0, 'rgba(' + tint + ',.28)');
    gradient.addColorStop(1, 'rgba(' + tint + ',0)');
    plotCtx.beginPath(); plotCtx.moveTo(points[0].x, height);
    points.forEach(p => plotCtx.lineTo(p.x, p.y));
    plotCtx.lineTo(points[points.length - 1].x, height); plotCtx.closePath();
    plotCtx.fillStyle = gradient; plotCtx.fill();
    plotCtx.beginPath(); points.forEach((p, i) => i ? plotCtx.lineTo(p.x, p.y) : plotCtx.moveTo(p.x, p.y));
    plotCtx.strokeStyle = palette === 'amber' ? '#ffc36a' : palette === 'mono' ? '#d7edf8' : '#79ddff';
    plotCtx.lineWidth = 1.7; plotCtx.shadowColor = plotCtx.strokeStyle; plotCtx.shadowBlur = 8; plotCtx.stroke(); plotCtx.shadowBlur = 0;
    if (controls.peakHold.checked && state.peak.length) {
      plotCtx.beginPath();
      state.peak.forEach((db, i) => {
        const x = left + usable * i / (state.bins - 1), y = yForDb(db, height);
        if (i) plotCtx.lineTo(x, y); else plotCtx.moveTo(x, y);
      });
      plotCtx.strokeStyle = 'rgba(255,221,130,.72)'; plotCtx.lineWidth = 1; plotCtx.setLineDash([3, 4]); plotCtx.stroke(); plotCtx.setLineDash([]);
    }
  }

  function colorFor(value) {
    const stops = palettes[controls.palette.value] || palettes.blue;
    const normalized = Math.max(0, Math.min(1, (value + 120) / 90));
    const scaled = normalized * (stops.length - 1);
    const index = Math.min(stops.length - 2, Math.floor(scaled));
    const mix = scaled - index;
    return stops[index].map((channel, i) => Math.round(channel + (stops[index + 1][i] - channel) * mix));
  }

  function drawWaterfallRow(values) {
    if (!waterfall.width || state.paused) return;
    const width = waterfall.width;
    const height = waterfall.height;
    waterCtx.setTransform(1, 0, 0, 1, 0, 0);
    waterCtx.drawImage(waterfall, 0, 1, width, height - 1);
    const row = waterCtx.createImageData(width, 1);
    for (let x = 0; x < width; x++) {
      const bin = Math.min(values.length - 1, Math.floor(x / width * values.length));
      const rgb = colorFor(values[bin]);
      const offset = x * 4;
      row.data[offset] = rgb[0]; row.data[offset + 1] = rgb[1]; row.data[offset + 2] = rgb[2]; row.data[offset + 3] = 255;
    }
    waterCtx.putImageData(row, 0, 0);
  }

  function clearWaterfall() {
    waterCtx.setTransform(1, 0, 0, 1, 0, 0);
    waterCtx.clearRect(0, 0, waterfall.width, waterfall.height);
    waterCtx.fillStyle = '#020812';
    waterCtx.fillRect(0, 0, waterfall.width, waterfall.height);
  }

  function intervalMs() {
    const seconds = Number(controls.history.value) || 60;
    return Math.max(90, Math.round(seconds * 1000 / 210));
  }

  function restartTimer() {
    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(() => {
      if (!state.paused && !document.hidden && !byId('page-spectrum').classList.contains('hidden')) sweep();
    }, intervalMs());
    readouts.rate.textContent = (1000 / intervalMs()).toFixed(1) + ' Hz';
  }

  controls.pause.addEventListener('click', () => {
    state.paused = !state.paused;
    controls.pause.textContent = state.paused ? '▶ RESUME' : 'Ⅱ PAUSE';
    readouts.state.textContent = state.paused ? 'PAUSED · HISTORY FROZEN' : 'SCROLLING · SYNTHETIC HISTORY';
    readouts.status.textContent = state.paused ? 'PAUSED BY USER · SYNTHETIC DATA' : 'ENGINE RUNNING · SYNTHETIC DATA ONLY';
    if (!state.paused) sweep();
  });
  controls.clear.addEventListener('click', () => {
    clearWaterfall();
    readouts.status.textContent = 'WATERFALL CLEARED · NEW ROWS WILL ACCUMULATE';
  });
  controls.resetPeak.addEventListener('click', () => {
    state.peak = state.samples.slice();
    drawPlot();
    readouts.status.textContent = 'PEAK HOLD RESET';
  });
  controls.history.addEventListener('input', () => {
    controls.historyValue.textContent = controls.history.value + 's';
    restartTimer();
  });
  controls.scale.addEventListener('change', () => {
    readouts.span.textContent = (spans[controls.scale.value] || spans.wide).toFixed(1) + ' MHz';
    sweep();
  });
  controls.palette.addEventListener('change', () => { drawPlot(); readouts.status.textContent = 'DISPLAY PALETTE UPDATED'; });
  controls.peakHold.addEventListener('change', () => {
    if (!controls.peakHold.checked) state.peak = state.samples.slice();
    drawPlot();
  });
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(plot.parentElement);
  controls.historyValue.textContent = controls.history.value + 's';
  resize();
  sweep();
  restartTimer();
  readouts.status.textContent = 'ENGINE READY · SYNTHETIC DATA ONLY';
  window.addEventListener('pagehide', () => { if (state.timer) clearInterval(state.timer); }, {once: true});
})();
