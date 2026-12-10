import { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, ExternalLink } from 'lucide-react';
import {
  BANK_ACCOUNTS,
  HERO_SLIDES,
  IMPACT_METRICS,
  ONGOING_PROJECTS,
  ORG_INFO,
  ORIGINAL_IMAGES,
  PROGRAMS,
  RoutePath,
  SDG_PILLARS,
  STORIES,
} from '../data/claireAidData';
import { MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleCopy = (accountNumber: string) => {
    navigator.clipboard?.writeText(accountNumber);
    setCopiedAccount(accountNumber);
    window.setTimeout(() => setCopiedAccount(null), 1800);
  };

  const slide = HERO_SLIDES[activeSlide];
  const leadProgram = PROGRAMS[0];
  const secondaryPrograms = PROGRAMS.slice(1, 3);
  const leadStory = STORIES[0];
  const sideStories = STORIES.slice(1, 3);

  return (
    <div>
      {/* Interactive Hero Slider using Original Claire Aid Hero & Slide Photography */}
      <section
        aria-label="Featured Foundation Initiatives"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative bg-[#0F1311] text-white overflow-hidden border-b border-[#232825]"
      >
        <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
          {/* Active Slide Background Image */}
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
                }`}
              >
                <MediaFrame
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.imageAlt}
                  className="w-full h-full"
                  imgClassName="object-cover object-center"
                  priority={idx === 0}
                  fallbackTitle={item.title}
                />
                {/* Measured Scrim for WCAG AA Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0A0D0B]/90 via-[#0A0D0B]/70 to-[#0A0D0B]/30"
                />
              </div>
            );
          })}

          {/* Foreground Editorial Content */}
          <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-14 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#5CE0B1]">
                {slide.eyebrow}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] leading-[1.07] tracking-tight font-semibold text-white">
                {slide.title}
              </h1>

              <p className="mt-2.5 font-serif italic text-xl sm:text-2xl text-[#E2EBE6]">
                {slide.subtitle}
              </p>

              <p className="mt-5 text-sm sm:text-base text-[#D6DDD9] leading-relaxed max-w-xl">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(slide.primaryCtaPath)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F1311] bg-[#5CE0B1] hover:bg-[#49C99B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5CE0B1]"
                >
                  {slide.primaryCtaLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(slide.secondaryCtaPath)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/35 hover:border-white bg-black/25 hover:bg-black/45 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {slide.secondaryCtaLabel}
                </button>
              </div>
            </div>

            {/* Bottom Slide Controls */}
            <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((item, idx) => {
                  const selected = idx === activeSlide;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSlide(idx)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-white text-[#111312] font-semibold'
                          : 'bg-white/10 text-white/85 hover:bg-white/20'
                      }`}
                    >
                      {item.index} · {item.title}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous hero slide"
                  className="w-10 h-10 rounded-lg border border-white/25 hover:border-white bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next hero slide"
                  className="w-10 h-10 rounded-lg border border-white/25 hover:border-white bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Quantitative Impact Strip */}
      <section className="bg-[#F6F6F4] border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E0E2DC]">
            {IMPACT_METRICS.map((metric, idx) => (
              <div key={metric.label} className={idx > 0 ? 'lg:pl-8' : 'lg:pr-8'}>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#111312] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0B6E4F]">{metric.label}</p>
                <p className="mt-1 text-xs text-[#575E5A] leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing Capital & Education Projects (Original Homepage Highlights) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E6E1]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Ongoing Projects
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#111312] tracking-tight">
                Donate directly to our active educational builds and weekly classes.
              </h2>
            </div>
            <a
              href={ORG_INFO.paystackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B6E4F] hover:text-[#08533B] whitespace-nowrap shrink-0"
            >
              Give Online via Paystack
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {ONGOING_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="border border-[#E5E6E1] rounded-xl overflow-hidden bg-white flex flex-col justify-between group hover:border-[#0B6E4F]/60 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#E5E6E1]">
                  <MediaFrame
                    src={proj.image}
                    fallbackSrc={proj.fallbackImage}
                    alt={proj.imageAlt}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                    fallbackTitle={proj.title}
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6E4F]">
                      Target
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#111312] leading-snug">
                      {proj.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A504D] leading-relaxed">{proj.target}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#EFEFEA] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('/donate')}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors whitespace-nowrap"
                    >
                      Fund This Target
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/programs/${proj.programSlug}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#111312] hover:text-[#0B6E4F] whitespace-nowrap"
                    >
                      Program Dossier
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Showcase: Asymmetric Bento Grid */}
      <section className="py-16 lg:py-24 bg-[#FAFBF9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E6E1]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Our Programs
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#111312] tracking-tight">
                Holistic care rooted in education, healing, and direct relief.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/programs')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111312] hover:text-[#0B6E4F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              View all 6 initiatives
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Dominant Card */}
            <article className="lg:col-span-7 border border-[#E5E6E1] rounded-xl overflow-hidden bg-white flex flex-col justify-between group hover:border-[#0B6E4F]/50 transition-colors">
              <div className="aspect-[16/9] overflow-hidden">
                <MediaFrame
                  src={leadProgram.image}
                  fallbackSrc={leadProgram.fallbackImage}
                  alt={leadProgram.imageAlt || leadProgram.title}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                  fallbackTitle={leadProgram.title}
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#575E5A]">
                    {leadProgram.index} · {leadProgram.category} · {leadProgram.location}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#111312]">
                    {leadProgram.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4A504D] leading-relaxed">
                    {leadProgram.summary}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#EFEFEA] flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#0B6E4F]">
                    {leadProgram.impactMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/programs/${leadProgram.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111312] hover:text-[#0B6E4F] transition-colors whitespace-nowrap shrink-0"
                  >
                    Read Dossier
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Right Stack: 2 Featured Secondary Programs */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryPrograms.map((program) => (
                <article
                  key={program.slug}
                  className="flex-1 border border-[#E5E6E1] rounded-xl overflow-hidden bg-white grid grid-cols-1 sm:grid-cols-12 group hover:border-[#0B6E4F]/50 transition-colors"
                >
                  <div className="sm:col-span-5 min-h-[180px] sm:min-h-full">
                    <MediaFrame
                      src={program.image}
                      fallbackSrc={program.fallbackImage}
                      alt={program.imageAlt || program.title}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                      fallbackTitle={program.title}
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#575E5A]">
                        {program.index} · {program.category}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#111312]">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A504D] leading-relaxed line-clamp-3">
                        {program.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/programs/${program.slug}`)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6E4F] hover:text-[#08533B] transition-colors self-start"
                    >
                      Explore Initiative
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Row */}
            {PROGRAMS.slice(3).map((program) => (
              <article
                key={program.slug}
                className="lg:col-span-4 border border-[#E5E6E1] rounded-xl p-6 bg-white flex flex-col justify-between hover:border-[#0B6E4F]/50 transition-colors"
              >
                <div>
                  <p className="text-xs text-[#575E5A]">
                    {program.index} · {program.category} · {program.sdg}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#111312]">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A504D] leading-relaxed">{program.summary}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E6E1] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#575E5A] truncate">{program.location}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/programs/${program.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111312] hover:text-[#0B6E4F] whitespace-nowrap shrink-0"
                  >
                    Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story & Volunteer Spotlight (Original Homepage Photo) */}
      <section className="py-16 lg:py-24 bg-[#F6F6F4] border-y border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-[#E0E2DC]">
                <MediaFrame
                  src={ORIGINAL_IMAGES.homeFeature}
                  fallbackSrc="/src/assets/images/about_plateau_landscape_1796870491136.jpg"
                  alt="Claire Aid Foundation volunteers and community engagement in Plateau State"
                  className="aspect-[4/3]"
                  fallbackTitle="Claire Aid Foundation"
                  fallbackSubtitle="Bassa LGA, Plateau State"
                />
              </div>
              <p className="mt-3 text-xs font-serif italic text-[#575E5A]">
                Fig. 1 — Seven years of grassroots volunteering, education, and holistic outreach
                reaching 3,000+ people across Plateau State.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                A Message From Our Founder · 7 Years of Service
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111312] tracking-tight">
                Born in Jebbu Miango. Built for lasting community resilience.
              </h2>
              <p className="text-base text-[#4A504D] leading-relaxed">
                What founders Bitrus and Kangyang Gana started in 2019 as an informal neighborhood
                reading project—Jebbu Miango Reads—was formally institutionalized as Claire Aid
                Foundation in early 2022 ({ORG_INFO.rcNumber}).
              </p>

              <blockquote className="py-5 border-y border-[#D8DBD4]">
                <p className="font-serif italic text-xl sm:text-2xl text-[#111312] leading-snug">
                  “Our work meets families where they live—pairing a child’s right to read with a
                  mother’s space to heal.”
                </p>
                <footer className="mt-2.5 text-xs text-[#575E5A]">
                  Kangyang Gana · Lead Coordinator & Founder, Claire Aid Foundation
                </footer>
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {SDG_PILLARS.map((sdg) => (
                  <div key={sdg.code} className="space-y-1">
                    <p className="text-xs font-semibold text-[#0B6E4F]">{sdg.code}</p>
                    <p className="text-sm font-semibold text-[#111312]">{sdg.title}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#111312] border border-[#D4D6D0] hover:border-[#111312] bg-white rounded-lg transition-colors"
                >
                  About & Leadership
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/get-involved')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors"
                >
                  Become a Volunteer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Field Stories: 3-Tier Editorial Salience */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E6E1]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Insights & Updates
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#111312] tracking-tight">
                Our recent blog and news
              </h2>
            </div>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="text-sm font-medium text-[#575E5A] hover:text-[#111312] transition-colors whitespace-nowrap"
              >
                Photo Gallery
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/stories')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111312] hover:text-[#0B6E4F] transition-colors whitespace-nowrap"
              >
                All Stories
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Tier 1: Lead Story (September 2026 Stakeholders Engagement) */}
            <article className="lg:col-span-7 group">
              <button
                type="button"
                onClick={() => onNavigate(`/stories/${leadStory.slug}`)}
                className="text-left w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E4F] rounded-xl"
              >
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#E5E6E1]">
                  <MediaFrame
                    src={leadStory.image}
                    fallbackSrc={leadStory.fallbackImage}
                    alt={leadStory.imageAlt || leadStory.title}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                    fallbackTitle={leadStory.title}
                  />
                </div>
                <div className="mt-5">
                  <p className="text-xs text-[#575E5A]">
                    {leadStory.category} · {leadStory.date} · {leadStory.readTime}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#111312] group-hover:text-[#0B6E4F] transition-colors">
                    {leadStory.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#4A504D] leading-relaxed">
                    {leadStory.deck}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F]">
                    Read Field Report
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </p>
                </div>
              </button>
            </article>

            {/* Tier 2 & 3: Secondary Features + Quick Archive Links */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#E5E6E1] border-t lg:border-t-0 border-[#E5E6E1]">
              {sideStories.map((story) => (
                <article key={story.slug} className="py-6 first:pt-0 group">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/stories/${story.slug}`)}
                    className="text-left w-full grid grid-cols-12 gap-4 items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E4F] rounded-lg"
                  >
                    <div className="col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-[#E5E6E1]">
                      <MediaFrame
                        src={story.image}
                        fallbackSrc={story.fallbackImage}
                        alt={story.imageAlt || story.title}
                        className="w-full h-full"
                        fallbackTitle={story.title}
                      />
                    </div>
                    <div className="col-span-8">
                      <p className="text-xs text-[#575E5A]">
                        {story.category} · {story.date}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#111312] group-hover:text-[#0B6E4F] transition-colors leading-snug">
                        {story.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#4A504D] line-clamp-2">
                        {story.deck}
                      </p>
                    </div>
                  </button>
                </article>
              ))}

              <div className="pt-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#575E5A]">
                  More Field Stories
                </p>
                {STORIES.slice(3).map((story) => (
                  <button
                    key={story.slug}
                    type="button"
                    onClick={() => onNavigate(`/stories/${story.slug}`)}
                    className="w-full text-left py-2 flex items-center justify-between gap-4 hover:text-[#0B6E4F] transition-colors group"
                  >
                    <span className="text-sm font-medium text-[#111312] group-hover:text-[#0B6E4F] truncate">
                      {story.title}
                    </span>
                    <span className="text-xs text-[#575E5A] whitespace-nowrap shrink-0">
                      {story.readTime}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Support & Multi-Currency Stewardship Band */}
      <section className="bg-[#0F1311] text-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#5CE0B1]">
                Partner With Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Transparent, direct support for every classroom and family.
              </h2>
              <p className="text-sm sm:text-base text-[#B6BDB9] leading-relaxed">
                Give online securely via Paystack or transfer directly to our verified Zenith Bank
                Plc institutional accounts across Naira, Dollars, Pounds, and Euros.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/donate')}
                  className="px-5 py-2.5 text-sm font-semibold text-[#0F1311] bg-[#5CE0B1] hover:bg-[#49C99B] rounded-lg transition-colors whitespace-nowrap"
                >
                  Open Giving Calculator
                </button>
                <a
                  href={ORG_INFO.paystackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white border border-[#2F3733] hover:border-[#5CE0B1] rounded-lg transition-colors whitespace-nowrap"
                >
                  Donate via Paystack
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BANK_ACCOUNTS.map((acct) => {
                const isCopied = copiedAccount === acct.accountNumber;
                return (
                  <div
                    key={acct.currency}
                    className="p-5 rounded-xl bg-[#161B18] border border-[#262D29] flex flex-col justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#9AA29E]">
                        {acct.bankName} · {acct.currency}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">{acct.label}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#262D29]">
                      <span className="font-mono text-lg font-medium tracking-wide text-[#5CE0B1] tabular-nums">
                        {acct.accountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(acct.accountNumber)}
                        aria-label={`Copy ${acct.currency} account number`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#222925] hover:bg-[#2E3732] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#5CE0B1]" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
