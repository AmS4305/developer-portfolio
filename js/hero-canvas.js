/**
 * hero-canvas.js
 * Neural network particle animation with 4-phase cycle:
 *   FLOAT → ASSEMBLE → PULSE → DISPERSE → repeat
 *
 * Green colour palette for nodes/edges.
 */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // ── Respect reduced-motion preference ────────────────────────
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  // ── Config ────────────────────────────────────────────────────
  const NODE_COUNT      = 70;
  const CONNECTION_DIST = 130;   // float-phase edge distance
  const SPEED           = 0.4;
  const LERP_SPEED      = 0.022; // slower lerp → smoother assemble/disperse

  // Phase durations (ms)
  const DUR_FLOAT    = 4500;
  const DUR_ASSEMBLE = 4000;  // slower assembly
  const DUR_PULSE    = 3600;
  const DUR_DISPERSE = 3500;  // slower disperse

  // Neural-net layout  4→7→6→5→4→3→2→1
  const LAYERS = [4, 7, 6, 5, 4, 3, 2, 1];
  const TOTAL_NET_NODES = LAYERS.reduce((a, b) => a + b, 0); // 32

  // Green palette
  const C = {
    nodeFill:    'rgba( 74, 222, 128, 0.85)',  // #4ADE80 green-400
    nodeGlow:    'rgba( 74, 222, 128, 0.30)',
    edgeFloat:   'rgba( 34, 197,  94, ',       // green-500, alpha appended
    edgeNet:     'rgba( 74, 222, 128, ',       // green-400, alpha appended
    pulseEdge:   'rgba(187, 247, 208, ',       // green-200, alpha appended
    pulseNode:   'rgba(240, 253, 244, 0.95)',  // near-white green
  };

  // ── State ─────────────────────────────────────────────────────
  let W, H, nodes, raf;
  let phase = 'FLOAT';   // FLOAT | ASSEMBLE | PULSE | DISPERSE
  let phaseStart = performance.now();
  let pulseLayer = 0;
  let pulseLayerStart = 0;
  const PULSE_LAYER_DUR = DUR_PULSE / (LAYERS.length - 1);

  // ── Node factory ──────────────────────────────────────────────
  function makeNode(i) {
    const angle = Math.random() * Math.PI * 2;
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: Math.cos(angle) * SPEED * (0.4 + Math.random() * 0.6),
      vy: Math.sin(angle) * SPEED * (0.4 + Math.random() * 0.6),
      r:  1.8 + Math.random() * 1.4,
      pulse: Math.random() * Math.PI * 2,
      // net assignment (first TOTAL_NET_NODES nodes get a layer slot)
      layer: -1,
      layerIdx: -1,
      tx: 0, ty: 0,   // lerp target
      // home position for disperse phase
      hx: Math.random() * W,
      hy: Math.random() * H,
    };
  }

  // ── Assign net positions ──────────────────────────────────────
  function assignNetPositions() {
    const padX = W * 0.08;
    const padY = H * 0.12;
    const netW  = W - padX * 2;
    const netH  = H - padY * 2;
    const layerGap = netW / (LAYERS.length - 1);

    let ni = 0;
    LAYERS.forEach((count, li) => {
      const x = padX + li * layerGap;
      for (let j = 0; j < count; j++) {
        const y = padY + (j + 0.5) * (netH / count);
        nodes[ni].layer    = li;
        nodes[ni].layerIdx = j;
        nodes[ni].tx = x;
        nodes[ni].ty = y;
        ni++;
      }
    });
    // remaining nodes scatter off-screen edges (they float away)
    for (let i = ni; i < nodes.length; i++) {
      nodes[i].layer = -1;
      nodes[i].tx = nodes[i].hx;
      nodes[i].ty = nodes[i].hy;
    }
  }

  // ── Init ──────────────────────────────────────────────────────
  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function init() {
    resize();
    nodes = Array.from({ length: NODE_COUNT }, (_, i) => makeNode(i));
    assignNetPositions();
    phase = 'FLOAT';
    phaseStart = performance.now();
  }

  // ── Phase transitions ─────────────────────────────────────────
  function nextPhase(now) {
    if (phase === 'FLOAT' && now - phaseStart > DUR_FLOAT) {
      phase = 'ASSEMBLE';
      phaseStart = now;
      assignNetPositions();
    } else if (phase === 'ASSEMBLE' && now - phaseStart > DUR_ASSEMBLE) {
      phase = 'PULSE';
      phaseStart = now;
      pulseLayer = 0;
      pulseLayerStart = now;
    } else if (phase === 'PULSE' && now - phaseStart > DUR_PULSE) {
      phase = 'DISPERSE';
      phaseStart = now;
      // send net nodes back to their home scatter positions
      nodes.forEach(n => { n.tx = n.hx; n.ty = n.hy; });
    } else if (phase === 'DISPERSE' && now - phaseStart > DUR_DISPERSE) {
      // refresh home positions and resume floating
      nodes.forEach(n => {
        n.hx = n.x; n.hy = n.y;
        const angle = Math.random() * Math.PI * 2;
        n.vx = Math.cos(angle) * SPEED * (0.4 + Math.random() * 0.6);
        n.vy = Math.sin(angle) * SPEED * (0.4 + Math.random() * 0.6);
      });
      phase = 'FLOAT';
      phaseStart = now;
    }
  }

  // ── Draw ──────────────────────────────────────────────────────
  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    nextPhase(now);

    // ── Update node positions ───────────────────────────────────
    nodes.forEach(n => {
      n.pulse += 0.018;

      if (phase === 'FLOAT') {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0)  { n.x = 0;  n.vx *= -1; }
        if (n.x > W)  { n.x = W;  n.vx *= -1; }
        if (n.y < 0)  { n.y = 0;  n.vy *= -1; }
        if (n.y > H)  { n.y = H;  n.vy *= -1; }
      } else if (phase === 'ASSEMBLE' || phase === 'DISPERSE') {
        n.x += (n.tx - n.x) * LERP_SPEED;
        n.y += (n.ty - n.y) * LERP_SPEED;
      }
      // PULSE: nodes stay put (already lerped)
    });

    // ── Draw edges ──────────────────────────────────────────────
    if (phase === 'FLOAT' || phase === 'DISPERSE') {
      // proximity edges while floating / dispersing
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > CONNECTION_DIST) continue;
          const alpha = (1 - dist / CONNECTION_DIST) * 0.4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = C.edgeFloat + alpha + ')';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    } else if (phase === 'ASSEMBLE') {
      // draw net edges fading in as nodes approach targets
      drawNetEdges(0.35);
    } else if (phase === 'PULSE') {
      // advance pulse layer
      if (now - pulseLayerStart > PULSE_LAYER_DUR) {
        pulseLayer++;
        pulseLayerStart = now;
        if (pulseLayer >= LAYERS.length - 1) pulseLayer = LAYERS.length - 2;
      }
      drawNetEdges(0.2);
      drawPulseLayer(now);
    }

    // ── Draw nodes ──────────────────────────────────────────────
    nodes.forEach(n => {
      const isPulseNode = phase === 'PULSE' && n.layer !== -1 &&
                          (n.layer === pulseLayer || n.layer === pulseLayer + 1);
      const glowR = n.r + 2.5 + Math.sin(n.pulse) * 1.5;

      // glow halo
      const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR * 3);
      grad.addColorStop(0, isPulseNode ? 'rgba(187,247,208,0.5)' : C.nodeGlow);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(n.x, n.y, glowR * 3, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // core dot
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = isPulseNode ? C.pulseNode : C.nodeFill;
      ctx.fill();
    });

    raf = requestAnimationFrame(draw);
  }

  // ── Net edge helpers ──────────────────────────────────────────
  function drawNetEdges(baseAlpha) {
    // draw edges between adjacent layers
    for (let li = 0; li < LAYERS.length - 1; li++) {
      const layerA = nodes.filter(n => n.layer === li);
      const layerB = nodes.filter(n => n.layer === li + 1);
      layerA.forEach(a => {
        layerB.forEach(b => {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = C.edgeNet + baseAlpha + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        });
      });
    }
  }

  function drawPulseLayer(now) {
    const elapsed = now - pulseLayerStart;
    const t = Math.min(elapsed / PULSE_LAYER_DUR, 1); // 0→1 within layer duration

    // bright flash fades out over the layer duration
    const alpha = (1 - t) * 0.9;

    const layerA = nodes.filter(n => n.layer === pulseLayer);
    const layerB = nodes.filter(n => n.layer === pulseLayer + 1);

    layerA.forEach(a => {
      layerB.forEach(b => {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = C.pulseEdge + alpha + ')';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
    });
  }

  // ── Lifecycle ─────────────────────────────────────────────────
  init();
  raf = requestAnimationFrame(draw);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(raf);
      init();
      raf = requestAnimationFrame(draw);
    }, 150);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      phaseStart = performance.now(); // reset phase timer so it doesn't skip
      raf = requestAnimationFrame(draw);
    }
  });
})();
