// Lock scrolling while curtain is closed
document.body.classList.add("curtain-locked");

const curtainOverlay = document.getElementById("curtainOverlay");
const openBtn = document.getElementById("openBtn");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

bgMusic.volume = 0.35;

function setMusicUI(playing) {
  if (playing) {
    musicToggle.classList.add("is-playing");
    musicLabel.textContent = "Pause Music";
  } else {
    musicToggle.classList.remove("is-playing");
    musicLabel.textContent = "Play Music";
  }
}

// 1. Curtain Reveal + Auto-start music + Burst of golden sparks
openBtn.addEventListener("click", () => {
  curtainOverlay.classList.add("opened");
  document.body.classList.remove("curtain-locked");
  document.body.classList.add("revealed");

  bgMusic.play().then(() => setMusicUI(true)).catch(() => {
    musicLabel.textContent = "Play Music";
  });

  for (let i = 0; i < 24; i++) {
    const dust = document.createElement("span");
    dust.className = "cursor-dust";
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 140 + 40;
    dust.style.left = `${window.innerWidth / 2 + Math.cos(angle) * dist}px`;
    dust.style.top = `${window.innerHeight / 2 + Math.sin(angle) * dist}px`;
    dust.style.width = `${Math.random() * 6 + 4}px`;
    dust.style.height = dust.style.width;
    document.body.appendChild(dust);
    setTimeout(() => dust.remove(), 850);
  }
});

// Music toggle button
musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => setMusicUI(true)).catch((err) => {
      console.error("Audio error:", err);
      musicLabel.textContent = "File not found";
    });
  } else {
    bgMusic.pause();
    setMusicUI(false);
  }
});

// 2. Ambient floating petals and sparkles (Hero)
const ambientLayer = document.getElementById("ambientLayer");

function createAmbientParticles() {
  for (let i = 0; i < 14; i++) {
    const petal = document.createElement("span");
    petal.classList.add("petal");
    const size = Math.random() * 14 + 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${Math.random() * 8 + 10}s`;
    petal.style.animationDelay = `${Math.random() * 10}s`;
    ambientLayer.appendChild(petal);
  }

  for (let i = 0; i < 10; i++) {
    const sparkle = document.createElement("span");
    sparkle.classList.add("sparkle");
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.animationDuration = `${Math.random() * 6 + 7}s`;
    sparkle.style.animationDelay = `${Math.random() * 8}s`;
    ambientLayer.appendChild(sparkle);
  }
}

// 3. 3D tilt + spotlight glow + card glare + floating ornament parallax
const heroCard = document.getElementById("heroCard");
const heroSection = document.getElementById("heroSection");
const cursorGlow = document.getElementById("cursorGlow");
const cardGlare = document.getElementById("cardGlare");
const ornaments = document.querySelectorAll(".float-ornament");

let lastDustTime = 0;

heroSection.addEventListener("mousemove", (e) => {
  const rect = heroSection.getBoundingClientRect();
  const relX = e.clientX - rect.left;
  const relY = e.clientY - rect.top;
  const x = relX / rect.width - 0.5;
  const y = relY / rect.height - 0.5;

  cursorGlow.style.left = `${relX}px`;
  cursorGlow.style.top = `${relY}px`;

  heroCard.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;

  const cardRect = heroCard.getBoundingClientRect();
  const gx = ((e.clientX - cardRect.left) / cardRect.width) * 100;
  const gy = ((e.clientY - cardRect.top) / cardRect.height) * 100;
  cardGlare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.55), transparent 55%)`;

  ornaments.forEach((o) => {
    const depth = parseFloat(o.dataset.depth) || 18;
    o.style.transform = `translate(${-x * depth}px, ${-y * depth}px)`;
  });

  const now = Date.now();
  if (now - lastDustTime > 45) {
    lastDustTime = now;
    const dust = document.createElement("span");
    dust.className = "cursor-dust";
    dust.style.left = `${e.clientX}px`;
    dust.style.top = `${e.clientY}px`;
    document.body.appendChild(dust);
    setTimeout(() => dust.remove(), 800);
  }
});

heroSection.addEventListener("mouseleave", () => {
  heroCard.style.transform = "rotateY(0deg) rotateX(0deg)";
});

