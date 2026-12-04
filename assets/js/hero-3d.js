/**
 * ============================================================================
 * VIBEVAULT — Zero-Dependency Interactive 3D Hero Engine + Contact Pass
 * File: assets/js/hero-3d.js
 * Works on 100% of browsers & devices (no external CDN, no WebGL context limit)
 * ============================================================================
 */

function initHero3D() {
  const canvas = document.getElementById("hero-canvas");
  const heroSection = document.getElementById("top");
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    const rect = heroSection.getBoundingClientRect();
    width = Math.max(rect.width, 300);
    height = Math.max(rect.height, 420);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  // Build 3D Torus-Knot vertices (p=2, q=3) with volumetric twin strands
  const knotSteps = 150;
  const strandA = [];
  const strandB = [];
  for (let i = 0; i < knotSteps; i++) {
    const u = (i / knotSteps) * Math.PI * 2;
    const r = Math.cos(3 * u) + 2.05;
    const x = r * Math.cos(2 * u);
    const y = r * Math.sin(2 * u);
    const z = -Math.sin(3 * u) * 1.15;
    strandA.push({ x, y, z });

    const r2 = Math.cos(3 * u + 0.35) + 1.85;
    strandB.push({
      x: r2 * Math.cos(2 * u + 0.12),
      y: r2 * Math.sin(2 * u + 0.12),
      z: -Math.sin(3 * u + 0.35) * 1.15
    });
  }

  // Build Dual Tilted 3D Orbital Rings
  function buildRing(radius, count, tiltX, tiltY) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const rx = Math.cos(a) * radius;
      const ry = Math.sin(a) * radius;
      // Pre-tilt ring in 3D space
      const y1 = ry * Math.cos(tiltX);
      const z1 = ry * Math.sin(tiltX);
      const x2 = rx * Math.cos(tiltY) + z1 * Math.sin(tiltY);
      const z2 = -rx * Math.sin(tiltY) + z1 * Math.cos(tiltY);
      pts.push({ x: x2, y: y1, z: z2 });
    }
    return pts;
  }

  const ringMint = buildRing(3.9, 80, 1.05, 0.35);
  const ringAmber = buildRing(4.55, 80, -0.85, -0.55);

  // Ambient 3D Particle Field
  const particles = Array.from({ length: 110 }, (_, idx) => {
    const angle = Math.random() * Math.PI * 2;
    const dist = 2.6 + Math.random() * 4.4;
    return {
      x: Math.cos(angle) * dist,
      y: (Math.random() - 0.5) * 6.5,
      z: Math.sin(angle) * dist,
      size: 1.1 + Math.random() * 1.9,
      color: idx % 3 === 0 ? "#2DD4BF" : idx % 3 === 1 ? "#818CF8" : "#F59E0B"
    };
  });

  // Pointer & Scroll physics
  const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };
  let scrollBoost = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  let lastScroll = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const delta = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      scrollBoost = Math.min(scrollBoost + delta * 0.002, 0.14);
    },
    { passive: true }
  );

  // 3D rotation + perspective projection helper
  function project(pt, rotX, rotY, cx, cy, scale) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = pt.x * cosY - pt.z * sinY;
    const z1 = pt.x * sinY + pt.z * cosY;

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const y2 = pt.y * cosX - z1 * sinX;
    const z2 = pt.y * sinX + z1 * cosX;

    const fov = 11.5;
    const depth = fov / (fov + z2 + 5.5);
    return {
      x: cx + x1 * scale * depth,
      y: cy + y2 * scale * depth,
      z: z2,
      depth
    };
  }

  let angleY = 0;
  let angleX = 0.35;
  let isHeroVisible = true;
  let rafId = null;

  const observer = new IntersectionObserver(
    (entries) => {
      isHeroVisible = entries[0]?.isIntersecting ?? true;
      if (isHeroVisible && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    },
    { threshold: 0.02 }
  );
  observer.observe(heroSection);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isHeroVisible && !rafId) {
      rafId = requestAnimationFrame(render);
    }
  });

  function render(now) {
    if (!isHeroVisible || document.hidden) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(render);

    const t = now * 0.001;
    pointer.cx += (pointer.tx - pointer.cx) * 0.05;
    pointer.cy += (pointer.ty - pointer.cy) * 0.05;
    scrollBoost *= 0.94;

    angleY += 0.0075 + scrollBoost;
    angleX = 0.32 + Math.sin(t * 0.6) * 0.18 + pointer.cy * 0.45;
    const rotY = angleY + pointer.cx * 0.55;

    ctx.clearRect(0, 0, width, height);

    const isDesktop = width >= 920;
    // Place sculpture prominently on the right on desktop, softly centered on mobile
    const cx = isDesktop ? width * 0.74 : width * 0.52;
    const cy = (isDesktop ? height * 0.5 : height * 0.46) + Math.sin(t * 1.4) * 8;
    const scale = isDesktop ? Math.min(width * 0.068, 86) : Math.min(width * 0.12, 54);
    const masterAlpha = isDesktop ? 1 : 0.48;

    ctx.save();
    ctx.globalAlpha = masterAlpha;

    // 1. Soft core aura behind sculpture
    const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 4.4);
    aura.addColorStop(0, "rgba(99, 102, 241, 0.28)");
    aura.addColorStop(0.5, "rgba(45, 212, 191, 0.11)");
    aura.addColorStop(1, "rgba(9, 9, 11, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, scale * 4.4, 0, Math.PI * 2);
    ctx.fill();

    // 2. Ambient 3D particle halo
    particles.forEach((p) => {
      const proj = project(p, angleX * 0.5, rotY * 0.35, cx, cy, scale);
      ctx.globalAlpha = masterAlpha * Math.max(0.18, Math.min(0.9, proj.depth * 0.9));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, p.size * proj.depth, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Dual glowing 3D orbital rings + traveling energy orbs
    function drawRing(pts, strokeColor, orbColor, speedMult) {
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const proj = project(p, angleX * 0.75, rotY * speedMult, cx, cy, scale);
        if (idx === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      });
      ctx.closePath();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Traveling orb along the ring
      const orbIdx = Math.floor((t * 18 * Math.abs(speedMult)) % pts.length);
      const orbProj = project(pts[orbIdx], angleX * 0.75, rotY * speedMult, cx, cy, scale);
      ctx.fillStyle = orbColor;
      ctx.shadowColor = orbColor;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(orbProj.x, orbProj.y, 4.2 * orbProj.depth, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    ctx.globalAlpha = masterAlpha * 0.72;
    drawRing(ringMint, "rgba(45, 212, 191, 0.45)", "#2DD4BF", 1.15);
    drawRing(ringAmber, "rgba(245, 158, 11, 0.34)", "#F59E0B", -0.85);

    // 4. Sculptural 3D Torus-Knot Core (ribbon cross-bars + glowing outer/inner strands)
    const projA = strandA.map((p) => project(p, angleX, rotY, cx, cy, scale));
    const projB = strandB.map((p) => project(p, angleX, rotY, cx, cy, scale));

    // Cross-struts for wireframe 3D depth
    ctx.strokeStyle = "rgba(99, 102, 241, 0.32)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < knotSteps; i += 2) {
      ctx.moveTo(projA[i].x, projA[i].y);
      ctx.lineTo(projB[i].x, projB[i].y);
    }
    ctx.stroke();

    // Primary Electric Indigo strand
    ctx.beginPath();
    projA.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = "#818CF8";
    ctx.shadowColor = "#6366F1";
    ctx.shadowBlur = 14;
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // Secondary Cyber Mint strand
    ctx.beginPath();
    projB.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = "#2DD4BF";
    ctx.shadowColor = "#2DD4BF";
    ctx.shadowBlur = 10;
    ctx.lineWidth = 1.35;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Bright vertex highlights on the front-facing curve
    for (let i = 0; i < knotSteps; i += 6) {
      const p = projA[i];
      if (p.z < 0.8) {
        ctx.fillStyle = "#E0E7FF";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2 * p.depth, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  rafId = requestAnimationFrame(render);
}

/* ============================================================================
   Smooth Scroll Reveal & Spam-Protected 3D Contact Pass
   ============================================================================ */
function initScrollReveal() {
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
    el.classList.add("is-visible");
  });
}

function getProtectedEmail() {
  const user = String.fromCharCode(111, 102, 102, 105, 99, 101, 46, 108, 108, 116, 100);
  const domain = String.fromCharCode(103, 109, 97, 105, 108, 46, 99, 111, 109);
  return `${user}@${domain}`;
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(helper);
  return ok;
}

function initContactPass() {
  const passEl = document.getElementById("contact-pass");
  const emailDisplay = document.getElementById("contact-email-display");
  const mailtoBtn = document.getElementById("contact-mailto-btn");
  const copyBtn = document.getElementById("contact-copy-btn");

  if (!passEl || !emailDisplay || !mailtoBtn || !copyBtn) return;

  const email = getProtectedEmail();
  emailDisplay.textContent = email;
  mailtoBtn.setAttribute("href", `mailto:${email}?subject=${encodeURIComponent("Hello VibeVault")}`);

  passEl.addEventListener("pointermove", (e) => {
    const rect = passEl.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    passEl.style.setProperty("--mx", `${xPct.toFixed(1)}%`);
    passEl.style.setProperty("--my", `${yPct.toFixed(1)}%`);
  });

  passEl.addEventListener("pointerleave", () => {
    passEl.style.setProperty("--mx", "50%");
    passEl.style.setProperty("--my", "50%");
  });

  let copyTimer = null;
  copyBtn.addEventListener("click", async () => {
    const copied = await copyTextSafe(email);
    if (!copied) return;

    if (!copyBtn.dataset.originalLabel) {
      copyBtn.dataset.originalLabel = copyBtn.textContent.trim();
    }
    copyBtn.textContent = copyBtn.dataset.copiedLabel || "Copied ✓";
    copyBtn.classList.add("is-copied");
    passEl.classList.add("is-copied");

    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.textContent = copyBtn.dataset.originalLabel || "Copy Address";
      delete copyBtn.dataset.originalLabel;
      copyBtn.classList.remove("is-copied");
      passEl.classList.remove("is-copied");
    }, 2200);
  });

  window.addEventListener("vibevault:langchange", () => {
    delete copyBtn.dataset.originalLabel;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHero3D();
  initScrollReveal();
  initContactPass();
});
