/* ===== BLOG PAGE — DATA (from Supabase) ===== */
let blogPosts = [];

async function loadBlogPosts() {
  const posts = await fetchBlogPosts();
  blogPosts = posts.map((p, i) => ({
    id: i + 1,
    title: p.title,
    desc: p.meta_description || p.content?.slice(0, 120) || 'Read more about ' + p.title,
    category: mapCategory(p.blog_categories?.name || 'Technology'),
    readTime: Math.ceil((p.content?.length || 500) / 500) + ' min',
    views: Math.floor(Math.random() * 3000) + 500,
    date: formatBlogDate(p.created_at),
    featured: i === 0,
    popular: i < 3,
    trending: i < 5,
  }));
  if (typeof renderFeatured === 'function') renderFeatured();
  if (typeof render === 'function') render();
}

function mapCategory(name) {
  const map = { 'Design': 'uiux', 'AI': 'ai', 'Marketing': 'social', 'Technology': 'web', 'Mobile': 'mobile', 'Automation': 'automation' };
  return map[name] || 'web';
}

function formatBlogDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/* ===== CATEGORY CONFIG ===== */
const categoryConfig = {
  ai:         { label: 'AI & Machine Learning', icon: 'fa-brain',     gradient: 'linear-gradient(135deg, #a855f7, #7c3aed)' },
  web:        { label: 'Web Development',       icon: 'fa-code',      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' },
  mobile:     { label: 'Mobile Development',    icon: 'fa-mobile-alt',gradient: 'linear-gradient(135deg, #22c55e, #16a34a)' },
  uiux:       { label: 'UI/UX',                 icon: 'fa-paint-brush',gradient: 'linear-gradient(135deg, #f97316, #ea580c)' },
  programming:{ label: 'Programming',           icon: 'fa-terminal',  gradient: 'linear-gradient(135deg, #eab308, #ca8a04)' },
  automation: { label: 'Automation',            icon: 'fa-cogs',      gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)' },
  saas:       { label: 'SaaS',                  icon: 'fa-cloud',     gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)' },
  social:     { label: 'Social Media',          icon: 'fa-hashtag',   gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' },
  devops:     { label: 'DevOps',                icon: 'fa-docker',    gradient: 'linear-gradient(135deg, #6b7280, #4b5563)' },
};

/* ===== STATE ===== */
let currentFilter = 'all';
let currentSort = 'newest';
let currentView = 'grid';
let searchQuery = '';
let currentPage = 1;
const perPage = 6;

/* ===== DOM REFS ===== */
const gridEl = document.getElementById('blogGrid');
const featuredEl = document.getElementById('featuredBlog');
const paginationEl = document.getElementById('blogPagination');
const searchInput = document.getElementById('blogSearch');
const sortSelect = document.getElementById('blogSort');
const filterChips = document.querySelectorAll('.filter-chip');
const viewBtns = document.querySelectorAll('.view-btn');
const newsletterForm = document.getElementById('newsletterForm');

/* ===== HELPERS ===== */
function getCategoryConfig(cat) {
  return categoryConfig[cat] || { label: cat, icon: 'fa-file', gradient: 'linear-gradient(135deg, #888, #666)' };
}

function formatDate(dateStr) {
  return dateStr;
}

/* ===== RENDER FEATURED ===== */
function renderFeatured() {
  const post = blogPosts.find(p => p.featured);
  if (!post || !featuredEl) return;
  const cfg = getCategoryConfig(post.category);
  featuredEl.innerHTML = `
    <div class="fc-image" style="background:${cfg.gradient}">
      <i class="fas ${cfg.icon}"></i>
    </div>
    <div class="fc-body">
      <span class="featured-badge"><i class="fas fa-star"></i> Featured</span>
      <span class="fc-category">${cfg.label}</span>
      <h3 class="fc-title">${post.title}</h3>
      <p class="fc-desc">${post.desc}</p>
      <div class="fc-meta">
        <span><i class="far fa-calendar"></i> ${post.date}</span>
        <span><i class="far fa-clock"></i> ${post.readTime}</span>
        <span><i class="far fa-eye"></i> ${post.views.toLocaleString()}</span>
      </div>
      <a href="#" class="btn btn-primary btn-sm read-more-btn">Read Article <i class="fas fa-arrow-right"></i></a>
    </div>
  `;
}

/* ===== RENDER CARDS ===== */
function renderCards(posts) {
  return posts.map(post => {
    const cfg = getCategoryConfig(post.category);
    return `
      <div class="blog-card" data-aos="fade-up" data-aos-delay="0">
        <div class="card-thumb" style="background:${cfg.gradient}">
          <span class="category-badge">${cfg.label.split(' ')[0]}</span>
          <i class="fas ${cfg.icon}"></i>
        </div>
        <div class="card-content">
          <h3 class="card-title">${post.title}</h3>
          <p class="card-desc">${post.desc}</p>
          <a href="#" class="read-more">Read More <i class="fas fa-arrow-right"></i></a>
        </div>
        <div class="card-meta">
          <span><i class="far fa-calendar"></i> ${post.date}</span>
          <span><i class="far fa-clock"></i> ${post.readTime}</span>
          <span><i class="far fa-eye"></i> ${post.views.toLocaleString()}</span>
        </div>
      </div>
    `;
  }).join('');
}

/* ===== FILTER + SORT + SEARCH ===== */
function getFilteredAndSorted() {
  let posts = [...blogPosts].filter(p => !p.featured);

  // Filter by category
  if (currentFilter !== 'all') {
    posts = posts.filter(p => p.category === currentFilter);
  }

  // Search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      getCategoryConfig(p.category).label.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (currentSort) {
    case 'popular':
      posts.sort((a, b) => b.views - a.views);
      break;
    case 'trending':
      posts.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0) || b.views - a.views);
      break;
    case 'newest':
    default:
      posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
  }

  return posts;
}

