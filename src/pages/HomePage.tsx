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

const TILT_CLASSES = [
  'md:-rotate-2',
  'md:rotate-1',
  'md:-rotate-1',
  'md:rotate-2',
  'md:-rotate-2',
  'md:rotate-1',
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
      {/* BAND 1: ONDA BLACK HERO (00:01) */}
      <header className="onda-band-dark pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div data-reveal="" style={delayStyle(60)} className="max-w-md">
                <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                  {siteSettings.heroSubheading}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#a78bfa]"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#a78bfa] transition hover:text-white"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div data-reveal="" style={delayStyle(160)} className="mt-14 sm:mt-20">
                <p className="font-display text-[clamp(72px,14vw,156px)] font-extrabold leading-[0.88] tracking-[-0.04em] text-white">
                  Hello<span className="text-[#6338f6]">.</span>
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
      </header>

      {/* BAND 2: EDITORIAL HEADLINE + WHO WE ARE (00:02) */}
      <section className="onda-band-light border-b border-[var(--line)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-6">
          <h1
            data-reveal=""
            style={delayStyle(60)}
            className="font-display max-w-5xl text-[clamp(40px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.035em]"
          >
            {siteSettings.heroHeadline.replace(/\.$/, '')}
            <span className="text-[#6338f6]">.</span>
          </h1>

          <div className="mt-14 grid gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
            <div data-reveal="" style={delayStyle(120)} className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6338f6]">
                Company Introduction
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold">Who We Are</h2>
            </div>
            <div data-reveal="" style={delayStyle(180)} className="lg:col-span-8">
              <p className="text-base leading-relaxed text-[var(--muted)] sm:text-xl">
                {siteSettings.aboutIntro}
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#6338f6] transition hover:opacity-80"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: OUR SERVICES — STACKED ONDA CARDS (00:08–00:09) */}
      <section className="onda-band-dark py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span
                data-reveal=""
                style={delayStyle(0)}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a78bfa]"
              >
                What We Offer
              </span>
              <h2
                data-reveal=""
                style={delayStyle(80)}
                className="mt-2 font-display text-[clamp(36px,5vw,60px)] font-extrabold leading-none text-white"
              >
                Our Services<span className="text-[#6338f6]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/65">
              Comprehensive digital technology and creative engineering across six specialized
              disciplines.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {publishedServices.map((service, index) => {
              const Icon = SERVICE_ICONS[service.iconName] || Globe;
              return (
                <article
                  key={service.id}
                  data-reveal=""
                  style={delayStyle(index * 60)}
                  className="onda-card grid overflow-hidden p-7 sm:p-10 lg:grid-cols-12 lg:gap-8 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#6338f6]">
                        0{index + 1}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold sm:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {service.subServices.slice(0, 4).map((sub) => (
                          <span
                            key={sub}
                            className="rounded-full border border-[var(--line)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/services#${service.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#6338f6] hover:underline"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="mt-6 lg:mt-0 lg:col-span-5 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#19142b] via-[#2c1a5c] to-[#0d0b14] p-10 text-white">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#a78bfa] backdrop-blur-md">
                        <Icon className="h-8 w-8" />
                      </div>
                      <span className="text-xs font-medium tracking-wider uppercase text-white/75">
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

      {/* BAND 4: WHY CHOOSE EXITO CREATORS — TILTED ONDA CARDS (00:06–00:07) */}
      <section className="onda-band-dark border-t border-white/10 py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a78bfa]">
                Our Commitment
              </span>
              <h2 className="mt-2 font-display text-[clamp(36px,5vw,60px)] font-extrabold leading-none text-white">
                Why Choose EXITO CREATORS<span className="text-[#6338f6]">?</span>
              </h2>
            </div>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                data-reveal=""
                style={delayStyle(idx * 70)}
                className={`rounded-[26px] border border-white/10 bg-gradient-to-b from-[#1a1a22] to-[#111116] p-7 text-white transition-all duration-300 ${
                  TILT_CLASSES[idx % TILT_CLASSES.length]
                } hover:rotate-0 hover:-translate-y-2 hover:border-[#6338f6]/60`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#a78bfa]">
                    0{idx + 1}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-[#6338f6]" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: TECHNOLOGIES WE USE — MARQUEE + GRID */}
      <section className="onda-band-light border-b border-[var(--line)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6338f6]">
              Tech Stack
            </span>
            <h2 className="mt-2 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-none">
              Technologies We Use<span className="text-[#6338f6]">.</span>
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
              Modern, battle-tested languages, frameworks, databases, and AI tools our team actively
              builds with.
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden border-y border-[var(--line)] py-4">
          <div className="onda-marquee-track gap-4">
            {[...TECHNOLOGIES_LIST, ...TECHNOLOGIES_LIST].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="onda-card mx-2 flex min-w-[170px] flex-col items-center justify-center rounded-full px-6 py-3 text-center"
              >
                <span className="font-display text-sm font-bold">{tech.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-[var(--muted-2)]">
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
              className="onda-card flex flex-col items-center justify-center p-4 text-center transition hover:border-[#6338f6]"
            >
              <span className="font-display text-sm font-bold">{tech.name}</span>
              <span className="mt-1 text-[11px] text-[var(--muted-2)]">{tech.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 6: OUR WORKING PROCESS — ORBITAL DIAGRAM + STEPS (00:10–00:11) */}
      <section className="onda-band-light py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6338f6]">
              How We Work
            </span>
            <h2 className="mt-2 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-none">
              Our Working Process<span className="text-[#6338f6]">.</span>
            </h2>
          </div>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <OndaOrbitDiagram activeStep={activeStep} />
            </div>

            <div className="lg:col-span-7 space-y-6">
              {WORKING_PROCESS_STEPS.map((step, idx) => {
                const active = idx === activeStep;
                return (
                  <div
                    key={step.step}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer border-b border-[var(--line)] pb-6 transition-opacity ${
                      active ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-bold text-[#6338f6]">
                        {step.step}
                      </span>
                      <h3 className="font-display text-2xl font-bold sm:text-3xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-8 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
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
        <section className="onda-band-light border-t border-[var(--line)] py-20">
          <div className="mx-auto max-w-[1220px] px-6">
            <h2 className="font-display text-3xl font-extrabold">Client Testimonials</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {approvedTestimonials.map((t) => (
                <div key={t.id} className="onda-card p-6">
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    &ldquo;{t.testimonial}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-[var(--line)] pt-4">
                    <p className="text-sm font-bold">{t.clientName}</p>
                    <p className="text-xs text-[var(--muted-2)]">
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

      {/* BAND 7: FINAL VIOLET CTA BAND (00:15) */}
      <section className="onda-band-violet py-20 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(36px,5.5vw,64px)] font-extrabold leading-[0.98] text-white">
                Have an Idea? Let&apos;s Build It Together.
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/85">
                Share your requirements with EXITO CREATORS and let us turn your vision into a
                reliable, scalable digital solution.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-white p-8 text-[#0a0a0c] shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6338f6]">
                  Ready when you are
                </p>
                <p className="mt-2 font-display text-2xl font-bold">
                  Start your next digital project with us.
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6338f6] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5227e8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span>Start Your Project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
