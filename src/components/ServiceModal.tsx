import {CheckCircle2, Lock, X} from 'lucide-react';
import {useEffect} from 'react';
import type {ConsultationService} from '../data/servicesData';
import {ServiceIcon} from './ServiceIcon';

interface ServiceModalProps {
  service: ConsultationService | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onBookService,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b2545]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-[#f4f8fc]">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#dce6f0] text-[#0d7377] flex items-center justify-center shrink-0">
              <ServiceIcon iconKey={service.icon} className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#0d7377] tabular-nums">
                {service.index} Confidential Consultation
              </p>
              <h3
                id="service-modal-title"
                className="font-display text-xl font-bold text-[#0b2545] mt-0.5"
              >
                {service.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0b2545] hover:bg-white transition-colors duration-150 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {service.overview}
          </p>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0b2545] mb-3">
              What a Consultation Covers
            </h4>
            <ul className="space-y-2.5">
              {service.whatConsultationCovers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0d7377] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#f4f8fc] border border-[#dce6f0] p-4 flex items-start gap-3">
            <Lock
              className="w-4 h-4 text-[#0d7377] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {service.confidentialityNote} Clinical guidance is individualized following an in-person consultation.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors duration-150 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onBookService(service.title)}
            className="px-5 py-2 text-sm font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] transition-colors duration-150 cursor-pointer"
          >
            Book This Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
