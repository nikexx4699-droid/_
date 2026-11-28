import {Lock, MessageCircle, ShieldCheck, Stethoscope} from 'lucide-react';
import {DoctorProfileSection} from '../components/DoctorProfileSection';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';
import type {AppRoute, NavigateOptions} from '../types/navigation';

interface AboutDoctorPageProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

export function AboutDoctorPage({onNavigate}: AboutDoctorPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#f4f8fc] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#0d7377] mb-2">
            Physician Profile
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b2545] tracking-tight">
            {CLINIC_CONFIG.doctor.name}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            {CLINIC_CONFIG.doctor.qualification} · Medical Registration No.{' '}
            <span className="tabular-nums">{CLINIC_CONFIG.doctor.registrationNumber}</span> ({CLINIC_CONFIG.doctor.registrationCouncil})
          </p>
        </div>
      </section>

      {/* Main Doctor Profile */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DoctorProfileSection onNavigate={onNavigate} />
        </div>
      </section>

      {/* Practice Pillars */}
      <section className="py-14 lg:py-20 bg-[#f4f8fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b2545] tracking-tight">
              What Patients Can Expect During a Consultation
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              Every appointment at {CLINIC_CONFIG.clinicName} is structured around clarity, patient comfort, and ethical medical communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#dce6f0] bg-white p-6">
              <div className="w-10 h-10 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0b2545]">
                Strict Confidentiality
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Consultations take place privately one-on-one so you can speak candidly without embarrassment or hesitation.
              </p>
            </div>

            <div className="rounded-2xl border border-[#dce6f0] bg-white p-6">
              <div className="w-10 h-10 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center mb-4">
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0b2545]">
                Thorough Medical Listening
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Dr. Dinesh Kumar reviews relevant health history, lifestyle factors, and prior reports before discussing next steps.
              </p>
            </div>

            <div className="rounded-2xl border border-[#dce6f0] bg-white p-6">
              <div className="w-10 h-10 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0b2545]">
                Ethical, Factual Guidance
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Clear explanations grounded in medical science, helping dispel myths while supporting realistic, personalized care.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#dce6f0] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0b2545]">
                Ready to Schedule a Consultation?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Book an appointment request online or connect directly with our clinic desk on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/book-appointment')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] transition-colors duration-150 cursor-pointer"
              >
                Book Appointment
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0d7377] bg-[#eff8f8] border border-[#cce4e4] rounded-lg hover:bg-[#e1f2f2] transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
