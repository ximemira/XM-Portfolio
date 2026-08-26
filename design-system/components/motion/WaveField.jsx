import React, { useEffect, useRef } from 'react';

/**
 * Animated canvas background: dense, twisted dune-like contour lines with slow ambient
 * drift ("hair underwater") and spring-damped attraction toward the cursor.
 */
export function WaveField({ strandCount = 40, cols = 60, style }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999 };
    let raf = null;
    let t = 0;
    let w = 0, h = 0, dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      w = rect.width; h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    const COLS = cols;
    const springX = Array.from({ length: strandCount }, () => new Float32Array(COLS));
    const springY = Array.from({ length: strandCount }, () => new Float32Array(COLS));
    const velX = Array.from({ length: strandCount }, () => new Float32Array(COLS));
    const velY = Array.from({ length: strandCount }, () => new Float32Array(COLS));

    const duneShape = (x) => (
      Math.sin(x * Math.PI * 1.7 + t * 0.05) * 0.5 +
      Math.sin(x * Math.PI * 0.8 - t * 0.035) * 0.35
    );
    const fold = (u, v) => duneShape(u - v * 0.85);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const hasCursor = mouse.x > -1000;
      const sigma = Math.max(160, Math.min(w, h) * 0.4);
      const maxPull = Math.min(w, h) * 0.16;
      const springK = 0.008;
      const damping = 0.945;
      const drift = Math.sin(t * 0.05) * 16;

      for (let i = 0; i < strandCount; i++) {
        const v = i / (strandCount - 1 || 1);
        let prevX = 0, prevY = 0, prevDepth = 0;
        for (let j = 0; j < COLS; j++) {
          const u = j / (COLS - 1);
          const depth = fold(u, v);
          const baseX = u * w + drift * u;
          const baseY = v * h + depth * h * 0.32;
          const freedom = 0.25 + 0.75 * u;

          let tx = 0, ty = 0;
          if (hasCursor) {
            const dx = mouse.x - baseX, dy = mouse.y - baseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const falloff = Math.exp(-(dist * dist) / (2 * sigma * sigma));
            const mag = Math.min(1, falloff) * maxPull * freedom;
            const len = dist || 1;
            tx = (dx / len) * mag;
            ty = (dy / len) * mag;
          }

          velX[i][j] += (tx - springX[i][j]) * springK;
          velY[i][j] += (ty - springY[i][j]) * springK;
          velX[i][j] *= damping;
          velY[i][j] *= damping;
          springX[i][j] += velX[i][j];
          springY[i][j] += velY[i][j];

          const x = baseX + springX[i][j];
          const y = baseY + springY[i][j];
          const localDepth = depth + Math.min(1, Math.abs(velX[i][j] + velY[i][j]) * 0.15);

          if (j > 0) {
            const dNorm = (prevDepth + localDepth) / 2 * 0.5 + 0.5;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255,255,255,' + (0.05 + dNorm * 0.18).toFixed(3) + ')';
            ctx.lineWidth = 0.6 + dNorm * 1.1;
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          prevX = x; prevY = y; prevDepth = localDepth;
        }
      }
    };

    const loop = () => { t += 0.016; draw(); raf = requestAnimationFrame(loop); };
    if (reduced) draw(); else raf = requestAnimationFrame(loop);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [strandCount, cols]);

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', ...style }} />;
}
