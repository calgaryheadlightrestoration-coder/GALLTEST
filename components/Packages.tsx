import React from 'react';
import { Package } from '../types';

const packages: Package[] = [
  {
    id: 'drywall-patching',
    name: 'Drywall &\nPatching',
    price: '95',
    features: [
      'Doorknob, anchor & drywall hole repairs',
      'Crack taping, mudding & smooth feathering',
      'Sanded clean & ready for your paint',
      'Drop cloths laid down before I start',
      'Zero dust left behind when I wrap up',
      'Honest upfront quote before work begins'
    ]
  },
  {
    id: 'furniture-assembly',
    name: 'Furniture\nAssembly',
    price: '85',
    features: [
      'Beds, dressers, desks, bookcases & tables',
      'Proper alignment on drawers & doors',
      'Optional anti-tip wall anchoring for safety',
      'I bring my own drivers, levels & hardware',
      'Boxes stacked & workspace left tidy',
      'Flat, straightforward rate per piece or visit'
    ]
  },
  {
    id: 'tv-shelf-mounting',
    name: 'TV & Shelf\nMounting',
    price: '95',
    isPopular: true,
    features: [
      'Laser-leveled TV mounts into wall studs',
      'Heavy floating shelves, mirrors & artwork',
      'Drywall, plaster, brick or concrete anchors',
      'Clean in-wall or cord-cover cable routing',
      'Weight-tested for complete peace of mind',
      'You deal directly with me start to finish'
    ]
  },
  {
    id: 'minor-plumbing-electrical',
    name: 'Minor Plumbing\n& Electrical',
    price: '95',
    features: [
      'Kitchen & bathroom faucet replacements',
      'Running toilet repairs, flappers & supply lines',
      'Light fixtures, ceiling fans & dimmer switches',
      'Standard outlets, GFCI resets & thermostats',
      'Thorough leak & function check before leaving',
      'Honest advice if a licensed trade is needed'
    ]
  },
  {
    id: 'door-trim-repairs',
    name: 'Door & Trim\nRepairs',
    price: '90',
    features: [
      'Sticking, sagging or rubbing interior doors',
      'Deadbolts, handles, hinges & smart locks',
      'Baseboards, door casing & quarter-round trim',
      'Clean caulk lines & nail-hole wood filling',
      'Weatherstripping & draft-stopping seals',
      'Smooth latches & solid craftsmanship'
    ]
  },
  {
    id: 'general-maintenance',
    name: 'General Home\nMaintenance',
    price: '95',
    features: [
      'Knock out your whole honey-do list in one visit',
      'Tub/shower recaulking & grout touch-ups',
      'Curtain rods, blinds, towel bars & hooks',
      'Fence gate latches, deck boards & exterior fixes',
      'On-time arrival & clear communication',
      'Workmanship done right the first time'
    ]
  }
];

