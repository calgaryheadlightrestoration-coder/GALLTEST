import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MapPin, CheckCircle2, UserCheck, Sparkles, ShieldCheck, ArrowRight, Image as ImageIcon, Hammer } from 'lucide-react';
import Navbar from './components/Navbar';
import Packages from './components/Packages';

const serviceOptions = [
  { id: 'drywall-patching', label: 'Drywall & Patching' },
  { id: 'furniture-assembly', label: 'Furniture Assembly' },
  { id: 'tv-shelf-mounting', label: 'TV & Shelf Mounting' },
  { id: 'minor-plumbing-electrical', label: 'Minor Plumbing & Electrical' },
  { id: 'door-trim-repairs', label: 'Door & Trim Repairs' },
  { id: 'general-maintenance', label: 'General Home Maintenance' }
];

const galleryItems = [
  {
    label: 'TV & Shelf Mounting',
    title: 'Living room TV mount & floating shelves',
    note: 'Mounted solidly into wall studs with clean cord routing.'
  },
  {
    label: 'Drywall & Patching',
    title: 'Hallway drywall patch & smooth finish',
    note: 'Patched, feathered smooth, and sanded clean ready for paint.'
  },
  {
    label: 'Door & Trim Repairs',
    title: 'Entry door alignment & keypad deadbolt',
    note: 'Re-shimmed hinges for a smooth latch and crisp trim caulking.'
  },
  {
    label: 'Furniture Assembly',
    title: 'Built-in style bookcase & dresser set',
    note: 'Assembled square, leveled, and anchored safely to the wall.'
  },
  {
    label: 'Minor Plumbing',
    title: 'Kitchen faucet & supply line upgrade',
    note: 'Clean swap with fresh seals and full under-sink leak check.'
  },
  {
    label: 'Home Maintenance',
    title: 'Bathroom recaulking & hardware refresh',
    note: 'Crisp silicone bead, new towel bars, and tight cabinet hinges.'
  }
];

