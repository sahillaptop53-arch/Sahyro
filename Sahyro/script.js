document.addEventListener('DOMContentLoaded', () => {

  try {
    AOS.init({ duration: 800, once: true, offset: 100, easing: 'ease-out-cubic' });
  } catch(e) {}

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
    updateActiveLink();
  });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ===== SETTINGS PANEL =====
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsOverlay = document.getElementById('settingsOverlay');
  const settingsClose = document.getElementById('settingsClose');

  function openSettings() {
    settingsPanel.classList.add('open');
    settingsOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSettings() {
    settingsPanel.classList.remove('open');
    settingsOverlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  settingsBtn.addEventListener('click', openSettings);
  settingsClose.addEventListener('click', closeSettings);
  settingsOverlay.addEventListener('click', closeSettings);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && settingsPanel.classList.contains('open')) closeSettings();
  });

  // ===== SETTINGS: DARK MODE =====
  const sDarkMode = document.getElementById('sDarkMode');
  const themeToggle = document.getElementById('themeToggle');
  const icon = themeToggle.querySelector('i');

  const savedTheme = localStorage.getItem('sahyro-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  icon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  sDarkMode.checked = savedTheme === 'dark';

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    sDarkMode.checked = next === 'dark';
    localStorage.setItem('sahyro-theme', next);
  });

  sDarkMode.addEventListener('change', () => {
    const theme = sDarkMode.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    localStorage.setItem('sahyro-theme', theme);
  });

  // ===== ACCENT COLOR SWITCHER =====
  const accentDots = document.querySelectorAll('.color-dot');
  const savedAccent = localStorage.getItem('sahyro-accent') || 'green';

  document.documentElement.setAttribute('data-accent', savedAccent);
  accentDots.forEach(dot => {
    dot.classList.toggle('active', dot.dataset.value === savedAccent);
  });

  accentDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const color = dot.dataset.value;
      document.documentElement.setAttribute('data-accent', color);
      accentDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      localStorage.setItem('sahyro-accent', color);
    });
  });

  // ===== RADIO GROUP HANDLER =====
  const attrMap = {
    interfaceMode: 'interface',
    fontSize: 'font',
    layoutWidth: 'layout',
  };

  document.querySelectorAll('.radio-group').forEach(group => {
    const settingName = group.getAttribute('data-setting');
    if (!settingName) return;
    const dataAttr = attrMap[settingName] || settingName;
    const saved = localStorage.getItem('sahyro-' + settingName);
    if (saved) {
      const target = group.querySelector(`[data-value="${saved}"]`);
      if (target) {
        group.querySelectorAll('.radio-opt').forEach(b => b.classList.remove('active'));
        target.classList.add('active');
        document.documentElement.setAttribute('data-' + dataAttr, saved);
      }
    } else {
      const activeBtn = group.querySelector('.radio-opt.active');
      if (activeBtn) {
        document.documentElement.setAttribute('data-' + dataAttr, activeBtn.dataset.value);
      }
    }
    group.querySelectorAll('.radio-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.value;
        group.querySelectorAll('.radio-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.documentElement.setAttribute('data-' + dataAttr, val);
        localStorage.setItem('sahyro-' + settingName, val);
      });
    });
  });

  // ===== GENERIC TOGGLE HELPER =====
  function initToggle(id, attr) {
    const el = document.getElementById(id);
    if (!el) return;
    const saved = localStorage.getItem('sahyro-' + id.replace('s', '').toLowerCase());
    if (saved !== null) el.checked = saved === 'true';
    attr && document.documentElement.setAttribute('data-' + attr, el.checked);
    el.addEventListener('change', () => {
      attr && document.documentElement.setAttribute('data-' + attr, el.checked);
      localStorage.setItem('sahyro-' + id.replace('s', '').toLowerCase(), el.checked);
    });
  }

  initToggle('sPerformance', 'performance');
  initToggle('sAnimations', 'animations');
  initToggle('sNotifications', null);
  initToggle('sSoundEffects', null);
  initToggle('sAIAssistant', null);

  // ===== GENERIC SELECT HELPER =====
  function initSelect(id, attr) {
    const el = document.getElementById(id);
    if (!el) return;
    const saved = localStorage.getItem('sahyro-' + id.replace('s', '').toLowerCase());
    if (saved) { el.value = saved; }
    attr && document.documentElement.setAttribute('data-' + attr, el.value);
    el.addEventListener('change', () => {
      attr && document.documentElement.setAttribute('data-' + attr, el.value);
      localStorage.setItem('sahyro-' + id.replace('s', '').toLowerCase(), el.value);
    });
  }

  initSelect('sFontSize', 'font');
  initSelect('sLanguage', null);

  // ===== SAVE PREFERENCES =====
  document.getElementById('settingsSave').addEventListener('click', () => {
    closeSettings();
  });

  // ===== AI ASSISTANT FLOATING BUTTON =====
  const aiBtn = document.getElementById('aiAssistantBtn');
  if (aiBtn) {
    aiBtn.addEventListener('click', () => {
      showToast('AI Assistant coming soon!');
    });
  }

  // ===== SERVICE ACCORDION =====
  document.querySelectorAll('.service-card').forEach(card => {
    const header = card.querySelector('.service-header');
    if (!header) return;
    header.addEventListener('click', () => {
      card.classList.toggle('expanded');
      header.setAttribute('aria-expanded', card.classList.contains('expanded'));
    });
  });

  // ===== SERVICE FILTER & SEARCH =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('serviceSearch');
  let activeFilter = 'all';

  function filterServices() {
    const query = searchInput.value.toLowerCase().trim();
    document.querySelectorAll('.service-card').forEach(card => {
      const category = card.dataset.category || '';
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const items = Array.from(card.querySelectorAll('.service-content li')).map(li => li.textContent.toLowerCase());
      const allText = [title, ...items].join(' ');
      const matchesFilter = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = !query || allText.includes(query);
      card.classList.toggle('hidden', !(matchesFilter && matchesSearch));
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      filterServices();
    });
  });

  searchInput.addEventListener('input', filterServices);

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    let current = 'home';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      const bottom = top + section.offsetHeight;
      if (window.pageYOffset >= top && window.pageYOffset < bottom) {
        current = section.id;
      }
    });
    navLinksAll.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  // ===== GSAP HERO ANIMATIONS =====
  try {
    gsap.from('.hero-badge-wrap', { opacity: 0, y: 20, duration: 0.5, delay: 0.1, ease: 'power2.out' });
    gsap.from('.hero-main-heading', { opacity: 0, y: 30, duration: 0.7, delay: 0.2, ease: 'power3.out' });
    gsap.from('.hero-description', { opacity: 0, y: 20, duration: 0.5, delay: 0.35, ease: 'power2.out' });
    gsap.from('.hero-btn', { opacity: 0, y: 20, duration: 0.4, stagger: 0.1, delay: 0.5, ease: 'power2.out' });
    gsap.from('.hero-mockup', { opacity: 0, x: 40, duration: 0.8, delay: 0.3, ease: 'power3.out' });
    gsap.from('.mockup-card', { opacity: 0, y: 20, duration: 0.4, stagger: 0.1, delay: 0.6, ease: 'power2.out' });
  } catch(e) {}

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== PORTFOLIO CARDS TILT EFFECT =====
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 12;
      const rotateY = (centerX - x) / 12;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // ===== AI SECTION PARTICLES (Canvas) =====
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    try {
      const ctx = canvas.getContext('2d');
      let particles = [];
      let animId;

      function resizeCanvas() {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
      }

      function createParticles(count) {
        particles = [];
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.1,
          });
        }
      }

      function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#69E54D';
        particles.forEach((p, i) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.globalAlpha = p.opacity;
          ctx.fill();
          for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            if (Math.sqrt(dx * dx + dy * dy) < 120) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = accentColor;
              ctx.globalAlpha = 0.08;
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
        animId = requestAnimationFrame(drawParticles);
      }

      resizeCanvas();
      createParticles(Math.min(Math.floor(canvas.width * canvas.height / 8000), 80));
      drawParticles();
      window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles(Math.min(Math.floor(canvas.width * canvas.height / 8000), 80));
      });
     } catch(e) {}
   }

   // ===== HERO PARTICLES (Canvas) =====
   const heroCanvas = document.getElementById('hero-particles');
   if (heroCanvas) {
     try {
       const ctx = heroCanvas.getContext('2d');
       let particles = [];
       let animId;

       function resizeHeroCanvas() {
         heroCanvas.width = heroCanvas.parentElement.offsetWidth;
         heroCanvas.height = heroCanvas.parentElement.offsetHeight;
       }

       function createHeroParticles(count) {
         particles = [];
         for (let i = 0; i < count; i++) {
           particles.push({
             x: Math.random() * heroCanvas.width,
             y: Math.random() * heroCanvas.height,
             size: Math.random() * 2 + 1,
             speedX: (Math.random() - 0.5) * 0.5,
             speedY: (Math.random() - 0.5) * 0.5,
             opacity: Math.random() * 0.5 + 0.1,
           });
         }
       }

       function drawHeroParticles() {
         ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
         const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#69E54D';
         particles.forEach((p, i) => {
           ctx.beginPath();
           ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
           ctx.fillStyle = accentColor;
           ctx.globalAlpha = p.opacity;
           ctx.fill();
           for (let j = i + 1; j < particles.length; j++) {
             const dx = p.x - particles[j].x;
             const dy = p.y - particles[j].y;
             if (Math.sqrt(dx * dx + dy * dy) < 120) {
               ctx.beginPath();
               ctx.moveTo(p.x, p.y);
               ctx.lineTo(particles[j].x, particles[j].y);
               ctx.strokeStyle = accentColor;
               ctx.globalAlpha = 0.08;
               ctx.lineWidth = 0.5;
               ctx.stroke();
             }
           }
           p.x += p.speedX;
           p.y += p.speedY;
           if (p.x < 0) p.x = heroCanvas.width;
           if (p.x > heroCanvas.width) p.x = 0;
           if (p.y < 0) p.y = heroCanvas.height;
           if (p.y > heroCanvas.height) p.y = 0;
         });
         ctx.globalAlpha = 1;
         animId = requestAnimationFrame(drawHeroParticles);
       }

       resizeHeroCanvas();
       createHeroParticles(Math.min(Math.floor(heroCanvas.width * heroCanvas.height / 8000), 80));
       drawHeroParticles();
       window.addEventListener('resize', () => {
         resizeHeroCanvas();
         createHeroParticles(Math.min(Math.floor(heroCanvas.width * heroCanvas.height / 8000), 80));
       });
     } catch(e) {}
   }

   // ===== SUPABASE DATA LOADING (index.html) =====
  async function loadServicesFromSupabase() {
    const grid = document.querySelector('.services-grid');
    if (!grid || grid.querySelector('.service-card')) return;
    const services = await fetchServices();
    if (!services.length) return;
    grid.innerHTML = '';
    services.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.dataset.category = s.name.toLowerCase().split(' ')[0];
      card.dataset.aos = 'fade-up';
      card.dataset.aosDelay = (i * 100).toString();
      const features = s.features?.length ? s.features.map(f => `<li><i class="fas fa-check-circle"></i>${f}</li>`).join('') : '';
      card.innerHTML = `
        <div class="service-header" aria-expanded="false">
          <div class="service-icon"><i class="${s.icon || 'fas fa-code'}"></i></div>
          <h3>${s.name}</h3>
          <p>${s.description}</p>
          <div class="service-arrow"><i class="fas fa-chevron-down"></i></div>
        </div>
        <div class="service-content"><ul>${features}</ul></div>`;
      grid.appendChild(card);
    });
    // Re-bind accordion
    document.querySelectorAll('.service-card').forEach(card => {
      const header = card.querySelector('.service-header');
      if (header) header.addEventListener('click', () => {
        card.classList.toggle('expanded');
        header.setAttribute('aria-expanded', card.classList.contains('expanded'));
      });
    });
  }

  async function loadTestimonialsFromSupabase() {
    const grid = document.querySelector('.testimonials-grid');
    if (!grid || grid.querySelector('.testimonial-card')) return;
    const testimonials = await fetchTestimonials();
    if (!testimonials.length) return;
    grid.innerHTML = '';
    testimonials.forEach((t, i) => {
      const card = document.createElement('div');
      card.className = 'testimonial-card';
      card.dataset.aos = 'fade-up';
      card.dataset.aosDelay = (i * 100).toString();
      const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
      card.innerHTML = `
        <div class="testimonial-stars">${stars}</div>
        <p class="testimonial-text">"${t.content}"</p>
        <div class="testimonial-author"><h4>${t.name}</h4><span>${t.role || 'Client'}</span></div>`;
      grid.appendChild(card);
    });
  }

  async function loadFeaturedAITools() {
    const grid = document.querySelector('.featured-ai-grid');
    if (!grid) return;
    const tools = await fetchAITools();
    const featured = (tools || []).slice(0, 3);
    if (!featured.length) { grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-secondary)">No AI tools yet.</p>'; return; }
    grid.innerHTML = featured.map((t, i) => {
      const features = (t.features || []).slice(0, 3).map(f => `<span>${f}</span>`).join('');
      return `
        <div class="service-card" style="cursor:default;padding:24px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
            <div style="width:44px;height:44px;border-radius:12px;background:var(--accent-dim);color:var(--accent);display:flex;align-items:center;justify-content:center;font-size:1.2rem"><i class="${t.icon || 'fas fa-robot'}"></i></div>
            <div><h4 style="margin:0;font-size:1rem">${t.name}</h4><span style="font-size:.8rem;color:var(--text-secondary)">₹${Number(t.price).toLocaleString('en-IN')}</span></div>
          </div>
          <p style="font-size:.85rem;color:var(--text-secondary);margin-bottom:12px">${(t.description || '').slice(0, 100)}...</p>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px">${features}</div>
          <a href="ai-tools.html" class="btn btn-outline btn-sm" style="width:100%;justify-content:center"><i class="fas fa-play"></i> Try Preview</a>
        </div>`;
    }).join('');
  }

  async function loadFeaturedApps() {
    const grid = document.querySelector('.featured-apps-grid');
    if (!grid) return;
    const apps = await fetchAppProducts();
    const featured = (apps || []).slice(0, 3);
    if (!featured.length) { grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-secondary)">No apps yet.</p>'; return; }
    grid.innerHTML = featured.map((a, i) => {
      const features = (a.features || []).slice(0, 3).map(f => `<span>${f}</span>`).join('');
      return `
        <div class="service-card" style="cursor:default;padding:24px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
            <div style="width:44px;height:44px;border-radius:12px;background:var(--accent-dim);color:var(--accent);display:flex;align-items:center;justify-content:center;font-size:1.2rem"><i class="${a.icon || 'fas fa-mobile-alt'}"></i></div>
            <div><h4 style="margin:0;font-size:1rem">${a.name}</h4><span style="font-size:.8rem;color:var(--text-secondary)">${a.platform}</span></div>
          </div>
          <p style="font-size:.85rem;color:var(--text-secondary);margin-bottom:12px">${(a.description || '').slice(0, 100)}...</p>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px">${features}</div>
          <a href="apps.html" class="btn btn-outline btn-sm" style="width:100%;justify-content:center"><i class="fas fa-download"></i> View App</a>
        </div>`;
    }).join('');
  }

  loadServicesFromSupabase().then(() => filterServices());
  loadTestimonialsFromSupabase();
  loadFeaturedAITools();
  loadFeaturedApps();
  loadHeroFromSupabase();

  async function loadHeroFromSupabase() {
    const settings = await fetchSettings();
    const badge = document.querySelector('.hero-badge-text');
    const heading = document.querySelector('.hero-main-heading');
    const desc = document.querySelector('.hero-description');
    const btn1 = document.querySelector('.hero-btn-primary');
    const btn2 = document.querySelector('.hero-btn-outline');
    if (badge && settings.hero_badge) badge.textContent = settings.hero_badge;
    if (heading && settings.hero_heading) heading.innerHTML = settings.hero_heading.replace(/\n/g, '<br>');
    if (desc && settings.hero_desc) desc.textContent = settings.hero_desc;
    if (btn1 && settings.hero_btn1) btn1.childNodes[0].textContent = settings.hero_btn1 + ' ';
    if (btn2 && settings.hero_btn2) btn2.childNodes[0].textContent = settings.hero_btn2 + ' ';
  }

   // ===== HOME CONTACT FORM (Supabase) =====
  const homeServiceOptions = {
    'web': ['Business Website', 'E-Commerce Store', 'Landing Page', 'Portfolio Website', 'Blog Platform', 'Other'],
    'app': ['Android Apps', 'Flutter Apps', 'Billing Apps', 'Calculator Apps', 'AI Apps', 'APK Systems', 'Other'],
    'ai': ['AI Chatbots', 'Voice Assistants', 'AI Analytics', 'Recommendation Engine', 'Image Recognition', 'Other'],
    'social': ['Content Strategy', 'Account Management', 'Ad Campaigns', 'Analytics & Reports', 'Other'],
    'uiux': ['Website UI', 'App UI', 'Dashboard Design', 'Brand Identity', 'Other'],
    'saas': ['CRM Systems', 'Dashboard Platform', 'API Development', 'Subscription Platform', 'Other'],
    'automation': ['Workflow Automation', 'Data Pipelines', 'Notification Systems', 'Other']
  };
  const hcfService = document.getElementById('hcf_service');
  const hcfOptGroup = document.getElementById('hcf_optionsGroup');
  const hcfOptions = document.getElementById('hcf_options');
  const hcfOtherGroup = document.getElementById('hcf_otherGroup');
  if (hcfService) {
    hcfService.addEventListener('change', function() {
      const opts = homeServiceOptions[this.value];
      if (opts) {
        hcfOptions.innerHTML = '<option value="" disabled selected>Options</option>';
        opts.forEach(o => {
          const opt = document.createElement('option');
          opt.value = o === 'Other' ? 'other' : o.toLowerCase().replace(/\s+/g, '_');
          opt.textContent = o;
          hcfOptions.appendChild(opt);
        });
        hcfOptGroup.style.display = 'block';
        hcfOptions.value = '';
      } else {
        hcfOptGroup.style.display = 'none';
      }
      hcfOtherGroup.style.display = 'none';
      document.getElementById('hcf_other_option').value = '';
    });
  }
  if (hcfOptions) {
    hcfOptions.addEventListener('change', function() {
      hcfOtherGroup.style.display = this.value === 'other' ? 'block' : 'none';
    });
  }
  const homeContactForm = document.getElementById('homeContactForm');
  if (homeContactForm) {
    homeContactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('hcf_name').value.trim();
      const email = document.getElementById('hcf_email').value.trim();
      const phone = document.getElementById('hcf_phone').value.trim();
      const service = document.getElementById('hcf_service').value;
      const option = document.getElementById('hcf_options').value;
      const otherVal = document.getElementById('hcf_other_option').value.trim();
      const message = document.getElementById('hcf_message').value.trim();
      if (!name || !email || !message) { showToast('Please fill required fields.'); return; }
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
        homeContactForm.reset();
        hcfOptGroup.style.display = 'none';
        hcfOtherGroup.style.display = 'none';
        showToast('Message sent! We\'ll get back to you within 24 hours.');
      } else {
        showToast('Failed to send. Please try again.');
      }
    });
  }

  // ===== TOAST NOTIFICATION =====
  function showToast(msg) {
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
  window.showToast = showToast;

  });



