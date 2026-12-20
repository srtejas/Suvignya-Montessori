import { BrandLogo } from './BrandLogo';
import { SCHOOL_INFO } from '../data/schoolData';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-8 w-8 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                {SCHOOL_INFO.name}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {SCHOOL_INFO.subtitle} · {SCHOOL_INFO.kannadaName}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {SCHOOL_INFO.trustName} · Established {SCHOOL_INFO.establishedYear}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 text-slate-600">
              <a href="#about" className="hover:text-brand-blue transition-colors">About</a>
              <a href="#programs" className="hover:text-brand-blue transition-colors">Programs</a>
              <a href="#announcements" className="hover:text-brand-blue transition-colors">Announcements</a>
              <a href="#contact" className="hover:text-brand-blue transition-colors">Contact</a>
            </nav>

            <div className="flex flex-col gap-2.5 text-slate-600">
              <a
                href={SCHOOL_INFO.phoneHref}
                className="font-medium text-slate-800 tabular-nums hover:text-brand-blue transition-colors"
              >
                {SCHOOL_INFO.phoneDisplay}
              </a>
              <a
                href={SCHOOL_INFO.emailHref}
                className="hover:text-brand-blue transition-colors"
              >
                {SCHOOL_INFO.email}
              </a>
              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand-blue transition-colors"
              >
                Nagarabhavi, Bengaluru – 560091
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.name}, Bengaluru. All rights reserved.</p>
          <p>{SCHOOL_INFO.hoursWeekday}</p>
        </div>
      </div>
    </footer>
  );
}
