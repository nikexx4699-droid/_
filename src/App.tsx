import {useEffect, useState} from 'react';
import {FloatingActions} from './components/FloatingActions';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {ServiceModal} from './components/ServiceModal';
import type {ConsultationService} from './data/servicesData';
import {AboutDoctorPage} from './pages/AboutDoctorPage';
import {BookAppointmentPage} from './pages/BookAppointmentPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {ServicesPage} from './pages/ServicesPage';
import type {AppRoute, NavigateOptions} from './types/navigation';

const ROUTE_META: Record<AppRoute, {title: string; description: string}> = {
  '/': {
    title: "Dr. Kumar Clinic, Gwalior | Men's Sexual & Reproductive Health",
    description:
      "Confidential men's sexual health, reproductive wellness, and patient counselling in Gwalior led by Dr. Dinesh Kumar (MBBS).",
  },
  '/about-doctor': {
    title: 'About Dr. Dinesh Kumar (MBBS) | Dr. Kumar Clinic, Gwalior',
    description:
      'Meet Dr. Dinesh Kumar (MBBS – Jiwaji University, 2005; MPMC Reg. No. 8336), leading confidential men’s sexual and reproductive healthcare in Gwalior.',
  },
  '/services': {
    title: "Our Services | Men's Sexual Health & Counselling – Dr. Kumar Clinic",
    description:
      'Explore confidential consultations for erectile dysfunction, premature ejaculation, nightfall concerns, libido, male fertility, sperm health, and men’s wellness.',
  },
  '/book-appointment': {
    title: 'Book Appointment | Dr. Kumar Clinic, Gwalior',
    description:
      'Request a confidential appointment with Dr. Dinesh Kumar at Dr. Kumar Clinic, Gwalior and confirm easily via WhatsApp.',
  },
  '/contact': {
    title: 'Contact Us & Clinic Location | Dr. Kumar Clinic, Gwalior',
    description:
      'Visit Dr. Kumar Clinic at Abhiyank Estate, University Road, City Centre, Gwalior or call +91 8815221373 for confidential consultations.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Dr. Kumar Clinic, Gwalior',
    description:
      'Read Dr. Kumar Clinic’s patient confidentiality, appointment privacy, and medical information policy.',
  },
};

function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (
    normalized === '/' ||
    normalized === '/about-doctor' ||
    normalized === '/services' ||
    normalized === '/book-appointment' ||
    normalized === '/contact' ||
    normalized === '/privacy-policy'
  ) {
    return normalized;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );
  const [activeServiceModal, setActiveServiceModal] =
    useState<ConsultationService | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentRoute];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigate = (route: AppRoute, options?: NavigateOptions) => {
    if (options?.preselectedService) {
      setPreselectedService(options.preselectedService);
    } else if (route !== '/book-appointment') {
      setPreselectedService(undefined);
    }

    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleBookFromModal = (serviceTitle: string) => {
    setActiveServiceModal(null);
    navigate('/book-appointment', {preselectedService: serviceTitle});
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0b2545] pb-16 md:pb-0">
      <Header currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectService={(service) => setActiveServiceModal(service)}
          />
        )}
        {currentRoute === '/about-doctor' && (
          <AboutDoctorPage onNavigate={navigate} />
        )}
        {currentRoute === '/services' && (
          <ServicesPage
            onNavigate={navigate}
            onSelectService={(service) => setActiveServiceModal(service)}
          />
        )}
        {currentRoute === '/book-appointment' && (
          <BookAppointmentPage preselectedService={preselectedService} />
        )}
        {currentRoute === '/contact' && <ContactPage />}
        {currentRoute === '/privacy-policy' && <PrivacyPolicyPage />}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingActions />

      <ServiceModal
        service={activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
        onBookService={handleBookFromModal}
      />
    </div>
  );
}