// 4. Floating petals & sparkles inside Aai's tribute section
const tributeAmbient = document.getElementById("tributeAmbient");
if (tributeAmbient) {
  for (let i = 0; i < 10; i++) {
    const petal = document.createElement("span");
    petal.classList.add("petal");
    const size = Math.random() * 12 + 8;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${Math.random() * 9 + 11}s`;
    petal.style.animationDelay = `${Math.random() * 10}s`;
    tributeAmbient.appendChild(petal);
  }
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement("span");
    sparkle.classList.add("sparkle");
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.animationDuration = `${Math.random() * 6 + 8}s`;
    sparkle.style.animationDelay = `${Math.random() * 8}s`;
    tributeAmbient.appendChild(sparkle);
  }
}

// 5. Floating petals & sparkles for additional tribute sections (Matoshree, Mavshis, Polaroid gallery)
document.querySelectorAll(".tribute-ambient-extra").forEach((layer) => {
  for (let i = 0; i < 10; i++) {
    const petal = document.createElement("span");
    petal.classList.add("petal");
    const size = Math.random() * 12 + 8;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${Math.random() * 9 + 11}s`;
    petal.style.animationDelay = `${Math.random() * 10}s`;
    layer.appendChild(petal);
  }
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement("span");
    sparkle.classList.add("sparkle");
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.animationDuration = `${Math.random() * 6 + 8}s`;
    sparkle.style.animationDelay = `${Math.random() * 8}s`;
    layer.appendChild(sparkle);
  }
});

// 6. Lightbox Modal with Slideshow (Prev / Next, Arrow Keys & Mobile Swipe)
const lightboxOverlay = document.getElementById("lightboxOverlay");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

const allPhotos = Array.from(
  document.querySelectorAll(".gallery-slot .tribute-photo, .polaroid-photo-wrap .tribute-photo, .mini-avatar-frame .tribute-photo")
);

let loadedPhotos = [];
let currentPhotoIndex = 0;

function getPhotoCaption(img) {
  const polaroidCard = img.closest(".polaroid-card");
  return polaroidCard
    ? polaroidCard.querySelector(".polaroid-caption")?.textContent
    : img.alt;
}

