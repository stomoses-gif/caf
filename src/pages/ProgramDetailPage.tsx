import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROGRAMS, RoutePath } from '../data/claireAidData';
import { MediaFrame } from '../components/MediaFrame';

interface ProgramDetailPageProps {
  slug: string;
  onNavigate: (path: RoutePath) => void;
}

export function ProgramDetailPage({ slug, onNavigate }: ProgramDetailPageProps) {
  const program = PROGRAMS.find((p) => p.slug === slug) || PROGRAMS[0];
  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Top Breadcrumb & Dossier Title */}
      <section className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <button
            type="button"
            onClick={() => onNavigate('/programs')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A504D] hover:text-[#111312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Programs
          </button>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-medium text-[#0B6E4F]">
              Program {program.index} · {program.category} · {program.sdg}
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
              {program.title}
            </h1>
            <p className="mt-3 text-lg text-[#4A504D]">{program.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Main Content + Program Dossier Metadata Rail */}
      <section className="py-14 lg:py-20 border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left 7 Columns: Visual + Narrative */}
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-xl overflow-hidden border border-[#E5E6E1] aspect-[16/10]">
                <MediaFrame
                  src={program.image}
                  fallbackSrc={program.fallbackImage}
                  alt={program.imageAlt || program.title}
                  className="w-full h-full"
                  priority
                  fallbackTitle={program.title}
                  fallbackSubtitle={program.location}
                />
              </div>

              <div className="space-y-5 max-w-prose">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111312]">
                  Program Overview
                </h2>
                {program.overview.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`text-base text-[#343A37] leading-relaxed ${
                      idx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#0B6E4F]'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#E5E6E1] space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#111312]">
                  Core Objectives
                </h3>
                <ul className="space-y-3">
                  {program.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-3 text-sm sm:text-base text-[#343A37]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0B6E4F] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E5E6E1] space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#111312]">
                  Field Milestones
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#4A504D]">
                  {program.milestones.map((ms) => (
                    <li key={ms} className="pb-2.5 border-b border-[#EFEFEA] last:border-b-0">
                      {ms}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 5 Columns: Institutional Dossier Definition List + Actions */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 border border-[#E5E6E1] rounded-xl p-6 sm:p-8 bg-[#FAFBF9] space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#575E5A]">
                    Program Dossier
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#111312]">
                    Operational Details
                  </h2>
                </div>

                <dl className="divide-y divide-[#E5E6E1] text-sm">
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#575E5A]">Location</dt>
                    <dd className="font-medium text-[#111312] text-right">{program.location}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#575E5A]">Program Lead</dt>
                    <dd className="font-medium text-[#111312] text-right">{program.lead}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#575E5A]">Cadence</dt>
                    <dd className="font-medium text-[#111312] text-right">{program.schedule}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#575E5A]">UN SDG Alignment</dt>
                    <dd className="font-medium text-[#0B6E4F] text-right">{program.sdg}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#575E5A]">Verified Reach</dt>
                    <dd className="font-medium text-[#111312] text-right">{program.impactMetric}</dd>
                  </div>
                </dl>

                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/donate')}
                    className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors"
                  >
                    Sponsor This Initiative
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/get-involved')}
                    className="w-full py-3 px-5 text-sm font-semibold text-[#111312] bg-white border border-[#D4D6D0] hover:border-[#111312] rounded-lg transition-colors"
                  >
                    Volunteer With Our Team
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Initiatives */}
      <section className="py-14 lg:py-16 bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-semibold text-[#111312] mb-6">
            Explore Other Initiatives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPrograms.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(`/programs/${item.slug}`)}
                className="text-left border border-[#E0E2DC] bg-white rounded-xl p-6 hover:border-[#0B6E4F] transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#575E5A]">
                    {item.index} · {item.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#111312]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A504D] line-clamp-2">{item.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B6E4F]">
                  View Initiative
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
