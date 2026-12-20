import { useState } from 'react';
import { SCHOOL_INFO, CAMPUS_HIGHLIGHTS, PROGRAMS, DAILY_RHYTHM } from '../data/schoolData';

export function AboutAndPrograms() {
  const [storefrontError, setStorefrontError] = useState(false);
  const [festivalError, setFestivalError] = useState(false);
  const [activeTab, setActiveTab] = useState<'programs' | 'rhythm'>('programs');

  return (
    <>
      {/* About & Campus Section */}
      <section id="about" className="bg-[#FAFBFC] py-16 sm:py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          {/* Editorial heading */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-brand-blue mb-2">
                About the School
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                A home away from home in Nagarabhavi
              </h2>
              <p className="mt-2 text-base font-medium text-slate-500">
                {SCHOOL_INFO.kannadaName}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Founded in {SCHOOL_INFO.establishedYear}, {SCHOOL_INFO.name} ({SCHOOL_INFO.subtitle}) is a
                neighbourhood early learning centre run under the Suvignya Education Trust and
                recognised by the Government of Karnataka.
              </p>
              <p>
                We blend timeless Montessori principles with attentive everyday care—giving each
                child the freedom to explore practical life skills, language, numeracy, art, and
                festivals at their own comfortable pace.
              </p>
            </div>
          </div>

          {/* Uploaded Storefront Signage Panorama */}
          <figure className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {!storefrontError ? (
              <div className="w-full overflow-hidden bg-slate-100">
                <img
                  src={SCHOOL_INFO.images.storefront}
                  alt="Suvignya Montessori House of Children storefront signage reading Since 2013 and Kannada name Suvignya Montessori"
                  referrerPolicy="no-referrer"
                  onError={() => setStorefrontError(true)}
                  className="w-full h-auto min-h-[160px] max-h-[260px] object-cover object-left sm:object-center"
                />
              </div>
            ) : (
              <div className="flex h-44 w-full items-center justify-center bg-slate-50 px-6 text-center">
                <p className="font-display text-lg font-semibold text-slate-800">
                  {SCHOOL_INFO.name} · {SCHOOL_INFO.kannadaName} (Since 2013)
                </p>
              </div>
            )}
            <figcaption className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-5 py-3.5 text-sm text-slate-600 border-t border-slate-100">
              <span>{SCHOOL_INFO.addressLine1}, {SCHOOL_INFO.addressLine2}</span>
              <span className="text-slate-500">Recognised by Govt. of Karnataka</span>
            </figcaption>
          </figure>

          {/* Festival photo + Campus Facilities */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex">
              <figure className="flex flex-col w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="relative w-full aspect-[4/3] lg:flex-1 overflow-hidden bg-slate-100">
                  {!festivalError ? (
                    <img
                      src={SCHOOL_INFO.images.festival}
                      alt="Students dressed in traditional attire with teachers celebrating Krishna Janmashtami outside Suvignya Montessori"
                      referrerPolicy="no-referrer"
                      onError={() => setFestivalError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center">
                      <p className="text-sm font-medium text-slate-600">
                        Cultural Celebrations at {SCHOOL_INFO.name}
                      </p>
                    </div>
                  )}
                </div>
                <figcaption className="px-5 py-3.5 text-sm text-slate-600 border-t border-slate-100">
                  Janmashtami celebration with our teachers and little ones
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Safe, cheerful campus environment
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Every corner of our D Group Layout campus is arranged for young learners to move
                safely, stay active, and feel supported throughout the day.
              </p>

              <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                {CAMPUS_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="py-4">
                    <h4 className="text-base font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs & Daily Rhythm Section */}
      <section id="programs" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-brand-blue mb-2">
                Programs & Schedule
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Learning stages tailored to early childhood
              </h2>
            </div>

            {/* Clean interactive segmented toggle */}
            <div
              role="tablist"
              aria-label="Programs view switch"
              className="inline-flex self-start sm:self-auto items-center rounded-lg bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'programs'}
                onClick={() => setActiveTab('programs')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  activeTab === 'programs'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Age Groups
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'rhythm'}
                onClick={() => setActiveTab('rhythm')}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  activeTab === 'rhythm'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Daily Rhythm
              </button>
            </div>
          </div>

          {activeTab === 'programs' ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROGRAMS.map((program) => (
                <article
                  key={program.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFBFC] p-6 sm:p-7 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-sm font-semibold text-brand-gold-deep tabular-nums">
                        {program.number}.
                      </span>
                      <span className="text-sm text-slate-500 tabular-nums">
                        {program.ageRange}
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                        {program.schedule}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {program.summary}
                    </p>
                  </div>

                  <p className="mt-5 pt-4 border-t border-slate-200 text-sm text-slate-600">
                    {program.focusAreas.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-slate-200 bg-[#FAFBFC] px-6 sm:px-8 divide-y divide-slate-200">
              {DAILY_RHYTHM.map((slot) => (
                <div
                  key={slot.time}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-3 font-display text-sm font-semibold text-brand-blue tabular-nums">
                    {slot.time}
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-base font-bold text-slate-900">{slot.activity}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{slot.note}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
