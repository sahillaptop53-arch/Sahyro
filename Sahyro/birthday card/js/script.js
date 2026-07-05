/* ===== BIRTHDAY WEBSITE — SCRIPT.JS ===== */

// ===== NAVBAR TOGGLE =====
document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('.section, .hero');
  const navLinkEls = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let current = '';
    sections.forEach(s => {
      const top = s.offsetTop - 150;
      if (window.scrollY >= top) current = s.id || 'home';
    });
    navLinkEls.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // Close nav on link click (mobile)
  navLinkEls.forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ===== FLOATING HEARTS & STARS =====
  createFloatingParticles('floatingHearts', ['❤️', '💕', '💗', '💖', '💝'], 15, 'heart-particle');
  createFloatingParticles('floatingStars', ['⭐', '✨', '🌟', '💫'], 10, 'star-particle');

  // ===== CONFETTI =====
  createConfetti();

  // ===== TYPEWRITER MESSAGE =====
  startTypewriter();

  // ===== AGE COUNT-UP =====
  startCountUp();

  // ===== TIMELINE SCROLL REVEAL =====
  revealTimeline();

  // ===== FLOATING DECORATIONS =====
  createFloatingDecorations();

  // ===== SURPRISE CONFETTI =====
  window.revealSurprise = revealSurprise;

  // ===== LIGHTBOX =====
  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;

});

// ===== FLOATING PARTICLES =====
function createFloatingParticles(containerId, emojis, count, className) {
  const container = document.getElementById(containerId);
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = className;
    el.textContent = emojis[i % emojis.length];
    el.style.left = Math.random() * 100 + '%';
    el.style.animationDuration = (8 + Math.random() * 12) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    el.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
    container.appendChild(el);
  }
}

// ===== CONFETTI =====
function createConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;
  const colors = ['#FF9BCF', '#FFD166', '#FF7EB3', '#5B217A', '#FFD6E8', '#FFD700', '#FF6B9D'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 10) + 'px';
    piece.style.animationDuration = (3 + Math.random() * 4) + 's';
    piece.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(piece);
  }
}

// ===== SURPRISE CONFETTI BURST =====
function burstConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;
  const colors = ['#FF9BCF', '#FFD166', '#FF7EB3', '#5B217A', '#FFD6E8', '#FFD700', '#FF6B9D', '#FF69B4', '#FFB347'];
  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = (30 + Math.random() * 40) + '%';
    piece.style.top = (20 + Math.random() * 30) + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 10) + 'px';
    piece.style.animation = `confettiFall ${2 + Math.random() * 3}s linear forwards`;
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    container.appendChild(piece);
  }
}

// ===== TYPEWRITER =====
function startTypewriter() {
  const el = document.getElementById('messageText');
  if (!el) return;
  const text = "You are one of the most incredible people I know. Your kindness, your strength, your laughter — they make the world a brighter place. Today, we celebrate YOU and all the joy you bring into our lives. May your day be filled with love, laughter, and everything that makes you smile. Here's to many more years of friendship, adventures, and beautiful memories together. You deserve all the happiness in the world, today and always.";
  let idx = 0;
  el.textContent = '';
  function type() {
    if (idx < text.length) {
      el.textContent += text[idx];
      idx++;
      setTimeout(type, 30 + Math.random() * 20);
    }
  }
  // Start typewriter when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(type, 500);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(el);
}

// ===== AGE COUNT-UP =====
function startCountUp() {
  const el = document.getElementById('ageNumber');
  if (!el) return;
  const target = 25; // Set this to Rahul's actual age
  let current = 0;
  const step = Math.ceil(target / 30);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = current;
        }, 60);
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  observer.observe(el);
}

// ===== TIMELINE REVEAL =====
function revealTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });
  items.forEach(item => observer.observe(item));
}

// ===== FLOATING DECORATIONS =====
function createFloatingDecorations() {
  const container = document.getElementById('floatingDecorations');
  if (!container) return;
  const decos = ['🌸', '🎈', '✨', '💖', '⭐', '🎉', '🌺', '💫', '🎂', '👑'];
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'float-deco';
    el.textContent = decos[i % decos.length];
    el.style.left = Math.random() * 100 + '%';
    el.style.top = (Math.random() * 100) + '%';
    el.style.animationDuration = (10 + Math.random() * 20) + 's';
    el.style.animationDelay = (Math.random() * 15) + 's';
    el.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
    el.style.opacity = 0.3 + Math.random() * 0.3;
    container.appendChild(el);
  }
}

// ===== SURPRISE REVEAL =====
let surpriseRevealed = false;

function revealSurprise() {
  if (surpriseRevealed) return;
  surpriseRevealed = true;
  const hidden = document.getElementById('surpriseReveal');
  const btn = document.getElementById('surpriseBtn');
  if (hidden) hidden.classList.add('revealed');
  if (btn) btn.classList.add('hidden');
  burstConfetti();
  // Auto-play music on surprise
  if (!isPlaying) toggleMusic();
}

// ===== MUSIC PLAYER =====
let audioCtx, isPlaying = false;

function playBirthdayTune() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
      262, 262, 392, 392, 440, 440, 392,
      349, 349, 330, 330, 294, 294, 262,
      392, 392, 349, 349, 330, 330, 294,
      392, 392, 349, 349, 330, 330, 294,
      262, 262, 392, 392, 440, 440, 392,
      349, 349, 330, 330, 294, 294, 262
    ];
    const durations = [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.6,
      0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.6,
      0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3,
      0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3,
      0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.6,
      0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.6
    ];
    let time = audioCtx.currentTime;
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + durations[i]);
      osc.start(time);
      osc.stop(time + durations[i]);
      time += durations[i];
    });
  } catch(e) { /* silent */ }
}

function toggleMusic() {
  const audio = document.getElementById('birthdayAudio');
  const icon = document.getElementById('musicIcon');
  const btn = document.getElementById('musicBtn');
  if (isPlaying) {
    if (audio && !audio.paused) { audio.pause(); }
    if (icon) icon.className = 'fas fa-music';
    if (btn) btn.classList.remove('playing');
    isPlaying = false;
  } else {
    // Try MP3 first, fallback to Web Audio
    if (audio) {
      audio.play().then(() => {
        if (icon) icon.className = 'fas fa-pause';
        if (btn) btn.classList.add('playing');
        isPlaying = true;
      }).catch(() => {
        // Web Audio fallback
        playBirthdayTune();
        if (icon) icon.className = 'fas fa-pause';
        if (btn) btn.classList.add('playing');
        isPlaying = true;
      });
    } else {
      playBirthdayTune();
      if (icon) icon.className = 'fas fa-pause';
      if (btn) btn.classList.add('playing');
      isPlaying = true;
    }
  }
}

// Try autoplay after first interaction
document.addEventListener('click', function initAudio() {
  toggleMusic();
  document.removeEventListener('click', initAudio);
}, { once: true });

// ===== LIGHTBOX =====
let currentImages = [];

function openLightbox(index) {
  const items = document.querySelectorAll('.gallery-item img');
  currentImages = Array.from(items).map(img => img.src);
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (!lightbox || !img || !currentImages[index]) return;
  img.src = currentImages[index];
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Keyboard navigation
  document.addEventListener('keydown', lightboxKeyHandler);
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  document.removeEventListener('keydown', lightboxKeyHandler);
}

function lightboxKeyHandler(e) {
  if (e.key === 'Escape') closeLightbox();
}