const Packages: React.FC = () => {
  const [isBundle, setIsBundle] = React.useState(false);

  const scrollToQuote = (e?: React.MouseEvent) => {
    if (e && typeof e.preventDefault === 'function') {
      try {
        e.preventDefault();
      } catch (err) {
        console.error(err);
      }
    }
    const elem = document.getElementById('quote-form');
    if (elem) {
      const elementPosition = elem.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - 80;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const getDisplayPrice = (basePrice: string) => {
    if (!isBundle) return basePrice;
    const priceNum = parseInt(basePrice, 10);
    const bundlePrice = Math.floor(priceNum * 0.85);
    return bundlePrice.toString();
  };

  return (
    <section id="services" className="py-24 bg-[#F4F8FB] relative overflow-hidden border-t border-sky-100">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#38BDF8]/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#38BDF8]/15 border border-[#60A5FA]/30 text-[#0284C7] text-[10px] font-black uppercase tracking-[0.25em] mb-4">
            What I Handle
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-[#0F172A] pr-0 md:pr-4">
            EVERYDAY REPAIRS. <span className="text-gradient">DONE RIGHT.</span>
          </h2>
          <p className="text-[#1E293B] max-w-2xl mx-auto font-medium mb-12 px-2">
            No job is too small to do properly. Below are the core handyman services I take care of—with placeholder pricing you can customize anytime.
          </p>
        </div>

        {/* Single Task vs Multi-Task Visit Toggle */}
        <div className="flex justify-center mb-16 px-2">
          <div className="bg-white p-1.5 rounded-[40px] border border-[#60A5FA]/30 flex items-center gap-1 shadow-md max-w-full overflow-hidden">
            <button
              onClick={() => setIsBundle(false)}
              className={`px-4 sm:px-8 md:px-10 py-3 sm:py-4 rounded-[32px] text-[9px] sm:text-[10px] md:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] transition-all duration-300 shrink-0 ${!isBundle ? 'bg-[#38BDF8] text-[#0F172A] shadow-md shadow-sky-400/25' : 'text-slate-500 hover:text-[#0F172A]'}`}
            >
              Single Task
            </button>
            <button
              onClick={() => setIsBundle(true)}
              className={`px-4 sm:px-8 md:px-10 py-3 sm:py-4 rounded-[32px] text-[9px] sm:text-[10px] md:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] transition-all duration-300 flex items-center gap-1.5 sm:gap-3 shrink-0 ${isBundle ? 'bg-[#38BDF8] text-[#0F172A] shadow-md shadow-sky-400/25' : 'text-slate-500 hover:text-[#0F172A] group'}`}
            >
              To-Do List Visit
              <span className={`text-[7px] sm:text-[8px] px-1.5 sm:px-2 py-0.5 rounded-full font-black ${isBundle ? 'bg-[#0F172A] text-white' : 'bg-[#38BDF8]/15 text-[#0284C7]'}`}>SAVE 15%</span>
            </button>
          </div>
        </div>

        {isBundle && (
          <div className="max-w-2xl mx-auto mb-16 p-8 bg-white rounded-[36px] border border-[#60A5FA]/40 text-center animate-in fade-in slide-in-from-top-4 duration-500 shadow-lg relative overflow-hidden">
            <p className="text-[#0284C7] text-xs font-black uppercase tracking-[0.3em] mb-4">Bundle Your List Into One Visit</p>
            <div className="flex justify-center gap-10 items-center">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Half-Day (3–4 hrs)</span>
                <span className="text-2xl font-black text-[#0F172A] tracking-tighter">10% OFF</span>
              </div>
              <div className="w-[1px] h-12 bg-sky-100"></div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Full-Day Punch List</span>
                <span className="text-2xl font-black text-[#0284C7] tracking-tighter">15% OFF</span>
              </div>
            </div>
            <p className="mt-6 text-[11px] text-slate-500 font-medium leading-relaxed max-w-lg mx-auto">
              *Placeholder bundle rates shown below. Grouping 3+ small tasks into one trip saves me drive time and saves you money.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 max-w-7xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col p-8 lg:p-10 rounded-[40px] border transition-all duration-500 bg-white ${pkg.isPopular
                ? 'border-[#38BDF8] shadow-[0_20px_50px_-15px_rgba(56,189,248,0.28)] hover:scale-[1.02] hover-lift'
                : 'border-[#60A5FA]/25 shadow-md hover:border-[#38BDF8] hover:scale-[1.02] hover-lift'
                }`}
            >
              {pkg.isPopular && !isBundle && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#38BDF8] text-[#0F172A] text-[8px] md:text-[10px] font-black px-4 md:px-7 py-2 rounded-full uppercase tracking-[0.2em] shadow-md whitespace-nowrap z-10">
                  Most Requested
                </div>
              )}

              {isBundle && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white text-[8px] md:text-[10px] font-black px-4 md:px-7 py-2 rounded-full uppercase tracking-[0.2em] shadow-md whitespace-nowrap z-10">
                  Multi-Task Bundle Rate
                </div>
              )}

              <h3 className="text-2xl lg:text-3xl font-black mb-4 uppercase tracking-tighter whitespace-pre-line leading-tight text-[#0F172A]">
                {pkg.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-slate-500 text-sm font-bold tracking-tight uppercase">From</span>
                <span className="text-4xl lg:text-5xl font-black tracking-tighter text-[#0F172A]">${getDisplayPrice(pkg.price)}</span>
                <span className="text-[#0284C7] text-[10px] font-black uppercase tracking-widest ml-1">[Placeholder Rate]</span>
              </div>

              <ul className="space-y-3.5 mb-10 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#1E293B]">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-[#38BDF8]/20 mt-0.5">
                      <svg className="w-3 h-3 text-[#0284C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-xs lg:text-sm font-medium leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col items-center">
                <a
                  href="#quote-form"
                  onClick={scrollToQuote}
                  className={`w-full py-5 rounded-2xl font-black text-center transition-all text-xs md:text-sm uppercase tracking-[0.2em] ${pkg.isPopular
                    ? 'bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] shadow-lg shadow-sky-400/25 active:scale-95'
                    : 'bg-[#F4F8FB] hover:bg-[#E0F2FE] text-[#0F172A] border border-[#60A5FA]/40 active:scale-95'
                    }`}
                >
                  Get a Free Quote
                </a>
                <p className="mt-3 text-[9px] font-bold uppercase tracking-widest text-slate-500">Honest pricing • Clean workmanship</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
