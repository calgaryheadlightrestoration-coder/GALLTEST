import React from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
import AIAssistant from './AIAssistant';
import { ChatAction } from '../types';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/#quote-form');
    setTimeout(() => {
      const elem = document.getElementById('quote-form');
      if (elem) {
        const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 250);
  };

  const handleAction = (action: ChatAction) => {
    if (action.type === 'book' || action.type === 'open_form') {
      scrollToContact();
    } else if (action.type === 'scroll') {
      navigate('/#' + action.value);
      setTimeout(() => {
        const elem = document.getElementById(action.value);
        if (elem) {
          const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 96;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 250);
    } else if (action.type === 'view_about') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1E293B] overflow-x-hidden">
      <Navbar onQuoteClick={scrollToContact} />
      <AIAssistant onAction={handleAction} />

      <main className="pt-36 pb-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F8FB] border border-[#60A5FA]/40 text-[#0284C7] text-[10px] font-black uppercase tracking-[0.25em] mb-8">
              About Me
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black leading-tight md:leading-none uppercase mb-12 text-[#0F172A] pr-0 md:pr-4">
              <span className="block mb-2 md:mb-0 md:inline">ONE LOCAL</span><br className="hidden md:block" />
              <span className="text-gradient block md:inline">HANDYMAN.</span>
            </h1>

            <div className="grid md:grid-cols-2 gap-12 items-start mb-20">
              <div className="space-y-6 text-[#1E293B] text-base md:text-lg leading-relaxed font-medium">
                <p>
                  When you hire a big home-repair franchise, you never quite know who is walking through your front door—or how many markups are baked into the invoice.
                </p>
                <p>
                  I run a straightforward, one-man handyman service. When you call or text, you talk directly to me. I come out to take a look, give you a clear, honest price up front, and do all the work myself—no random subcontractors, no hand-offs.
                </p>
                <p>
                  Whether it&apos;s patching drywall, mounting a TV into studs, fixing a sticking door, or knocking out a full Saturday honey-do list, I show up on time, work clean, and take real pride in doing the job right the first time.
                </p>
              </div>

              {/* Clean Photo / Logo Placeholder Card */}
              <div className="relative rounded-[40px] overflow-hidden border border-[#60A5FA]/40 shadow-xl aspect-square bg-[#F4F8FB] flex flex-col items-center justify-center p-10 text-center">
                <div className="w-24 h-24 rounded-3xl bg-[#0F172A] border border-[#60A5FA]/40 flex items-center justify-center p-5 mb-5 shadow-md">
                  <svg className="w-full h-full" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path d="M12 30L32 14L52 30V50C52 51.6569 50.6569 53 49 53H15C13.3431 53 12 51.6569 12 50V30Z" stroke="#38BDF8" strokeWidth="4" strokeLinejoin="round" />
                    <path d="M25 39L39 25M34 25H39V30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0284C7] mb-2">Owner Photo / Logo</p>
                <p className="text-sm font-medium text-slate-500 max-w-xs">
                  [Placeholder: Drop in a friendly photo of you or your truck/logo here]
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
              {[
                { title: 'NO SUBCONTRACTORS', desc: 'You deal directly with me from the first call to the final cleanup.' },
                { title: 'ON TIME & CLEAN', desc: 'I respect your home—drop cloths down, neat work, and zero mess left behind.' },
                { title: 'HONEST PRICING', desc: 'Straightforward quotes up front with zero surprise add-ons at the end.' }
              ].map((item, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-[#F4F8FB] border border-[#60A5FA]/30 hover:border-[#38BDF8] transition-all group shadow-sm">
                  <h3 className="text-xl font-black uppercase tracking-tight mb-3 text-[#0F172A] group-hover:text-[#0284C7] transition-colors">{item.title}</h3>
                  <p className="text-sm text-[#1E293B] font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#F4F8FB] border-2 border-[#38BDF8] rounded-[40px] p-10 md:p-16 text-center shadow-xl relative overflow-hidden">
              <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 leading-tight text-[#0F172A]">Got a list of repairs around the house?</h2>
              <p className="text-[#1E293B] text-lg mb-10 font-medium max-w-2xl mx-auto">Send me a quick note or give me a call—I&apos;ll give you an honest quote and get it handled properly.</p>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-block bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-tight hover:scale-105 active:scale-95 transition-all shadow-lg cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-12 md:py-16 bg-[#FFFFFF] border-t border-sky-100 px-6 relative overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">© 2026 Local Handyman Services • Owner-Operated Prototype</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
