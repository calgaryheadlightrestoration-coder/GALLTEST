import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  onQuoteClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onQuoteClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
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
          const offset = 96;
          const elementPosition = target.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
          });
        }
      }, 250);
    } else {
      const offset = 96;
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
    <div className="fixed top-0 left-0 right-0 z-[200] pointer-events-none">
      {/* Top Announcement Banner */}
      <div className="bg-gradient-to-r from-[#E0F2FE] via-[#BAE6FD] to-[#E0F2FE] text-[#0F172A] py-1.5 md:py-2.5 text-center text-[8px] md:text-[11px] font-black uppercase tracking-[0.18em] md:tracking-[0.35em] shadow-sm border-b border-[#60A5FA]/30 relative overflow-hidden group pointer-events-auto">
        <div className="absolute inset-0 bg-white/40 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
        <span className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 md:gap-4 px-2 md:px-4">
          <span className="hidden min-[400px]:inline">🛠️</span>
          <span>OWNER-OPERATED LOCAL HANDYMAN</span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="hidden sm:inline text-[#1E293B] uppercase">Direct Communication • Honest Pricing • On-Time Service</span>
          <span className="hidden min-[400px]:inline">🏠</span>
        </span>
      </div>

      <nav className={`transition-all duration-500 pointer-events-auto ${isScrolled || isMenuOpen ? 'py-2 md:py-3 bg-white/95 backdrop-blur-2xl border-b border-sky-100 shadow-sm' : 'py-2.5 md:py-4 bg-white/85 backdrop-blur-md border-b border-sky-100/50'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-3 md:gap-4 group cursor-pointer"
            onClick={() => { setIsMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            {/* Generic Neutral Brand Mark Placeholder */}
            <div className="w-10 h-10 md:w-12 md:h-12 relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0 bg-[#0F172A] rounded-2xl p-2 border border-[#60A5FA]/40 shadow-sm">
              <svg className="w-full h-full" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M12 30L32 14L52 30V50C52 51.6569 50.6569 53 49 53H15C13.3431 53 12 51.6569 12 50V30Z" stroke="#38BDF8" strokeWidth="4" strokeLinejoin="round" />
                <path d="M25 39L39 25M34 25H39V30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xs md:text-xl font-black tracking-tight uppercase leading-none text-[#0F172A]">
                LOCAL HANDYMAN
              </span>
              <span className="text-gradient text-[9px] md:text-sm font-black uppercase tracking-wider mt-0.5">
                HOME SERVICES
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 md:gap-8">
            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => { if (link.href === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className={`text-[11px] font-black uppercase tracking-[0.25em] transition-colors relative group ${location.pathname === link.href ? 'text-[#0284C7]' : 'text-[#1E293B] hover:text-[#0284C7]'}`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#38BDF8] transition-all ${location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-[11px] font-black uppercase tracking-[0.25em] text-[#1E293B] hover:text-[#0284C7] transition-colors relative group cursor-pointer"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#38BDF8] transition-all group-hover:w-full"></span>
                  </a>
                )
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => { setIsMenuOpen(false); onQuoteClick(); }}
                className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-4 md:px-7 py-2.5 md:py-3.5 rounded-full text-[9px] md:text-[11px] font-black uppercase tracking-[0.18em] md:tracking-[0.2em] transition-all shadow-lg shadow-sky-400/25 active:scale-95 whitespace-nowrap hover-glow"
              >
                Get a Free Quote
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Menu"
                className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 bg-[#F4F8FB] border border-[#60A5FA]/30 rounded-full active:scale-90 transition-all"
              >
                <div className={`w-5 h-0.5 bg-[#0F172A] transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
                <div className={`w-5 h-0.5 bg-[#0F172A] transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`w-5 h-0.5 bg-[#0F172A] transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div className={`lg:hidden fixed inset-0 top-[76px] md:top-[96px] bg-white/98 backdrop-blur-3xl z-[190] transition-all duration-500 origin-top border-t border-sky-100 ${isMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto visible' : 'opacity-0 scale-y-95 pointer-events-none invisible'}`}>
        <div className="container mx-auto px-6 py-10 flex flex-col gap-6">
          {navLinks.map((link, idx) => (
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => { setIsMenuOpen(false); if (link.href === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-2xl font-black uppercase tracking-tighter text-[#0F172A] hover:text-[#0284C7] transition-all flex justify-between items-center group"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <span>{link.name}</span>
                <span className="w-12 h-[2px] bg-sky-100 group-hover:w-20 group-hover:bg-[#38BDF8] transition-all"></span>
              </Link>
            ) : (
              <button
                key={link.name}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-2xl font-black uppercase tracking-tighter text-left text-[#0F172A] hover:text-[#0284C7] transition-all flex justify-between items-center group"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <span>{link.name}</span>
                <span className="w-12 h-[2px] bg-sky-100 group-hover:w-20 group-hover:bg-[#38BDF8] transition-all"></span>
              </button>
            )
          ))}

          <div className="mt-8 pt-8 border-t border-sky-100">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-3">Direct Call or Text (Placeholder)</p>
            <a href="tel:5550123456" className="text-xl font-black text-[#0284C7]">(555) 012-3456</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
