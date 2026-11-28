import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {AppointmentForm} from '../components/AppointmentForm';
import {ClinicImage} from '../components/ClinicImage';
import {DoctorProfileSection} from '../components/DoctorProfileSection';
import {ServiceIcon} from '../components/ServiceIcon';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';
import {CLINIC_SERVICES, type ConsultationService} from '../data/servicesData';
import type {AppRoute, NavigateOptions} from '../types/navigation';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
  onSelectService: (service: ConsultationService) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Confidential Consultations',
    description:
      'Every consultation is conducted privately one-on-one, ensuring your personal health matters remain strictly discreet.',
  },
  {
    title: 'Patient-Focused Approach',
    description:
      'Adequate time is given to listen carefully to your history, questions, and day-to-day health context.',
  },
  {
    title: 'Professional Medical Guidance',
    description:
      'Structured clinical discussions grounded in medical education, clear explanations, and responsible assessment.',
  },
  {
    title: 'Personalized Consultation',
    description:
      'Guidance is tailored to your individual symptoms, lifestyle habits, and clinical needs rather than generic advice.',
  },
  {
    title: 'Comfortable & Judgment-Free Environment',
    description:
      'A calm, respectful clinic space where men can discuss sensitive sexual and reproductive concerns openly.',
  },
];

export function HomePage({onNavigate, onSelectService}: HomePageProps) {
  const primaryPhone = CLINIC_CONFIG.phones[0];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#f4f8fc] to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0d7377] mb-4">
                <span>Dr. Kumar Clinic</span>
                <span aria-hidden="true">·</span>
                <span>Gwalior, Madhya Pradesh</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#0b2545] leading-[1.12] tracking-tight">
                Your Health. Your Confidence. Our Priority.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Professional guidance, confidential consultation, and personalized care for men’s sexual and reproductive health.
              </p>

              {/* Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/book-appointment')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </button>

                <a
                  href={primaryPhone.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0b2545] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#0d7377]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0d7377] bg-[#eff8f8] border border-[#cce4e4] rounded-lg hover:bg-[#e1f2f2] transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>

              {/* Quiet Clinical Trust Line */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#0d7377]" aria-hidden="true" />
                  <span>Private One-on-One Consultations</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#0d7377]" aria-hidden="true" />
                  <span>Led by Dr. Dinesh Kumar (MBBS)</span>
                </span>
              </div>
            </div>

            {/* Hero Visual Column */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#dce6f0] bg-white shadow-sm min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
                <ClinicImage
                  src={CLINIC_CONFIG.images.heroSuite}
                  alt="Calm, private consultation lounge at Dr. Kumar Clinic with frosted privacy glass"
                  fallbackTitle="Private Healthcare Consultation Suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Trust Strip Below Hero Split */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500">Lead Physician</p>
              <p className="font-display text-sm font-semibold text-[#0b2545] mt-1">
                {CLINIC_CONFIG.doctor.name}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Medical Qualification</p>
              <p className="font-display text-sm font-semibold text-[#0b2545] mt-1">
                {CLINIC_CONFIG.doctor.qualification}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Council Registration</p>
              <p className="font-display text-sm font-semibold text-[#0b2545] mt-1 tabular-nums">
                No. {CLINIC_CONFIG.doctor.registrationNumber} · MPMC
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Clinic Location</p>
              <p className="font-display text-sm font-semibold text-[#0b2545] mt-1">
                City Centre, Gwalior (M.P.)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About the Doctor Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DoctorProfileSection compact onNavigate={onNavigate} />
        </div>
      </section>

      {/* 3. Our Services Section */}
      <section id="services" className="py-16 lg:py-20 bg-[#f4f8fc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0d7377] mb-2">
                Specialized Consultations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b2545] tracking-tight">
                Focused Care for Men’s Sexual &amp; Reproductive Health
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Explore our confidential consultation services. Select any area below to learn what is covered during an appointment.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d7377] hover:text-[#0a5c5f] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLINIC_SERVICES.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl border border-[#dce6f0] bg-white p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#0d7377]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center shrink-0">
                      <ServiceIcon iconKey={service.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#0b2545] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0d7377] hover:text-[#0a5c5f] transition-colors duration-150 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-[#dce6f0] bg-[#f4f8fc] min-h-[280px] lg:min-h-[440px]">
                <ClinicImage
                  src={CLINIC_CONFIG.images.wellnessEditorial}
                  alt="Clean medical reference volumes and calm clinical wellness setting"
                  fallbackTitle="Patient-Centered Clinical Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#0d7377] mb-2">
                Why Choose Dr. Kumar Clinic
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b2545] tracking-tight">
                Discretion, Clarity, and Respectful Medical Care
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                Discussing sexual and reproductive concerns takes trust. Our clinic prioritizes privacy, unhurried medical communication, and ethical clinical guidance.
              </p>

              <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 flex items-start gap-3.5"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0b2545]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Appointment Booking Section */}
      <section className="py-16 lg:py-20 bg-[#f4f8fc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#0d7377] mb-2">
                  Schedule Your Visit
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b2545] tracking-tight">
                  Book a Private Consultation
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Complete the request form with your preferred date and consultation focus. You can then send your request directly to our WhatsApp desk for confirmation.
                </p>
              </div>

              <div className="rounded-2xl border border-[#dce6f0] bg-white p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#0b2545]">
                      Discreet Handling
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      Your appointment details are shared solely to coordinate your consultation with the clinic.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-4 border-t border-slate-100">
                  <Clock
                    className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#0b2545]">
                      Confirmation Required
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      Submitting the form does not finalize an appointment until the clinic confirms your time slot.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Location & Contact Summary */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-sm font-medium text-[#0d7377] mb-2">
                  Visit the Clinic
                </p>
                <h2 className="font-display text-3xl font-bold text-[#0b2545] tracking-tight">
                  City Centre, Gwalior
                </h2>
                <div className="mt-4 flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <MapPin
                    className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p>{CLINIC_CONFIG.address.full}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#f4f8fc] p-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <div className="mt-2 space-y-1.5 tabular-nums">
                    {CLINIC_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="block text-sm font-semibold text-[#0b2545] hover:text-[#0d7377] transition-colors duration-150"
                      >
                        {phone.display}{' '}
                        <span className="font-normal text-slate-500">
                          · {phone.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#dce6f0]">
                  <p className="text-xs font-medium text-slate-500">
                    Clinic Opening Hours
                  </p>
                  <p className="text-sm text-[#0b2545] font-medium mt-1">
                    {CLINIC_CONFIG.openingHours[0].days}:{' '}
                    <span className="font-normal text-slate-600">
                      {CLINIC_CONFIG.openingHours[0].hours}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1.5">
                    {CLINIC_CONFIG.openingHoursNotice}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0b2545] rounded-lg hover:bg-[#13315c] transition-colors duration-150 cursor-pointer"
                >
                  Full Contact Details
                </button>
                <a
                  href={CLINIC_CONFIG.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-sm font-semibold text-[#0b2545] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-150"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="w-full h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-[#f4f8fc]">
                <iframe
                  title="Dr. Kumar Clinic Location Map in Gwalior"
                  src={CLINIC_CONFIG.maps.embedUrl}
                  className="w-full h-full min-h-[320px] border-0"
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
