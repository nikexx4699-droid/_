import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {CLINIC_CONFIG} from '../config/clinicConfig';
import type {AppRoute, NavigateOptions} from '../types/navigation';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

const NAV_ITEMS: {label: string; route: AppRoute}[] = [
  {label: 'Home', route: '/'},
  {label: 'About Doctor', route: '/about-doctor'},
  {label: 'Our Services', route: '/services'},
  {label: 'Contact Us', route: '/contact'},
  {label: 'Privacy Policy', route: '/privacy-policy'},
];

export function Header({currentRoute, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-sm'
          : 'bg-white border-slate-200'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled ? 'h-16 sm:h-20' : 'h-[72px] sm:h-24'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0b2545] whitespace-nowrap shrink-0 hover:text-[#0d7377] transition-colors duration-200"
        >
          {CLINIC_CONFIG.clinicName}
        </a>

        {/* Zone 2: Clean single-line text navigation links with animated underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-9 text-[15px] font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#0b2545] font-semibold'
                    : 'hover:text-[#0b2545]'
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0d7377] rounded-full"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-300 rounded-full scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/book-appointment')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 lg:px-6 lg:py-3 text-sm lg:text-[15px] font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0b2545] hover:bg-slate-100 transition-colors duration-200 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with smooth entrance/exit transition */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-md"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3.5 py-3 rounded-lg text-[15px] font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#eff8f8] text-[#0d7377] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0b2545]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('/book-appointment')}
                className="mt-2 w-full py-3 px-4 text-[15px] font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] transition-colors duration-150 cursor-pointer"
              >
                Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
