/* ===== CONTACT PAGE ===== */

const serviceOptions = {
  'web': ['Business Website', 'E-Commerce Store', 'Landing Page', 'Portfolio Website', 'Blog Platform', 'Other'],
  'app': ['Android Apps', 'Flutter Apps', 'Billing Apps', 'Calculator Apps', 'AI Apps', 'APK Systems', 'Other'],
  'ai': ['AI Chatbots', 'Voice Assistants', 'AI Analytics', 'Recommendation Engine', 'Image Recognition', 'Other'],
  'social': ['Content Strategy', 'Account Management', 'Ad Campaigns', 'Analytics & Reports', 'Other'],
  'uiux': ['Website UI', 'App UI', 'Dashboard Design', 'Brand Identity', 'Other'],
  'saas': ['CRM Systems', 'Dashboard Platform', 'API Development', 'Subscription Platform', 'Other'],
  'automation': ['Workflow Automation', 'Data Pipelines', 'Notification Systems', 'Other']
};

function initContact() {
  document.body.classList.remove('page-entering');
  document.body.classList.add('page-entered');

  initContactParticles();

  // Service → dynamic Options
  const serviceSelect = document.getElementById('cf_service');
  const optionsGroup = document.getElementById('optionsGroup');
  const optionsSelect = document.getElementById('cf_options');
  const otherGroup = document.getElementById('otherOptionGroup');
  const otherInput = document.getElementById('cf_other_option');

  serviceSelect.addEventListener('change', function() {
    const opts = serviceOptions[this.value];
    if (opts) {
      optionsSelect.innerHTML = '<option value="" disabled selected>Options</option>';
      opts.forEach(o => {
        const opt = document.createElement('option');
        opt.value = o.toLowerCase().replace(/\s+/g, '_');
        opt.textContent = o;
        if (o === 'Other') opt.value = 'other';
        optionsSelect.appendChild(opt);
      });
      optionsGroup.style.display = 'block';
      optionsSelect.value = '';
    } else {
      optionsGroup.style.display = 'none';
    }
    otherGroup.style.display = 'none';
    otherInput.value = '';
  });

  optionsSelect.addEventListener('change', function() {
    otherGroup.style.display = this.value === 'other' ? 'block' : 'none';
  });

  // Form handler
  const form = document.getElementById('contactPageForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('cf_name').value.trim();
      const email = document.getElementById('cf_email').value.trim();
      const phone = document.getElementById('cf_phone').value.trim();
      const service = document.getElementById('cf_service').value;
      const option = document.getElementById('cf_options').value;
      const otherVal = document.getElementById('cf_other_option').value.trim();
      const message = document.getElementById('cf_message').value.trim();
      if (!name || !email || !message) { showContactToast('Please fill required fields.'); return; }
      let optionLabel = option;
      if (option === 'other' && otherVal) optionLabel += ': ' + otherVal;
      const result = await submitLeadForm({
        name,
        email,
        phone,
        service,
        selected_option: optionLabel,
        message,
        source: 'Contact Form'
      });
      if (result) {
        showContactToast('Message sent! We\'ll get back to you within 24 hours.');
        form.reset();
        optionsGroup.style.display = 'none';
        otherGroup.style.display = 'none';
      } else {
        showContactToast('Failed to send. Please try again.');
      }
    });
  }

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
function initContactParticles() {
  const canvas = document.getElementById('contact-particles');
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

/* ===== TOAST ===== */
function showContactToast(msg) {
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

/* ===== BOOT ===== */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContact);
} else {
  initContact();
}
