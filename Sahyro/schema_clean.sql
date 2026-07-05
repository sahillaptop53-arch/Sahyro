-- SAHYRO SCHEMA — Copy ALL and run in Supabase SQL Editor
-- ========================================================

CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT DEFAULT '',
  plan TEXT DEFAULT 'Basic' CHECK (plan IN ('Basic', 'Pro', 'Enterprise')),
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Trial', 'Expired')),
  website_count INT DEFAULT 0,
  password_hash TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users viewable" ON users FOR SELECT USING (true);
CREATE POLICY "Users insertable" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Users updatable" ON users FOR UPDATE USING (true);
INSERT INTO users (name, email, phone, plan, status, website_count) VALUES
  ('Rahul Sharma', 'rahul@email.com', '+91-9876543210', 'Pro', 'Active', 3),
  ('Priya Patel', 'priya@email.com', '+91-8765432109', 'Basic', 'Trial', 1),
  ('Amit Kumar', 'amit@email.com', '+91-7654321098', 'Enterprise', 'Active', 5),
  ('Sunil Verma', 'sunil@email.com', '+91-6543210987', 'Pro', 'Expired', 2),
  ('Neha Singh', 'neha@email.com', '+91-5432109876', 'Basic', 'Active', 1);

CREATE TABLE websites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  domain TEXT DEFAULT '',
  template TEXT DEFAULT 'Business',
  ssl_status TEXT DEFAULT 'Missing' CHECK (ssl_status IN ('Active', 'Missing')),
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Draft', 'Pending', 'Live')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE websites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Websites viewable" ON websites FOR SELECT USING (true);
CREATE POLICY "Websites insertable" ON websites FOR INSERT WITH CHECK (true);
INSERT INTO websites (user_id, name, domain, template, ssl_status, status)
SELECT id, 'Tech Solutions', 'techsolutions.com', 'Business', 'Active', 'Live' FROM users WHERE email='rahul@email.com' UNION ALL
SELECT id, 'Art Gallery', 'artgallery.com', 'Portfolio', 'Missing', 'Pending' FROM users WHERE email='priya@email.com' UNION ALL
SELECT id, 'FitLife Gym', 'fitlife.in', 'Business', 'Active', 'Live' FROM users WHERE email='amit@email.com' UNION ALL
SELECT id, 'Green Mart', 'greenmart.com', 'E-commerce', 'Active', 'Live' FROM users WHERE email='neha@email.com';

CREATE TABLE subscription_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  price DECIMAL(10,2) NOT NULL,
  features TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Plans viewable" ON subscription_plans FOR SELECT USING (true);
CREATE POLICY "Plans insertable" ON subscription_plans FOR INSERT WITH CHECK (true);
CREATE POLICY "Plans updatable" ON subscription_plans FOR UPDATE USING (true);
CREATE POLICY "Plans deletable" ON subscription_plans FOR DELETE USING (true);
INSERT INTO subscription_plans (name, price, features, is_featured) VALUES
  ('Basic', 5999, ARRAY['1 Website', 'Basic SEO', 'Email Support', 'SSL Certificate'], false),
  ('Pro', 12000, ARRAY['3 Websites', 'Advanced SEO', 'Priority Support', 'SSL + CDN', 'Custom Domain'], true),
  ('Enterprise', 25000, ARRAY['Unlimited Websites', 'Premium SEO', '24/7 Support', 'SSL + CDN + Backup', 'Dedicated Manager'], false);

