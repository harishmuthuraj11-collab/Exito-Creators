import { Link } from 'react-router-dom';
import {
  Globe,
  Smartphone,
  Code2,
  Briefcase,
  GraduationCap,
  BrainCircuit,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { useSiteData } from '../context/siteContext';
import type { ServiceItem } from '../data/siteData';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Globe> = {
  Globe,
  Smartphone,
  Code2,
  Briefcase,
  GraduationCap,
  BrainCircuit,
};

export default function ServicesPage() {
  const { services } = useSiteData();
  const publishedServices = services
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="bg-transparent pt-28 pb-24 text-[#f3f6ff]">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            Our Capabilities
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Digital &amp; Technology <span className="text-gold-gradient">Services</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#C7C7C7]">
            Explore our six core service categories—engineered for businesses, startups,
            organizations, and academic learners.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {publishedServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName] || Globe;
            return (
              <section
                key={service.id}
                id={service.slug}
                className="scroll-mt-28 rounded-2xl border border-white/10 bg-[#171717] p-7 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Left Summary */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-gradient text-[#080808]">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#999999]">
                          0{index + 1}
                        </span>
                      </div>
                      <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#C7C7C7]">
                        {service.description}
                      </p>

                      {service.slug === 'school-college-projects' && (
                        <p className="mt-3 rounded-xl border border-[#FFC107]/25 bg-[#202020] p-3 text-xs text-[#FFC107]">
                          Academic integrity note: Our school &amp; college project services focus
                          on legitimate learning, code walkthroughs, documentation, and student
                          understanding.
                        </p>
                      )}
                    </div>

                    <div className="mt-7">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-bold text-[#080808] transition hover:scale-[1.03]"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-[#202020] p-5">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFC107]">
                        Services Included
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs text-[#C7C7C7]">
                        {service.subServices.map((sub) => (
                          <li key={sub} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FFC107]" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-xl border border-white/10 bg-[#202020] p-5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FFC107]">
                          Key Features &amp; Benefits
                        </h3>
                        <ul className="mt-3 space-y-1.5 text-xs text-[#C7C7C7]">
                          {[...service.features, ...service.benefits].slice(0, 5).map((f) => (
                            <li key={f}>• {f}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#202020] p-5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#999999]">
                          Technologies Used
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/10 bg-[#171717] px-2.5 py-1 text-[11px] text-[#C7C7C7]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
