import {ArrowRight, CheckCircle2, Lock} from 'lucide-react';
import {ServiceIcon} from '../components/ServiceIcon';
import {CLINIC_SERVICES, type ConsultationService} from '../data/servicesData';
import type {AppRoute, NavigateOptions} from '../types/navigation';

interface ServicesPageProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
  onSelectService: (service: ConsultationService) => void;
}

export function ServicesPage({onNavigate, onSelectService}: ServicesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#f4f8fc] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#0d7377] mb-2">
            Our Services
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b2545] tracking-tight max-w-3xl">
            Confidential Men’s Sexual &amp; Reproductive Health Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Every consultation at Dr. Kumar Clinic is tailored to the individual patient, conducted privately, and focused on clear medical guidance.
          </p>
        </div>
      </section>

      {/* Services Detailed Grid */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLINIC_SERVICES.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-[#0d7377]/50 transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center shrink-0">
                      <ServiceIcon iconKey={service.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0b2545]">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.overview}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.whatConsultationCovers.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0d7377] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b2545] hover:text-[#0d7377] transition-colors duration-150 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/book-appointment', {
                        preselectedService: service.title,
                      })
                    }
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] transition-colors duration-150 cursor-pointer"
                  >
                    Book Consultation
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Confidentiality Disclaimer Banner */}
          <div className="mt-12 rounded-2xl border border-[#dce6f0] bg-[#f4f8fc] p-6 sm:p-8 flex items-start gap-4">
            <Lock className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-semibold text-[#0b2545]">
                Individualized Clinical Assessment
              </h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Outcomes and clinical recommendations depend on individual health factors determined during an in-person consultation with Dr. Dinesh Kumar. No generalized guarantees or unverified claims are made on this website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