CREATE TABLE payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  invoice_no TEXT UNIQUE NOT NULL,
  plan TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method TEXT DEFAULT 'Razorpay',
  gst_number TEXT DEFAULT '',
  date TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Paid', 'Pending', 'Overdue'))
);
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Payments viewable" ON payments FOR SELECT USING (true);
CREATE POLICY "Payments insertable" ON payments FOR INSERT WITH CHECK (true);
INSERT INTO payments (user_id, invoice_no, plan, amount, payment_method, status)
SELECT id, '#INV-001', 'Pro', 12000, 'Razorpay', 'Paid' FROM users WHERE email='rahul@email.com' UNION ALL
SELECT id, '#INV-002', 'Basic', 5999, 'PhonePe', 'Pending' FROM users WHERE email='priya@email.com' UNION ALL
SELECT id, '#INV-003', 'Enterprise', 25000, 'Razorpay', 'Paid' FROM users WHERE email='amit@email.com' UNION ALL
SELECT id, '#INV-004', 'Pro', 12000, 'Bank Transfer', 'Overdue' FROM users WHERE email='sunil@email.com' UNION ALL
SELECT id, '#INV-005', 'Basic', 5999, 'Razorpay', 'Paid' FROM users WHERE email='neha@email.com';

CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  source TEXT DEFAULT 'Website Inquiry' CHECK (source IN ('Website Inquiry', 'Contact Form', 'WhatsApp', 'Call Back')),
  status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Converted', 'Rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Leads viewable" ON leads FOR SELECT USING (true);
CREATE POLICY "Leads insertable" ON leads FOR INSERT WITH CHECK (true);
INSERT INTO leads (name, email, phone, source, status) VALUES
  ('Vikram Joshi', 'vikram@email.com', '+91-9876543210', 'Website Inquiry', 'New'),
  ('Meera Kapoor', 'meera@email.com', '+91-8765432109', 'Contact Form', 'Contacted'),
  ('Rajesh Gupta', 'rajesh@email.com', '+91-7654321098', 'WhatsApp', 'Converted'),
  ('Ananya Reddy', 'ananya@email.com', '+91-6543210987', 'Call Back', 'New'),
  ('Suresh Patel', 'suresh@email.com', '+91-5432109876', 'Website Inquiry', 'Rejected');

CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT DEFAULT '',
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Messages viewable" ON messages FOR SELECT USING (true);
CREATE POLICY "Messages insertable" ON messages FOR INSERT WITH CHECK (true);
INSERT INTO messages (name, email, subject, message) VALUES
  ('Rahul Sharma', 'rahul@email.com', 'Website redesign', 'I want to redesign my website.'),
  ('Priya Patel', 'priya@email.com', 'New project', 'Need e-commerce website.'),
  ('Amit Kumar', 'amit@email.com', 'Support', 'Website is down.');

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
CREATE POLICY "Testimonials insertable" ON testimonials FOR INSERT WITH CHECK (true);
CREATE POLICY "Testimonials updatable" ON testimonials FOR UPDATE USING (true);
CREATE POLICY "Testimonials deletable" ON testimonials FOR DELETE USING (true);
INSERT INTO testimonials (name, role, content, rating) VALUES
  ('Rahul Sharma', 'CEO, TechCorp', 'Amazing website from Sahyro!', 5),
  ('Priya Patel', 'Founder', 'Stunning portfolio website.', 5);

CREATE TABLE blog_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  post_count INT DEFAULT 0
);
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cats viewable" ON blog_categories FOR SELECT USING (true);
CREATE POLICY "Cats insertable" ON blog_categories FOR INSERT WITH CHECK (true);
CREATE POLICY "Cats updatable" ON blog_categories FOR UPDATE USING (true);
CREATE POLICY "Cats deletable" ON blog_categories FOR DELETE USING (true);
INSERT INTO blog_categories (name, post_count) VALUES
  ('Design', 12), ('AI', 8), ('Marketing', 6), ('Technology', 10);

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
CREATE POLICY "Posts insertable" ON blog_posts FOR INSERT WITH CHECK (true);
CREATE POLICY "Posts updatable" ON blog_posts FOR UPDATE USING (true);
CREATE POLICY "Posts deletable" ON blog_posts FOR DELETE USING (true);
INSERT INTO blog_posts (title, category_id, meta_description, status)
SELECT 'Web Design Trends 2026', id, 'Top trends', 'Published' FROM blog_categories WHERE name='Design' UNION ALL
SELECT 'AI in Business Guide', id, 'AI guide', 'Published' FROM blog_categories WHERE name='AI';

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
CREATE POLICY "Services insertable" ON services FOR INSERT WITH CHECK (true);
CREATE POLICY "Services updatable" ON services FOR UPDATE USING (true);
CREATE POLICY "Services deletable" ON services FOR DELETE USING (true);
INSERT INTO services (name, icon, description, sort_order) VALUES
  ('Website Development', 'fas fa-globe', 'Modern responsive websites.', 1),
  ('App Development', 'fas fa-mobile-alt', 'Cross-platform mobile apps.', 2),
  ('AI Solutions', 'fas fa-brain', 'AI-powered tools.', 3),
  ('UI/UX Design', 'fas fa-paint-brush', 'Beautiful interfaces.', 4),
  ('Social Media', 'fas fa-hashtag', 'Social media management.', 5);

