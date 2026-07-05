-- ===== SAHYRO SCHEMA — No demo data =====
-- Drop everything
DROP TABLE IF EXISTS purchases CASCADE;
DROP TABLE IF EXISTS ai_tools CASCADE;
DROP TABLE IF EXISTS tool_categories CASCADE;
DROP TABLE IF EXISTS app_products CASCADE;
DROP TABLE IF EXISTS portfolio CASCADE;
DROP TABLE IF EXISTS blog_posts CASCADE;
DROP TABLE IF EXISTS blog_categories CASCADE;
DROP TABLE IF EXISTS testimonials CASCADE;
DROP TABLE IF EXISTS leads CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS site_settings CASCADE;

-- 1. LEADS (contact form submissions)
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  service TEXT DEFAULT '',
  selected_option TEXT DEFAULT '',
  message TEXT DEFAULT '',
  source TEXT DEFAULT 'Website Inquiry' CHECK (source IN ('Website Inquiry', 'Contact Form', 'WhatsApp', 'Call Back')),
  status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Converted', 'Rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Leads viewable" ON leads FOR SELECT USING (true);
CREATE POLICY "Leads insertable" ON leads FOR INSERT WITH CHECK (true);

-- 2. SERVICES
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT DEFAULT 'fas fa-code',
  description TEXT DEFAULT '',
  features TEXT[] DEFAULT '{}',
  sort_order INT DEFAULT 0
);
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Services viewable" ON services FOR SELECT USING (true);

-- 3. TOOL CATEGORIES
CREATE TABLE tool_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT DEFAULT 'fas fa-robot',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE tool_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Tool cats viewable" ON tool_categories FOR SELECT USING (true);

-- 4. AI TOOLS
CREATE TABLE ai_tools (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT DEFAULT '',
  icon TEXT DEFAULT 'fas fa-robot',
  category_id UUID REFERENCES tool_categories(id),
  price DECIMAL(10,2) DEFAULT 0,
  preview_code TEXT DEFAULT '',
  demo_url TEXT DEFAULT '',
  screenshots TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE ai_tools ENABLE ROW LEVEL SECURITY;
CREATE POLICY "AI tools viewable" ON ai_tools FOR SELECT USING (true);

-- 5. APP PRODUCTS
CREATE TABLE app_products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT DEFAULT '',
  icon TEXT DEFAULT 'fas fa-mobile-alt',
  platform TEXT DEFAULT 'Web' CHECK (platform IN ('Android', 'iOS', 'Web', 'Cross-Platform')),
  price DECIMAL(10,2) DEFAULT 0,
  download_url TEXT DEFAULT '',
  screenshots TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE app_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Apps viewable" ON app_products FOR SELECT USING (true);

-- 6. TESTIMONIALS
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT DEFAULT '',
  content TEXT NOT NULL,
  rating INT DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Testimonials viewable" ON testimonials FOR SELECT USING (true);

-- 7. BLOG CATEGORIES
CREATE TABLE blog_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  post_count INT DEFAULT 0
);
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cats viewable" ON blog_categories FOR SELECT USING (true);

-- 8. BLOG POSTS
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category_id UUID REFERENCES blog_categories(id),
  content TEXT DEFAULT '',
  meta_description TEXT DEFAULT '',
  keywords TEXT DEFAULT '',
  status TEXT DEFAULT 'Draft' CHECK (status IN ('Draft', 'Published')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Posts viewable" ON blog_posts FOR SELECT USING (true);

-- 9. PORTFOLIO
CREATE TABLE portfolio (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Web Development',
  description TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  project_url TEXT DEFAULT '',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Portfolio viewable" ON portfolio FOR SELECT USING (true);

-- 10. SITE SETTINGS
CREATE TABLE site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT DEFAULT ''
);
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Settings viewable" ON site_settings FOR SELECT USING (true);

-- Default settings
INSERT INTO site_settings (key, value) VALUES
  ('site_name', 'Sahyro'),
  ('site_logo', 'Sahyro'),
  ('email', 'hello@sahyro.com'),
  ('phone', '+91-8207348403'),
  ('whatsapp', '+91-8207348403'),
  ('smtp_email', 'noreply@sahyro.com'),
  ('payment_gateway', 'Razorpay');
