import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, RoutePath } from '../data/claireAidData';
import { MediaFrame } from '../components/MediaFrame';

interface GalleryPageProps {
  onNavigate: (path: RoutePath) => void;
}

type GalleryFilter = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryFilter[] = ['All', 'Literacy', 'Seasonal', 'Healing', 'Relief'];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight')
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, visibleItems.length]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <button
            type="button"
            onClick={() => onNavigate('/stories')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A504D] hover:text-[#111312] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Field Stories
          </button>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                Visual Archive
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
                Documentary Gallery
              </h1>
              <p className="mt-3 text-base text-[#4A504D]">
                Moments captured across Jebbu Miango Reads classrooms, holiday celebrations, trauma
                healing sessions, and relief distributions in Plateau State.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery photos"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E0E2DC] rounded-lg self-start"
            >
              {GALLERY_FILTERS.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setFilter(cat);
                      setActiveIndex(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleItems.map((item, idx) => (
              <figure key={item.id} className="group">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="w-full text-left block rounded-xl overflow-hidden border border-[#E5E6E1] relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E4F]"
                >
                  <div className="aspect-[4/3]">
                    <MediaFrame
                      src={item.image}
                      fallbackSrc={item.fallbackImage}
                      alt={item.caption}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                      fallbackTitle={item.title}
                    />
                  </div>
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="mt-3 space-y-1">
                  <p className="text-xs text-[#575E5A]">
                    {item.category} · {item.location} · {item.year}
                  </p>
                  <p className="font-serif text-lg font-semibold text-[#111312]">{item.title}</p>
                  <p className="text-xs font-serif italic text-[#4A504D]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery view"
            className="absolute top-5 right-5 w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) =>
                prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
              )
            }
            aria-label="Previous image"
            className="hidden sm:flex w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white items-center justify-center mr-4 shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full space-y-4">
            <div className="rounded-xl overflow-hidden bg-black max-h-[75vh] aspect-[16/10]">
              <MediaFrame
                src={activeItem.image}
                fallbackSrc={activeItem.fallbackImage}
                alt={activeItem.caption}
                className="w-full h-full"
                imgClassName="object-contain bg-black"
                fallbackTitle={activeItem.title}
              />
            </div>
            <div className="text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-serif text-xl font-semibold">{activeItem.title}</p>
                <p className="text-xs text-white/75 mt-0.5">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-mono text-white/60 tabular-nums shrink-0">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length))
            }
            aria-label="Next image"
            className="hidden sm:flex w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white items-center justify-center ml-4 shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
