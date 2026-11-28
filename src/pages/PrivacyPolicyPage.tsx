import {Lock, ShieldCheck} from 'lucide-react';
import {CLINIC_CONFIG} from '../config/clinicConfig';

export function PrivacyPolicyPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#f4f8fc] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#0d7377] mb-2">
            Patient Confidentiality &amp; Data Practices
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0b2545] tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            How {CLINIC_CONFIG.clinicName} respects and safeguards your privacy when you use this website or contact us for a consultation.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-slate-600 leading-relaxed">
          <div className="rounded-2xl border border-[#dce6f0] bg-[#f4f8fc] p-6 flex items-start gap-4">
            <Lock className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-slate-700">
              Patient discretion is central to our clinical practice. We collect only the minimum details you voluntarily choose to share when requesting an appointment or initiating a WhatsApp or phone inquiry.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0b2545]">
              1. Information You Provide via the Appointment Form
            </h2>
            <p className="text-sm sm:text-base">
              When you fill out the appointment request form (name, phone number, preferred date, preferred time, consultation type, and optional message), that information is processed locally in your browser solely to prepare your message for WhatsApp confirmation with {CLINIC_CONFIG.clinicName}. This website does not publish, sell, rent, or distribute your personal information to third-party marketers or external directories.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0b2545]">
              2. WhatsApp &amp; Telephone Communications
            </h2>
            <p className="text-sm sm:text-base">
              If you choose to continue through WhatsApp ({CLINIC_CONFIG.whatsapp.display}) or call our clinic phone numbers directly, your communication is used strictly for scheduling, responding to clinic inquiries, and coordinating patient care. Please avoid sharing sensitive medical documents over public devices or shared networks.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0b2545]">
              3. Clinical Confidentiality
            </h2>
            <p className="text-sm sm:text-base">
              All in-person medical consultations with {CLINIC_CONFIG.doctor.name} are conducted privately in accordance with medical ethics and applicable healthcare standards in India. Information shared during consultation is treated with strict confidentiality.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0b2545]">
              4. Embedded Map &amp; External Links
            </h2>
            <p className="text-sm sm:text-base">
              Our Contact and Home pages include an embedded Google Map to help patients locate {CLINIC_CONFIG.clinicName} in City Centre, Gwalior, as well as external links to WhatsApp and Google Maps. Interacting with those third-party services is subject to their respective privacy policies.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0b2545]">
              5. Medical Information Disclaimer
            </h2>
            <div className="rounded-xl border border-slate-200 p-5 flex items-start gap-3">
              <ShieldCheck
                className="w-5 h-5 text-[#0d7377] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-slate-600">
                Information presented on this website is intended strictly for general patient awareness and does not constitute a medical diagnosis, prescription, or guarantee of treatment outcome. A direct consultation with a qualified physician is required for clinical evaluation.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-2">
            <h2 className="font-display text-lg font-bold text-[#0b2545]">
              Contact for Privacy Questions
            </h2>
            <p className="text-sm">
              {CLINIC_CONFIG.clinicName} · {CLINIC_CONFIG.address.full}
            </p>
            <p className="text-sm tabular-nums">
              Phone: {CLINIC_CONFIG.phones[0].display}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
