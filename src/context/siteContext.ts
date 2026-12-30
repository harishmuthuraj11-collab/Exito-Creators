import { createContext, useContext } from 'react';
import type {
  EnquiryItem,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TestimonialItem,
} from '../data/siteData';

export interface AuditLogItem {
  id: string;
  actorEmail: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  createdAt: string;
}

export interface SecurityEventItem {
  id: string;
  ipAddress: string;
  botIdentity: string;
  requestedUrl: string;
  eventType: string;
  actionTaken: 'allowed' | 'challenged' | 'blocked';
  riskScore: number;
  createdAt: string;
}

export interface SecurityConfig {
  totalRequests: number;
  automatedRequests: number;
  blockedRequests: number;
  challengedRequests: number;
  sensitivity: 'low' | 'medium' | 'high';
  rateLimitMax: number;
  blockedIps: string[];
  botAllowlist: string[];
  botBlocklist: string[];
  logs: SecurityEventItem[];
}

export interface DataContextValue {
  services: ServiceItem[];
  projects: ProjectItem[];
  enquiries: EnquiryItem[];
  testimonials: TestimonialItem[];
  teamMembers: TeamMember[];
  siteSettings: SiteSettings;
  mediaLibrary: string[];
  auditLogs: AuditLogItem[];
  securityConfig: SecurityConfig;
  logAdminAction: (actorEmail: string, action: string, resourceType: string, resourceId?: string) => void;
  updateSecurityConfig: (patch: Partial<SecurityConfig>) => void;
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, patch: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => void;
  updateProject: (id: string, patch: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  submitEnquiry: (
    payload: Omit<EnquiryItem, 'id' | 'status' | 'adminNotes' | 'createdAt'>
  ) => Promise<{ savedToDb: boolean; emailSent: boolean }>;
  updateEnquiry: (id: string, patch: Partial<Pick<EnquiryItem, 'status' | 'adminNotes'>>) => void;
  addTestimonial: (t: Omit<TestimonialItem, 'id' | 'createdAt'>) => void;
  updateTestimonial: (id: string, patch: Partial<TestimonialItem>) => void;
  deleteTestimonial: (id: string) => void;
  updateTeamMember: (id: string, patch: Partial<TeamMember>) => void;
  updateSiteSettings: (patch: Partial<SiteSettings>) => void;
  addMediaUrl: (url: string) => void;
}

export const DataContext = createContext<DataContextValue | null>(null);

export function useSiteData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useSiteData must be used inside DataProvider');
  return ctx;
}
