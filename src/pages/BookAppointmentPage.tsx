import {Clock, Lock, MapPin, MessageCircle, Phone} from 'lucide-react';
import {AppointmentForm} from '../components/AppointmentForm';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';

interface BookAppointmentPageProps {
  preselectedService?: string;
}

export function BookAppointmentPage({
  preselectedService,
}: BookAppointmentPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#f4f8fc] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#0d7377] mb-2">
            Confidential Scheduling
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b2545] tracking-tight">
            Book an Appointment
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Request a private consultation with {CLINIC_CONFIG.doctor.name} at {CLINIC_CONFIG.clinicName}, Gwalior.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <AppointmentForm preselectedService={preselectedService} />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#f4f8fc] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0b2545]">
                  How Appointment Confirmation Works
                </h2>
                <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#0d7377] tabular-nums">
                      01.
                    </span>
                    <span>
                      Fill in your name, phone number, preferred date, time slot, and consultation type.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#0d7377] tabular-nums">
                      02.
                    </span>
                    <span>
                      Click “Prepare Appointment Request” and continue directly to WhatsApp with your structured details.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#0d7377] tabular-nums">
                      03.
                    </span>
                    <span>
                      Your appointment is confirmed only once our clinic desk verifies and confirms your slot.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#0b2545]">
                      Patient Privacy First
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      This website does not publish or store your private health inquiries on public servers. Your details are formatted solely for your direct WhatsApp message to the clinic.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#0b2545]">
                      Prefer Calling Directly?
                    </h3>
                    <div className="mt-2 space-y-1.5 text-sm tabular-nums">
                      {CLINIC_CONFIG.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="flex items-center gap-2 text-[#0b2545] font-medium hover:text-[#0d7377] transition-colors duration-150"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#0d7377]" aria-hidden="true" />
                          <span>{phone.display}</span>
                        </a>
                      ))}
                    </div>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0d7377] bg-[#eff8f8] border border-[#cce4e4] rounded-lg hover:bg-[#e1f2f2] transition-colors duration-150"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {CLINIC_CONFIG.clinicName}, {CLINIC_CONFIG.address.full}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