function showPhotoAt(index) {
  if (!loadedPhotos.length) return;
  currentPhotoIndex = (index + loadedPhotos.length) % loadedPhotos.length;
  const img = loadedPhotos[currentPhotoIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = getPhotoCaption(img) || "Tribute photo";
  lightboxCaption.textContent = getPhotoCaption(img) || "";
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${loadedPhotos.length}`;
  }
}

function openLightbox(clickedImg) {
  loadedPhotos = allPhotos.filter((img) => img.style.display !== "none" && img.complete && img.naturalWidth > 0);
  const idx = loadedPhotos.indexOf(clickedImg);
  if (idx === -1) return;

  showPhotoAt(idx);
  lightboxOverlay.classList.add("active");
  lightboxOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxOverlay.classList.remove("active");
  lightboxOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

allPhotos.forEach((img) => {
  img.addEventListener("click", () => openLightbox(img));
});

lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener("click", (e) => { e.stopPropagation(); showPhotoAt(currentPhotoIndex - 1); });
if (lightboxNext) lightboxNext.addEventListener("click", (e) => { e.stopPropagation(); showPhotoAt(currentPhotoIndex + 1); });

lightboxOverlay.addEventListener("click", (e) => {
  if (e.target === lightboxOverlay) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightboxOverlay.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhotoAt(currentPhotoIndex - 1);
  if (e.key === "ArrowRight") showPhotoAt(currentPhotoIndex + 1);
});

let touchStartX = 0;
lightboxOverlay.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
lightboxOverlay.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 50) {
    showPhotoAt(diff > 0 ? currentPhotoIndex - 1 : currentPhotoIndex + 1);
  }
}, { passive: true });

// 7. 3D Scroll-Reveal Observer for every section
const animatedSections = document.querySelectorAll(".tribute-section, .polaroid-section");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.22 }
);

animatedSections.forEach((section) => sectionObserver.observe(section));

// 8. Smooth Fade-In Transition when clicking any "Next", "Explore", or "Back to Top" button
const fadeOverlay = document.createElement("div");
fadeOverlay.className = "fade-transition-overlay";
document.body.appendChild(fadeOverlay);

document.querySelectorAll('.next-page-btn, [data-butterfly="true"]').forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const targetId = btn.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      fadeOverlay.classList.add("active");

      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });

        targetEl.classList.remove("fade-arrive");
        void targetEl.offsetWidth;
        targetEl.classList.add("fade-arrive");

        setTimeout(() => {
          fadeOverlay.classList.remove("active");
        }, 280);
      }, 220);
    }
  });
});

// 9. Top Champagne-Gold Reading Progress Bar + Active Side Navigation Dots
const readingProgressBar = document.getElementById("readingProgressBar");
const chapterDots = document.querySelectorAll(".chapter-dot");
const navSections = Array.from(chapterDots)
  .map((dot) => document.getElementById(dot.dataset.target))
  .filter(Boolean);

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

  if (readingProgressBar) {
    readingProgressBar.style.width = `${progress}%`;
  }

  let currentId = "heroSection";
  navSections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.45) {
      currentId = sec.id;
    }
  });

  chapterDots.forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.target === currentId);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// 10. "Shower with Love" Rising Hearts & Petals Fountain
const loveShowerBtn = document.getElementById("loveShowerBtn");
const loveSymbols = ["♥", "✿", "✦", "♥", "❀"];
const loveColors = ["#F3D19C", "#F4B6C6", "#FFE8A8", "#E67394", "#FFF5E0"];

function spawnLoveShower(originX, originY, count = 28) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "love-particle";
    el.textContent = loveSymbols[Math.floor(Math.random() * loveSymbols.length)];

    const dx = (Math.random() - 0.5) * window.innerWidth * 0.75;
    const dy = -(Math.random() * (window.innerHeight * 0.7) + 140);
    const dur = (Math.random() * 1.4 + 2.0).toFixed(2);
    const sz = Math.round(Math.random() * 16 + 16);
    const rot = Math.round((Math.random() - 0.5) * 90);
    const clr = loveColors[Math.floor(Math.random() * loveColors.length)];

    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    el.style.setProperty("--dx", `${dx}px`);
    el.style.setProperty("--dy", `${dy}px`);
    el.style.setProperty("--dur", `${dur}s`);
    el.style.setProperty("--sz", `${sz}px`);
    el.style.setProperty("--rot", `${rot}deg`);
    el.style.setProperty("--clr", clr);

    document.body.appendChild(el);
    setTimeout(() => el.remove(), parseFloat(dur) * 1000 + 100);
  }
}

if (loveShowerBtn) {
  loveShowerBtn.addEventListener("click", () => {
    const rect = loveShowerBtn.getBoundingClientRect();
    spawnLoveShower(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
  });
}

// 11. Music Mini-Player Volume Slider
const volumeSlider = document.getElementById("volumeSlider");
if (volumeSlider) {
  volumeSlider.addEventListener("input", () => {
    bgMusic.volume = parseFloat(volumeSlider.value);
  });
}

// 12. Ambient Theme Toggle (Plum Night vs. Royal Rose)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isRose = document.body.classList.toggle("theme-rose");
    if (themeIcon) {
      themeIcon.textContent = isRose ? "🌹" : "🌙";
    }
  });
}

// 13. Golden Sky Lantern Release
const lanternBtn = document.getElementById("lanternBtn");

function releaseLanterns(count = 14) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const lantern = document.createElement("span");
      lantern.className = "sky-lantern";

      const lw = Math.round(Math.random() * 18 + 20);
      const sway = Math.round((Math.random() * 50 + 25) * (Math.random() > 0.5 ? 1 : -1));
      const dur = (Math.random() * 2.5 + 6.0).toFixed(2);

      lantern.style.left = `${Math.random() * 88 + 6}vw`;
      lantern.style.top = `${window.innerHeight + 30}px`;
      lantern.style.setProperty("--lw", `${lw}px`);
      lantern.style.setProperty("--sway", `${sway}px`);
      lantern.style.setProperty("--dur", `${dur}s`);

      document.body.appendChild(lantern);
      setTimeout(() => lantern.remove(), parseFloat(dur) * 1000 + 200);
    }, i * 180);
  }
}

if (lanternBtn) {
  lanternBtn.addEventListener("click", () => {
    releaseLanterns(14);
  });
}

// 14. Subtle Ambient Chime (Web Audio API — no MP3 needed)
let audioCtx = null;

function playGentleChime(notes = [523.25, 659.25, 783.99]) {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);

      gain.gain.setValueAtTime(0.001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.11 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 1.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 1.5);
    });
  } catch (err) {
    console.warn("Chime unavailable:", err);
  }
}

if (loveShowerBtn) {
  loveShowerBtn.addEventListener("click", () => {
    playGentleChime([587.33, 739.99, 880.0]);
  });
}

if (lanternBtn) {
  lanternBtn.addEventListener("click", () => {
    playGentleChime([392.0, 523.25, 659.25, 783.99]);
  });
}

// 15. Replay Curtain Intro Button
const replayIntroBtn = document.getElementById("replayIntroBtn");
if (replayIntroBtn) {
  replayIntroBtn.addEventListener("click", () => {
    playGentleChime([659.25, 523.25, 392.0]);
    curtainOverlay.classList.remove("opened");
    document.body.classList.remove("revealed");
    document.body.classList.add("curtain-locked");

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 650);
  });
}

createAmbientParticles();