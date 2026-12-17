import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Packages from './components/Packages';
import RestoreVsReplace from './components/RestoreVsReplace';
import AIAssistant from './components/AIAssistant';
import { ChatAction } from './types';

const Home: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['drywall-patching']);
  const [selectedTimeline, setSelectedTimeline] = useState<string>('this-week');
  const [jobSize, setJobSize] = useState('1-2-hours');
  const [isPastHero, setIsPastHero] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [showPhone, setShowPhone] = useState(false);
  const [showBeforeGlobal, setShowBeforeGlobal] = useState(false);
  const [isAtQuoteForm, setIsAtQuoteForm] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(50);

  // Typewriter Effect Logic
  const phrases = ["FREE QUOTE.", "TO-DO LIST DONE.", "HONEST PRICE.", "RELIABLE HELP."];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(11);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const pause = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(pause);
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  const isDragging = useRef(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const quoteFormRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!sliderRef.current) return;

    const isTouch = e.type.startsWith('touch');
    if (!isTouch && !sliderRef.current.matches(':hover')) return;

    const sliderRect = sliderRef.current.getBoundingClientRect();
    const touches = (e as React.TouchEvent).touches || (e.nativeEvent && (e.nativeEvent as TouchEvent).touches);
    const x = isTouch && touches && touches[0] ? touches[0].clientX : (e as React.MouseEvent).clientX;

    if (x === undefined || isNaN(x)) return;

    const offsetX = x - sliderRect.left;
    const percentage = Math.max(0, Math.min(100, (offsetX / sliderRect.width) * 100));
    setSliderPosition(percentage);
  };

  const startDragging = () => { isDragging.current = true; };
  const stopDragging = () => { isDragging.current = false; };

  useEffect(() => {
    const handleUp = () => stopDragging();
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, []);

  const toggleService = (id: string) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(o => o !== id) : [...prev, id]
    );
  };

  const baseCarouselData = [
    {
      category: 'Drywall & Patching',
      beforeTitle: 'Damaged Drywall Hole',
      beforeNote: '[Before Photo Placeholder]',
      afterTitle: 'Smooth, Paint-Ready Patch',
      afterNote: '[After Photo Placeholder]'
    },
    {
      category: 'TV & Shelf Mounting',
      beforeTitle: 'Bare Wall & Loose Cords',
      beforeNote: '[Before Photo Placeholder]',
      afterTitle: 'Level Stud Mount & Clean Finish',
      afterNote: '[After Photo Placeholder]'
    },
    {
      category: 'Door & Trim Repairs',
      beforeTitle: 'Sticking Door & Gap Trim',
      beforeNote: '[Before Photo Placeholder]',
      afterTitle: 'Aligned Latch & Caulked Trim',
      afterNote: '[After Photo Placeholder]'
    },
    {
      category: 'Furniture Assembly',
      beforeTitle: 'Flat-Pack Boxes',
      beforeNote: '[Before Photo Placeholder]',
      afterTitle: 'Built, Squared & Anchored',
      afterNote: '[After Photo Placeholder]'
    },
    {
      category: 'Minor Plumbing & Electrical',
      beforeTitle: 'Dripping Faucet / Old Fixture',
      beforeNote: '[Before Photo Placeholder]',
      afterTitle: 'Clean Swap & Leak Check',
      afterNote: '[After Photo Placeholder]'
    }
  ];

  const carouselData = [...baseCarouselData, ...baseCarouselData, ...baseCarouselData];
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInternalScroll = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsPastHero(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    const initCarousel = () => {
      if (carouselRef.current) {
        const card = carouselRef.current.querySelector('.result-card');
        if (card) {
          const cardWidth = card.clientWidth + 24;
          carouselRef.current.scrollLeft = cardWidth * baseCarouselData.length;
        }
      }
    };

    setTimeout(initCarousel, 100);

    const quoteObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setIsAtQuoteForm(entry.isIntersecting);
      });
    }, { root: null, threshold: 0 });

    if (quoteFormRef.current) quoteObserver.observe(quoteFormRef.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      quoteObserver.disconnect();
    };
  }, []);

  const handleCarouselScroll = () => {
    if (isInternalScroll.current) return;
    const el = carouselRef.current;
    if (!el) return;
    const card = el.querySelector('.result-card');
    if (!card) return;
    const cardWidth = card.clientWidth + 24;
    const singleSetWidth = cardWidth * baseCarouselData.length;

    if (el.scrollLeft < cardWidth) {
      isInternalScroll.current = true;
      el.scrollLeft = el.scrollLeft + singleSetWidth;
      setTimeout(() => { isInternalScroll.current = false; }, 50);
    } else if (el.scrollLeft > (singleSetWidth * 2) - cardWidth) {
      isInternalScroll.current = true;
      el.scrollLeft = el.scrollLeft - singleSetWidth;
      setTimeout(() => { isInternalScroll.current = false; }, 50);
    }
  };

  const scrollCarousel = (direction: 'next' | 'prev') => {
    const el = carouselRef.current;
    if (el) {
      const card = el.querySelector('.result-card');
      if (!card) return;
      const cardWidth = card.clientWidth + 24;
      const scrollAmount = direction === 'next' ? cardWidth : -cardWidth;
      el.scrollTo({ left: el.scrollLeft + scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToSectionById = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      const elementPosition = elem.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - 96,
        behavior: 'smooth'
      });
    }
  };

  const scrollToQuote = (e?: React.MouseEvent) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
    scrollToSectionById('quote-form');
  };

  const handleAction = (action: ChatAction) => {
    if (action.type === 'book' || action.type === 'open_form') {
      scrollToSectionById('quote-form');
    } else if (action.type === 'scroll') {
      scrollToSectionById(action.value);
    } else if (action.type === 'view_about') {
      window.location.href = '/about';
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
    <div className="min-h-screen bg-[#FFFFFF] text-[#1E293B] overflow-x-hidden pb-32 md:pb-0">
      <Navbar onQuoteClick={scrollToQuote} />
      <AIAssistant onAction={handleAction} isHidden={isAtQuoteForm} />

      {/* Sticky Mobile CTA Bar */}
      <div className={`fixed bottom-0 left-0 right-0 z-[120] lg:hidden transition-all duration-500 bg-white/95 backdrop-blur-3xl border-t border-sky-100 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] p-3 flex gap-2 ${isPastHero && !isAtQuoteForm ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none hidden'}`}>
        <button
          onClick={scrollToQuote}
          className="flex-grow bg-[#38BDF8] active:bg-[#60A5FA] text-[#0F172A] py-4 rounded-xl font-black text-[12px] uppercase tracking-widest shadow-md active:scale-[0.98] transition-all relative z-[130]"
        >
          Get a Free Quote
        </button>
        <a
          href="tel:5550123456"
          aria-label="Call or text (555) 012-3456"
          className="bg-[#F4F8FB] border border-[#60A5FA]/40 text-[#0F172A] px-6 flex items-center justify-center rounded-xl active:scale-[0.98]"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
        </a>
      </div>

      {/* Hero Section */}
      <header id="home" className="relative pt-32 pb-8 md:pt-44 md:pb-14 bg-[#FFFFFF] overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700 text-center lg:text-left z-[100] relative">
            <div className="inline-flex flex-wrap justify-center items-center gap-2 px-4 py-2 rounded-full bg-[#F4F8FB] border border-[#60A5FA]/40 text-[#0284C7] text-[10px] md:text-xs font-black uppercase tracking-[0.15em] mb-6 mx-auto lg:mx-0 shadow-sm max-w-full text-center">
              <span className="flex gap-0.5 text-[#38BDF8]">★★★★★</span>
              OWNER-OPERATED LOCAL HANDYMAN
            </div>
            <h1 className="sr-only">Reliable Local Handyman Service | Owner-Operated Home Repairs</h1>
            <div className="text-[2.1rem] sm:text-5xl md:text-[5rem] font-black leading-[0.95] md:leading-[0.9] tracking-tighter mb-6 uppercase text-[#0F172A]">
              <span className="block mb-2">RELIABLE LOCAL</span>
              <span className="text-gradient block">HANDYMAN HELP.</span>
            </div>
            <p className="text-base md:text-xl text-[#1E293B] mb-8 leading-relaxed max-w-xl font-medium mx-auto lg:mx-0 px-2 md:px-0">
              Owner-operated home repairs without the runaround. <span className="text-[#0F172A] font-bold">When you call, you talk directly to me.</span> I handle every repair myself—showing up on time, working clean, and giving you an honest price up front.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start px-4 sm:px-0 mb-10">
              <button
                onClick={scrollToQuote}
                className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-10 py-5 rounded-2xl font-black text-sm transition-all shadow-xl shadow-sky-400/25 active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2 touch-manipulation cursor-pointer hover-glow"
              >
                Get a Free Quote
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
              <a
                href="#services"
                onClick={(e) => { e.preventDefault(); scrollToSectionById('services'); }}
                className="bg-[#F4F8FB] hover:bg-[#E0F2FE] text-[#0F172A] border border-[#60A5FA]/40 px-8 py-5 rounded-2xl font-black text-sm transition-all active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2"
              >
                View Services
              </a>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              {[
                { label: 'Owner-Operated' },
                { label: 'On-Time Arrival' },
                { label: 'Clean Workmanship' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#38BDF8]"></div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#1E293B]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Neutral Handyman Photo Placeholder Cards */}
          <div className="relative mt-8 lg:mt-0">
            <div className="grid grid-cols-2 gap-3 md:gap-4 h-[260px] sm:h-[340px] md:h-[420px]">
              <div className="relative rounded-2xl md:rounded-[36px] overflow-hidden border border-[#60A5FA]/35 shadow-xl bg-[#F4F8FB] modern-3d flex flex-col items-center justify-center p-6 text-center">
                <div className="absolute top-3 left-3 md:top-5 md:left-5 bg-[#0F172A] text-white px-2.5 py-1 rounded-lg text-[8px] md:text-[10px] font-black uppercase tracking-widest">Before</div>
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#60A5FA]/30 flex items-center justify-center mb-4 text-[#0284C7] shadow-sm">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <p className="text-xs md:text-sm font-black uppercase tracking-wider text-[#0F172A]">Before Photo</p>
                <p className="text-[11px] font-medium text-slate-500 mt-1">[Client Photo Placeholder]</p>
              </div>
              <div className="relative rounded-2xl md:rounded-[36px] overflow-hidden border-2 border-[#38BDF8] shadow-[0_18px_45px_-12px_rgba(56,189,248,0.3)] bg-[#FFFFFF] modern-3d flex flex-col items-center justify-center p-6 text-center">
                <div className="absolute top-3 left-3 md:top-5 md:left-5 bg-[#38BDF8] text-[#0F172A] px-2.5 py-1 rounded-lg text-[8px] md:text-[10px] font-black uppercase tracking-widest shadow-sm">After</div>
                <div className="w-16 h-16 rounded-2xl bg-[#E0F2FE] border border-[#38BDF8] flex items-center justify-center mb-4 text-[#0284C7] shadow-sm">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                </div>
                <p className="text-xs md:text-sm font-black uppercase tracking-wider text-[#0F172A]">Finished Work</p>
                <p className="text-[11px] font-medium text-slate-500 mt-1">[Client Photo Placeholder]</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="container mx-auto px-6 mt-8 md:mt-12 border-t border-sky-100 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Direct With Me', sub: 'No random subcontractors' },
              { title: 'On Time, Every Time', sub: 'I respect your schedule' },
              { title: 'Clean Workmanship', sub: 'Zero mess left behind' },
              { title: 'Honest Pricing', sub: 'Done right the first time' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center group cursor-default p-4 rounded-2xl bg-[#F4F8FB] border border-sky-100">
                <div className="text-[#0284C7] mb-2 transform group-hover:scale-110 transition-transform">
                  {i === 0 && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
                  {i === 1 && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                  {i === 2 && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" /></svg>}
                  {i === 3 && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                </div>
                <h4 className="text-[11px] md:text-xs font-black uppercase tracking-widest text-[#0F172A] mb-1">{item.title}</h4>
                <p className="text-[10px] font-medium text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Project Showcase Carousel (Neutral Handyman Placeholders) */}
      <section id="results" className="pt-10 pb-14 md:pt-14 md:pb-20 bg-[#F4F8FB] relative overflow-hidden border-t border-sky-100">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 md:mb-12">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter italic leading-tight pb-2 text-[#0F172A]">
                <span className="block md:inline-block mr-0 md:mr-3">PROJECT</span>
                <span className="text-gradient block md:inline-block p-1 -m-1">SHOWCASE</span>
              </h2>
              <p className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-[0.2em] mt-2">
                <span className="md:hidden">Toggle Before &amp; After or swipe cards</span>
                <span className="hidden md:inline">Hover any card to preview Before vs After • [Client Project Photo Slots]</span>
              </p>
            </div>

            {/* Mobile Before/After Toggle */}
            <div className="flex md:hidden items-center gap-4 bg-white border border-[#60A5FA]/30 px-6 py-3 rounded-2xl shadow-sm">
              <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${!showBeforeGlobal ? 'text-[#0284C7]' : 'text-slate-400'}`}>After</span>
              <button
                onClick={() => setShowBeforeGlobal(!showBeforeGlobal)}
                aria-label="Toggle Before and After"
                className="relative w-14 h-7 bg-[#F4F8FB] border border-[#60A5FA]/40 rounded-full transition-all p-1"
              >
                <div className={`absolute top-1 bottom-1 w-5 bg-[#38BDF8] rounded-full transition-all duration-300 ${showBeforeGlobal ? 'left-8' : 'left-1'}`}></div>
              </button>
              <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${showBeforeGlobal ? 'text-[#0284C7]' : 'text-slate-400'}`}>Before</span>
            </div>
          </div>

          <div className="relative group mx-auto max-w-7xl">
            <div ref={carouselRef} onScroll={handleCarouselScroll} className="flex space-x-4 md:space-x-6 overflow-x-auto scrollbar-hide w-full px-4 md:px-0 py-4 snap-x snap-mandatory md:snap-none">
              {carouselData.map((item, i) => (
                <div
                  key={i}
                  className="result-card snap-center min-w-[85%] sm:min-w-[340px] md:min-w-[380px] aspect-[4/5] rounded-[32px] md:rounded-[44px] overflow-hidden relative border border-[#60A5FA]/30 bg-white shadow-lg shrink-0 group transition-all duration-500"
                >
                  {/* After State */}
                  <div className={`absolute inset-0 p-8 flex flex-col justify-between transition-all duration-500 ${showBeforeGlobal ? 'opacity-0 scale-95' : 'opacity-100 scale-100 md:group-hover:opacity-0'}`}>
                    <div className="flex justify-between items-center">
                      <span className="bg-[#E0F2FE] text-[#0284C7] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">{item.category}</span>
                      <span className="bg-[#38BDF8] text-[#0F172A] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">After</span>
                    </div>
                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-2xl bg-[#F4F8FB] border border-[#60A5FA]/30 flex items-center justify-center mb-4 text-[#0284C7]">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <p className="text-lg font-black uppercase tracking-tight text-[#0F172A]">{item.afterTitle}</p>
                      <p className="text-xs font-medium text-slate-500 mt-1">{item.afterNote}</p>
                    </div>
                    <div className="text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">Hover to preview Before</div>
                  </div>

                  {/* Before State */}
                  <div className={`absolute inset-0 p-8 flex flex-col justify-between bg-[#F4F8FB] transition-all duration-500 ${showBeforeGlobal ? 'opacity-100 scale-100' : 'opacity-0 scale-95 md:group-hover:opacity-100 md:group-hover:scale-100'}`}>
                    <div className="flex justify-between items-center">
                      <span className="bg-white text-slate-600 border border-sky-100 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">{item.category}</span>
                      <span className="bg-[#0F172A] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">Before</span>
                    </div>
                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-2xl bg-white border border-sky-200 flex items-center justify-center mb-4 text-slate-500">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </div>
                      <p className="text-lg font-black uppercase tracking-tight text-[#0F172A]">{item.beforeTitle}</p>
                      <p className="text-xs font-medium text-slate-500 mt-1">{item.beforeNote}</p>
                    </div>
                    <div className="text-center text-[10px] font-bold uppercase tracking-widest text-[#0284C7]">Before state placeholder</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Arrows - Desktop */}
            <div className="hidden md:flex justify-center items-center gap-4 mt-8 pb-2">
              <button
                onClick={() => scrollCarousel('prev')}
                aria-label="Previous project"
                className="w-12 h-12 rounded-full bg-white hover:bg-[#E0F2FE] border border-[#60A5FA]/40 flex items-center justify-center text-[#0F172A] transition-all active:scale-95 shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button
                onClick={() => scrollCarousel('next')}
                aria-label="Next project"
                className="w-12 h-12 rounded-full bg-[#38BDF8] hover:bg-[#60A5FA] border border-[#38BDF8] flex items-center justify-center text-[#0F172A] transition-all shadow-md shadow-sky-400/25 active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Slider Section (Clean Placeholder) */}
      <section className="py-20 bg-[#FFFFFF] relative overflow-hidden border-t border-sky-100">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-[#0F172A] mb-3 italic">
              SLIDE TO <span className="text-gradient">COMPARE</span>
            </h2>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-500">Interactive before &amp; after photo comparison placeholder</p>
          </div>

          <div
            ref={sliderRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleMouseMove}
            onMouseDown={startDragging}
            onTouchStart={startDragging}
            className="relative aspect-[4/3] w-full max-w-4xl mx-auto rounded-3xl md:rounded-[48px] overflow-hidden border-2 border-[#60A5FA]/35 shadow-2xl cursor-ew-resize select-none group modern-3d bg-[#FFFFFF]"
          >
            {/* After Layer */}
            <div className="absolute inset-0 bg-[#FFFFFF] flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-3xl bg-[#E0F2FE] border border-[#38BDF8] flex items-center justify-center mb-4 text-[#0284C7]">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              </div>
              <p className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#0F172A]">Clean Finished Repair</p>
              <p className="text-sm font-medium text-slate-500 mt-1">[After Project Photo Placeholder]</p>
              <div className="absolute top-6 right-6 bg-[#38BDF8] text-[#0F172A] px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest z-20 shadow-md">After</div>
            </div>

            {/* Before Layer */}
            <div className="absolute inset-0 bg-[#F4F8FB] flex flex-col items-center justify-center p-8 text-center" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
              <div className="w-20 h-20 rounded-3xl bg-white border border-sky-200 flex items-center justify-center mb-4 text-slate-500">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <p className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#0F172A]">Before Repair</p>
              <p className="text-sm font-medium text-slate-500 mt-1">[Before Project Photo Placeholder]</p>
              <div className="absolute top-6 left-6 bg-[#0F172A] text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest z-20 shadow-md">Before</div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#38BDF8] z-30 shadow-[0_0_15px_rgba(56,189,248,0.5)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border-2 border-[#38BDF8] rounded-full shadow-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-[#0F172A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M8 9l-3 3 3 3m8-6l3 3-3 3" /></svg>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 z-40 pointer-events-none bg-[#0F172A]/85 backdrop-blur-md px-4 py-2.5 rounded-2xl">
              <p className="text-[10px] text-[#38BDF8] font-black uppercase tracking-widest">Owner-Operated Service</p>
              <p className="text-lg md:text-xl text-white font-black uppercase tracking-tighter">Done Right the First Time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Direct Tradesperson Section */}
      <section className="py-20 bg-[#F4F8FB] relative overflow-hidden border-t border-sky-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#38BDF8]/15 border border-[#60A5FA]/30 text-[#0284C7] text-[10px] font-black uppercase tracking-[0.25em] mb-6">
                About Me
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-[4.5rem] font-black leading-tight md:leading-[0.95] tracking-tight uppercase text-[#0F172A] mb-8">
                <span className="block mb-2 md:mb-0">ONE TRADESMAN.</span>
                <span className="text-gradient block">ZERO HASSLE.</span>
              </h2>
              <div className="space-y-5 max-w-xl mx-auto md:mx-0 text-left">
                <div className="flex gap-4 items-start p-6 rounded-3xl bg-white border border-[#60A5FA]/25 shadow-md hover:border-[#38BDF8] transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-[#38BDF8]/20 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-[#0284C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-black uppercase tracking-wider text-[#0F172A] mb-1">You Talk Directly To Me</h4>
                    <p className="text-sm text-[#1E293B] font-medium leading-relaxed">
                      I don&apos;t farm jobs out to random subcontractors or send a different person every time. The person you speak with on the phone is the person who shows up at your door.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-6 rounded-3xl bg-white border border-[#60A5FA]/25 shadow-md hover:border-[#38BDF8] transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-[#38BDF8]/20 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-[#0284C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-black uppercase tracking-wider text-[#0F172A] mb-1">Pride in Clean Work</h4>
                    <p className="text-sm text-[#1E293B] font-medium leading-relaxed">
                      My reputation is on every hinge, patch, and mount. I show up on time, protect your floors, give you honest pricing, and take the time to do the job right the first time.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0284C7] hover:text-[#0F172A] transition-colors"
                  >
                    Read More About How I Work
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Clean Neutral Photo Placeholder */}
            <div className="flex-1 w-full">
              <div className="w-full aspect-[4/3] rounded-[40px] border-2 border-[#60A5FA]/40 shadow-2xl modern-3d bg-white flex flex-col items-center justify-center p-10 text-center">
                <div className="w-20 h-20 rounded-3xl bg-[#F4F8FB] border border-[#60A5FA]/35 flex items-center justify-center mb-5 text-[#0284C7]">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                </div>
                <p className="text-lg font-black uppercase tracking-tight text-[#0F172A]">On-Site Workmanship</p>
                <p className="text-sm font-medium text-slate-500 mt-1 max-w-xs">[Owner / Tool Setup Photo Placeholder]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RestoreVsReplace />

      <Packages />

      {/* Reviews Section (Clean Neutral Placeholders) */}
      <section id="reviews" className="py-14 md:py-20 bg-[#FFFFFF] text-[#0F172A] overflow-hidden border-t border-sky-100 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl md:text-4xl font-black tracking-tight mb-2 uppercase text-[#0F172A]">Client Reviews</h2>
            <div className="w-12 md:w-16 h-1 bg-[#38BDF8] mx-auto rounded-full mb-3"></div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">[Sample Review Layout Placeholders — Connect Google Reviews Later]</p>
          </div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Homeowner Review #1',
                task: 'TV Mounting & Drywall Patch',
                quote: '"Showed up right on time, mounted our TV cleanly into studs, patched two old holes, and vacuumed up before leaving. Super straightforward pricing."'
              },
              {
                name: 'Homeowner Review #2',
                task: 'Door Alignment & Trim Repair',
                quote: '"So nice calling a number and talking directly to the person actually doing the work. Fixed two sticking doors and replaced our front deadbolt in one visit."'
              },
              {
                name: 'Homeowner Review #3',
                task: 'Furniture Assembly & Honey-Do List',
                quote: '"Knocked out five small jobs we had been putting off for months. Neat work, polite, and charged exactly what he quoted up front."'
              }
            ].map((review, idx) => (
              <div key={idx} className="bg-[#F4F8FB] p-8 rounded-[32px] border border-[#60A5FA]/30 shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-[#38BDF8] text-sm mb-4">★★★★★</div>
                  <p className="text-sm text-[#1E293B] font-medium leading-relaxed mb-6">{review.quote}</p>
                </div>
                <div className="pt-4 border-t border-sky-200/70">
                  <p className="text-xs font-black uppercase tracking-wider text-[#0F172A]">{review.name}</p>
                  <p className="text-[11px] font-bold text-[#0284C7] mt-0.5">{review.task}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Quote Form Section (Bottom of Main Page) */}
      <section id="quote-form" ref={quoteFormRef} className="py-16 md:py-24 bg-[#F4F8FB] relative z-[160] overflow-hidden border-t border-sky-100">
        <div className="container mx-auto px-6 flex flex-col items-center relative z-10">
          <div className="max-w-3xl text-center mb-8 md:mb-12 space-y-3 md:space-y-4 px-4">
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-black tracking-tight leading-tight md:leading-none uppercase text-[#0F172A] pr-0 md:pr-4">
              <span className="block mb-1 md:mb-0 md:inline">GET YOUR</span><br className="hidden md:block" />
              <span className="relative inline-flex items-center">
                <span className="text-gradient leading-tight">{phrases[index].substring(0, subIndex)}</span>
                <span className="w-[3px] h-[0.7em] md:h-[0.8em] bg-[#38BDF8] ml-1 animate-[blink_1s_step-end_infinite]"></span>
              </span>
            </h2>
            <p className="text-xs md:text-base text-[#1E293B] font-semibold uppercase tracking-widest">Tell me what needs fixing — I&apos;ll reply directly</p>

            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mt-6">
              {[
                { icon: '📸', text: 'Photos help me quote faster' },
                { icon: '🛠️', text: 'Direct With the Owner' },
                { icon: '✅', text: 'Honest Upfront Pricing' }
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#60A5FA]/35 shadow-sm">
                  <span className="text-xs">{badge.icon}</span>
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#0284C7]">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-2xl bg-white hover-lift p-6 md:p-10 rounded-[28px] md:rounded-[36px] border border-[#60A5FA]/35 shadow-xl relative z-[170]">
            {isSubmitted ? (
              <div className="py-10 md:py-12 flex flex-col items-center text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#38BDF8] rounded-full flex items-center justify-center shadow-xl shadow-sky-400/30">
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-[#0F172A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-xl md:text-3xl font-black uppercase tracking-tighter mb-2 text-[#0F172A]">Prototype Request Received!</h3>
                  <p className="text-xs md:text-base text-[#1E293B] font-medium leading-relaxed px-4">
                    In the live site, this submits directly to your inbox or CRM. Thanks for testing the quote flow!
                  </p>
                </div>
                <button onClick={() => setIsSubmitted(false)} className="text-[10px] md:text-xs font-black uppercase tracking-widest text-[#0284C7] hover:text-[#0F172A] underline touch-manipulation">Send another request</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6 relative z-[180]">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" name="name" required placeholder="Your Name" className="w-full bg-[#F4F8FB] border border-[#60A5FA]/30 rounded-xl p-4 text-base md:text-[14px] font-semibold text-[#0F172A] focus:ring-2 focus:ring-[#38BDF8] outline-none placeholder:text-slate-400 touch-manipulation" />
                  <input type="tel" name="phone" required placeholder="Phone Number" className="w-full bg-[#F4F8FB] border border-[#60A5FA]/30 rounded-xl p-4 text-base md:text-[14px] font-semibold text-[#0F172A] focus:ring-2 focus:ring-[#38BDF8] outline-none placeholder:text-slate-400 touch-manipulation" />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <input type="text" name="neighborhood" required placeholder="Neighborhood / General Area" className="w-full bg-[#F4F8FB] border border-[#60A5FA]/30 rounded-xl p-4 text-base md:text-[14px] font-semibold text-[#0F172A] focus:ring-2 focus:ring-[#38BDF8] outline-none placeholder:text-slate-400 touch-manipulation" />
                  </div>
                  <div className="relative">
                    <select
                      name="jobSize"
                      value={jobSize}
                      onChange={(e) => setJobSize(e.target.value)}
                      className="w-full bg-[#F4F8FB] border border-[#60A5FA]/30 rounded-xl p-4 text-base md:text-[14px] font-semibold text-[#0F172A] focus:ring-2 focus:ring-[#38BDF8] outline-none appearance-none cursor-pointer touch-manipulation"
                    >
                      <option value="1-2-hours">Small Fix (1–2 hrs)</option>
                      <option value="half-day">Half-Day List (10% Off)</option>
                      <option value="full-day">Full-Day List (15% Off)</option>
                      <option value="unsure">Not Sure Yet</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="block text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Step 1: What Do You Need Done? (Multi-Select)</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'drywall-patching', label: 'Drywall & Patching', icon: '🧱' },
                      { id: 'furniture-assembly', label: 'Furniture Assembly', icon: '🪑' },
                      { id: 'tv-shelf-mounting', label: 'TV & Shelf Mounting', icon: '📺' },
                      { id: 'minor-plumbing-electrical', label: 'Plumbing & Electrical', icon: '💡' },
                      { id: 'door-trim-repairs', label: 'Door & Trim Repairs', icon: '🚪' },
                      { id: 'general-maintenance', label: 'Home Maintenance', icon: '🧰' }
                    ].map(opt => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleService(opt.id)}
                        className={`p-3.5 rounded-xl border-2 text-center flex flex-col items-center justify-center min-h-[68px] relative z-30 touch-manipulation transition-all ${selectedServices.includes(opt.id) ? 'bg-[#E0F2FE] border-[#38BDF8] text-[#0F172A]' : 'bg-[#F4F8FB] border-sky-100 text-[#1E293B] hover:border-[#60A5FA]/50'}`}
                      >
                        <span className="text-sm mb-1">{opt.icon}</span>
                        <span className="block text-[10px] font-black uppercase tracking-wider leading-tight">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="block text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Step 2: When Would You Like It Done?</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'asap', label: 'This Week' },
                      { id: 'next-week', label: 'Next Week' },
                      { id: 'flexible', label: 'Flexible' },
                      { id: 'quote-only', label: 'Just a Quote' }
                    ].map(opt => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedTimeline(opt.id)}
                        className={`p-3 rounded-xl border-2 text-center flex items-center justify-center min-h-[48px] relative cursor-pointer z-30 touch-manipulation transition-all ${selectedTimeline === opt.id ? 'bg-[#E0F2FE] border-[#38BDF8] text-[#0F172A]' : 'bg-[#F4F8FB] border-sky-100 text-[#1E293B]'}`}
                      >
                        <span className="block text-[10px] font-black uppercase tracking-wider leading-tight">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <textarea
                    name="details"
                    rows={3}
                    placeholder="Briefly describe the tasks on your list (e.g., mount a 65-inch TV, patch two drywall holes, fix a sticky bedroom door)..."
                    className="w-full bg-[#F4F8FB] border border-[#60A5FA]/30 rounded-xl p-4 text-base md:text-[14px] font-medium text-[#0F172A] focus:ring-2 focus:ring-[#38BDF8] outline-none placeholder:text-slate-400 touch-manipulation"
                  ></textarea>
                </div>

                <input type="hidden" name="services" value={[...selectedServices, `timeline:${selectedTimeline}`].join(', ')} />
                <button type="submit" disabled={isSubmitting} className="w-full bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] py-4 md:py-5 rounded-xl font-black text-[13px] md:text-[14px] uppercase tracking-widest shadow-lg shadow-sky-400/25 disabled:opacity-50 flex items-center justify-center gap-3 relative z-[190] touch-manipulation cursor-pointer transition-all">
                  {isSubmitting ? 'SENDING...' : 'GET A FREE QUOTE'}
                </button>

                <div className="pt-6 border-t border-sky-100 text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">Prefer to call or text directly? (Placeholder)</p>
                  {!showPhone ? (
                    <button
                      type="button"
                      onClick={() => setShowPhone(true)}
                      className="inline-flex items-center gap-2 text-[#0284C7] hover:text-[#0F172A] font-black uppercase tracking-widest text-xs transition-colors touch-manipulation"
                    >
                      Show direct number
                    </button>
                  ) : (
                    <a
                      href="tel:5550123456"
                      className="inline-flex items-center gap-2 bg-[#E0F2FE] border border-[#38BDF8] text-[#0F172A] px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm animate-in fade-in zoom-in-95 duration-300 touch-manipulation"
                    >
                      (555) 012-3456
                    </a>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 bg-[#FFFFFF] border-t border-sky-100 px-6 relative overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <div className="flex flex-col items-center justify-center gap-4 mb-6">
            <div className="w-16 h-16 relative flex items-center justify-center bg-[#0F172A] rounded-2xl p-3 border border-[#60A5FA]/40 shadow-md">
              <svg className="w-full h-full" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M12 30L32 14L52 30V50C52 51.6569 50.6569 53 49 53H15C13.3431 53 12 51.6569 12 50V30Z" stroke="#38BDF8" strokeWidth="4" strokeLinejoin="round" />
                <path d="M25 39L39 25M34 25H39V30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-base md:text-2xl font-black tracking-tighter uppercase leading-none text-[#0F172A]">LOCAL HANDYMAN</span>
              <span className="text-gradient text-xs md:text-lg font-black uppercase tracking-tighter mt-1">HOME SERVICES</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">© 2026 [Business Name Placeholder] • Owner-Operated Handyman Services</p>
          <div className="flex items-center justify-center gap-6 mt-4">
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSectionById('services'); }} className="text-[11px] text-slate-500 hover:text-[#0284C7] uppercase tracking-widest font-black transition-colors">Services</a>
            <Link to="/about" className="text-[11px] text-slate-500 hover:text-[#0284C7] uppercase tracking-widest font-black transition-colors">About</Link>
            <a href="#quote-form" onClick={scrollToQuote} className="text-[11px] text-slate-500 hover:text-[#0284C7] uppercase tracking-widest font-black transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
