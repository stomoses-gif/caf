import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS, ProgramItem, RoutePath } from '../data/claireAidData';
import { MediaFrame } from '../components/MediaFrame';

interface ProgramsPageProps {
  onNavigate: (path: RoutePath) => void;
}

type CategoryFilter = 'All' | ProgramItem['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'All',
  'Education',
  'Healing & Care',
  'Relief & Outreach',
];

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');

  const filteredPrograms =
    activeFilter === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Programs & Initiatives
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
                Six community-led pathways to lasting dignity.
              </h1>
              <p className="mt-4 text-base text-[#4A504D] leading-relaxed">
                Every program at Claire Aid Foundation responds to verified community needs across
                literacy, child protection, trauma recovery, and urgent relief.
              </p>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter programs by focus area"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E0E2DC] rounded-lg self-start"
            >
              {FILTER_OPTIONS.map((option) => {
                const selected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(option)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#0B6E4F] text-white'
                        : 'text-[#4A504D] hover:text-[#111312] hover:bg-[#F6F6F4]'
                    }`}
                  >
                    {option === 'All' ? 'All Programs' : option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPrograms.map((program) => (
              <article
                key={program.slug}
                className="border border-[#E5E6E1] rounded-xl overflow-hidden bg-white flex flex-col justify-between group hover:border-[#0B6E4F]/60 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border-b border-[#E5E6E1]">
                    <MediaFrame
                      src={program.image}
                      fallbackSrc={program.fallbackImage}
                      alt={program.imageAlt || program.title}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                      fallbackTitle={program.title}
                      fallbackSubtitle={program.location}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#575E5A]">
                      {program.index} · {program.category} · {program.sdg}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-[#111312]">
                      {program.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#0B6E4F]">{program.subtitle}</p>
                    <p className="mt-3 text-sm text-[#4A504D] leading-relaxed">{program.summary}</p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#FAFBF9] border-t border-[#E5E6E1] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#575E5A] truncate">{program.location}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/programs/${program.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111312] hover:text-[#0B6E4F] transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Program
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
