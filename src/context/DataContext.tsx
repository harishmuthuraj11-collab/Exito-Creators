import { useEffect, useState, type ReactNode } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_TEAM,
  type EnquiryItem,
  type EnquiryStatus,
  type ProjectItem,
  type ServiceItem,
  type SiteSettings,
  type TeamMember,
  type TestimonialItem,
} from '../data/siteData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { DataContext, type AuditLogItem, type SecurityConfig } from './siteContext';

const STORAGE_KEYS = {
  services: 'exito_services_v1',
  projects: 'exito_projects_v1',
  enquiries: 'exito_enquiries_v1',
  testimonials: 'exito_testimonials_v1',
  team: 'exito_team_v1',
  settings: 'exito_settings_v1',
  media: 'exito_media_v1',
  audit: 'exito_audit_v1',
  security: 'exito_security_v1',
};

const DEFAULT_SECURITY_CONFIG: SecurityConfig = {
  totalRequests: 0,
  automatedRequests: 0,
  blockedRequests: 0,
  challengedRequests: 0,
  sensitivity: 'medium',
  rateLimitMax: 30,
  blockedIps: [],
  botAllowlist: ['Googlebot', 'Bingbot'],
  botBlocklist: [
    'GPTBot',
    'ChatGPT-User',
    'OAI-SearchBot',
    'CCBot',
    'Google-Extended',
    'anthropic-ai',
    'ClaudeBot',
    'Claude-Web',
    'Bytespider',
    'PerplexityBot',
    'Amazonbot',
    'Diffbot',
    'Omgilibot',
    'cohere-ai',
    'YouBot',
    'Applebot-Extended',
  ],
  logs: [],
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ServiceItem[]>(() =>
    readStorage(STORAGE_KEYS.services, INITIAL_SERVICES)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    readStorage(STORAGE_KEYS.projects, INITIAL_PROJECTS)
  );
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(() =>
    readStorage(STORAGE_KEYS.enquiries, [])
  );
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() =>
    readStorage(STORAGE_KEYS.testimonials, [])
  );
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() =>
    readStorage(STORAGE_KEYS.team, INITIAL_TEAM)
  );
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() =>
    readStorage(STORAGE_KEYS.settings, DEFAULT_SITE_SETTINGS)
  );
  const [mediaLibrary, setMediaLibrary] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.media, ['/logo.jpg'])
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(() =>
    readStorage(STORAGE_KEYS.audit, [])
  );
  const [securityConfig, setSecurityConfig] = useState<SecurityConfig>(() =>
    readStorage(STORAGE_KEYS.security, DEFAULT_SECURITY_CONFIG)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services));
  }, [services]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
  }, [enquiries]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.testimonials, JSON.stringify(testimonials));
  }, [testimonials]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.team, JSON.stringify(teamMembers));
  }, [teamMembers]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(siteSettings));
  }, [siteSettings]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.media, JSON.stringify(mediaLibrary));
  }, [mediaLibrary]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.audit, JSON.stringify(auditLogs));
  }, [auditLogs]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.security, JSON.stringify(securityConfig));
  }, [securityConfig]);

  const updateSecurityConfig = (patch: Partial<SecurityConfig>) => {
    setSecurityConfig((prev) => ({ ...prev, ...patch }));
  };

  const logAdminAction = (
    actorEmail: string,
    action: string,
    resourceType: string,
    resourceId?: string
  ) => {
    const entry: AuditLogItem = {
      id: `aud-${Date.now()}`,
      actorEmail,
      action,
      resourceType,
      resourceId,
      createdAt: new Date().toISOString(),
    };
    setAuditLogs((prev) => [entry, ...prev].slice(0, 200));

    if (isSupabaseConfigured && supabase) {
      supabase
        .from('audit_logs')
        .insert([
          {
            actor_email: actorEmail,
            action,
            resource_type: resourceType,
            resource_id: resourceId || null,
          },
        ])
        .then(() => {});
    }
  };

  const addService = (service: Omit<ServiceItem, 'id'>) => {
    const newItem: ServiceItem = { ...service, id: `svc-${Date.now()}` };
    setServices((prev) => [...prev, newItem]);
  };

  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const addProject = (project: Omit<ProjectItem, 'id'>) => {
    const newItem: ProjectItem = { ...project, id: `proj-${Date.now()}` };
    setProjects((prev) => [newItem, ...prev]);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const submitEnquiry = async (
    payload: Omit<EnquiryItem, 'id' | 'status' | 'adminNotes' | 'createdAt'>
  ): Promise<{ savedToDb: boolean; emailSent: boolean }> => {
    const record: EnquiryItem = {
      ...payload,
      id: `enq-${Date.now()}`,
      status: 'New' as EnquiryStatus,
      adminNotes: '',
      createdAt: new Date().toISOString(),
    };

    setEnquiries((prev) => [record, ...prev]);

    let savedToDb = false;
    let emailSent = false;

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('enquiries').insert([
        {
          full_name: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          organization: payload.organization,
          service_required: payload.serviceRequired,
          budget: payload.budget,
          description: payload.description,
          status: 'New',
        },
      ]);
      if (!error) savedToDb = true;
    }

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${siteSettings.contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Enquiry from ${payload.fullName} — EXITO CREATORS`,
          _template: 'table',
          name: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          organization: payload.organization || 'Not specified',
          service: payload.serviceRequired,
          budget: payload.budget || 'Not specified',
          message: payload.description,
        }),
      });
      if (res.ok) emailSent = true;
    } catch {
      emailSent = false;
    }

    return { savedToDb, emailSent };
  };

  const updateEnquiry = (
    id: string,
    patch: Partial<Pick<EnquiryItem, 'status' | 'adminNotes'>>
  ) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const addTestimonial = (t: Omit<TestimonialItem, 'id' | 'createdAt'>) => {
    setTestimonials((prev) => [
      { ...t, id: `test-${Date.now()}`, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  const updateTestimonial = (id: string, patch: Partial<TestimonialItem>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTeamMember = (id: string, patch: Partial<TeamMember>) => {
    setTeamMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const updateSiteSettings = (patch: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...patch }));
  };

  const addMediaUrl = (url: string) => {
    if (url.trim() && !mediaLibrary.includes(url.trim())) {
      setMediaLibrary((prev) => [url.trim(), ...prev]);
    }
  };

  return (
    <DataContext.Provider
      value={{
        services,
        projects,
        enquiries,
        testimonials,
        teamMembers,
        siteSettings,
        mediaLibrary,
        auditLogs,
        securityConfig,
        logAdminAction,
        updateSecurityConfig,
        addService,
        updateService,
        deleteService,
        addProject,
        updateProject,
        deleteProject,
        submitEnquiry,
        updateEnquiry,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        updateTeamMember,
        updateSiteSettings,
        addMediaUrl,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
