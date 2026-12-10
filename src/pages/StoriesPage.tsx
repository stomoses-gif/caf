import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { RoutePath, STORIES, StoryItem } from '../data/claireAidData';
import { MediaFrame } from '../components/MediaFrame';

interface StoriesPageProps {
  selectedSlug?: string;
  onNavigate: (path: RoutePath) => void;
}

type StoryFilter = 'All' | StoryItem['category'];

const STORY_FILTERS: StoryFilter[] = ['All', 'Education', 'Outreach', 'Field Report', 'Community'];

export function StoriesPage({ selectedSlug, onNavigate }: StoriesPageProps) {
  const [filter, setFilter] = useState<StoryFilter>('All');

  if (selectedSlug) {
    const story = STORIES.find((s) => s.slug === selectedSlug) || STORIES[0];
    const related = STORIES.filter((s) => s.slug !== story.slug).slice(0, 2);

    return (
      <article className="bg-white">
        <header className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
          <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
            <button
              type="button"
              onClick={() => onNavigate('/stories')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A504D] hover:text-[#111312] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Field Journal
            </button>

            <p className="mt-6 text-xs text-[#0B6E4F] font-medium">
              {story.category} · {story.date} · {story.readTime}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#111312] tracking-tight leading-[1.12]">
              {story.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A504D] leading-relaxed">{story.deck}</p>
            <p className="mt-5 text-xs text-[#575E5A]">
              By <span className="font-semibold text-[#111312]">{story.author}</span> ·{' '}
              {story.location}
            </p>
          </div>
        </header>

        <div className="max-w-[920px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="rounded-xl overflow-hidden border border-[#E5E6E1] aspect-[16/9]">
            <MediaFrame
              src={story.image}
              fallbackSrc={story.fallbackImage}
              alt={story.imageAlt || story.title}
              className="w-full h-full"
              priority
              fallbackTitle={story.title}
            />
          </div>

          <div className="mt-10 max-w-prose mx-auto space-y-6">
            {story.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-base sm:text-[17px] text-[#2B302E] leading-[1.8] ${
                  idx === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#0B6E4F]'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="my-10 py-6 border-y border-[#D8DBD4]">
              <p className="font-serif italic text-2xl text-[#111312] leading-snug">
                “{story.pullQuote}”
              </p>
            </blockquote>

            <div className="pt-6 border-t border-[#E5E6E1] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/donate')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors"
              >
                Support This Work
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/stories')}
                className="text-sm font-semibold text-[#111312] hover:text-[#0B6E4F] transition-colors"
              >
                Read More Field Reports
              </button>
            </div>
          </div>
        </div>

        {/* Related Stories */}
        <section className="bg-[#F6F6F4] border-t border-[#E5E6E1] py-14">
          <div className="max-w-[920px] mx-auto px-5 sm:px-8">
            <h2 className="font-serif text-2xl font-semibold text-[#111312] mb-6">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/stories/${item.slug}`)}
                  className="text-left border border-[#E0E2DC] bg-white rounded-xl p-5 hover:border-[#0B6E4F] transition-colors"
                >
                  <p className="text-xs text-[#575E5A]">
                    {item.category} · {item.date}
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#111312]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-[#0B6E4F] inline-flex items-center gap-1">
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  const filteredStories =
    filter === 'All' ? STORIES : STORIES.filter((story) => story.category === filter);

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Stories & Field Reports
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
                Updates from classrooms, healing circles, and rural outreaches.
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="tablist"
                aria-label="Filter stories by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E0E2DC] rounded-lg"
              >
                {STORY_FILTERS.map((cat) => {
                  const selected = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-[#0B6E4F] text-white'
                          : 'text-[#4A504D] hover:text-[#111312] hover:bg-[#F6F6F4]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="px-4 py-2 text-xs font-semibold text-[#111312] border border-[#D4D6D0] hover:border-[#111312] bg-white rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Open Photo Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredStories.map((story) => (
              <article
                key={story.slug}
                className="border border-[#E5E6E1] rounded-xl overflow-hidden bg-white flex flex-col justify-between group hover:border-[#0B6E4F]/60 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E6E1]">
                    <MediaFrame
                      src={story.image}
                      fallbackSrc={story.fallbackImage}
                      alt={story.imageAlt || story.title}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.02] transition-transform duration-300"
                      fallbackTitle={story.title}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#575E5A]">
                      {story.category} · {story.date} · {story.readTime}
                    </p>
                    <h2 className="mt-2 font-serif text-xl font-semibold text-[#111312] leading-snug">
                      {story.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#4A504D] leading-relaxed">{story.deck}</p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#EFEFEA] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#575E5A]">By {story.author}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/stories/${story.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B6E4F] hover:text-[#08533B] whitespace-nowrap"
                  >
                    Read Report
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
