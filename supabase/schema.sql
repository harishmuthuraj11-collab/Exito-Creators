-- ============================================================================
-- EXITO CREATORS — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper trigger for updated_at timestamps
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. PROFILES (Admin & Staff Roles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'manager', 'member')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. SERVICES
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_status_order ON public.services(status, display_order);

CREATE TRIGGER trg_services_updated_at
BEFORE UPDATE ON public.services
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. PROJECTS
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Websites', 'Applications', 'AI Projects', 'Business Solutions', 'Academic Projects')),
  description TEXT NOT NULL,
  technologies TEXT[] NOT NULL DEFAULT '{}',
  thumbnail_url TEXT,
  gallery TEXT[] NOT NULL DEFAULT '{}',
  live_url TEXT,
  github_url TEXT,
  project_status TEXT NOT NULL DEFAULT 'Completed' CHECK (project_status IN ('Completed', 'Internal Product', 'Prototype', 'Ongoing')),
  completion_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_category_status ON public.projects(category, project_status);

CREATE TRIGGER trg_projects_updated_at
BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. ENQUIRIES
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  organization TEXT,
  service_required TEXT NOT NULL,
  budget TEXT,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Discussion', 'Quotation Sent', 'Approved', 'In Progress', 'Completed')),
  admin_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON public.enquiries(status, created_at DESC);

CREATE TRIGGER trg_enquiries_updated_at
BEFORE UPDATE ON public.enquiries
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. TESTIMONIALS
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  client_role TEXT NOT NULL,
  organization TEXT,
  testimonial TEXT NOT NULL,
  image_url TEXT,
  approval_status TEXT NOT NULL DEFAULT 'pending' CHECK (approval_status IN ('approved', 'pending', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. TEAM MEMBERS
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  display_order INTEGER NOT NULL DEFAULT 0
);

-- 7. SITE SETTINGS
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT UNIQUE NOT NULL,
  setting_value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_site_settings_updated_at
BEFORE UPDATE ON public.site_settings
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. IMMUTABLE AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- 9. PRIVATE STORAGE BUCKET (Signed URLs only)
INSERT INTO storage.buckets (id, name, public)
VALUES ('private-assets', 'private-assets', false)
ON CONFLICT (id) DO NOTHING;

-- 10. SECURITY EVENTS (AI Bot & Inspection Monitoring)
CREATE TABLE IF NOT EXISTS public.security_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_address TEXT NOT NULL,
  bot_identity TEXT NOT NULL DEFAULT 'Unknown',
  user_agent TEXT,
  requested_url TEXT NOT NULL,
  event_type TEXT NOT NULL,
  action_taken TEXT NOT NULL CHECK (action_taken IN ('allowed', 'challenged', 'blocked')),
  risk_score INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_security_events_created ON public.security_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_events_ip ON public.security_events(ip_address);

-- 11. SECURITY RULES (IP Blocklist, Bot Allowlist/Blocklist, Sensitivity Config)
CREATE TABLE IF NOT EXISTS public.security_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_type TEXT NOT NULL CHECK (rule_type IN ('ip_block', 'bot_allow', 'bot_block', 'config')),
  value TEXT NOT NULL,
  reason TEXT DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_security_rules_updated_at
BEFORE UPDATE ON public.security_rules
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_rules ENABLE ROW LEVEL SECURITY;

-- Helper function to check admin/manager role
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'manager')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Public read policies (published content only)
CREATE POLICY "Public read published services" ON public.services
  FOR SELECT USING (status = 'published' OR public.is_admin());

CREATE POLICY "Public read projects" ON public.projects
  FOR SELECT USING (true);

CREATE POLICY "Public read approved testimonials" ON public.testimonials
  FOR SELECT USING (approval_status = 'approved' OR public.is_admin());

CREATE POLICY "Public read team members" ON public.team_members
  FOR SELECT USING (true);

CREATE POLICY "Public read site settings" ON public.site_settings
  FOR SELECT USING (true);

-- Public enquiry submission (INSERT only; no public SELECT/UPDATE/DELETE)
CREATE POLICY "Public can submit enquiries" ON public.enquiries
  FOR INSERT WITH CHECK (true);

-- Admin-only full management policies (users can read own profile only; no self-escalation)
CREATE POLICY "Users read own profile or admin" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Admins manage profiles" ON public.profiles
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins read audit logs" ON public.audit_logs
  FOR SELECT USING (public.is_admin());

CREATE POLICY "Admins insert audit logs" ON public.audit_logs
  FOR INSERT WITH CHECK (public.is_admin());

CREATE POLICY "Admins manage private storage objects" ON storage.objects
  FOR ALL USING (bucket_id = 'private-assets' AND public.is_admin());

CREATE POLICY "Admins manage security events" ON public.security_events
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage security rules" ON public.security_rules
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage services" ON public.services
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage projects" ON public.projects
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage enquiries" ON public.enquiries
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage testimonials" ON public.testimonials
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage team members" ON public.team_members
  FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage site settings" ON public.site_settings
  FOR ALL USING (public.is_admin());
