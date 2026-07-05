-- ===== SAHYRO SECURITY SETUP =====
-- Run this in Supabase SQL Editor AFTER the main schema

-- ===== 1. ADMIN PASSWORD (stored in site_settings) =====
INSERT INTO site_settings (key, value) VALUES ('admin_password', 'sahyro@2026')
ON CONFLICT (key) DO UPDATE SET value = 'sahyro@2026';

-- ===== 2. TIGHTEN RLS — Commented out: write policies kept for now =====
-- Uncomment these and implement admin_exec() RPC in admin.js when ready for production hardening
-- DROP POLICY IF EXISTS "Users insertable" ON users;
-- DROP POLICY IF EXISTS "Users updatable" ON users;
-- DROP POLICY IF EXISTS "Websites insertable" ON websites;
-- DROP POLICY IF EXISTS "Websites updatable" ON websites;
-- DROP POLICY IF EXISTS "Payments insertable" ON payments;
-- DROP POLICY IF EXISTS "Posts insertable" ON blog_posts;
-- DROP POLICY IF EXISTS "Posts updatable" ON blog_posts;
-- DROP POLICY IF EXISTS "Posts deletable" ON blog_posts;
-- DROP POLICY IF EXISTS "Cats insertable" ON blog_categories;
-- DROP POLICY IF EXISTS "Cats updatable" ON blog_categories;
-- DROP POLICY IF EXISTS "Cats deletable" ON blog_categories;
-- DROP POLICY IF EXISTS "Domains updatable" ON domains;
-- DROP POLICY IF EXISTS "Settings updatable" ON site_settings;
-- DROP POLICY IF EXISTS "Logs insertable" ON activity_logs;
-- DROP POLICY IF EXISTS "AI tools insertable" ON ai_tools;
-- DROP POLICY IF EXISTS "AI tools updatable" ON ai_tools;
-- DROP POLICY IF EXISTS "Apps insertable" ON app_products;
-- DROP POLICY IF EXISTS "Purchases insertable" ON purchases;
-- DROP POLICY IF EXISTS "Tool cats insertable" ON tool_categories;
-- DROP POLICY IF EXISTS "Tool cats updatable" ON tool_categories;
-- DROP POLICY IF EXISTS "Services insertable" ON services;
-- DROP POLICY IF EXISTS "Services updatable" ON services;
-- DROP POLICY IF EXISTS "Services deletable" ON services;
-- DROP POLICY IF EXISTS "Testimonials insertable" ON testimonials;
-- DROP POLICY IF EXISTS "Testimonials updatable" ON testimonials;
-- DROP POLICY IF EXISTS "Testimonials deletable" ON testimonials;
-- DROP POLICY IF EXISTS "Subs insertable" ON subscription_plans;
-- DROP POLICY IF EXISTS "Subs updatable" ON subscription_plans;
-- DROP POLICY IF EXISTS "Subs deletable" ON subscription_plans;
-- DROP POLICY IF EXISTS "Portfolio insertable" ON portfolio;
-- DROP POLICY IF EXISTS "Portfolio updatable" ON portfolio;
-- DROP POLICY IF EXISTS "Portfolio deletable" ON portfolio;

-- USERS (admin only)
DROP POLICY IF EXISTS "Users insertable" ON users;
DROP POLICY IF EXISTS "Users updatable" ON users;

-- WEBSITES (admin only)
DROP POLICY IF EXISTS "Websites insertable" ON websites;
DROP POLICY IF EXISTS "Websites updatable" ON websites;

-- PAYMENTS (admin only)
DROP POLICY IF EXISTS "Payments insertable" ON payments;

-- BLOG POSTS (admin only)
DROP POLICY IF EXISTS "Posts insertable" ON blog_posts;
DROP POLICY IF EXISTS "Posts updatable" ON blog_posts;
DROP POLICY IF EXISTS "Posts deletable" ON blog_posts;

