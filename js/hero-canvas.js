/**
 * hero-canvas.js
 * Animated neural-network / particle graph on the hero canvas.
 * Nodes drift slowly; edges appear when nodes are within CONNECTION_DIST.
 * Purple accent palette to match the portfolio theme.
 */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  // ── Config ────────────────────────────────────────────────────
  const NODE_COUNT   = 55;
  const CONNECTION_DIST = 140;
  const NODE_RADIUS  = 2.2;
  const SPEED        = 0.35;

  const COLORS = {
    node:       'rgba(139, 92, 246, 0.75)',    // --color-light-purple  #8B5CF6
    nodeGlow:   'rgba(167, 139, 250, 0.35)',   // --color-electric-violet #A78BFA
    edge:       'rgba(109, 40, 217, ',         // --color-royal-purple #6D28D9 (alpha appended)
    pulse:      'rgba(139, 92, 246, 0.9)',
  };

  // ── State ─────────────────────────────────────────────────────
  let W, H, nodes, raf;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function makeNode() {
    const angle = Math.random() * Math.PI * 2;
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: Math.cos(angle) * SPEED * (0.4 + Math.random() * 0.6),
      vy: Math.sin(angle) * SPEED * (0.4 + Math.random() * 0.6),
      r:  NODE_RADIUS * (0.7 + Math.random() * 0.8),
      pulse: Math.random() * Math.PI * 2,   // phase offset for glow pulse
    };
  }

  function init() {
    resize();
    nodes = Array.from({ length: NODE_COUNT }, makeNode);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // ── Update positions ────────────────────────────────────────
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      n.pulse += 0.02;

      // Soft bounce off edges
      if (n.x < 0)  { n.x = 0;  n.vx *= -1; }
      if (n.x > W)  { n.x = W;  n.vx *= -1; }
      if (n.y < 0)  { n.y = 0;  n.vy *= -1; }
      if (n.y > H)  { n.y = H;  n.vy *= -1; }
    }

    // ── Draw edges ──────────────────────────────────────────────
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > CONNECTION_DIST) continue;

        const alpha = (1 - dist / CONNECTION_DIST) * 0.45;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = COLORS.edge + alpha + ')';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    // ── Draw nodes ──────────────────────────────────────────────
    for (const n of nodes) {
      const glowSize = n.r + 3 + Math.sin(n.pulse) * 2;

      // Outer glow
      const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowSize * 2.5);
      grad.addColorStop(0, COLORS.nodeGlow);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(n.x, n.y, glowSize * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Core dot
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.node;
      ctx.fill();
    }

    raf = requestAnimationFrame(draw);
  }

  // ── Lifecycle ─────────────────────────────────────────────────
  init();
  draw();

  // Resize handler — debounced
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(raf);
      init();
      draw();
    }, 150);
  });

  // Pause when tab is hidden to save CPU
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      draw();
    }
  });

  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cancelAnimationFrame(raf);
    canvas.style.display = 'none';
  }
})();
