import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  Smartphone,
  Code2,
  Briefcase,
  GraduationCap,
  BrainCircuit,
  CheckCircle2,
} from 'lucide-react';
import { OndaLiquidOrb, OndaOrbitDiagram } from '../components/OndaOrb';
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

const CORBEL_TILES = [
  'cb-tile-sky',
  'cb-tile-mint',
  'cb-tile-lemon',
  'cb-tile-coral',
  'cb-tile-sky',
  'cb-tile-mint',
];

export default function HomePage() {
  const { services, testimonials, siteSettings } = useSiteData();
  const [activeStep, setActiveStep] = useState(0);

  const publishedServices = services
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const approvedTestimonials = testimonials.filter((t) => t.approvalStatus === 'approved');

  return (
    <div>
      {/* BAND 1: CORBEL FROSTED HERO */}
      <header className="pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="cb-pane p-8 sm:p-12 lg:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div data-reveal="" style={delayStyle(60)} className="max-w-md">
                  <p className="text-base leading-relaxed text-[var(--cb-muted)] sm:text-lg">
                    {siteSettings.heroSubheading}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to="/services"
                      className="cb-btn cb-btn-ink"
                    >
                      <span>Explore Our Services</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="cb-btn"
                    >
                      <span>Start Your Project</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div data-reveal="" style={delayStyle(160)} className="mt-12 sm:mt-16">
                  <p className="font-display text-[clamp(64px,12vw,136px)] font-extrabold leading-[0.88] tracking-[-0.04em] text-[var(--cb-text)]">
                    Hello<span className="text-[var(--cb-primary)]">.</span>
                  </p>
                </div>
              </div>

              <div
                data-reveal=""
                style={delayStyle(200)}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <OndaLiquidOrb size="lg" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* BAND 2: EDITORIAL HEADLINE + WHO WE ARE */}
      <section className="border-b border-[var(--cb-line)] py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <h1
            data-reveal=""
            style={delayStyle(60)}
            className="font-display max-w-5xl text-[clamp(38px,6.5vw,78px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[var(--cb-text)]"
          >
            {siteSettings.heroHeadline.replace(/\.$/, '')}
            <span className="text-[var(--cb-primary)]">.</span>
          </h1>

          <div className="mt-12 cb-pane p-8 sm:p-10 grid gap-8 lg:grid-cols-12">
            <div data-reveal="" style={delayStyle(120)} className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cb-primary)]">
                Company Introduction
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--cb-text)]">Who We Are</h2>
            </div>
            <div data-reveal="" style={delayStyle(180)} className="lg:col-span-8">
              <p className="text-base leading-relaxed text-[var(--cb-muted)] sm:text-xl">
                {siteSettings.aboutIntro}
              </p>
              <Link
                to="/about"
                className="cb-btn mt-6"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: OUR SERVICES — CORBEL FROSTED CARDS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span
                data-reveal=""
                style={delayStyle(0)}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cb-primary)]"
              >
                What We Offer
              </span>
              <h2
                data-reveal=""
                style={delayStyle(80)}
                className="mt-2 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-none text-[var(--cb-text)]"
              >
                Our Services<span className="text-[var(--cb-primary)]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--cb-muted)]">
              Comprehensive digital technology and creative engineering across six specialized
              disciplines.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {publishedServices.map((service, index) => {
              const Icon = SERVICE_ICONS[service.iconName] || Globe;
              const tileClass = CORBEL_TILES[index % CORBEL_TILES.length];
              return (
                <article
                  key={service.id}
                  data-reveal=""
                  style={delayStyle(index * 60)}
                  className="cb-pane cb-pane-hover grid overflow-hidden p-7 sm:p-10 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[var(--cb-primary)]">
                        0{index + 1}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[var(--cb-text)] sm:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--cb-muted)] sm:text-base">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {service.subServices.slice(0, 4).map((sub) => (
                          <span
                            key={sub}
                            className="rounded-full border border-[var(--cb-line)] bg-[var(--cb-well)] px-3 py-1 text-[11px] font-medium text-[var(--cb-muted)]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/services#${service.slug}`}
                        className="cb-btn"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className={`mt-6 lg:mt-0 lg:col-span-5 flex items-center justify-center p-10 ${tileClass}`}>
                    <div className="flex flex-col items-center gap-3 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black/10 text-[#14202a]">
                        <Icon className="h-8 w-8" />
                      </div>
                      <span className="text-xs font-semibold tracking-wider uppercase text-[#14202a]/80">
                        {service.technologies.slice(0, 3).join(' • ')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 4: WHY CHOOSE EXITO CREATORS — CORBEL PASTEL KPI TILES */}
      <section className="border-t border-[var(--cb-line)] py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cb-primary)]">
                Our Commitment
              </span>
              <h2 className="mt-2 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-none text-[var(--cb-text)]">
                Why Choose EXITO CREATORS<span className="text-[var(--cb-primary)]">.</span>
              </h2>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const tileClass = CORBEL_TILES[idx % CORBEL_TILES.length];
              return (
                <div
                  key={item.title}
                  data-reveal=""
                  style={delayStyle(idx * 70)}
                  className={`${tileClass} p-7 transition-all duration-300 hover:-translate-y-1.5 shadow-[var(--cb-shadow)]`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/10 px-3 py-1 text-[11px] font-bold text-[#14202a]">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 className="h-5 w-5 text-[#14202a]" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-[#14202a]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#14202a]/80">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 5: TECHNOLOGIES WE USE — MARQUEE + GRID */}
      <section className="border-t border-[var(--cb-line)] py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cb-primary)]">
              Tech Stack
            </span>
            <h2 className="mt-2 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-none text-[var(--cb-text)]">
              Technologies We Use<span className="text-[var(--cb-primary)]">.</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--cb-muted)] sm:text-base">
              Modern, battle-tested languages, frameworks, databases, and AI tools our team actively
              builds with.
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden border-y border-[var(--cb-line)] py-4">
          <div className="onda-marquee-track gap-4">
            {[...TECHNOLOGIES_LIST, ...TECHNOLOGIES_LIST].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="cb-pane mx-2 flex min-w-[170px] flex-col items-center justify-center rounded-full px-6 py-3 text-center"
              >
                <span className="font-display text-sm font-bold text-[var(--cb-text)]">{tech.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-[var(--cb-faint)]">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1220px] px-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {TECHNOLOGIES_LIST.map((tech, idx) => (
            <div
              key={tech.name}
              data-reveal=""
              style={delayStyle(idx * 35)}
              className="cb-pane cb-pane-hover flex flex-col items-center justify-center p-4 text-center"
            >
              <span className="font-display text-sm font-bold text-[var(--cb-text)]">{tech.name}</span>
              <span className="mt-1 text-[11px] text-[var(--cb-faint)]">{tech.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 6: OUR WORKING PROCESS — ORBITAL DIAGRAM + STEPS */}
      <section className="border-t border-[var(--cb-line)] py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cb-primary)]">
              How We Work
            </span>
            <h2 className="mt-2 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-none text-[var(--cb-text)]">
              Our Working Process<span className="text-[var(--cb-primary)]">.</span>
            </h2>
          </div>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <OndaOrbitDiagram activeStep={activeStep} />
            </div>

            <div className="lg:col-span-7 space-y-4">
              {WORKING_PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeStep;
                return (
                  <div
                    key={step.step}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`cb-pane cursor-pointer p-6 transition-all ${
                      active ? 'opacity-100 border-[var(--cb-primary)]' : 'opacity-70 hover:opacity-95'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-bold text-[var(--cb-primary)]">
                        {step.step}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[var(--cb-text)] sm:text-3xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-8 text-sm leading-relaxed text-[var(--cb-muted)] sm:text-base">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Approved Testimonials (if any) */}
      {approvedTestimonials.length > 0 && (
        <section className="border-t border-[var(--cb-line)] py-20">
          <div className="mx-auto max-w-[1220px] px-6">
            <h2 className="font-display text-3xl font-extrabold text-[var(--cb-text)]">Client Testimonials</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {approvedTestimonials.map((t) => (
                <div key={t.id} className="cb-pane p-6">
                  <p className="text-sm leading-relaxed text-[var(--cb-muted)]">
                    &ldquo;{t.testimonial}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-[var(--cb-line)] pt-4">
                    <p className="text-sm font-bold text-[var(--cb-text)]">{t.clientName}</p>
                    <p className="text-xs text-[var(--cb-faint)]">
                      {t.clientRole}
                      {t.organization ? ` • ${t.organization}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BAND 7: FINAL CORBEL OCEAN CTA BAND */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="cb-tile-ocean p-8 sm:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[clamp(34px,5vw,58px)] font-extrabold leading-[0.98] text-white">
                  Have an Idea? Let&apos;s Build It Together.
                </h2>
                <p className="mt-4 max-w-xl text-base text-white/85">
                  Share your requirements with EXITO CREATORS and let us turn your vision into a
                  reliable, scalable digital solution.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[22px] bg-[#fbfcfd] p-8 text-[#14202a] shadow-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#2a6f9a]">
                    Ready when you are
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold">
                    Start your next digital project with us.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#14202a] px-7 py-3.5 text-sm font-semibold text-[#f3f7f8] transition hover:opacity-90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a7e1ca]" />
                    <span>Start Your Project</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
