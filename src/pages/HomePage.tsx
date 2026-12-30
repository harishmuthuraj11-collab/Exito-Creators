import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Smartphone,
  Code2,
  Briefcase,
  GraduationCap,
  BrainCircuit,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import {
  TECHNOLOGIES_LIST,
  WHY_CHOOSE_ITEMS,
  WORKING_PROCESS_STEPS,
  type ServiceItem,
} from '../data/siteData';
import { useSiteData } from '../context/siteContext';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Globe> = {
  Globe,
  Smartphone,
  Code2,
  Briefcase,
  GraduationCap,
  BrainCircuit,
};

function delayStyle(ms: number): CSSProperties {
  return { '--rd': `${ms}ms` } as CSSProperties;
}

export default function HomePage() {
  const { services, testimonials, siteSettings } = useSiteData();
  const publishedServices = services
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const approvedTestimonials = testimonials.filter((t) => t.approvalStatus === 'approved');

  return (
    <div className="bg-transparent text-[#f3f6ff]">
      {/* SECTION 1: HERO — Centered over the rising WebGL globe with top-only scrim */}
      <header className="hero-scrim relative flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
        <div className="mx-auto max-w-3xl -translate-y-[8vh]">
          <div
            data-reveal=""
            style={delayStyle(60)}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(150,175,230,.22)] bg-[rgba(12,18,38,.65)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5df0a8] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Create. Collaborate. Succeed.</span>
          </div>

          <h1
            data-reveal=""
            style={delayStyle(120)}
            className="font-display mt-6 text-[clamp(40px,6vw,74px)] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#f3f6ff] drop-shadow-[0_2px_50px_rgba(0,0,0,0.55)]"
          >
            {siteSettings.heroHeadline.split('Digital Reality.')[0]}
            <span className="text-mint-gradient">Digital Reality.</span>
          </h1>

          <p
            data-reveal=""
            style={delayStyle(200)}
            className="mx-auto mt-6 max-w-[560px] text-[clamp(16px,2vw,19px)] leading-[1.6] text-[#9aa6c4] drop-shadow-[0_1px_24px_rgba(0,0,0,0.55)]"
          >
            {siteSettings.heroSubheading}
          </p>

          <div
            data-reveal=""
            style={delayStyle(300)}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-mint-gradient px-6 py-3.5 text-[15px] font-semibold text-[#032018] transition hover:-translate-y-0.5"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(150,175,230,.22)] bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-[#f3f6ff] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/[0.09]"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* SECTION 2: WHO WE ARE */}
      <section className="mx-auto max-w-[1180px] px-6 py-24 sm:py-32">
        <div className="glass-surface-strong rounded-[26px] p-8 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span
                data-reveal=""
                style={delayStyle(0)}
                className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#5df0a8]"
              >
                Company Introduction
              </span>
              <h2
                data-reveal=""
                style={delayStyle(80)}
                className="mt-3 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] text-[#f3f6ff]"
              >
                Who We Are
              </h2>
              <p
                data-reveal=""
                style={delayStyle(160)}
                className="mt-4 text-base leading-relaxed text-[#9aa6c4] sm:text-lg"
              >
                {siteSettings.aboutIntro}
              </p>
            </div>

            <div data-reveal="" style={delayStyle(240)} className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-mint-gradient px-7 py-3.5 text-sm font-semibold text-[#032018] transition hover:-translate-y-0.5"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES (6 Glassmorphism Cards) */}
      <section className="mx-auto max-w-[1180px] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[680px] text-center">
          <span
            data-reveal=""
            style={delayStyle(0)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#5df0a8]"
          >
            What We Offer
          </span>
          <h2
            data-reveal=""
            style={delayStyle(80)}
            className="mt-3 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] text-[#f3f6ff]"
          >
            Our Services
          </h2>
          <p
            data-reveal=""
            style={delayStyle(160)}
            className="mt-4 text-lg leading-relaxed text-[#9aa6c4]"
          >
            Comprehensive digital technology and creative engineering across six specialized
            disciplines.
          </p>
        </div>

        <div className="mt-14 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {publishedServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName] || Globe;
            return (
              <article
                key={service.id}
                data-reveal=""
                style={delayStyle(index * 90)}
                className="glass-surface group flex flex-col justify-between rounded-[18px] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(150,175,230,.22)] hover:bg-[rgba(16,24,48,.65)]"
              >
                <div>
                  <div className="flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-[rgba(93,240,168,.18)] bg-[rgba(93,240,168,.1)] text-[#5df0a8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[19px] font-bold text-[#f3f6ff]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#9aa6c4]">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[rgba(150,175,230,.12)]">
                  <Link
                    to={`/services#${service.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#5df0a8] transition hover:text-white"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE EXITO CREATORS */}
      <section className="mx-auto max-w-[1180px] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[680px] text-center">
          <span
            data-reveal=""
            style={delayStyle(0)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#5df0a8]"
          >
            Our Commitment
          </span>
          <h2
            data-reveal=""
            style={delayStyle(80)}
            className="mt-3 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] text-[#f3f6ff]"
          >
            Why Choose EXITO CREATORS?
          </h2>
        </div>

        <div className="mt-14 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              data-reveal=""
              style={delayStyle(idx * 80)}
              className="glass-surface rounded-[18px] p-6"
            >
              <CheckCircle2 className="h-5 w-5 text-[#5df0a8]" />
              <h3 className="mt-4 text-lg font-bold text-[#f3f6ff]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9aa6c4]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: TECHNOLOGIES WE USE */}
      <section className="mx-auto max-w-[1180px] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[680px] text-center">
          <span
            data-reveal=""
            style={delayStyle(0)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#5df0a8]"
          >
            Tech Stack
          </span>
          <h2
            data-reveal=""
            style={delayStyle(80)}
            className="mt-3 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] text-[#f3f6ff]"
          >
            Technologies We Use
          </h2>
          <p
            data-reveal=""
            style={delayStyle(160)}
            className="mt-4 text-base text-[#9aa6c4]"
          >
            Modern, battle-tested languages, frameworks, databases, and AI tools our team actively
            builds with.
          </p>
        </div>

        {/* Onda-style Continuous Marquee Strip + Clean Grid */}
        <div className="mt-12 overflow-hidden border-y border-[var(--line)] py-4">
          <div className="onda-marquee-track gap-4">
            {[...TECHNOLOGIES_LIST, ...TECHNOLOGIES_LIST].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="glass-surface mx-2 flex min-w-[170px] flex-col items-center justify-center rounded-full px-6 py-3 text-center transition hover:border-[var(--accent)]"
              >
                <span className="font-display text-sm font-bold text-[#f3f6ff]">{tech.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-[#6b7796]">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {TECHNOLOGIES_LIST.map((tech, idx) => (
            <div
              key={tech.name}
              data-reveal=""
              style={delayStyle(idx * 40)}
              className="glass-surface flex flex-col items-center justify-center rounded-[18px] p-4 text-center transition hover:border-[var(--accent)]"
            >
              <span className="font-display text-sm font-bold text-[#f3f6ff]">{tech.name}</span>
              <span className="mt-1 text-[11px] text-[#6b7796]">{tech.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: OUR WORKING PROCESS */}
      <section className="mx-auto max-w-[1180px] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[680px] text-center">
          <span
            data-reveal=""
            style={delayStyle(0)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#5df0a8]"
          >
            How We Work
          </span>
          <h2
            data-reveal=""
            style={delayStyle(80)}
            className="mt-3 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] text-[#f3f6ff]"
          >
            Our Working Process
          </h2>
        </div>

        <div className="mt-12 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {WORKING_PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              data-reveal=""
              style={delayStyle(idx * 70)}
              className="glass-surface rounded-[18px] p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint-gradient text-sm font-bold text-[#032018]">
                {step.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#f3f6ff]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9aa6c4]">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Approved Testimonials (if any) */}
      {approvedTestimonials.length > 0 && (
        <section className="mx-auto max-w-[1180px] px-6 py-20">
          <h2 className="text-3xl font-extrabold text-[#f3f6ff]">Client Testimonials</h2>
          <div className="mt-10 grid gap-[18px] md:grid-cols-3">
            {approvedTestimonials.map((t) => (
              <div key={t.id} className="glass-surface rounded-[18px] p-6">
                <p className="text-sm leading-relaxed text-[#9aa6c4]">
                  &ldquo;{t.testimonial}&rdquo;
                </p>
                <div className="mt-5 border-t border-[rgba(150,175,230,.12)] pt-4">
                  <p className="text-sm font-bold text-[#f3f6ff]">{t.clientName}</p>
                  <p className="text-xs text-[#6b7796]">
                    {t.clientRole}
                    {t.organization ? ` • ${t.organization}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 8: FINAL CTA */}
      <section className="mx-auto max-w-[1180px] px-6 py-24 sm:py-32">
        <div
          className="glass-surface-strong mx-auto max-w-[760px] rounded-[26px] px-7 py-14 text-center sm:px-14"
          style={{
            background:
              'radial-gradient(120% 140% at 50% 0%, rgba(93,240,168,.12), transparent 55%), var(--glass-2)',
          }}
        >
          <span
            data-reveal=""
            style={delayStyle(60)}
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#5df0a8]"
          >
            Ready when you are
          </span>
          <h2
            data-reveal=""
            style={delayStyle(140)}
            className="mt-2 text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] text-[#f3f6ff]"
          >
            Have an Idea? <span className="text-mint-gradient">Let&apos;s Build It Together.</span>
          </h2>
          <p
            data-reveal=""
            style={delayStyle(220)}
            className="mx-auto mt-4 max-w-xl text-base text-[#9aa6c4]"
          >
            Share your requirements with EXITO CREATORS and let us turn your vision into a reliable,
            scalable digital solution.
          </p>
          <div data-reveal="" style={delayStyle(300)} className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-mint-gradient px-8 py-4 text-sm font-semibold text-[#032018] transition hover:-translate-y-0.5"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
