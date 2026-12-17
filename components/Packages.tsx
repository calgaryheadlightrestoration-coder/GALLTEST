import React from 'react';
import { Hammer, Tv, Wrench, DoorOpen, Paintbrush, Home as HomeIcon, ArrowRight } from 'lucide-react';

interface PackagesProps {
  onSelectService?: (serviceId: string) => void;
}

const services = [
  {
    id: 'drywall-patching',
    title: 'Drywall & Patching',
    icon: Paintbrush,
    summary: 'Doorknob holes, anchor marks, settling cracks, and textured patches sanded smooth and ready for paint.',
    items: ['Hole & crack repairs', 'Clean taping & mudding', 'Drop cloths & zero-dust cleanup']
  },
  {
    id: 'furniture-assembly',
    title: 'Furniture Assembly',
    icon: Hammer,
    summary: 'Flat-pack beds, dressers, desks, bookcases, and patio sets put together sturdy, level, and wobble-free.',
    items: ['Squared drawers & doors', 'Safety wall-anchoring included', 'Boxes stacked & workspace tidy']
  },
  {
    id: 'tv-shelf-mounting',
    title: 'TV & Shelf Mounting',
    icon: Tv,
    summary: 'Laser-leveled TVs, heavy floating shelves, mirrors, and curtain rods secured properly into studs or masonry.',
    items: ['Stud & heavy-duty anchoring', 'Neat cord concealment options', 'Weight-tested for peace of mind']
  },
  {
    id: 'minor-plumbing-electrical',
    title: 'Minor Plumbing & Electrical',
    icon: Wrench,
    summary: 'Everyday swaps and fixes around the house without waiting weeks for a big commercial contractor.',
    items: ['Faucets, showerheads & toilets', 'Light fixtures, dimmers & fans', 'Honest word if a trade is needed']
  },
  {
    id: 'door-trim-repairs',
    title: 'Door & Trim Repairs',
    icon: DoorOpen,
    summary: 'Sticking doors, loose hinges, deadbolts, baseboards, and weatherstripping fitted cleanly so everything closes right.',
    items: ['Door planing & hinge alignment', 'Handles, latches & smart locks', 'Baseboards, casing & caulk lines']
  },
  {
    id: 'general-maintenance',
    title: 'General Home Maintenance',
    icon: HomeIcon,
    summary: 'All the small nagging fixes on your weekend list—handled in one reliable visit with clean workmanship.',
    items: ['Tub & sink recaulking', 'Blinds, towel bars & hardware', 'Gate latches & small outdoor fixes']
  }
];

const Packages: React.FC<PackagesProps> = ({ onSelectService }) => {
  const handlePickService = (serviceId: string) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    const elem = document.getElementById('contact');
    if (elem) {
      const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 md:py-24 bg-blueprint border-t border-sky-100 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-[#60A5FA]/35 text-[#0284C7] text-xs font-bold mb-4 shadow-sm">
              How I Can Help
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#0F172A] tracking-tight mb-4">
              Everyday repairs &amp; odd jobs around the house.
            </h2>
            <p className="text-base md:text-lg text-[#1E293B] leading-relaxed">
              No job is too small to take seriously. Pick a service below or combine a few small fixes into a single visit—I&apos;ll give you a straightforward answer before I start.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-3 bg-white/90 border border-[#60A5FA]/35 rounded-2xl px-4 py-3 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]"></span>
            <span className="text-xs font-bold text-[#0F172A]">Click any service to jump to Contact Me</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="bg-white rounded-3xl border border-sky-100 p-7 shadow-sm card-soft flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#60A5FA] to-[#38BDF8]"></div>
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-400">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] mb-2.5">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#1E293B] leading-relaxed mb-5">
                    {svc.summary}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {svc.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePickService(svc.id)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:text-[#0F172A] transition-colors pt-4 border-t border-sky-50 cursor-pointer group"
                >
                  Ask me about this
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Friendly Odd-Jobs Banner */}
        <div className="mt-10 bg-white rounded-3xl border border-[#60A5FA]/40 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-40 h-40 rounded-full bg-[#E0F2FE]/70 pointer-events-none"></div>
          <div className="relative z-10">
            <h3 className="font-display text-xl font-bold text-[#0F172A] mb-1">
              Have a list of smaller odd jobs?
            </h3>
            <p className="text-sm md:text-base text-[#1E293B]">
              Most folks keep a running weekend list—send it over and I&apos;ll knock them all out in one tidy trip.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handlePickService('general-maintenance')}
            className="relative z-10 bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-6 py-3.5 rounded-xl text-sm font-bold transition-all shadow-sm shrink-0 cursor-pointer"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;
