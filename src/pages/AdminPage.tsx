import { useState, type FormEvent } from 'react';
import {
  LayoutDashboard,
  Layers,
  FolderKanban,
  Inbox,
  MessageSquareQuote,
  Users,
  FileEdit,
  Image as ImageIcon,
  Search as SearchIcon,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Download,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  ENQUIRY_STATUS_FLOW,
  PROJECT_CATEGORIES,
  type EnquiryStatus,
  type ProjectCategory,
  type ProjectStatus,
} from '../data/siteData';
import { useSiteData } from '../context/siteContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type AdminTab =
  | 'overview'
  | 'services'
  | 'projects'
  | 'enquiries'
  | 'testimonials'
  | 'team'
  | 'content'
  | 'media'
  | 'seo'
  | 'security'
  | 'audit'
  | 'account';

const ADMIN_TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'services', label: 'Services Management', icon: Layers },
  { id: 'projects', label: 'Project Management', icon: FolderKanban },
  { id: 'enquiries', label: 'Client Enquiries', icon: Inbox },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'team', label: 'Team Management', icon: Users },
  { id: 'content', label: 'Website Content', icon: FileEdit },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'seo', label: 'SEO Management', icon: SearchIcon },
  { id: 'security', label: 'Security Monitor', icon: ShieldCheck },
  { id: 'audit', label: 'Audit Logs', icon: ShieldCheck },
  { id: 'account', label: 'Account Settings', icon: Settings },
];