const Home: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['drywall-patching']);
  const [timeline, setTimeline] = useState('this-week');
  const [isPastHero, setIsPastHero] = useState(false);
  const [isAtContact, setIsAtContact] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsPastHero(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll);

    const contactObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsAtContact(entry.isIntersecting));
      },
      { root: null, threshold: 0.1 }
    );

    if (contactRef.current) contactObserver.observe(contactRef.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      contactObserver.disconnect();
    };
  }, []);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePreselectService = (serviceId: string) => {
    setSelectedServices((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const scrollToSection = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1E293B] overflow-x-hidden pb-24 md:pb-0">
      <Navbar onContactClick={() => scrollToSection('contact')} />

      {/* Mobile Sticky Quick Bar */}
      <div className={`fixed bottom-0 left-0 right-0 z-[120] md:hidden transition-all duration-300 bg-white/95 backdrop-blur-md border-t border-sky-100 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] p-3 flex gap-2.5 ${isPastHero && !isAtContact ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="flex-grow bg-[#38BDF8] active:bg-[#60A5FA] text-[#0F172A] py-3.5 rounded-xl font-bold text-sm shadow-sm"
        >
          Contact Me
        </button>
        <a
          href="tel:5550123456"
          aria-label="Call or text (555) 012-3456"
          className="bg-[#F4F8FB] border border-[#60A5FA]/40 text-[#0F172A] px-5 flex items-center justify-center rounded-xl"
        >
          <Phone className="w-5 h-5 text-[#0284C7]" />
        </a>
      </div>

      {/* Hero Section — Blueprint Grid + Layered Craftsman Card */}
      <header id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 bg-blueprint relative overflow-hidden">
        {/* Ambient Light Blue Decorative Orbs */}
        <div className="absolute top-12 -left-24 w-80 h-80 bg-[#38BDF8]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#60A5FA]/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#60A5FA]/40 text-[#0284C7] text-xs font-bold mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
              Owner-Operated • Serving Local Homeowners
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] leading-[1.08] tracking-tight mb-6">
              Reliable local handyman help—done right the first time.
            </h1>

            <p className="text-base md:text-lg text-[#1E293B] leading-relaxed max-w-xl mb-8">
              When you call, you talk directly to me—no call centers and no random subcontractors. I handle everyday repairs, mounting, drywall, and home maintenance myself, showing up on time and leaving your home spotless.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-8 py-4 rounded-2xl font-bold text-sm md:text-base transition-all shadow-md shadow-sky-400/20 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:5550123456"
                className="bg-white hover:bg-[#E0F2FE] text-[#0F172A] border border-[#60A5FA]/40 px-7 py-4 rounded-2xl font-bold text-sm md:text-base transition-all inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                Call or Text (555) 012-3456
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs md:text-sm font-semibold text-slate-600">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                You deal directly with me
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                Honest upfront pricing
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                Clean work, zero mess
              </span>
            </div>
          </div>

          {/* Right Column: Layered Light-Blue Craftsman Frame */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-3 bg-gradient-to-br from-[#BAE6FD] to-[#E0F2FE] rounded-[34px] rotate-2 pointer-events-none"></div>
            <div className="relative bg-white rounded-3xl border border-[#60A5FA]/40 p-5 md:p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded-full">
                  <Hammer className="w-3.5 h-3.5" />
                  Local Craftsman
                </span>
                <span className="text-[11px] font-semibold text-slate-400">Mon–Sat • On Time</span>
              </div>

              <div className="aspect-[16/10] rounded-2xl bg-[#F4F8FB] border border-dashed border-[#60A5FA]/50 flex flex-col items-center justify-center p-6 text-center mb-5 relative">
                <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-3">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <p className="font-display text-sm font-bold text-[#0F172A]">Owner / Work Truck Photo</p>
                <p className="text-xs text-slate-500 mt-1">[Client Photo Placeholder]</p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">How a visit works</p>
                <div className="grid gap-2 text-sm">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#F4F8FB]">
                    <span className="w-6 h-6 rounded-full bg-[#38BDF8] text-[#0F172A] text-xs font-bold flex items-center justify-center shrink-0">1</span>
                    <span className="text-[#1E293B]">Tell me what&apos;s on your list by phone, text, or the contact form below.</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#F4F8FB]">
                    <span className="w-6 h-6 rounded-full bg-[#38BDF8] text-[#0F172A] text-xs font-bold flex items-center justify-center shrink-0">2</span>
                    <span className="text-[#1E293B]">Get a clear, honest plan and price before any work begins.</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#F4F8FB]">
                    <span className="w-6 h-6 rounded-full bg-[#38BDF8] text-[#0F172A] text-xs font-bold flex items-center justify-center shrink-0">3</span>
                    <span className="text-[#1E293B]">I show up on time, finish the job cleanly, and tidy up after myself.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soft Wave Transition */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-8 md:h-12" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,40 C300,110 900,-10 1200,50 L1200,120 L0,120 Z" fill="#FFFFFF"></path>
          </svg>
        </div>
      </header>

      {/* Promise Strip */}
      <section className="py-12 bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: UserCheck, title: 'No Subcontractors', desc: 'The person you call is the person who shows up.' },
            { icon: Clock, title: 'On Time, Every Time', desc: 'I text when I am on my way and respect your day.' },
            { icon: Sparkles, title: 'Tidy Workmanship', desc: 'Drop cloths down and a full cleanup before I leave.' },
            { icon: ShieldCheck, title: 'Honest Pricing', desc: 'Plain-English quotes with zero surprise add-ons.' }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F4F8FB]/70 border border-sky-100">
                <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm md:text-base font-bold text-[#0F172A]">{item.title}</h2>
                  <p className="text-xs md:text-sm text-slate-600 leading-snug mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <Packages onSelectService={handlePreselectService} />

      {/* Meet Your Neighborhood Handyman */}
      <section className="py-20 md:py-24 bg-pegboard border-t border-sky-100 relative">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2.5 bg-[#E0F2FE] rounded-[32px] -rotate-2 pointer-events-none"></div>
            <div className="relative bg-white rounded-3xl border border-[#60A5FA]/35 p-6 shadow-md">
              <div className="aspect-[4/3] rounded-2xl bg-[#F4F8FB] border border-dashed border-[#60A5FA]/50 flex flex-col items-center justify-center p-6 text-center mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-3">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <p className="font-display text-sm font-bold text-[#0F172A]">On-the-Job Photo</p>
                <p className="text-xs text-slate-500 mt-1">[Owner / Tool Setup Photo Placeholder]</p>
              </div>
              <blockquote className="text-sm md:text-base font-medium text-[#0F172A] leading-relaxed bg-[#F4F8FB] rounded-2xl p-5 border border-sky-100">
                &ldquo;My name is on every repair I do. I&apos;d rather take an extra ten minutes to make sure a shelf is dead level or a drywall patch blends invisibly than rush out the door.&rdquo;
              </blockquote>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/95 rounded-3xl border border-sky-100 p-7 md:p-10 shadow-sm">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0284C7] text-xs font-bold mb-4">
              Why Hire a Solo Handyman
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#0F172A] tracking-tight mb-5">
              One dependable person you can call whenever something breaks.
            </h2>
            <p className="text-base md:text-lg text-[#1E293B] leading-relaxed mb-6">
              Big contractors don&apos;t want small jobs, and franchises rotate through strangers every week. I run a one-man neighborhood service so you always know who is coming into your home.
            </p>
            <div className="space-y-3.5 mb-8">
              {[
                'Direct phone & text communication—no automated menus',
                'I bring my own tools, levels, stud finders, and standard hardware',
                'Clear upfront quotes and honest advice if a bigger licensed trade is needed'
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0" />
                  <span className="text-sm md:text-base font-medium text-[#1E293B]">{point}</span>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#F4F8FB] hover:bg-[#E0F2FE] text-[#0F172A] border border-[#60A5FA]/40 px-6 py-3.5 rounded-xl text-sm font-bold transition-all"
            >
              Read More About Me
              <ArrowRight className="w-4 h-4 text-[#0284C7]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Labeled Finished Work Gallery (No Before/Afters) */}
      <section className="py-20 md:py-24 bg-[#F4F8FB] border-t border-sky-100 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-40 bg-[#38BDF8]/10 blur-3xl rounded-full pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-[#60A5FA]/35 text-[#0284C7] text-xs font-bold mb-3 shadow-sm">
                Finished Work Gallery
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0F172A] tracking-tight">
                Completed projects around the neighborhood.
              </h2>
            </div>
            <p className="text-xs font-semibold text-slate-500">[Labeled Gallery Slots — Drop in finished project photos]</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((proj, idx) => (
              <div key={idx} className="bg-white rounded-3xl border border-sky-100 overflow-hidden shadow-sm card-soft flex flex-col">
                <div className="aspect-[4/3] bg-gradient-to-br from-[#F4F8FB] to-[#E0F2FE]/60 border-b border-sky-100 flex flex-col items-center justify-center p-6 text-center relative">
                  <span className="absolute top-4 left-4 bg-white/95 border border-[#60A5FA]/40 text-[#0284C7] text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                    {proj.label}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-sky-200 flex items-center justify-center text-[#0284C7] mb-2.5 shadow-sm">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-[#0F172A]">[Completed Project Photo #{idx + 1}]</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-[#0F172A] mb-1.5">{proj.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{proj.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighbor Reviews */}
      <section id="reviews" className="py-20 bg-[#FFFFFF] border-t border-sky-100">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0F172A] tracking-tight mb-2">
              Kind words from local homeowners
            </h2>
            <p className="text-xs font-semibold text-slate-500">[Sample Testimonial Placeholders — Swap with real client reviews]</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Sample Neighbor #1',
                area: 'TV Mounting & Drywall Patch',
                quote: '"Showed up right when he said he would, mounted our TV solidly into studs, patched two old holes, and vacuumed up before leaving."'
              },
              {
                name: 'Sample Neighbor #2',
                area: 'Door Alignment & Lockset',
                quote: '"So refreshing to call a number and speak directly to the person actually coming to do the work. Fixed two sticking doors in under an hour."'
              },
              {
                name: 'Sample Neighbor #3',
                area: 'Furniture Assembly & Odd Jobs',
                quote: '"Cleared out a whole Saturday list we had been putting off for months. Polite, clean, and charged exactly what he quoted up front."'
              }
            ].map((review, idx) => (
              <div key={idx} className="bg-[#F4F8FB] p-7 rounded-3xl border border-sky-100 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-3 right-5 font-display text-7xl text-[#BAE6FD]/60 leading-none select-none pointer-events-none">&rdquo;</div>
                <div className="relative z-10">
                  <div className="text-[#38BDF8] text-base mb-3 tracking-wider">★★★★★</div>
                  <p className="text-sm md:text-base text-[#1E293B] leading-relaxed mb-6">{review.quote}</p>
                </div>
                <div className="pt-4 border-t border-sky-200/70 relative z-10">
                  <p className="font-display text-sm font-bold text-[#0F172A]">{review.name}</p>
                  <p className="text-xs font-medium text-[#0284C7] mt-0.5">{review.area}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section — Friendly 2-Column Split */}
      <section id="contact" ref={contactRef} className="py-20 md:py-24 bg-blueprint border-t border-sky-100 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
          {/* Left Column: Direct Neighborly Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-[#60A5FA]/35 text-[#0284C7] text-xs font-bold mb-4 shadow-sm">
                Contact Me
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#0F172A] tracking-tight mb-4">
                Let&apos;s knock out that to-do list.
              </h2>
              <p className="text-base text-[#1E293B] leading-relaxed">
                Tell me a little about what needs fixing and I&apos;ll get back to you personally with an honest plan and open times—usually the same day.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-sky-100 p-6 space-y-4 shadow-sm">
              <a href="tel:5550123456" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 group-hover:bg-[#38BDF8] group-hover:text-[#0F172A] transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Call or Text Me Directly (Placeholder)</p>
                  <p className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#0284C7]">(555) 012-3456</p>
                </div>
              </a>

              <a href="mailto:hello@handyman-prototype.example" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 group-hover:bg-[#38BDF8] group-hover:text-[#0F172A] transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Email (Placeholder)</p>
                  <p className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#0284C7]">hello@handyman-prototype.example</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Hours</p>
                  <p className="font-display text-base font-bold text-[#0F172A]">Mon–Sat • 8:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Service Area</p>
                  <p className="font-display text-base font-bold text-[#0F172A]">[Your City &amp; Nearby Neighborhoods]</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed bg-white/80 border border-sky-100 rounded-2xl p-4">
              Tip: Having a rough idea of sizes or snapping a quick photo helps me give you an accurate answer even faster.
            </p>
          </div>

          {/* Right Column: Clean Traditional Labeled Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#60A5FA]/40 p-6 sm:p-8 md:p-10 shadow-xl">
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center text-center space-y-5">
                <div className="w-16 h-16 bg-[#E0F2FE] text-[#0284C7] rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-2">Message received—thanks for reaching out!</h3>
                  <p className="text-sm md:text-base text-[#1E293B] max-w-md mx-auto">
                    This prototype form is ready to connect to your email or CRM. In the live site, I&apos;d call or text you right back between jobs.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm font-bold text-[#0284C7] hover:text-[#0F172A] underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-[#0F172A] mb-1.5">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Alex Johnson"
                      className="w-full bg-[#F4F8FB] border border-sky-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-[#0F172A] mb-1.5">Phone Number (or Email)</label>
                    <input
                      id="phone"
                      type="text"
                      name="phone"
                      required
                      placeholder="(555) 123-4567"
                      className="w-full bg-[#F4F8FB] border border-sky-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="neighborhood" className="block text-xs font-bold text-[#0F172A] mb-1.5">Neighborhood</label>
                    <input
                      id="neighborhood"
                      type="text"
                      name="neighborhood"
                      required
                      placeholder="e.g., Oakridge"
                      className="w-full bg-[#F4F8FB] border border-sky-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="timeline" className="block text-xs font-bold text-[#0F172A] mb-1.5">Preferred Timing</label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full bg-[#F4F8FB] border border-sky-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                    >
                      <option value="this-week">Sometime this week</option>
                      <option value="next-week">Next week works</option>
                      <option value="flexible">I&apos;m flexible</option>
                      <option value="just-asking">Just have a question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold text-[#0F172A] mb-2">What can I help you with?</span>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {serviceOptions.map((opt) => {
                      const checked = selectedServices.includes(opt.id);
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${checked ? 'bg-[#E0F2FE]/70 border-[#38BDF8] text-[#0F172A]' : 'bg-[#F4F8FB] border-sky-100 text-[#1E293B] hover:border-[#60A5FA]/50'}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(opt.id)}
                            className="w-4 h-4 accent-[#0284C7] rounded cursor-pointer"
                          />
                          <span className="text-sm font-medium">{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="details" className="block text-xs font-bold text-[#0F172A] mb-1.5">Tell me a little about the job</label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    placeholder="For example: patch two doorknob holes in the hallway, mount a 65-inch TV, and tighten a loose kitchen faucet..."
                    className="w-full bg-[#F4F8FB] border border-sky-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] placeholder:text-slate-400"
                  ></textarea>
                </div>

                <input type="hidden" name="selectedServices" value={selectedServices.join(', ')} />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] py-4 rounded-xl font-bold text-sm md:text-base transition-all shadow-md shadow-sky-400/20 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Contact Me'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Clean Compact Footer */}
      <footer className="py-12 bg-[#FFFFFF] border-t border-sky-100">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-3 gap-8 items-start">
          <div>
            <p className="font-display text-lg font-bold text-[#0F172A]">Neighborhood Handyman</p>
            <p className="text-sm text-slate-600 mt-1.5 max-w-xs">
              Owner-operated local home repairs. On time, clean workmanship, and honest pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-semibold text-[#1E293B]">
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#0284C7] cursor-pointer">Home</button>
            <button type="button" onClick={() => scrollToSection('services')} className="hover:text-[#0284C7] cursor-pointer">Services</button>
            <Link to="/about" className="hover:text-[#0284C7]">About</Link>
            <button type="button" onClick={() => scrollToSection('contact')} className="hover:text-[#0284C7] cursor-pointer">Contact</button>
          </div>
          <div className="md:text-right text-sm text-slate-600 space-y-1">
            <p className="font-semibold text-[#0F172A]">(555) 012-3456 • [Placeholder]</p>
            <p className="text-xs text-slate-500">© 2026 [Business Name Placeholder]</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
