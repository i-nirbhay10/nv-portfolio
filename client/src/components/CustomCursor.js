import React, { useEffect, useRef } from "react";

/**
 * Fluid Studio Cursor (60fps HiDPI Canvas — zero React re-renders on mousemove):
 * - Smooth tapered silk-gradient ribbon trail (Alabaster -> Brass -> Signal Vermilion)
 * - Velocity-reactive glowing micro-particles & crisp click burst
 * - Subtle warm ambient spotlight following cursor motion
 * - Minimal rotated architectural diamond that morphs into expanding 4-corner brackets
 *   with magnetic pull on interactive elements (links, buttons, project cards)
 */
const CustomCursor = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarsePointer || reducedMotion || window.innerWidth <= 1024) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const TRAIL_LENGTH = 20;
    const trail = [];
    const particles = [];
    const ripples = [];

    const mouse = {
      x: width / 2,
      y: height / 2,
      vx: 0,
      vy: 0,
      active: false,
      down: false,
    };

    const head = {
      x: width / 2,
      y: height / 2,
      bracketSpread: 0, // 0 = minimal diamond, 1 = expanded architectural brackets
      rotation: 0,
    };

    let hoveredInteractive = null;
    let isTextInput = false;
    let lastX = mouse.x;
    let lastY = mouse.y;
    let rafId = null;

    const spawnParticle = (x, y, vx, vy, burst = false) => {
      if (particles.length > 48) return;
      const palette = [
        "255, 77, 45",   // Signal Vermilion
        "230, 184, 122", // Warm Brushed Brass
        "244, 241, 234", // Warm Alabaster
      ];
      const color = palette[Math.floor(Math.random() * palette.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.2 + Math.random() * 2.4 : 0.25 + Math.random() * 0.75;

      particles.push({
        x,
        y,
        vx: burst ? Math.cos(angle) * speed : vx * 0.14 + Math.cos(angle) * speed,
        vy: burst ? Math.sin(angle) * speed : vy * 0.14 + Math.sin(angle) * speed,
        size: burst ? 1.5 + Math.random() * 1.4 : 1.0 + Math.random() * 1.3,
        alpha: burst ? 0.85 : 0.55 + Math.random() * 0.25,
        decay: burst ? 0.026 + Math.random() * 0.015 : 0.022 + Math.random() * 0.018,
        color,
      });
    };

    const findInteractiveTarget = (el) => {
      if (!el || !(el instanceof Element)) return null;
      return el.closest(
        'a, button, [role="button"], .spotlight-card, .nav-link-custom, .nav-cta, .topic-pill, .filter-pill'
      );
    };

    const handleMouseMove = (e) => {
      const nx = e.clientX;
      const ny = e.clientY;
      mouse.vx = nx - lastX;
      mouse.vy = ny - lastY;
      lastX = nx;
      lastY = ny;
      mouse.x = nx;
      mouse.y = ny;

      if (!mouse.active) {
        mouse.active = true;
        head.x = nx;
        head.y = ny;
        trail.length = 0;
        for (let i = 0; i < TRAIL_LENGTH; i++) {
          trail.push({ x: nx, y: ny });
        }
      }

      const speed = Math.hypot(mouse.vx, mouse.vy);
      if (speed > 8 && Math.random() < Math.min(0.65, speed / 42)) {
        spawnParticle(nx, ny, mouse.vx, mouse.vy, false);
      }

      const target = e.target;
      isTextInput =
        target instanceof Element &&
        Boolean(target.closest("input, textarea, [contenteditable='true']"));
      hoveredInteractive = isTextInput ? null : findInteractiveTarget(target);
    };

    const handleMouseDown = (e) => {
      mouse.down = true;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 34,
        alpha: 0.55,
      });
      for (let i = 0; i < 7; i++) {
        spawnParticle(e.clientX, e.clientY, 0, 0, true);
      }
    };

    const handleMouseUp = () => {
      mouse.down = false;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      hoveredInteractive = null;
    };

    const drawBrackets = (cx, cy, halfW, halfH, arm, alpha, rotation) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.strokeStyle = `rgba(255, 77, 45, ${alpha})`;
      ctx.lineWidth = 1.4;
      ctx.lineCap = "square";

      const corners = [
        [-halfW, -halfH, 1, 1],
        [halfW, -halfH, -1, 1],
        [halfW, halfH, -1, -1],
        [-halfW, halfH, 1, -1],
      ];

      ctx.beginPath();
      for (const [x, y, sx, sy] of corners) {
        ctx.moveTo(x, y + sy * arm);
        ctx.lineTo(x, y);
        ctx.lineTo(x + sx * arm, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawDiamond = (cx, cy, size, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = `rgba(244, 241, 234, ${alpha * 0.72})`;
      ctx.fillStyle = `rgba(255, 77, 45, ${alpha * 0.9})`;
      ctx.lineWidth = 1.1;

      ctx.beginPath();
      ctx.rect(-size, -size, size * 2, size * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.rect(-1.8, -1.8, 3.6, 3.6);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        // Compute gentle magnetic target on compact interactive controls (buttons / links / pills)
        let targetX = mouse.x;
        let targetY = mouse.y;
        let magnetActive = false;

        if (hoveredInteractive) {
          const rect = hoveredInteractive.getBoundingClientRect();
          if (rect.width > 0 && rect.width <= 260 && rect.height <= 68) {
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            targetX = mouse.x + (centerX - mouse.x) * 0.22;
            targetY = mouse.y + (centerY - mouse.y) * 0.22;
            magnetActive = true;
          }
        }

        // Smooth spring-like interpolation for cursor head
        const followEase = mouse.down ? 0.36 : 0.24;
        head.x += (targetX - head.x) * followEase;
        head.y += (targetY - head.y) * followEase;

        const targetSpread = hoveredInteractive ? 1 : 0;
        head.bracketSpread += (targetSpread - head.bracketSpread) * 0.18;
        head.rotation += hoveredInteractive ? 0.015 : (0 - head.rotation) * 0.12;

        // Update fluid trail spine
        if (trail.length > 0) {
          trail[0].x = head.x;
          trail[0].y = head.y;
          for (let i = 1; i < trail.length; i++) {
            trail[i].x += (trail[i - 1].x - trail[i].x) * 0.42;
            trail[i].y += (trail[i - 1].y - trail[i].y) * 0.42;
          }
        }

        // 1. Ambient Soft Warm Studio Spotlight
        const spotRadius = hoveredInteractive ? 170 : 130;
        const spotGrad = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, spotRadius);
        spotGrad.addColorStop(
          0,
          hoveredInteractive ? "rgba(255, 77, 45, 0.085)" : "rgba(230, 184, 122, 0.045)"
        );
        spotGrad.addColorStop(0.55, "rgba(255, 77, 45, 0.018)");
        spotGrad.addColorStop(1, "rgba(255, 77, 45, 0)");
        ctx.fillStyle = spotGrad;
        ctx.beginPath();
        ctx.arc(head.x, head.y, spotRadius, 0, Math.PI * 2);
        ctx.fill();

        // 2. Fluid Tapered Gradient Silk Ribbon Trail
        if (trail.length > 2 && !isTextInput) {
          for (let i = 0; i < trail.length - 1; i++) {
            const p0 = trail[i];
            const p1 = trail[i + 1];
            const ratio = 1 - i / (trail.length - 1);
            const segDist = Math.hypot(p0.x - p1.x, p0.y - p1.y);
            if (segDist < 0.15) continue;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.lineCap = "round";
            ctx.lineWidth = Math.max(0.6, ratio * (hoveredInteractive ? 3.8 : 2.8));

            // Smooth editorial color transition along the ribbon: Alabaster -> Vermilion -> Brass
            const r = Math.round(230 + 25 * ratio);
            const g = Math.round(184 - 107 * (1 - Math.abs(ratio - 0.65)) + 45 * Math.pow(ratio, 3));
            const b = Math.round(122 - 77 * ratio + 90 * Math.pow(ratio, 4));
            ctx.strokeStyle = `rgba(${r}, ${Math.max(55, Math.min(241, g))}, ${Math.max(40, Math.min(234, b))}, ${ratio * 0.58})`;
            ctx.stroke();
          }
        }

        // 3. Minimal Architectural Head (Diamond -> Expanding Magnetic Corner Brackets)
        if (!isTextInput) {
          const s = head.bracketSpread;
          if (s < 0.92) {
            drawDiamond(head.x, head.y, 5.2 - s * 1.5, 1 - s * 0.65);
          }
          if (s > 0.05) {
            const boxSize = (magnetActive ? 17 : 15) * (0.7 + s * 0.3) * (mouse.down ? 0.85 : 1);
            const arm = 5.5 + s * 2.5;
            drawBrackets(head.x, head.y, boxSize, boxSize, arm, Math.min(0.95, s * 1.1), head.rotation);
          }
        }
      }

      // 4. Velocity-Reactive Ember Micro-Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.95;
        pt.vy *= 0.95;
        pt.alpha -= pt.decay;

        if (pt.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pt.color}, ${pt.alpha})`;
        ctx.shadowColor = `rgba(${pt.color}, ${pt.alpha * 0.7})`;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 5. Crisp Click Kinetic Pulse Rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += (rp.maxRadius - rp.radius) * 0.16;
        rp.alpha *= 0.88;

        if (rp.alpha <= 0.02) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(rp.x, rp.y);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = `rgba(255, 77, 45, ${rp.alpha})`;
        ctx.lineWidth = 1.1;
        const half = rp.radius * 0.72;
        ctx.strokeRect(-half, -half, half * 2, half * 2);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="custom-cursor-element no-print"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9998,
      }}
    />
  );
};

export default CustomCursor;