export default function AdminPage() {
  const {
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
    deleteProject,
    updateEnquiry,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    updateTeamMember,
    updateSiteSettings,
    addMediaUrl,
  } = useSiteData();

  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem('exito_admin_auth') === '1'
  );
  const [loginEmail, setLoginEmail] = useState('exitocreator@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [enquiryFilter, setEnquiryFilter] = useState<string>('All');
  const [enquirySearch, setEnquirySearch] = useState('');

  // New Service form
  const [newSvcTitle, setNewSvcTitle] = useState('');
  const [newSvcDesc, setNewSvcDesc] = useState('');

  // New Project form
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCat, setNewProjCat] = useState<ProjectCategory>('Websites');
  const [newProjStatus, setNewProjStatus] = useState<ProjectStatus>('Completed');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjTech, setNewProjTech] = useState('React, TypeScript, Tailwind CSS');

  // New Testimonial form
  const [newTestName, setNewTestName] = useState('');
  const [newTestRole, setNewTestRole] = useState('');
  const [newTestOrg, setNewTestOrg] = useState('');
  const [newTestBody, setNewTestBody] = useState('');

  // Media URL input
  const [newMedia, setNewMedia] = useState('');

  // Security Monitor inputs
  const [blockIpInput, setBlockIpInput] = useState('');
  const [allowBotInput, setAllowBotInput] = useState('');
  const [blockBotInput, setBlockBotInput] = useState('');

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });
      if (error) {
        setLoginError(error.message);
        return;
      }
      sessionStorage.setItem('exito_admin_auth', '1');
      logAdminAction(loginEmail, 'ADMIN_LOGIN', 'auth');
      setAuthenticated(true);
      return;
    }

    if (loginEmail.trim() && loginPassword.trim().length >= 6) {
      sessionStorage.setItem('exito_admin_auth', '1');
      logAdminAction(loginEmail, 'ADMIN_LOGIN_LOCAL', 'auth');
      setAuthenticated(true);
    } else {
      setLoginError('Enter your admin email and a password (min 6 characters).');
    }
  };

  const handleLogout = async () => {
    logAdminAction(loginEmail, 'ADMIN_LOGOUT', 'auth');
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    sessionStorage.removeItem('exito_admin_auth');
    setAuthenticated(false);
  };

  const exportEnquiriesCsv = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Organization', 'Service', 'Budget', 'Status', 'Created'];
    const rows = enquiries.map((e) => [
      e.id,
      e.fullName,
      e.email,
      e.phone,
      e.organization,
      e.serviceRequired,
      e.budget,
      e.status,
      e.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exito-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080808] px-4 pt-20 text-white">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-8 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-gradient text-[#080808]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold">Admin Portal</h1>
              <p className="text-xs text-[#999999]">
                {isSupabaseConfigured ? 'Supabase Auth Protected' : 'Local Session Mode'}
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="adm-email" className="block text-xs text-[#C7C7C7]">
              Admin Email
            </label>
            <input
              id="adm-email"
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white focus:border-[#FFC107] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="adm-pass" className="block text-xs text-[#C7C7C7]">
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white focus:border-[#FFC107] focus:outline-none"
            />
          </div>

          {loginError && <p className="text-xs text-rose-400">{loginError}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-gold-gradient py-3 text-xs font-bold text-[#080808] cursor-pointer"
          >
            Sign In to Dashboard
          </button>
        </form>
      </div>
    );
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;
  const pendingEnquiriesCount = enquiries.filter((e) => e.status !== 'Completed').length;
  const completedProjectsCount = projects.filter((p) => p.projectStatus === 'Completed').length;
  const activeServicesCount = services.filter((s) => s.status === 'published').length;

  const filteredEnquiries = enquiries.filter((e) => {
    const matchStatus = enquiryFilter === 'All' || e.status === enquiryFilter;
    const q = enquirySearch.toLowerCase();
    const matchQ =
      !q ||
      e.fullName.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.serviceRequired.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-[#171717] p-4 space-y-1">
              <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#999999]">
                EXITO Admin
              </p>
              {ADMIN_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'bg-gold-gradient font-bold text-[#080808]'
                        : 'text-[#C7C7C7] hover:bg-[#202020] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleLogout}
                className="mt-4 flex w-full items-center gap-3 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs font-medium text-rose-300 hover:bg-rose-500/10 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="lg:col-span-9 space-y-6">
            {activeTab === 'overview' && (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { label: 'Total Enquiries', value: enquiries.length },
                    { label: 'New Enquiries', value: newEnquiriesCount },
                    { label: 'Pending Enquiries', value: pendingEnquiriesCount },
                    { label: 'Completed Projects', value: completedProjectsCount },
                    { label: 'Active Services', value: activeServicesCount },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-[#171717] p-5"
                    >
                      <p className="text-xs text-[#999999]">{stat.label}</p>
                      <p className="mt-2 font-display text-3xl font-bold text-[#FFC107]">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Enquiry Status Chart */}
                <div className="rounded-2xl border border-white/10 bg-[#171717] p-6">
                  <h2 className="font-display text-lg font-semibold">Enquiry Pipeline</h2>
                  <div className="mt-5 space-y-3">
                    {ENQUIRY_STATUS_FLOW.map((st) => {
                      const count = enquiries.filter((e) => e.status === st).length;
                      const pct = enquiries.length ? Math.round((count / enquiries.length) * 100) : 0;
                      return (
                        <div key={st} className="space-y-1">
                          <div className="flex justify-between text-xs text-[#C7C7C7]">
                            <span>{st}</span>
                            <span>{count}</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#202020]">
                            <div
                              className="h-full bg-gold-gradient"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'services' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                  <h2 className="font-display text-lg font-semibold">Add New Service</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={newSvcTitle}
                      onChange={(e) => setNewSvcTitle(e.target.value)}
                      placeholder="Service title"
                      className="rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newSvcDesc}
                      onChange={(e) => setNewSvcDesc(e.target.value)}
                      placeholder="Short description"
                      className="rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!newSvcTitle.trim()) return;
                      addService({
                        title: newSvcTitle.trim(),
                        slug: newSvcTitle.toLowerCase().replace(/\s+/g, '-'),
                        shortDesc: newSvcDesc.trim() || 'Custom digital service.',
                        description: newSvcDesc.trim() || 'Custom digital service.',
                        subServices: [],
                        features: [],
                        benefits: [],
                        technologies: ['React', 'TypeScript'],
                        iconName: 'Globe',
                        status: 'published',
                        displayOrder: services.length + 1,
                      });
                      setNewSvcTitle('');
                      setNewSvcDesc('');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2 text-xs font-bold text-[#080808] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Create Service
                  </button>
                </div>

                <div className="space-y-3">
                  {services.map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#171717] p-5"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold">{s.title}</p>
                        <p className="text-xs text-[#999999]">{s.shortDesc}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateService(s.id, {
                              status: s.status === 'published' ? 'draft' : 'published',
                            })
                          }
                          className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#FFC107] cursor-pointer"
                        >
                          {s.status}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteService(s.id)}
                          aria-label={`Delete ${s.title}`}
                          className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                  <h2 className="font-display text-lg font-semibold">Add Project</h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={newProjTitle}
                      onChange={(e) => setNewProjTitle(e.target.value)}
                      placeholder="Project title"
                      className="rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                    />
                    <select
                      value={newProjCat}
                      onChange={(e) => setNewProjCat(e.target.value as ProjectCategory)}
                      className="rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newProjStatus}
                      onChange={(e) => setNewProjStatus(e.target.value as ProjectStatus)}
                      className="rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                    >
                      {(['Completed', 'Internal Product', 'Prototype', 'Ongoing'] as ProjectStatus[]).map(
                        (st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <input
                    type="text"
                    value={newProjTech}
                    onChange={(e) => setNewProjTech(e.target.value)}
                    placeholder="Technologies (comma-separated)"
                    className="w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                  <textarea
                    rows={2}
                    value={newProjDesc}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    placeholder="Project description"
                    className="w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newProjTitle.trim()) return;
                      addProject({
                        title: newProjTitle.trim(),
                        slug: newProjTitle.toLowerCase().replace(/\s+/g, '-'),
                        category: newProjCat,
                        projectStatus: newProjStatus,
                        description: newProjDesc.trim() || 'Custom digital build.',
                        technologies: newProjTech
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                        gallery: [],
                        highlights: [],
                      });
                      setNewProjTitle('');
                      setNewProjDesc('');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2 text-xs font-bold text-[#080808] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Project
                  </button>
                </div>

                <div className="space-y-3">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#171717] p-5"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold">
                          {p.title}{' '}
                          <span className="ml-2 text-xs font-normal text-[#FFC107]">
                            ({p.category} • {p.projectStatus})
                          </span>
                        </p>
                        <p className="text-xs text-[#999999]">{p.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteProject(p.id)}
                        aria-label={`Delete ${p.title}`}
                        className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'enquiries' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={enquirySearch}
                      onChange={(e) => setEnquirySearch(e.target.value)}
                      placeholder="Search enquiries..."
                      className="rounded-xl border border-white/10 bg-[#171717] px-3.5 py-2 text-xs text-white"
                    />
                    <select
                      value={enquiryFilter}
                      onChange={(e) => setEnquiryFilter(e.target.value)}
                      className="rounded-xl border border-white/10 bg-[#171717] px-3.5 py-2 text-xs text-white"
                    >
                      <option value="All">All Statuses</option>
                      {ENQUIRY_STATUS_FLOW.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={exportEnquiriesCsv}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-4 py-2 text-xs font-semibold text-white hover:border-[#FFC107] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                </div>

                {filteredEnquiries.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-[#171717] p-8 text-center text-xs text-[#999999]">
                    No client enquiries recorded yet. Submissions from the Contact page appear here.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredEnquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="rounded-2xl border border-white/10 bg-[#171717] p-5 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-sm font-semibold text-white">
                              {enq.fullName}{' '}
                              <span className="text-xs font-normal text-[#999999]">
                                ({enq.email} • {enq.phone})
                              </span>
                            </p>
                            <p className="text-xs text-[#FFC107]">
                              {enq.serviceRequired} • Budget: {enq.budget}
                            </p>
                          </div>
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiry(enq.id, { status: e.target.value as EnquiryStatus })
                            }
                            className="rounded-lg border border-white/15 bg-[#202020] px-3 py-1.5 text-xs text-white"
                          >
                            {ENQUIRY_STATUS_FLOW.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                        <p className="text-xs text-[#C7C7C7]">{enq.description}</p>
                        <input
                          type="text"
                          value={enq.adminNotes}
                          onChange={(e) => updateEnquiry(enq.id, { adminNotes: e.target.value })}
                          placeholder="Internal follow-up notes..."
                          className="w-full rounded-lg border border-white/10 bg-[#202020] px-3 py-2 text-xs text-white placeholder-[#999999]"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-3">
                  <h2 className="font-display text-lg font-semibold">Add Verified Testimonial</h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={newTestName}
                      onChange={(e) => setNewTestName(e.target.value)}
                      placeholder="Client name"
                      className="rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newTestRole}
                      onChange={(e) => setNewTestRole(e.target.value)}
                      placeholder="Role"
                      className="rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newTestOrg}
                      onChange={(e) => setNewTestOrg(e.target.value)}
                      placeholder="Organization"
                      className="rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={newTestBody}
                    onChange={(e) => setNewTestBody(e.target.value)}
                    placeholder="Verified client quote"
                    className="w-full rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newTestName.trim() || !newTestBody.trim()) return;
                      addTestimonial({
                        clientName: newTestName.trim(),
                        clientRole: newTestRole.trim() || 'Client',
                        organization: newTestOrg.trim(),
                        testimonial: newTestBody.trim(),
                        approvalStatus: 'approved',
                      });
                      setNewTestName('');
                      setNewTestRole('');
                      setNewTestOrg('');
                      setNewTestBody('');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2 text-xs font-bold text-[#080808] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Testimonial
                  </button>
                </div>

                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#171717] p-5"
                  >
                    <div>
                      <p className="text-sm font-semibold">{t.clientName}</p>
                      <p className="text-xs text-[#C7C7C7]">{t.testimonial}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateTestimonial(t.id, {
                            approvalStatus:
                              t.approvalStatus === 'approved' ? 'pending' : 'approved',
                          })
                        }
                        className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#FFC107] cursor-pointer"
                      >
                        {t.approvalStatus}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTestimonial(t.id)}
                        className="p-2 text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'team' && (
              <div className="space-y-4">
                {teamMembers.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-white/10 bg-[#171717] p-5 space-y-3"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={m.name}
                        onChange={(e) => updateTeamMember(m.id, { name: e.target.value })}
                        className="rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={m.designation}
                        onChange={(e) => updateTeamMember(m.id, { designation: e.target.value })}
                        className="rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={m.description}
                      onChange={(e) => updateTeamMember(m.id, { description: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'content' && (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold">Website Content Settings</h2>
                <div>
                  <label className="block text-xs text-[#999999]">Hero Headline</label>
                  <input
                    type="text"
                    value={siteSettings.heroHeadline}
                    onChange={(e) => updateSiteSettings({ heroHeadline: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#999999]">Hero Subheading</label>
                  <textarea
                    rows={2}
                    value={siteSettings.heroSubheading}
                    onChange={(e) => updateSiteSettings({ heroSubheading: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#999999]">Contact Email</label>
                  <input
                    type="email"
                    value={siteSettings.contactEmail}
                    onChange={(e) => updateSiteSettings({ contactEmail: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#999999]">Office Address</label>
                  <input
                    type="text"
                    value={siteSettings.officeAddress}
                    onChange={(e) => updateSiteSettings({ officeAddress: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                </div>
              </div>
            )}

            {activeTab === 'media' && (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold">Media Library</h2>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newMedia}
                    onChange={(e) => setNewMedia(e.target.value)}
                    placeholder="Paste image URL or /path"
                    className="flex-1 rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addMediaUrl(newMedia);
                      setNewMedia('');
                    }}
                    className="rounded-full bg-gold-gradient px-5 py-2 text-xs font-bold text-[#080808] cursor-pointer"
                  >
                    Add Asset
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {mediaLibrary.map((url) => (
                    <div
                      key={url}
                      className="overflow-hidden rounded-xl border border-white/10 bg-[#202020] p-2"
                    >
                      <img src={url} alt="Media asset" className="h-24 w-full rounded-lg object-cover" />
                      <p className="mt-2 truncate text-[10px] text-[#999999]">{url}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold">SEO Management</h2>
                <div>
                  <label className="block text-xs text-[#999999]">Site SEO Title</label>
                  <input
                    type="text"
                    value={siteSettings.seoTitle}
                    onChange={(e) => updateSiteSettings({ seoTitle: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#999999]">Meta Description</label>
                  <textarea
                    rows={3}
                    value={siteSettings.seoDescription}
                    onChange={(e) => updateSiteSettings({ seoDescription: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                  />
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                {/* Security Metrics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: 'Total Requests', value: securityConfig.totalRequests },
                    { label: 'Detected Automated', value: securityConfig.automatedRequests },
                    { label: 'Blocked Requests', value: securityConfig.blockedRequests },
                    { label: 'Challenged Requests', value: securityConfig.challengedRequests },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-[#171717] p-5"
                    >
                      <p className="text-xs text-[#999999]">{m.label}</p>
                      <p className="mt-2 font-display text-3xl font-bold text-[#5df0a8]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Sensitivity & Rate Limits */}
                <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                  <h2 className="font-display text-lg font-semibold">
                    Bot Detection Sensitivity &amp; Rate Limits
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs text-[#999999]">
                        Detection Sensitivity
                      </label>
                      <select
                        value={securityConfig.sensitivity}
                        onChange={(e) => {
                          const val = e.target.value as 'low' | 'medium' | 'high';
                          updateSecurityConfig({ sensitivity: val });
                          logAdminAction(loginEmail, 'UPDATE_BOT_SENSITIVITY', 'security', val);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                      >
                        <option value="low">Low (Permissive — Challenge only high risk)</option>
                        <option value="medium">Medium (Balanced — Recommended)</option>
                        <option value="high">High (Strict — Aggressive bot filtering)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#999999]">
                        Public API Rate Limit (Requests / 15 min)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={500}
                        value={securityConfig.rateLimitMax}
                        onChange={(e) => {
                          const val = Number(e.target.value) || 30;
                          updateSecurityConfig({ rateLimitMax: val });
                          logAdminAction(loginEmail, 'UPDATE_RATE_LIMIT', 'security', String(val));
                        }}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-2.5 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* IP Blocklist & Bot Lists */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                    <h3 className="font-display text-base font-semibold">Blocked IP Addresses</h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={blockIpInput}
                        onChange={(e) => setBlockIpInput(e.target.value)}
                        placeholder="e.g. 203.0.113.45"
                        className="flex-1 rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!blockIpInput.trim()) return;
                          const ip = blockIpInput.trim();
                          if (!securityConfig.blockedIps.includes(ip)) {
                            updateSecurityConfig({
                              blockedIps: [ip, ...securityConfig.blockedIps],
                            });
                            logAdminAction(loginEmail, 'BLOCK_IP', 'security_rules', ip);
                          }
                          setBlockIpInput('');
                        }}
                        className="rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-[#080808] cursor-pointer"
                      >
                        Block IP
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {securityConfig.blockedIps.length === 0 ? (
                        <p className="text-xs text-[#999999]">No blocked IPs.</p>
                      ) : (
                        securityConfig.blockedIps.map((ip) => (
                          <span
                            key={ip}
                            className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs text-rose-300"
                          >
                            {ip}
                            <button
                              type="button"
                              onClick={() => {
                                updateSecurityConfig({
                                  blockedIps: securityConfig.blockedIps.filter((x) => x !== ip),
                                });
                                logAdminAction(loginEmail, 'UNBLOCK_IP', 'security_rules', ip);
                              }}
                              className="hover:text-white cursor-pointer"
                            >
                              ×
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                    <h3 className="font-display text-base font-semibold">
                      Bot Allowlist &amp; Blocklist
                    </h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={allowBotInput}
                        onChange={(e) => setAllowBotInput(e.target.value)}
                        placeholder="Allow bot (e.g. DuckDuckBot)"
                        className="flex-1 rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!allowBotInput.trim()) return;
                          const bot = allowBotInput.trim();
                          if (!securityConfig.botAllowlist.includes(bot)) {
                            updateSecurityConfig({
                              botAllowlist: [...securityConfig.botAllowlist, bot],
                            });
                            logAdminAction(loginEmail, 'ALLOW_BOT', 'security_rules', bot);
                          }
                          setAllowBotInput('');
                        }}
                        className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#5df0a8] cursor-pointer"
                      >
                        Allow
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={blockBotInput}
                        onChange={(e) => setBlockBotInput(e.target.value)}
                        placeholder="Block AI bot (e.g. Scrapy)"
                        className="flex-1 rounded-xl border border-white/10 bg-[#202020] px-3.5 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!blockBotInput.trim()) return;
                          const bot = blockBotInput.trim();
                          if (!securityConfig.botBlocklist.includes(bot)) {
                            updateSecurityConfig({
                              botBlocklist: [...securityConfig.botBlocklist, bot],
                            });
                            logAdminAction(loginEmail, 'BLOCK_BOT', 'security_rules', bot);
                          }
                          setBlockBotInput('');
                        }}
                        className="rounded-full border border-rose-500/35 px-4 py-2 text-xs font-semibold text-rose-300 cursor-pointer"
                      >
                        Block
                      </button>
                    </div>
                    <p className="text-[11px] text-[#999999]">
                      Allowed: {securityConfig.botAllowlist.join(', ')}
                    </p>
                    <p className="text-[11px] text-[#999999]">
                      Blocked AI Crawlers ({securityConfig.botBlocklist.length}):{' '}
                      {securityConfig.botBlocklist.slice(0, 8).join(', ')}
                      {securityConfig.botBlocklist.length > 8 ? '…' : ''}
                    </p>
                  </div>
                </div>

                {/* Security Logs */}
                <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold">
                      Recent Security Events &amp; Bot Logs
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        updateSecurityConfig({ logs: [] });
                        logAdminAction(loginEmail, 'PRUNE_SECURITY_LOGS', 'security_events');
                      }}
                      className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-[#C7C7C7] hover:text-white cursor-pointer"
                    >
                      Prune Logs (Privacy Retention)
                    </button>
                  </div>
                  {securityConfig.logs.length === 0 ? (
                    <p className="text-xs text-[#999999]">
                      No suspicious automated events logged yet. Connect the backend API (`server/index.js`) or Cloudflare WAF to stream live events.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {securityConfig.logs.map((ev) => (
                        <div
                          key={ev.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-xs"
                        >
                          <div>
                            <span className="font-semibold text-white">{ev.botIdentity}</span>
                            <span className="mx-2 text-[#999999]">•</span>
                            <span className="text-[#C7C7C7]">{ev.ipAddress}</span>
                            <span className="mx-2 text-[#999999]">•</span>
                            <span className="text-[#999999]">{ev.requestedUrl}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                                ev.actionTaken === 'blocked'
                                  ? 'bg-rose-500/20 text-rose-300'
                                  : ev.actionTaken === 'challenged'
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : 'bg-emerald-500/20 text-emerald-300'
                              }`}
                            >
                              {ev.actionTaken}
                            </span>
                            <span className="text-[#999999]">
                              {new Date(ev.createdAt).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold">Administrative Audit Logs</h2>
                {auditLogs.length === 0 ? (
                  <p className="text-xs text-[#999999]">No administrative events recorded yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {auditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-[#5df0a8]">{log.action}</span>
                          <span className="mx-2 text-[#999999]">•</span>
                          <span className="text-white">{log.resourceType}</span>
                          {log.resourceId && (
                            <span className="ml-2 text-[#999999]">({log.resourceId})</span>
                          )}
                        </div>
                        <div className="text-[#999999]">
                          {log.actorEmail} • {new Date(log.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'account' && (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold">Account &amp; MFA Security</h2>
                <p className="text-xs text-[#C7C7C7]">
                  Signed in as: <span className="text-[#FFC107]">{loginEmail}</span>
                </p>
                <p className="text-xs text-[#999999]">
                  Database mode:{' '}
                  {isSupabaseConfigured
                    ? 'Connected to Supabase PostgreSQL (RLS + TOTP MFA ready)'
                    : 'Local browser persistence (add VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to enable Supabase Auth & TOTP MFA)'}
                </p>
                <div className="rounded-xl border border-white/10 bg-[#202020] p-4 text-xs text-[#C7C7C7]">
                  <p className="font-semibold text-white">Multi-Factor Authentication (MFA)</p>
                  <p className="mt-1 text-[#999999]">
                    When Supabase Auth is connected, enforce TOTP 2FA in Supabase Dashboard →
                    Authentication → Multi-Factor Authentication and require AAL2 in RLS policies
                    for admin accounts.
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
