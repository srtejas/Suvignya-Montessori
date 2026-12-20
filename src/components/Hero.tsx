import { useState } from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const QUICK_FACTS = [
  { label: 'Established', value: 'Since 2013', detail: 'Trusted in Nagarabhavi' },
  { label: 'Age Group', value: '1.5 – 6 Years', detail: 'Pre-Nursery to UKG & Daycare' },
  { label: 'Campus Hours', value: '9:00 AM – 5:00 PM', detail: 'Monday to Friday' },
  { label: 'Recognition', value: 'Govt. of Karnataka', detail: 'Suvignya Education Trust' },
];

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Proposition & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-brand-blue mb-4">
              {SCHOOL_INFO.subtitle}
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600">Nagarabhavi, Bengaluru</span>
            </p>

            <h1 className="text-[clamp(2.15rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
              Gentle Montessori learning for curious young minds.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-slate-600">
              A warm, child-centred preschool and daycare helping little ones build
              independence, confidence, and a love for discovery through hands-on
              Montessori education.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-blue px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-blue-dark whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#announcements"
                className="inline-flex h-12 items-center justify-center rounded-lg px-4 text-sm font-semibold text-slate-700 underline underline-offset-4 decoration-slate-300 transition-colors duration-150 hover:text-brand-blue hover:decoration-brand-blue whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                View Announcements
              </a>
            </div>
          </div>

          {/* Right column: Authentic uploaded school photo */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={SCHOOL_INFO.images.assembly}
                  alt="Teacher and young students raising their hands joyfully during morning circle time at Suvignya Montessori"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-8 text-center">
                  <GraduationCap className="h-10 w-10 text-brand-blue/70 mb-3" />
                  <p className="font-display text-lg font-semibold text-slate-800">
                    {SCHOOL_INFO.name}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Morning Circle Time · Nagarabhavi Campus
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column school facts strip */}
        <dl className="mt-12 lg:mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs font-medium text-slate-500">{fact.label}</dt>
              <dd className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
                {fact.value}
              </dd>
              <dd className="mt-0.5 text-sm text-slate-600">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
