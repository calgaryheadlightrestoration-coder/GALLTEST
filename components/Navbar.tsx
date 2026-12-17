import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  onQuoteClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onQuoteClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);

    if (location.pathname !== '/' || !elem) {
      navigate('/#' + targetId);
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          const offset = 84;
          const elementPosition = target.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
          });
        }
      }, 250);
    } else {
      const offset = 84;
      const elementPosition = elem.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Home', href: '/', isRoute: true },
    { name: 'Services', href: '#services', isRoute: false },
    { name: 'About', href: '/about', isRoute: true },
    { name: 'Contact', href: '#quote-form', isRoute: false },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-sm py-3' : 'bg-white/90 backdrop-blur-sm border-b border-sky-100/60 py-4'}`}>
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
        {/* Friendly Brand Mark + Name Placeholder */}
        <Link
          to="/"
          onClick={() => { setIsMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] border border-[#60A5FA]/40 flex items-center justify-center text-[#0284C7] group-hover:bg-[#38BDF8] group-hover:text-[#0F172A] transition-colors shrink-0">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 10.5L12 3l9 7.5" />
              <path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5" />
              <path d="M9.5 15.5l5-5M12.5 10.5h2v2" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base md:text-lg font-bold tracking-tight text-[#0F172A] leading-tight">
              Neighborhood Handyman
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-none">
              Owner-operated • [Business Name Placeholder]
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => { if (link.href === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`text-sm font-semibold transition-colors ${location.pathname === link.href ? 'text-[#0284C7]' : 'text-[#1E293B] hover:text-[#0284C7]'}`}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-semibold text-[#1E293B] hover:text-[#0284C7] transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            )
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href="tel:5550123456"
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E293B] hover:text-[#0284C7] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#38BDF8]" />
            (555) 012-3456
          </a>
          <button
            type="button"
            onClick={() => { setIsMenuOpen(false); onQuoteClick(); }}
            className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-4 md:px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all shadow-sm hover:shadow active:scale-95 whitespace-nowrap cursor-pointer"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden w-10 h-10 rounded-xl bg-[#F4F8FB] border border-sky-200 flex items-center justify-center text-[#0F172A]"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-sky-100 px-5 py-6 space-y-4 shadow-lg">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => { setIsMenuOpen(false); if (link.href === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-base font-bold text-[#0F172A] py-2 border-b border-sky-50"
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  key={link.name}
                  type="button"
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-left text-base font-bold text-[#0F172A] py-2 border-b border-sky-50"
                >
                  {link.name}
                </button>
              )
            ))}
          </div>
          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Call or text directly:</span>
            <a href="tel:5550123456" className="text-sm font-bold text-[#0284C7]">(555) 012-3456</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