/* ===== PAGINATION ===== */
function renderPagination(total, page) {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return '';

  let html = '';

  html += `<button class="page-btn page-prev" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>
    <i class="fas fa-chevron-left"></i> Prev
  </button>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === page ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }

  html += `<button class="page-btn page-next" data-page="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>
    Next <i class="fas fa-chevron-right"></i>
  </button>`;

  return html;
}

/* ===== MAIN RENDER ===== */
function render() {
  const allPosts = getFilteredAndSorted();
  const totalPosts = allPosts.length;
  const totalPages = Math.ceil(totalPosts / perPage) || 1;

  // Clamp current page
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const start = (currentPage - 1) * perPage;
  const pagePosts = allPosts.slice(start, start + perPage);

  // Render grid
  if (pagePosts.length) {
    gridEl.className = 'blog-grid' + (currentView === 'list' ? ' list-view' : '');
    gridEl.innerHTML = renderCards(pagePosts);
  } else {
    gridEl.className = 'blog-grid';
    gridEl.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search"></i>
        <h3>No articles found</h3>
        <p>Try adjusting your search or filter.</p>
      </div>
    `;
  }

  // Render pagination
  paginationEl.innerHTML = renderPagination(totalPosts, currentPage);

  // Bind pagination clicks
  paginationEl.querySelectorAll('.page-btn:not(:disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = parseInt(btn.dataset.page);
      if (!isNaN(page) && page !== currentPage) {
        currentPage = page;
        render();
        window.scrollTo({ top: document.querySelector('.blog-controls').offsetTop - 100, behavior: 'smooth' });
      }
    });
  });

  // Refresh AOS for new cards
  if (window.AOS) {
    try { AOS.refresh(); } catch(e) {}
  }
}

/* ===== INIT ===== */
function init() {
  // Page entrance fade
  document.body.classList.remove('page-entering');
  document.body.classList.add('page-entered');

  // Load blog posts from Supabase (will also render)
  loadBlogPosts();

  // Search
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    currentPage = 1;
    render();
  });

  // Category filters
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      currentPage = 1;
      render();
    });
  });

  // Sort
  sortSelect.addEventListener('change', () => {
    currentSort = sortSelect.value;
    currentPage = 1;
    render();
  });

  // View toggle
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view;
      render();
    });
  });

  // Newsletter form
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input').value;
      showToast('Subscribed! (Demo)');
      newsletterForm.reset();
    });
  }

  // Particles
  initParticles();

  // Featured read-more link handler
  if (featuredEl) {
    featuredEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.read-more-btn');
      if (btn) {
        e.preventDefault();
        showToast('Opening article... (Demo)');
      }
    });
  }

  // Card read-more handler (delegated)
  gridEl.addEventListener('click', (e) => {
    const link = e.target.closest('.read-more');
    if (link) {
      e.preventDefault();
      showToast('Opening article... (Demo)');
    }
  });

  // Settings: sync animations toggle hiding featured section
  const animToggle = document.getElementById('sAnimations');
  if (animToggle) {
    const updateAnimVisibility = () => {
      const val = localStorage.getItem('sahyro-animations');
      if (val === 'false') {
        document.querySelector('.blog-featured')?.style.setProperty('display', 'none');
        document.querySelector('.blog-hero .glow-orb')?.style.setProperty('opacity', '0');
      } else {
        document.querySelector('.blog-featured')?.style.removeProperty('display');
        document.querySelector('.blog-hero .glow-orb')?.style.removeProperty('opacity');
      }
    };
    updateAnimVisibility();
    window.addEventListener('storage', updateAnimVisibility);
  }
}

/* ===== PARTICLES ===== */
function initParticles() {
  const canvas = document.getElementById('blog-particles');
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

/* ===== TOAST (reuse from script.js style) ===== */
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

/* ===== BOOT ===== */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
