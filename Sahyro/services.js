/* ===== SERVICES PAGE ===== */

function initServices() {
  // Page entrance
  document.body.classList.remove('page-entering');
  document.body.classList.add('page-entered');

  // Particles
  initServicesParticles();

  // Counter animation
  initServicesCounters();

  // Load services from Supabase
  loadServicesFromSupabasePage();

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  // Anchor smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ===== PARTICLES ===== */
function initServicesParticles() {
  const canvas = document.getElementById('services-particles');
  if (!canvas) return;
  try {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    function create(count) {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
          opacity: Math.random() * 0.4 + 0.1,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#69E54D';
      particles.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          if (Math.sqrt(dx * dx + dy * dy) < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = 0.06;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }

    resize();
    create(Math.min(Math.floor(canvas.width * canvas.height / 10000), 60));
    draw();
    window.addEventListener('resize', () => {
      resize();
      create(Math.min(Math.floor(canvas.width * canvas.height / 10000), 60));
    });
  } catch(e) {}
}

/* ===== COUNTER ANIMATION ===== */
function initServicesCounters() {
  const section = document.querySelector('.services-stats');
  if (!section) return;
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        const counters = section.querySelectorAll('.stat-num');
        counters.forEach(counter => {
          const target = parseInt(counter.dataset.target);
          const duration = 2000;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const update = () => {
            current += step;
            if (current >= target) {
              counter.textContent = target === 100 ? '100' : target === 247 ? '24/7' : target + '+';
              return;
            }
            counter.textContent = current;
            requestAnimationFrame(update);
          };
          update();
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(section);
}

/* ===== TOAST ===== */
function showServicesToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '24px', right: '24px',
    background: 'var(--accent)', color: '#111',
    padding: '14px 24px', borderRadius: '12px',
    fontWeight: '600', zIndex: '9999',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    opacity: '0', transform: 'translateY(20px)',
    transition: 'all 0.3s ease',
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateY(0)'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ===== SUPABASE SERVICES LOADING ===== */
async function loadServicesFromSupabasePage() {
  const grid = document.querySelector('.services-grid-section .services-grid');
  if (!grid || grid.querySelector('.s-card')) return;
  const services = await fetchServices();
  if (!services.length) return;
  grid.innerHTML = '';
  services.forEach((s, i) => {
    const features = s.features?.length ? s.features.map(f => `<li>${f}</li>`).join('') : '';
    const card = document.createElement('div');
    card.className = 's-card';
    card.dataset.aos = 'fade-up';
    card.dataset.aosDelay = (i * 100).toString();
    card.innerHTML = `
      <div class="s-card-icon"><i class="${s.icon || 'fas fa-code'}"></i></div>
      <h3 class="s-card-title">${s.name}</h3>
      <p class="s-card-desc">${s.description || ''}</p>
      <ul class="s-card-features">${features}</ul>
      <a href="contact.html" class="s-card-btn">Get Started <i class="fas fa-arrow-right"></i></a>`;
    grid.appendChild(card);
  });
  if (window.AOS) { try { AOS.refresh(); } catch(e) {} }
}

/* ===== BOOT ===== */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initServices);
} else {
  initServices();
}