CREATE TABLE tickets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ticket_no TEXT UNIQUE NOT NULL,
  client_name TEXT NOT NULL,
  email TEXT DEFAULT '',
  subject TEXT NOT NULL,
  priority TEXT DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  status TEXT DEFAULT 'Open' CHECK (status IN ('Open', 'In Progress', 'Closed')),
  description TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Tickets viewable" ON tickets FOR SELECT USING (true);
CREATE POLICY "Tickets insertable" ON tickets FOR INSERT WITH CHECK (true);
INSERT INTO tickets (ticket_no, client_name, subject, priority, status) VALUES
  ('#TK-001', 'Rahul Sharma', 'Website down', 'High', 'Open'),
  ('#TK-002', 'Priya Patel', 'Domain transfer', 'Medium', 'In Progress'),
  ('#TK-003', 'Neha Singh', 'Billing inquiry', 'Low', 'Closed');

CREATE TABLE domains (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  domain TEXT NOT NULL,
  expiry TIMESTAMPTZ,
  ssl_status TEXT DEFAULT 'Missing' CHECK (ssl_status IN ('Active', 'Missing')),
  dns_configured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE domains ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Domains viewable" ON domains FOR SELECT USING (true);
INSERT INTO domains (user_id, domain, expiry, ssl_status, dns_configured)
SELECT id, 'techsolutions.com', '2026-12-15'::timestamptz, 'Active', true FROM users WHERE email='rahul@email.com' UNION ALL
SELECT id, 'artgallery.com', '2027-01-10'::timestamptz, 'Missing', false FROM users WHERE email='priya@email.com' UNION ALL
SELECT id, 'fitlife.in', '2027-03-20'::timestamptz, 'Active', true FROM users WHERE email='amit@email.com';

CREATE TABLE site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT DEFAULT ''
);
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Settings viewable" ON site_settings FOR SELECT USING (true);
INSERT INTO site_settings (key, value) VALUES
  ('site_name', 'Sahyro'), ('site_logo', 'Sahyro'),
  ('email', 'hello@sahyro.com'), ('phone', '+91-9876543210'),
  ('whatsapp', '+91-9876543210'), ('smtp_email', 'noreply@sahyro.com'),
  ('payment_gateway', 'Razorpay');

CREATE TABLE activity_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  action TEXT NOT NULL,
  admin_name TEXT DEFAULT 'Admin',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Logs viewable" ON activity_logs FOR SELECT USING (true);
CREATE POLICY "Logs insertable" ON activity_logs FOR INSERT WITH CHECK (true);

CREATE TABLE login_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  ip_address TEXT DEFAULT '',
  device TEXT DEFAULT '',
  location TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE login_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Login history viewable" ON login_history FOR SELECT USING (true);

