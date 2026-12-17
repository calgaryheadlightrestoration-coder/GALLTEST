import React from 'react';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Phone, Image as ImageIcon, ArrowRight } from 'lucide-react';
import AIAssistant from './AIAssistant';
import { ChatAction } from '../types';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/#quote-form');
    setTimeout(() => {
      const elem = document.getElementById('quote-form');
      if (elem) {
        const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 84;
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
          const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 84;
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

      <main className="pt-28 md:pt-36 pb-20">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0284C7] text-xs font-bold mb-4">
              About Me
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0F172A] tracking-tight leading-[1.08] mb-5">
              One local tradesperson you can trust in your home.
            </h1>
            <p className="text-base md:text-lg text-[#1E293B] leading-relaxed">
              No corporate call centers, no subbed-out crews, and no guessing who is ringing your doorbell.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-10 items-start mb-16">
            <div className="md:col-span-7 space-y-5 text-base text-[#1E293B] leading-relaxed">
              <p>
                Most homeowners have a handful of small repairs that keep getting pushed to &ldquo;next weekend&rdquo;—a sticking bedroom door, a couple of drywall holes, a new faucet sitting in its box, or a TV that still needs to go up on the wall.
              </p>
              <p>
                I started this one-man handyman service to make getting those jobs done simple and stress-free. When you call or message, you&apos;re talking straight to me. I come out when I say I will, talk through what needs doing, give you an honest price up front, and complete every repair myself.
              </p>
              <p>
                I take real pride in neat workmanship—protecting your floors, using the right anchors and hardware, and cleaning up before I pack up my tools. Doing the job right the first time is how I earn repeat calls from neighbors across town.
              </p>

              <div className="pt-4 space-y-3">
                {[
                  'Direct communication from estimate to final walkthrough',
                  'Respectful of your home, pets, floors, and schedule',
                  'Honest, straightforward pricing before work starts'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0" />
                    <span className="text-sm md:text-base font-semibold text-[#0F172A]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 bg-[#F4F8FB] rounded-3xl border border-[#60A5FA]/35 p-6 shadow-sm">
              <div className="aspect-square rounded-2xl bg-white border border-dashed border-[#60A5FA]/50 flex flex-col items-center justify-center p-6 text-center mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center mb-3">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <p className="font-display text-sm font-bold text-[#0F172A]">Your Photo / Logo Here</p>
                <p className="text-xs text-slate-500 mt-1">[Client Portrait or Van Placeholder]</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-sky-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Direct Phone (Placeholder)</p>
                  <p className="font-display text-base font-bold text-[#0F172A]">(555) 012-3456</p>
                </div>
                <a
                  href="tel:5550123456"
                  aria-label="Call (555) 012-3456"
                  className="w-10 h-10 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center hover:bg-[#38BDF8] hover:text-[#0F172A] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-[#F4F8FB] border border-[#60A5FA]/40 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A] mb-2">
                Ready to cross a few repairs off your list?
              </h2>
              <p className="text-sm md:text-base text-[#1E293B] max-w-xl">
                Send over what you need done and I&apos;ll reply with an honest quote and a time I can swing by.
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToContact}
              className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-7 py-4 rounded-2xl font-bold text-sm md:text-base transition-all shadow-sm inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <footer className="py-10 bg-[#FFFFFF] border-t border-sky-100">
        <div className="max-w-5xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p className="font-semibold text-[#0F172A]">Neighborhood Handyman • [Business Name Placeholder]</p>
          <p className="text-xs text-slate-500">© 2026 Owner-Operated Prototype</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
