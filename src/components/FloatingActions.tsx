import {MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';

export function FloatingActions() {
  const primaryPhone = CLINIC_CONFIG.phones[0];

  return (
    <>
      {/* Mobile-only compact bottom bar with Call Now + WhatsApp (kept compact to respect 15% mobile sticky cap) */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-30 flex items-center gap-2 pointer-events-none">
        <a
          href={primaryPhone.href}
          aria-label={`Call ${CLINIC_CONFIG.clinicName} at ${primaryPhone.display}`}
          className="pointer-events-auto flex-1 h-11 inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-[#0b2545] text-white text-sm font-semibold shadow-lg hover:bg-[#13315c] transition-colors duration-150 whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Consultation"
          className="pointer-events-auto flex-1 h-11 inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-[#0d7377] text-white text-sm font-semibold shadow-lg hover:bg-[#0a5c5f] transition-colors duration-150 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop & Tablet floating WhatsApp consultation button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Start WhatsApp Consultation with Dr. Kumar Clinic"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 h-12 px-5 rounded-full bg-[#0d7377] text-white text-sm font-semibold shadow-lg hover:bg-[#0a5c5f] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp Consultation</span>
      </a>
    </>
  );
}
