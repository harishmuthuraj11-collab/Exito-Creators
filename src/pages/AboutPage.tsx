import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Compass,
  ShieldCheck,
  Mail,
  Code2,
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { CORE_VALUES } from '../data/siteData';
import { useSiteData } from '../context/siteContext';

const OBJECTIVES = [
  {
    num: '1',
    title: 'Deliver Quality Solutions',
    desc: 'Develop reliable, scalable and user-friendly websites, applications and software products.',
  },
  {
    num: '2',
    title: 'Promote Innovation',
    desc: 'Explore emerging technologies, including artificial intelligence, machine learning and automation.',
  },
  {
    num: '3',
    title: 'Understand Client Needs',
    desc: 'Provide customized solutions based on individual business requirements and real-world challenges.',
  },
  {
    num: '4',
    title: 'Encourage Collaboration',
    desc: 'Build strong partnerships through teamwork, communication and shared ideas.',
  },
  {
    num: '5',
    title: 'Support Digital Transformation',
    desc: 'Help businesses and institutions improve their operations through modern technology.',
  },
  {
    num: '6',
    title: 'Continuous Learning',
    desc: 'Stay updated with evolving technologies, development practices and industry trends.',
  },
  {
    num: '7',
    title: 'Create Meaningful Impact',
    desc: 'Focus on solutions that provide practical benefits and long-term value.',
  },
];

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand',
    desc: "We begin by understanding the client's vision, requirements, challenges and expectations.",
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'We develop a clear strategy, define project objectives and identify the right technologies and development approach.',
  },
  {
    step: '03',
    title: 'Design',
    desc: "We create intuitive, attractive and user-focused designs that reflect the project's purpose and identity.",
  },
  {
    step: '04',
    title: 'Develop',
    desc: 'We transform approved designs and requirements into functional digital solutions using suitable modern technologies.',
  },
  {
    step: '05',
    title: 'Test & Refine',
    desc: 'We evaluate functionality, usability, responsiveness and performance, making improvements wherever necessary.',
  },
  {
    step: '06',
    title: 'Deliver & Support',
    desc: 'We deliver the completed solution and provide agreed support to help clients move forward confidently.',
  },
];

const MISSION_COMMITMENTS = [
  'Delivering quality-driven digital products.',
  'Understanding and addressing real-world challenges.',
  'Making modern technology more accessible.',
  'Encouraging creativity and innovation.',
  'Building strong and lasting client relationships.',
  'Continuously improving our technical capabilities.',
];