CREATE TABLE tool_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT DEFAULT 'fas fa-robot',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE tool_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Tool cats viewable" ON tool_categories FOR SELECT USING (true);
CREATE POLICY "Tool cats insertable" ON tool_categories FOR INSERT WITH CHECK (true);
INSERT INTO tool_categories (name, icon, sort_order) VALUES
  ('Chatbots', 'fas fa-comment-dots', 1), ('Image Generation', 'fas fa-image', 2),
  ('Voice & Audio', 'fas fa-microphone', 3), ('Automation', 'fas fa-cogs', 4),
  ('Data Analysis', 'fas fa-chart-bar', 5), ('Writing & Content', 'fas fa-pen-fancy', 6);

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
CREATE POLICY "AI tools insertable" ON ai_tools FOR INSERT WITH CHECK (true);
INSERT INTO ai_tools (name, slug, description, icon, category_id, price, preview_code, status)
SELECT 'Smart Chatbot Pro', 'smart-chatbot-pro', 'AI chatbot with context awareness.', 'fas fa-comment-dots', id, 4999, 'chatbot', 'Active' FROM tool_categories WHERE name='Chatbots' UNION ALL
SELECT 'AI Image Studio', 'ai-image-studio', 'Generate images from text.', 'fas fa-image', id, 7999, 'imagegen', 'Active' FROM tool_categories WHERE name='Image Generation' UNION ALL
SELECT 'VoiceForge', 'voiceforge', 'Text-to-speech and STT.', 'fas fa-microphone', id, 5999, 'voice', 'Active' FROM tool_categories WHERE name='Voice & Audio' UNION ALL
SELECT 'Workflow Automator', 'workflow-automator', 'Automate repetitive tasks.', 'fas fa-cogs', id, 9999, 'automation', 'Active' FROM tool_categories WHERE name='Automation';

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
CREATE POLICY "Apps insertable" ON app_products FOR INSERT WITH CHECK (true);
INSERT INTO app_products (name, slug, description, icon, platform, price, status) VALUES
  ('Billing Manager Pro', 'billing-manager-pro', 'Billing & invoice system.', 'fas fa-file-invoice', 'Android', 3999, 'Active'),
  ('POS System Lite', 'pos-system-lite', 'Point-of-sale system.', 'fas fa-cash-register', 'Android', 2999, 'Active'),
  ('TaskFlow', 'taskflow', 'Project management.', 'fas fa-tasks', 'Cross-Platform', 4999, 'Active'),
  ('Ecommerce Starter Kit', 'ecommerce-starter-kit', 'Ready-to-launch e-commerce.', 'fas fa-shopping-cart', 'Web', 9999, 'Active');

CREATE TABLE purchases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  item_type TEXT NOT NULL CHECK (item_type IN ('ai_tool', 'app_product')),
  item_id UUID NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method TEXT DEFAULT 'Razorpay',
  status TEXT DEFAULT 'Completed' CHECK (status IN ('Completed', 'Refunded', 'Pending')),
  purchased_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Purchases viewable" ON purchases FOR SELECT USING (true);
CREATE POLICY "Purchases insertable" ON purchases FOR INSERT WITH CHECK (true);

-- Helper: auto-update website_count
CREATE OR REPLACE FUNCTION update_user_website_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $func$
BEGIN
  UPDATE users SET website_count = (SELECT COUNT(*) FROM websites WHERE user_id = NEW.user_id) WHERE id = NEW.user_id;
  RETURN NEW;
END;
$func$;

CREATE TRIGGER trg_update_website_count
AFTER INSERT OR DELETE ON websites
FOR EACH ROW EXECUTE FUNCTION update_user_website_count();

-- 20. PORTFOLIO PROJECTS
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
CREATE POLICY "Portfolio insertable" ON portfolio FOR INSERT WITH CHECK (true);
CREATE POLICY "Portfolio updatable" ON portfolio FOR UPDATE USING (true);
CREATE POLICY "Portfolio deletable" ON portfolio FOR DELETE USING (true);
INSERT INTO portfolio (title, category, description, sort_order) VALUES
  ('TechCorp Website', 'Web Development', 'Modern corporate website for TechCorp with AI chatbot integration.', 1),
  ('FitLife App', 'Mobile App', 'Cross-platform fitness app with workout tracking and nutrition planning.', 2),
  ('GreenMart E-commerce', 'E-commerce', 'Full-featured e-commerce platform for organic products.', 3);
