import { useMemo, useState } from 'react';
import { ChevronDown, Copy, Check } from 'lucide-react';
import { ANNOUNCEMENTS, type AnnouncementItem } from '../data/schoolData';

type CategoryFilter = 'All' | AnnouncementItem['category'];

const FILTER_OPTIONS: CategoryFilter[] = ['All', 'Admissions', 'Events', 'Holiday', 'General'];

export function AnnouncementsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [expandedId, setExpandedId] = useState<string>(ANNOUNCEMENTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredAnnouncements = useMemo(() => {
    if (selectedCategory === 'All') {
      return ANNOUNCEMENTS;
    }
    return ANNOUNCEMENTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  const handleCopy = async (item: AnnouncementItem) => {
    const text = `${item.title} (${item.date})\n${item.details}\n— Suvignya Montessori, Nagarabhavi (+91 94483 57869)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="announcements"
      className="bg-[#FAFBFC] py-16 sm:py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand-blue mb-2">
              Announcements
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              School circulars & parent notices
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Latest updates on admissions, holiday timings, celebrations, and parent-teacher
              interactions.
            </p>
          </div>

          {/* Interactive filter controls */}
          <div
            role="group"
            aria-label="Filter announcements by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedCategory(option)}
                aria-pressed={selectedCategory === option}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  selectedCategory === option
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Clean hairline-divided notice board (zero pill clutter) */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
          {filteredAnnouncements.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-600">
              No announcements in this category right now.
            </div>
          ) : (
            filteredAnnouncements.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <article key={item.id} className="transition-colors hover:bg-slate-50/70">
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`announcement-body-${item.id}`}
                    className="w-full px-5 sm:px-7 py-5 text-left flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-blue"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
                        <span
                          className={
                            item.category === 'Admissions'
                              ? 'font-semibold text-brand-blue'
                              : item.category === 'Holiday'
                                ? 'font-semibold text-brand-gold-deep'
                                : 'font-medium text-slate-700'
                          }
                        >
                          {item.category}
                        </span>
                        <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                        <span>{item.date}</span>
                        <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                        <span>{item.audience}</span>
                        {item.pinned && (
                          <>
                            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                            <span className="font-medium text-slate-800">Featured</span>
                          </>
                        )}
                      </p>

                      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-slate-600">
                        {item.summary}
                      </p>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-brand-blue' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`announcement-body-${item.id}`}
                      className="px-5 sm:px-7 pb-6 pt-1 border-t border-slate-100 bg-slate-50/50"
                    >
                      <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700 mt-3">
                        {item.details}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                              Copied to clipboard
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              Copy notice
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
