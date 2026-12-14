  initParticles(cv) {
    if (this._pt && this._pt.cv === cv) return;
    if (this._pt) this._pt.stop();
    const SRC = "/_blob/47748d1ede5551e1ee99c9fff102c010";
    const STEP = 8, PINK = "#F7A8BE", BG = "#15181D";
    const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const ctx = cv.getContext("2d");
    const P = { cv, raf: 0, parts: [], ptr: null, waves: [], last: 0, W: 0, H: 0, dead: false, ro: null };
    this._pt = P;
    const draw = () => {
      ctx.fillStyle = BG; ctx.fillRect(0, 0, P.W, P.H);
      ctx.fillStyle = PINK; ctx.beginPath();
      for (const p of P.parts) { ctx.moveTo(p.x + p.r, p.y); ctx.arc(p.x, p.y, p.r, 0, 6.2832); }
      ctx.fill();
    };
    const tick = (t) => {
      P.raf = 0;
      if (P.dead) return;
      const dt = Math.min(0.032, P.last ? (t - P.last) / 1000 : 0.016); P.last = t;
      const maxR = Math.hypot(P.W, P.H);
      for (const w of P.waves) w.r += 560 * dt;
      P.waves = P.waves.filter((w) => w.r < maxR);
      const R = 72, K = 55, C = 7.5;
      let moving = false;
      for (const p of P.parts) {
        let ax = (p.hx - p.x) * K, ay = (p.hy - p.y) * K;
        if (P.ptr) {
          const dx = p.x - P.ptr.x, dy = p.y - P.ptr.y, d = Math.hypot(dx, dy);
          if (d < R && d > 0.01) { const f = (1 - d / R); const s = f * f * 2600; ax += dx / d * s; ay += dy / d * s; }
        }
        for (const w of P.waves) {
          const dx = p.x - w.x, dy = p.y - w.y, d = Math.hypot(dx, dy), e = Math.abs(d - w.r);
          if (e < 40 && d > 0.01) { const s = (1 - e / 40) * (1 - w.r / maxR) * 4200; ax += dx / d * s; ay += dy / d * s; }
        }
        p.vx += (ax - C * p.vx) * dt; p.vy += (ay - C * p.vy) * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.4 || Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) > 0.15) moving = true;
      }
      draw();
      if (moving || P.ptr || P.waves.length) P.raf = requestAnimationFrame(tick);
      else { for (const p of P.parts) { p.x = p.hx; p.y = p.hy; p.vx = 0; p.vy = 0; } draw(); P.last = 0; }
    };
    const kick = () => { if (!P.raf && !P.dead && !reduce) P.raf = requestAnimationFrame(tick); };
    const pos = (e) => { const b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const onMove = (e) => { P.ptr = pos(e); kick(); };
    const onLeave = () => { P.ptr = null; kick(); };
    const onDown = (e) => { const q = pos(e); P.ptr = e.pointerType === "mouse" ? q : q; P.waves.push({ x: q.x, y: q.y, r: 0 }); kick(); };
    const onUp = (e) => { if (e.pointerType !== "mouse") { P.ptr = null; kick(); } };
    const build = () => {
      const W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H || !P.img) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      P.W = W; P.H = H;
      const cols = Math.ceil(W / STEP), rows = Math.ceil(H / STEP);
      const off = document.createElement("canvas"); off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true });
      const iw = P.img.naturalWidth, ih = P.img.naturalHeight;
      let sw = iw, sh = iw * rows / cols;
      if (sh > ih) { sh = ih; sw = ih * cols / rows; }
      const sx = (iw - sw) * 0.5, sy = (ih - sh) * 0.22;
      o.drawImage(P.img, sx, sy, sw, sh, 0, 0, cols, rows);
      const px = o.getImageData(0, 0, cols, rows).data;
      const ox = (W - cols * STEP) / 2, oy = (H - rows * STEP) / 2;
      const parts = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 4;
        const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
        const v = Math.min(1, Math.max(0, (lum - 0.38) / 0.42));
        const rad = STEP * 0.5 * 0.94 * Math.sqrt(v);
        if (rad < 0.7) continue;
        const hx = ox + (c + 0.5) * STEP, hy = oy + (r + 0.5) * STEP;
        parts.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, r: rad });
      }
      P.parts = parts; P.waves = [];
      draw();
      cv.style.opacity = "1";
    };
    P.stop = () => {
      P.dead = true; if (P.raf) cancelAnimationFrame(P.raf);
      cv.removeEventListener("pointermove", onMove); cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointerdown", onDown); cv.removeEventListener("pointerup", onUp); cv.removeEventListener("pointercancel", onUp);
      if (P.ro) P.ro.disconnect();
    };
    cv.addEventListener("pointermove", onMove); cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointerdown", onDown); cv.addEventListener("pointerup", onUp); cv.addEventListener("pointercancel", onUp);
    const img = new Image();
    img.onload = () => {
      if (P.dead) return;
      P.img = img;
      try { build(); } catch (err) { /* keeps the CSS halftone underneath */ }
      if (window.ResizeObserver) { let w0 = cv.clientWidth; P.ro = new ResizeObserver(() => { if (cv.clientWidth !== w0) { w0 = cv.clientWidth; try { build(); } catch (err) {} } }); P.ro.observe(cv); }
    };
    img.src = SRC;
  }
  componentWillUnmount() { if (this._pt) this._pt.stop(); }
