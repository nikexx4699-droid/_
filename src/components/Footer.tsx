import {MapPin, Phone, ShieldCheck} from 'lucide-react';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';
import type {AppRoute, NavigateOptions} from '../types/navigation';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b2545] text-slate-200 border-t border-[#13315c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Credentials */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-white tracking-tight">
              {CLINIC_CONFIG.clinicName}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Dedicated to confidential men’s sexual health, reproductive wellness, and respectful medical counselling in Gwalior.
            </p>
            <div className="text-xs text-slate-300 space-y-1 pt-1">
              <p className="font-semibold text-white">
                {CLINIC_CONFIG.doctor.name}
              </p>
              <p>{CLINIC_CONFIG.doctor.qualification}</p>
              <p className="tabular-nums">
                Reg. No. {CLINIC_CONFIG.doctor.registrationNumber} · {CLINIC_CONFIG.doctor.registrationCouncil}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Clinic Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {label: 'Home', route: '/' as AppRoute},
                {label: 'About Doctor', route: '/about-doctor' as AppRoute},
                {label: 'Our Services', route: '/services' as AppRoute},
                {label: 'Book Appointment', route: '/book-appointment' as AppRoute},
                {label: 'Contact Us', route: '/contact' as AppRoute},
                {label: 'Privacy Policy', route: '/privacy-policy' as AppRoute},
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-slate-300 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Clinic Address
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
              <MapPin
                className="w-4 h-4 text-[#4fd1c5] shrink-0 mt-1"
                aria-hidden="true"
              />
              <p>{CLINIC_CONFIG.address.full}</p>
            </div>
            <a
              href={CLINIC_CONFIG.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs font-medium text-[#7fe3da] hover:text-white underline underline-offset-4 transition-colors duration-150"
            >
              View on Google Maps
            </a>
          </div>

          {/* Contact & Hours Note */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Contact Numbers
            </h3>
            <ul className="space-y-2 text-sm tabular-nums">
              {CLINIC_CONFIG.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors duration-150"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#4fd1c5]" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#0b2545] bg-white rounded-lg hover:bg-slate-100 transition-colors duration-150 whitespace-nowrap"
              >
                WhatsApp Consultation
              </a>
            </div>
            <p className="text-xs text-slate-400 mt-4 leading-relaxed">
              Clinic hours are subject to confirmation prior to visit.
            </p>
          </div>
        </div>

        {/* Bottom Legal & Medical Disclaimer */}
        <div className="mt-12 pt-8 border-t border-[#1c3d6e] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#4fd1c5] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Medical Disclaimer: Content on this website is for patient education and does not replace an in-person clinical evaluation.
            </span>
          </div>
          <p className="whitespace-nowrap shrink-0">
            © {currentYear} {CLINIC_CONFIG.clinicName}, Gwalior. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
