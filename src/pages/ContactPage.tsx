import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useSiteData } from '../context/siteContext';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || 'Website Development';
  const { services, siteSettings, submitEnquiry } = useSiteData();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [serviceRequired, setServiceRequired] = useState(initialService);
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [deliveryResult, setDeliveryResult] = useState<{
    savedToDb: boolean;
    emailSent: boolean;
  } | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!description.trim() || description.trim().length < 10) {
      next.description = 'Please describe your project (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Spam trap
    if (!validate()) return;

    setStatus('submitting');
    const result = await submitEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      serviceRequired,
      budget: budget.trim() || 'Optional / Not specified',
      description: description.trim(),
    });
    setDeliveryResult(result);
    setStatus('submitted');
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setBudget('');
    setDescription('');
  };

  const whatsappHref = `https://wa.me/${siteSettings.whatsappNumber}?text=${encodeURIComponent(
    'Hello EXITO CREATORS, I would like to discuss a project.'
  )}`;

  return (
    <div className="bg-transparent pt-28 pb-24 text-[#f3f6ff]">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            Contact Us
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Start Your <span className="text-gold-gradient">Project</span>
          </h1>
          <p className="mt-4 text-base text-[#C7C7C7]">
            Submit your project enquiry below or reach our team directly via email or WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#171717] p-7 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#202020] text-[#FFC107]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#999999]">Email</p>
                  <a
                    href={`mailto:${siteSettings.contactEmail}`}
                    className="mt-0.5 block text-sm font-semibold text-white hover:text-[#FFC107]"
                  >
                    {siteSettings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#202020] text-[#FFC107]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#999999]">Phone</p>
                  <a
                    href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block text-sm font-semibold text-white hover:text-[#FFC107]"
                  >
                    {siteSettings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#202020] text-[#FFC107]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#999999]">Office Location</p>
                  <p className="mt-0.5 text-sm text-[#C7C7C7]">{siteSettings.officeAddress}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-xs font-bold text-[#080808] transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#171717] p-7 sm:p-9 space-y-5"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-medium text-[#C7C7C7]">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white placeholder-[#999999] focus:border-[#FFC107] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-[#C7C7C7]">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white placeholder-[#999999] focus:border-[#FFC107] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-[#C7C7C7]">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 80568 34130"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white placeholder-[#999999] focus:border-[#FFC107] focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="org" className="block text-xs font-medium text-[#C7C7C7]">
                    Company / Institution
                  </label>
                  <input
                    id="org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company, startup, or college"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white placeholder-[#999999] focus:border-[#FFC107] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="block text-xs font-medium text-[#C7C7C7]">
                    Service Required *
                  </label>
                  <select
                    id="service"
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white focus:border-[#FFC107] focus:outline-none"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-medium text-[#C7C7C7]">
                    Project Budget (Optional)
                  </label>
                  <input
                    id="budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g. ₹15,000 or Flexible"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white placeholder-[#999999] focus:border-[#FFC107] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-xs font-medium text-[#C7C7C7]">
                  Project Description *
                </label>
                <textarea
                  id="description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your goals, features, and expected timeline..."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3 text-sm text-white placeholder-[#999999] focus:border-[#FFC107] focus:outline-none"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-rose-400">{errors.description}</p>
                )}
              </div>

              {status === 'submitted' && deliveryResult && (
                <div
                  className={`flex items-start gap-3 rounded-xl border p-4 text-xs ${
                    deliveryResult.emailSent || deliveryResult.savedToDb
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-[#FFC107]/40 bg-[#202020] text-[#C7C7C7]'
                  }`}
                >
                  {deliveryResult.emailSent || deliveryResult.savedToDb ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                  )}
                  <div>
                    <p className="font-semibold text-white">Enquiry Recorded</p>
                    <p className="mt-1">
                      {deliveryResult.emailSent
                        ? `Your enquiry was delivered to ${siteSettings.contactEmail}.`
                        : `Your enquiry has been saved in the local Admin Portal. Email relay could not be confirmed from this browser session—you can also message us directly via WhatsApp or email ${siteSettings.contactEmail}.`}
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-bold text-[#080808] transition hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
