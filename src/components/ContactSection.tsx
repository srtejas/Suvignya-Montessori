import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-brand-blue mb-2">
            Contact Information
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Get in touch with us
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Reach out by phone, WhatsApp, or email for admissions enquiries, daycare details, or
            general information.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campus Address */}
          <div className="rounded-xl border border-slate-200 bg-[#FAFBFC] p-6 flex items-start gap-4">
            <MapPin className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold text-slate-900">Address</h3>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-600">
                {SCHOOL_INFO.addressLine1}
                <br />
                {SCHOOL_INFO.addressLine2}
                <br />
                {SCHOOL_INFO.cityLine}
              </p>
              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline underline-offset-4"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Phone & WhatsApp */}
          <div className="rounded-xl border border-slate-200 bg-[#FAFBFC] p-6 flex items-start gap-4">
            <Phone className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold text-slate-900">Phone & WhatsApp</h3>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="mt-1.5 block text-lg font-bold text-slate-900 tabular-nums hover:text-brand-blue transition-colors"
              >
                {SCHOOL_INFO.phoneDisplay}
              </a>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="text-sm font-semibold text-brand-blue hover:underline underline-offset-4"
                >
                  Call now
                </a>
                <a
                  href={SCHOOL_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline underline-offset-4"
                >
                  Message on WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="rounded-xl border border-slate-200 bg-[#FAFBFC] p-6 flex items-start gap-4">
            <Mail className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="text-base font-bold text-slate-900">Email</h3>
              <a
                href={SCHOOL_INFO.emailHref}
                className="mt-1.5 block text-sm sm:text-base font-medium text-slate-700 hover:text-brand-blue transition-colors break-all"
              >
                {SCHOOL_INFO.email}
              </a>
              <a
                href={SCHOOL_INFO.emailHref}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline underline-offset-4"
              >
                Send an email
              </a>
            </div>
          </div>

          {/* School Hours */}
          <div className="rounded-xl border border-slate-200 bg-[#FAFBFC] p-6 flex items-start gap-4">
            <Clock className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold text-slate-900">School Hours</h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-700 tabular-nums">
                {SCHOOL_INFO.hoursWeekday}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {SCHOOL_INFO.hoursWeekend}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
