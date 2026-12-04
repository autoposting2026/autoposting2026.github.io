/**
 * ============================================================================
 * VIBEVAULT — Upgraded Kinetic 3D Hero Core + Scroll Reveal + Contact Pass
 * File: assets/js/hero-3d.js
 * ============================================================================
 */

const THREE_CDN =
  "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

/* ============================================================================
   PART A: Kinetic 3D Sculpture (TorusKnot Core + Dual Orbital Rings + Vortex)
   ============================================================================ */
async function initHero3D() {
  const canvas = document.getElementById("hero-canvas");
  const heroSection = document.getElementById("top");
  if (!canvas || !heroSection) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch (err) {
    console.warn("VibeVault 3D: Three.js failed to load.", err);
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch {
    return;
  }

  const isMobile = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
  renderer.setSize(heroSection.clientWidth, heroSection.clientHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    50,
    heroSection.clientWidth / Math.max(heroSection.clientHeight, 1),
    0.1,
    100
  );
  camera.position.z = isMobile ? 14.5 : 12.5;

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  // Focal Kinetic Sculpture Group (sits beside copy on desktop, softly centered on mobile)
  const coreGroup = new THREE.Group();
  coreGroup.position.set(isMobile ? 0 : 4.2, isMobile ? 0.6 : 0.15, -0.5);
  worldGroup.add(coreGroup);

  // 1. Sculptural Wireframe TorusKnot (Electric Indigo)
  const knotGeo = new THREE.TorusKnotGeometry(
    isMobile ? 1.65 : 2.15,
    isMobile ? 0.42 : 0.54,
    isMobile ? 84 : 128,
    16,
    2,
    3
  );
  const knotWireMat = new THREE.MeshBasicMaterial({
    color: 0x6366f1,
    wireframe: true,
    transparent: true,
    opacity: isMobile ? 0.28 : 0.42
  });
  const knotMesh = new THREE.Mesh(knotGeo, knotWireMat);
  coreGroup.add(knotMesh);

  // 2. Inner Glowing Particle Shell tracing the TorusKnot vertices (Cyber Mint)
  const knotPointsMat = new THREE.PointsMaterial({
    color: 0x2dd4bf,
    size: isMobile ? 0.055 : 0.06,
    transparent: true,
    opacity: 0.72
  });
  const knotPoints = new THREE.Points(knotGeo, knotPointsMat);
  knotPoints.scale.setScalar(1.03);
  coreGroup.add(knotPoints);

  // 3. Dual Tilted Orbital Gyro Rings
  const ringGeo1 = new THREE.TorusGeometry(isMobile ? 2.85 : 3.55, 0.022, 12, 90);
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.45
  });
  const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
  ring1.rotation.x = Math.PI / 2.6;
  coreGroup.add(ring1);

  const ringGeo2 = new THREE.TorusGeometry(isMobile ? 3.25 : 4.05, 0.018, 12, 90);
  const ringMat2 = new THREE.MeshBasicMaterial({
    color: 0xf59e0b, // Warm Amber accent linking books & software
    transparent: true,
    opacity: 0.28
  });
  const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
  ring2.rotation.y = Math.PI / 3;
  ring2.rotation.x = -Math.PI / 4;
  coreGroup.add(ring2);

  // 4. Ambient 3D Particle Vortex Field
  const starCount = isMobile ? 120 : 240;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const cIndigo = new THREE.Color(0x818cf8);
  const cMint = new THREE.Color(0x2dd4bf);
  const cSnow = new THREE.Color(0xf8fafc);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    const radius = 3.5 + Math.random() * (isMobile ? 9 : 13);
    const angle = Math.random() * Math.PI * 2;
    starPositions[i3] = Math.cos(angle) * radius;
    starPositions[i3 + 1] = (Math.random() - 0.5) * 12;
    starPositions[i3 + 2] = Math.sin(angle) * radius - 3;

    const c = i % 3 === 0 ? cMint : i % 3 === 1 ? cIndigo : cSnow;
    starColors[i3] = c.r;
    starColors[i3 + 1] = c.g;
    starColors[i3 + 2] = c.b;
  }

  const starsGeo = new THREE.BufferGeometry();
  starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  starsGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

  const starsMat = new THREE.PointsMaterial({
    size: isMobile ? 0.08 : 0.075,
    vertexColors: true,
    transparent: true,
    opacity: 0.78
  });
  const starsMesh = new THREE.Points(starsGeo, starsMat);
  worldGroup.add(starsMesh);

  // Interactive Pointer + Scroll Physics
  const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };
  let targetScroll = 0;
  let currentScroll = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      targetScroll = Math.min(window.scrollY / 500, 1.4);
    },
    { passive: true }
  );

  function handleResize() {
    const w = heroSection.clientWidth;
    const h = Math.max(heroSection.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", handleResize, { passive: true });

  // Pause WebGL when off-screen or tab hidden
  let isHeroVisible = true;
  let animFrameId = null;

  const observer = new IntersectionObserver(
    (entries) => {
      isHeroVisible = entries[0]?.isIntersecting ?? true;
      if (isHeroVisible && !document.hidden && !animFrameId) {
        animFrameId = requestAnimationFrame(animate);
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(heroSection);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isHeroVisible && !animFrameId) {
      animFrameId = requestAnimationFrame(animate);
    }
  });

  const clock = new THREE.Clock();

  function animate() {
    if (!isHeroVisible || document.hidden) {
      animFrameId = null;
      return;
    }

    animFrameId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    pointer.cx += (pointer.tx - pointer.cx) * 0.05;
    pointer.cy += (pointer.ty - pointer.cy) * 0.05;
    currentScroll += (targetScroll - currentScroll) * 0.08;

    // Gentle floating breath + scroll zoom
    coreGroup.position.y = (isMobile ? 0.6 : 0.15) + Math.sin(t * 1.15) * 0.22 - currentScroll * 1.2;
    const scaleBoost = 1 + currentScroll * 0.18;
    coreGroup.scale.setScalar(scaleBoost);

    // Kinetic rotation that speeds up smoothly as you scroll
    const spinBoost = 1 + currentScroll * 2.2;
    knotMesh.rotation.x = t * 0.26 * spinBoost + pointer.cy * 0.35;
    knotMesh.rotation.y = t * 0.38 * spinBoost + pointer.cx * 0.45;
    knotPoints.rotation.copy(knotMesh.rotation);

    ring1.rotation.z = t * 0.42;
    ring1.rotation.y = pointer.cx * 0.5;
    ring2.rotation.z = -t * 0.28;
    ring2.rotation.x = -Math.PI / 4 + pointer.cy * 0.4;

    starsMesh.rotation.y = t * 0.045 + pointer.cx * 0.12;
    starsMesh.rotation.x = pointer.cy * 0.08 + currentScroll * 0.25;

    renderer.render(scene, camera);
  }

  animFrameId = requestAnimationFrame(animate);
}

/* ============================================================================
   PART B: Smooth 3D Scroll Reveal for Sections
   ============================================================================ */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (targets.length === 0) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => revealObserver.observe(el));
}

/* ============================================================================
   PART C: Spam-Protected 3D Holographic Contact Pass
   ============================================================================ */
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
