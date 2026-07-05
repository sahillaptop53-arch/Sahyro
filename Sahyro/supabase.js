// ===== SAHYRO SUPABASE CLIENT =====
const SUPABASE_URL = 'https://otgzycoogkmtqtklikqx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im90Z3p5Y29vZ2ttdHF0a2xpa3F4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExMzE4NDUsImV4cCI6MjA5NjcwNzg0NX0.SbHXS9V21iphAFEg4Vpy88vBVOEVkPTMhHoLHJCR6wQ';

// Singleton Supabase client (avoids GoTrueClient multiple instances warning)
let _supabaseClient = null;
function getSupabase() {
  if (typeof supabase === 'undefined') return null;
  if (!_supabaseClient) {
    _supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return _supabaseClient;
}

// ===== API HELPERS =====

// LEADS
async function fetchLeads() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('leads').select('*').order('created_at', { ascending: false });
  if (error) { console.error('fetchLeads error:', error); return []; }
  return data;
}

async function submitLeadForm(data) {
  const sb = getSupabase();
  if (!sb) return null;
  const { error } = await sb.from('leads').insert([{
    name: data.name,
    email: data.email || '',
    phone: data.phone || '',
    service: data.service || '',
    selected_option: data.selected_option || '',
    message: data.message || '',
    source: data.source || 'Contact Form',
    status: 'New'
  }]);
  if (error) { console.error('submitLeadForm error:', error); return null; }
  return true;
}

async function updateLeadStatus(id, status) {
  const sb = getSupabase();
  if (!sb) return false;
  const { error } = await sb.from('leads').update({ status }).eq('id', id);
  if (error) { console.error('updateLead error:', error); return false; }
  return true;
}

// TESTIMONIALS
async function fetchTestimonials() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('testimonials').select('*').order('created_at', { ascending: false });
  if (error) { console.error('fetchTestimonials error:', error); return []; }
  return data;
}

// BLOG
async function fetchBlogPosts() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('blog_posts').select('*, blog_categories(name)').order('created_at', { ascending: false });
  if (error) { console.error('fetchBlogPosts error:', error); return []; }
  return data;
}

// SERVICES
async function fetchServices() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('services').select('*').order('sort_order', { ascending: true });
  if (error) { console.error('fetchServices error:', error); return []; }
  return data;
}

// SETTINGS
async function fetchSettings() {
  const sb = getSupabase();
  if (!sb) return {};
  const { data, error } = await sb.from('site_settings').select('*');
  if (error) { console.error('fetchSettings error:', error); return {}; }
  const map = {};
  data.forEach(s => { map[s.key] = s.value; });
  return map;
}

// AI TOOLS
async function fetchAITools() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('ai_tools').select('*, tool_categories(name)').order('created_at', { ascending: false });
  if (error) { console.error('fetchAITools error:', error); return []; }
  return data;
}

// APP PRODUCTS
async function fetchAppProducts() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('app_products').select('*').order('created_at', { ascending: false });
  if (error) { console.error('fetchAppProducts error:', error); return []; }
  return data;
}

// PORTFOLIO
async function fetchPortfolio() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('portfolio').select('*').order('sort_order', { ascending: true });
  if (error) { console.error('fetchPortfolio error:', error); return []; }
  return data;
}

// BLOG CATEGORIES
async function fetchBlogCategories() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('blog_categories').select('*').order('name', { ascending: true });
  if (error) { console.error('fetchBlogCategories error:', error); return []; }
  return data;
}

// TOOL CATEGORIES
async function fetchToolCategories() {
  const sb = getSupabase();
  if (!sb) return [];
  const { data, error } = await sb.from('tool_categories').select('*').order('sort_order', { ascending: true });
  if (error) { console.error('fetchToolCategories error:', error); return []; }
  return data;
}
