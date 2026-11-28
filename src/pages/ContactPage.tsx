import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';

export function ContactPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#f4f8fc] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#0d7377] mb-2">
            Location &amp; Inquiries
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b2545] tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Reach {CLINIC_CONFIG.clinicName} in City Centre, Gwalior by phone or WhatsApp for confidential inquiries and appointment confirmation.
          </p>
        </div>
      </section>

      {/* Contact Cards + Map */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Address & Phones */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#0b2545]">
                      {CLINIC_CONFIG.clinicName}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {CLINIC_CONFIG.address.full}
                    </p>
                    <a
                      href={CLINIC_CONFIG.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0d7377] hover:text-[#0a5c5f]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100">
                  <h3 className="font-display text-sm font-semibold text-[#0b2545] mb-3">
                    Phone Numbers (Click to Call)
                  </h3>
                  <div className="space-y-2.5">
                    {CLINIC_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f4f8fc] px-4 py-3 hover:border-[#0d7377] transition-colors duration-150"
                      >
                        <div className="flex items-center gap-2.5">
                          <Phone
                            className="w-4 h-4 text-[#0d7377] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-[#0b2545] tabular-nums">
                            {phone.display}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {phone.label}
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="mt-4">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0d7377] text-white text-sm font-semibold hover:bg-[#0a5c5f] transition-colors duration-150"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        WhatsApp Consultation ({CLINIC_CONFIG.whatsapp.display})
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="rounded-2xl border border-slate-200 bg-[#f4f8fc] p-6 sm:p-7">
                <div className="flex items-center gap-2.5 mb-4">
                  <Clock className="w-5 h-5 text-[#0d7377]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0b2545]">
                    Clinic Opening Hours
                  </h2>
                </div>

                <div className="divide-y divide-[#dce6f0] border-t border-b border-[#dce6f0]">
                  {CLINIC_CONFIG.openingHours.map((row) => (
                    <div key={row.days} className="py-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0b2545]">
                          {row.days}
                        </span>
                        <span className="text-sm text-[#0d7377] font-medium">
                          {row.hours}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{row.note}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-[#0b2545]">
                    Subject to confirmation:
                  </span>{' '}
                  {CLINIC_CONFIG.openingHoursNotice}
                </p>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 min-h-[400px] lg:min-h-[560px] rounded-2xl overflow-hidden border border-slate-200 bg-[#f4f8fc]">
                <iframe
                  title="Dr. Kumar Clinic Location on Google Maps"
                  src={CLINIC_CONFIG.maps.embedUrl}
                  className="w-full h-full min-h-[400px] lg:min-h-[560px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