-- BLOG CATEGORIES (admin only)
DROP POLICY IF EXISTS "Cats insertable" ON blog_categories;
DROP POLICY IF EXISTS "Cats updatable" ON blog_categories;
DROP POLICY IF EXISTS "Cats deletable" ON blog_categories;

-- DOMAINS (admin only)
DROP POLICY IF EXISTS "Domains updatable" ON domains;

-- SETTINGS (admin only)
DROP POLICY IF EXISTS "Settings updatable" ON site_settings;

-- ACTIVITY LOGS (admin only)
DROP POLICY IF EXISTS "Logs insertable" ON activity_logs;

-- AI TOOLS (admin only)
DROP POLICY IF EXISTS "AI tools insertable" ON ai_tools;
DROP POLICY IF EXISTS "AI tools updatable" ON ai_tools;

-- APP PRODUCTS (admin only)
DROP POLICY IF EXISTS "Apps insertable" ON app_products;

-- PURCHASES (admin only)
DROP POLICY IF EXISTS "Purchases insertable" ON purchases;

-- TOOL CATEGORIES (admin only)
DROP POLICY IF EXISTS "Tool cats insertable" ON tool_categories;
DROP POLICY IF EXISTS "Tool cats updatable" ON tool_categories;

-- SERVICES (admin only)
DROP POLICY IF EXISTS "Services insertable" ON services;
DROP POLICY IF EXISTS "Services updatable" ON services;
DROP POLICY IF EXISTS "Services deletable" ON services;

-- TESTIMONIALS (admin only)
DROP POLICY IF EXISTS "Testimonials insertable" ON testimonials;
DROP POLICY IF EXISTS "Testimonials updatable" ON testimonials;
DROP POLICY IF EXISTS "Testimonials deletable" ON testimonials;

-- SUBSCRIPTION PLANS (admin only)
DROP POLICY IF EXISTS "Subs insertable" ON subscription_plans;
DROP POLICY IF EXISTS "Subs updatable" ON subscription_plans;
DROP POLICY IF EXISTS "Subs deletable" ON subscription_plans;

-- PORTFOLIO (admin only)
DROP POLICY IF EXISTS "Portfolio insertable" ON portfolio;
DROP POLICY IF EXISTS "Portfolio updatable" ON portfolio;
DROP POLICY IF EXISTS "Portfolio deletable" ON portfolio;

-- TICKETS (keep insertable for public support form)
-- DROP POLICY IF EXISTS "Tickets insertable" ON tickets; -- KEPT FOR PUBLIC

-- LEADS (keep insertable for public inquiries)
-- DROP POLICY IF EXISTS "Leads insertable" ON leads; -- KEPT FOR PUBLIC

-- MESSAGES (keep insertable for contact form)
-- KEPT: CREATE POLICY "Messages insertable" ON messages FOR INSERT WITH CHECK (true);

-- ===== 3. CREATE ADMIN SESSIONS TABLE =====
CREATE TABLE IF NOT EXISTS admin_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  token TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '24 hours')
);
ALTER TABLE admin_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Sessions viewable" ON admin_sessions;
CREATE POLICY "Sessions viewable" ON admin_sessions FOR SELECT USING (true);
DROP POLICY IF EXISTS "Sessions insertable" ON admin_sessions;
CREATE POLICY "Sessions insertable" ON admin_sessions FOR INSERT WITH CHECK (true);

-- ===== 4. SECURITY DEFINER FUNCTION for admin writes =====
CREATE OR REPLACE FUNCTION admin_exec(sql_query TEXT, admin_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $func$
DECLARE
  result JSONB;
  token_valid BOOLEAN;
BEGIN
  -- Verify admin token
  SELECT EXISTS (SELECT 1 FROM admin_sessions WHERE token = admin_token AND expires_at > NOW()) INTO token_valid;
  IF NOT token_valid THEN
    RETURN jsonb_build_object('error', 'Unauthorized: invalid or expired admin token');
  END IF;
  
  -- Execute the query
  BEGIN
    EXECUTE sql_query;
    RETURN jsonb_build_object('success', true);
  EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('error', SQLERRM);
  END;
END;
$func$;