export default function AboutPage() {
  const { teamMembers, siteSettings } = useSiteData();
  const sortedTeam = [...teamMembers].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="bg-transparent pt-28 pb-24 text-[#f3f6ff]">
      <div className="mx-auto max-w-[1180px] px-6 space-y-16">
        {/* 1. WHO WE ARE */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-surface-strong rounded-[26px] p-8 sm:p-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            <Sparkles className="h-3.5 w-3.5" />
            1. Who We Are
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Turning Ideas Into{' '}
            <span className="text-gold-gradient">Digital Excellence.</span>
          </h1>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#C7C7C7] sm:text-base max-w-4xl">
            <p>
              EXITO CREATORS is a technology-driven creative team dedicated to transforming ideas
              into meaningful digital solutions. We specialize in website development, application
              development, business solutions, freelancing services, academic project development
              and artificial intelligence technologies.
            </p>
            <p>
              We believe that every idea has the potential to become something extraordinary when
              combined with the right technology, creativity and collaboration. Our team focuses on
              understanding real-world requirements and delivering innovative, reliable and
              user-friendly solutions.
            </p>
            <p>
              By combining technical expertise with creative thinking, we aim to help businesses,
              startups, students and individuals move forward in an increasingly digital world.
            </p>
            <p className="pt-2 font-display text-base font-semibold text-[#FFC107]">
              Our belief: Every great digital solution begins with an idea.
            </p>
          </div>
        </motion.section>

        {/* 2. OUR STORY */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            2. Our Story
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Built on Ideas. Driven by Innovation.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#C7C7C7] sm:text-base max-w-4xl">
            <p>
              EXITO CREATORS began with a simple vision: to bring creative ideas to life through
              technology and collaboration.
            </p>
            <p>
              What started as a shared passion for technology, development and innovation gradually
              evolved into a team focused on creating practical digital solutions. With a common
              interest in learning, experimenting and building, we came together to turn our
              technical knowledge into meaningful projects.
            </p>
            <p>
              Our journey is driven by curiosity, continuous improvement and the desire to solve
              real-world challenges. From developing websites and applications to exploring
              artificial intelligence and business-oriented solutions, every project represents an
              opportunity to learn, innovate and grow.
            </p>
            <p>
              Today, EXITO CREATORS continues its journey with a commitment to creativity,
              teamwork and technological advancement.
            </p>
            <p className="pt-2 font-display text-base font-semibold text-[#FFC107]">
              Our journey is not just about building projects; it is about building possibilities.
            </p>
          </div>
        </motion.section>

        {/* 3. OUR MISSION & VISION */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#202020] text-[#FFC107]">
                <Target className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
                3. Our Mission
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              Empowering Ideas Through Technology.
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#C7C7C7] sm:text-base">
              <p>
                Our mission is to deliver innovative, accessible and reliable digital solutions that
                help businesses, individuals and institutions achieve their goals.
              </p>
              <p>
                We strive to combine creativity, modern technologies and practical problem-solving
                to develop solutions that create meaningful value.
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                We are committed to:
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {MISSION_COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#C7C7C7]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFC107]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-10">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#202020] text-[#F57C00]">
                  <Eye className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F57C00]">
                  Our Vision
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                Shaping a Trusted Digital Future.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C7C7C7] sm:text-base">
                {siteSettings.vision}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#999999]">
                Core Values
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CORE_VALUES.map((val) => (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#202020] px-3 py-1 text-xs font-medium text-white"
                  >
                    <ShieldCheck className="h-3 w-3 text-[#FFC107]" />
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 4. OUR OBJECTIVES */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-12"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            <Compass className="h-4 w-4" />
            <span>4. Our Objectives</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Focused on Progress. Committed to Excellence.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#C7C7C7] sm:text-base">
            At EXITO CREATORS, our objectives are centered on delivering meaningful digital
            experiences, strengthening technological capabilities and creating long-term value.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OBJECTIVES.map((obj) => (
              <div
                key={obj.num}
                className="rounded-xl border border-white/10 bg-[#202020] p-5 transition hover:border-[#FFC107]/40"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gold-gradient font-display text-xs font-bold text-[#080808]">
                  {obj.num}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {obj.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C7C7C7]">{obj.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 5. OUR APPROACH */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            5. Our Approach
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            From Ideas to Impact –{' '}
            <span className="text-gold-gradient">Our Way of Working.</span>
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#C7C7C7] sm:text-base">
            At EXITO CREATORS, we believe that successful digital solutions are built through a
            structured process, clear communication and continuous collaboration. Our approach
            combines creativity, technical expertise and strategic thinking to ensure that every
            project meets its intended purpose.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#171717] p-6 transition hover:border-[#FFC107]/40"
              >
                <span className="font-display text-2xl font-bold text-[#FFC107]">
                  {item.step}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C7C7C7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* OUR TEAM */}
        <section>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFC107]">
            Leadership &amp; Builders
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">Our Team</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {sortedTeam.map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border border-white/10 bg-[#171717] p-7 transition hover:border-[#FFC107]/40"
              >
                <div className="flex items-center gap-4">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="h-14 w-14 rounded-full object-cover ring-1 ring-[#FFC107]/40"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient font-display text-lg font-bold text-[#080808]">
                      {member.name
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC107]">
                      {member.designation}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#C7C7C7]">
                  {member.description}
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  {member.socialLinks.linkedin && (
                    <a
                      href={member.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} LinkedIn`}
                      className="text-[#999999] hover:text-[#FFC107]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {member.socialLinks.github && (
                    <a
                      href={member.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} GitHub`}
                      className="text-[#999999] hover:text-[#FFC107]"
                    >
                      <Code2 className="h-4 w-4" />
                    </a>
                  )}
                  {member.socialLinks.email && (
                    <a
                      href={`mailto:${member.socialLinks.email}`}
                      aria-label={`Email ${member.name}`}
                      className="text-[#999999] hover:text-[#FFC107]"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
