import React, { useState, useMemo } from 'react';

const categoryData = [
  { type: 'Quick Fix', hours: 1, rate: 95, materials: 20, label: 'Door latch, caulk, leak' },
  { type: 'Mount & Hang', hours: 2, rate: 95, materials: 25, label: 'TV, shelves, mirrors' },
  { type: 'Drywall & Trim', hours: 3, rate: 95, materials: 35, label: 'Patches, baseboards' },
  { type: 'Half-Day List', hours: 4, rate: 85, materials: 45, label: '4–6 small tasks at once' },
];

const RestoreVsReplace: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(categoryData[1]);

  const estimatedRange = useMemo(() => {
    const base = selectedCategory.hours * selectedCategory.rate;
    const high = base + selectedCategory.materials;
    return { base, high };
  }, [selectedCategory]);

  return (
    <section id="restore-vs-replace" className="py-16 md:py-24 bg-[#FFFFFF] relative overflow-hidden border-t border-sky-100">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 items-start">

          {/* Left Column: Why Hire One Dedicated Handyman */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-tight uppercase leading-tight md:leading-[1.1] pb-2 flex flex-col md:block text-[#0F172A]">
                <span className="text-gradient border-l-4 border-[#38BDF8] md:border-none pl-4 md:pl-0">ONE PRO</span>
                <span className="text-xl md:text-3xl text-slate-400 align-middle px-3 hidden md:inline">VS</span>
                <span className="text-xs text-slate-400 font-bold md:hidden my-2 tracking-widest pl-5">VS</span>
                <span className="text-[#0F172A] pl-4 md:pl-0">THE REST</span>
              </h2>
              <p className="text-[#1E293B] font-medium max-w-lg text-sm md:text-base">
                Big contractors ignore small lists, and weekend DIY turns into three trips to the hardware store. I keep things simple.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#F4F8FB] p-5 md:p-6 rounded-3xl border border-sky-100 flex flex-col gap-3 transition-all duration-300 hover:border-[#60A5FA]/50 group">
                <div className="flex justify-between items-center gap-4">
                  <div className="min-w-0">
                    <h4 className="font-black uppercase tracking-widest text-[9px] md:text-[10px] text-slate-500 mb-1">Large Contractors / Franchises</h4>
                    <p className="text-lg md:text-xl font-bold truncate text-[#0F172A]">High Minimums &amp; Sub-Outs</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg md:text-xl font-black text-slate-600 whitespace-nowrap">$350 - $900+</p>
                  </div>
                </div>
                <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-sky-100">
                  <div className="h-full bg-slate-300 w-full"></div>
                </div>
              </div>

              <div className="bg-[#F4F8FB] p-5 md:p-6 rounded-3xl border border-sky-100 flex flex-col gap-3 transition-all duration-300 hover:border-[#60A5FA]/50 group">
                <div className="flex justify-between items-center gap-4">
                  <div className="min-w-0">
                    <h4 className="font-black uppercase tracking-widest text-[9px] md:text-[10px] text-slate-500 mb-1">Weekend DIY</h4>
                    <p className="text-lg md:text-xl font-bold truncate text-[#0F172A]">Lost Saturday &amp; Extra Tools</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg md:text-xl font-black text-[#0284C7] whitespace-nowrap">Hours + Gear</p>
                  </div>
                </div>
                <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-sky-100">
                  <div className="h-full bg-[#60A5FA]/60 w-[55%]"></div>
                </div>
              </div>

              <div className="bg-white p-5 md:p-6 rounded-[28px] md:rounded-[32px] border-2 border-[#38BDF8] flex flex-col gap-3 shadow-[0_15px_40px_-10px_rgba(56,189,248,0.25)] relative overflow-hidden transition-all duration-300 hover:scale-[1.02]">
                <div className="absolute top-0 right-0 bg-[#38BDF8] text-[#0F172A] text-[8px] md:text-[9px] font-black px-3 md:px-5 py-1 md:py-1.5 rounded-bl-xl md:rounded-bl-2xl uppercase tracking-widest">
                  Direct &amp; Local
                </div>
                <div className="flex justify-between items-center gap-3 pt-2">
                  <div className="min-w-0">
                    <h4 className="font-black uppercase tracking-widest text-[8px] md:text-[9px] text-[#0284C7] mb-0.5">Owner-Operated</h4>
                    <p className="text-lg md:text-2xl font-black uppercase tracking-tighter truncate leading-none text-[#0F172A]">Solo Handyman</p>
                    <p className="text-[10px] md:text-xs text-[#1E293B] font-medium mt-1.5 leading-tight">When you call, you talk directly to me. Fair pricing and clean work.</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg md:text-2xl font-black text-[#0284C7] tracking-tighter leading-none whitespace-nowrap">From $85*</p>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#F4F8FB] rounded-full overflow-hidden">
                  <div className="h-full bg-[#38BDF8] w-[28%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: Interactive Job Scope Helper */}
          <div className="bg-[#F4F8FB] p-6 md:p-8 rounded-[32px] border border-[#60A5FA]/30 relative overflow-hidden shadow-lg h-full flex flex-col">
            <div className="relative z-10 w-full mb-auto">
              <h3 className="text-xl md:text-2xl font-black mb-6 uppercase tracking-tighter text-center text-[#0F172A]">
                QUICK ESTIMATE <span className="text-gradient">GUIDE</span>
              </h3>

              <div className="mb-6">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 ml-1">1. Pick Typical Job Size</label>
                <div className="grid grid-cols-2 gap-3">
                  {categoryData.map((cat) => (
                    <button
                      key={cat.type}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`p-4 rounded-2xl border transition-all duration-300 text-left ${selectedCategory.type === cat.type
                        ? 'bg-white border-[#38BDF8] shadow-md shadow-sky-400/15'
                        : 'bg-white/70 border-sky-100 hover:border-[#60A5FA]/50'
                        }`}
                    >
                      <p className="text-[11px] font-black uppercase tracking-wider text-[#0F172A] leading-none mb-1.5">{cat.type}</p>
                      <p className="text-[10px] font-medium text-slate-500 truncate leading-none">{cat.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 bg-white p-5 md:p-6 rounded-[24px] border border-sky-100 shadow-sm">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#0284C7]">
                    <span>Sample Placeholder Breakdown</span>
                    <span>Upfront Quote</span>
                  </div>
                  <div className="space-y-1.5 text-xs font-semibold text-[#1E293B]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Typical Time On Site</span>
                      <span>~{selectedCategory.hours} {selectedCategory.hours === 1 ? 'Hour' : 'Hours'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Labor Placeholder</span>
                      <span>${(selectedCategory.hours * selectedCategory.rate).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Hardware / Anchors Est.</span>
                      <span>~${selectedCategory.materials}</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-sky-100 flex justify-between items-baseline">
                    <span className="text-xs font-black uppercase tracking-widest text-[#0F172A]">Est. Range</span>
                    <span className="text-2xl font-black text-[#0284C7]">${estimatedRange.base} – ${estimatedRange.high}</span>
                  </div>
                </div>

                <a href="#quote-form" className="block w-full bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] text-center transition-all shadow-md shadow-sky-400/20 mt-2">
                  Get a Free Quote
                </a>
              </div>

              <p className="text-[10px] text-center text-slate-500 font-medium mt-5">
                *Placeholder figures for prototype review. Every job gets a clear quote before I start.
              </p>
            </div>
          </div>

          {/* Right Column: How I Work */}
          <div className="bg-[#F4F8FB] p-8 md:p-10 rounded-[32px] border border-[#60A5FA]/30 relative h-full flex flex-col shadow-lg">
            <h3 className="text-xl md:text-2xl font-black mb-8 uppercase tracking-tighter leading-tight text-center text-[#0F172A]">
              <span className="block">HOW I</span> <span className="text-gradient block">WORK</span>
            </h3>

            <div className="space-y-8 flex-grow flex flex-col justify-center">
              <div className="flex gap-4 items-start">
                <span className="w-10 h-10 rounded-xl bg-[#38BDF8]/20 text-[#0284C7] flex items-center justify-center text-xl shrink-0">🕒</span>
                <div>
                  <h4 className="text-sm font-black uppercase mb-1.5 tracking-wide text-[#0F172A]">On Time &amp; Straightforward</h4>
                  <p className="text-[#1E293B] text-sm leading-relaxed">
                    I text when I&apos;m on my way, show up when I promise, and give you a plain-English quote with zero hidden add-ons.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="w-10 h-10 rounded-xl bg-[#38BDF8]/20 text-[#0284C7] flex items-center justify-center text-xl shrink-0">🧹</span>
                <div>
                  <h4 className="text-sm font-black uppercase mb-1.5 tracking-wide text-[#0F172A]">Clean Workmanship</h4>
                  <p className="text-[#1E293B] text-sm leading-relaxed">
                    I treat your home like my own—drop cloths down, neat finishes, solid fasteners, and a clean sweep before I head out.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-sky-200/70 text-center">
              <p className="text-[10px] text-[#0284C7] font-black uppercase tracking-[0.25em]">100% Owner-Operated • Zero Subcontractors</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RestoreVsReplace;
