import React, { useState, useRef, useEffect } from 'react';
import { startChat, MockChatSession } from '../services/geminiService';
import { ChatAction } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
  actions?: ChatAction[];
}

interface AIAssistantProps {
  onAction: (action: ChatAction) => void;
  isHidden?: boolean;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onAction, isHidden }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Hi! I'm the quick quote helper.\n\nAsk me about **drywall patching, TV mounting, furniture assembly, door repairs**, or how to book a visit!",
      actions: [
        { label: "View Services", type: "scroll", value: "services" },
        { label: "Get Free Quote", type: "open_form", value: "quote" }
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      chatRef.current = startChat();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-black text-[#0F172A]">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const parseResponse = (rawText: string): { cleanText: string; actions: ChatAction[] } => {
    const actionRegex = /\[ACTIONS:\s*([\s\S]*?)\]\s*$/;
    const match = rawText.match(actionRegex);
    let actions: ChatAction[] = [];
    let cleanText = rawText;

    if (match) {
      try {
        let jsonStr = match[1].trim();
        jsonStr = jsonStr.replace(/^```json\s*/g, '').replace(/```$/g, '').trim();
        actions = JSON.parse(jsonStr);
        cleanText = rawText.replace(actionRegex, '').trim();
      } catch (e) {
        console.error("AI Action Parse Error:", e);
        cleanText = rawText.replace(/\[ACTIONS:[\s\S]*?\]/g, '').trim();
      }
    }

    return { cleanText, actions };
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      if (!chatRef.current) chatRef.current = startChat();
      const result = await chatRef.current.sendMessage(userMsg);
      const outputText = result.response.text();

      const { cleanText, actions } = parseResponse(outputText || '');

      setMessages(prev => [...prev, {
        role: 'model',
        text: cleanText || 'Sorry, I had trouble answering that. Please call or text (555) 012-3456.',
        actions: actions.length > 0 ? actions : undefined
      }]);
    } catch (error) {
      console.warn("Gemini API error, falling back to local handler:", error);
      try {
        const mockSession = new MockChatSession();
        const result = await mockSession.sendMessage(userMsg);
        const outputText = result.response.text();
        const { cleanText, actions } = parseResponse(outputText || '');
        setMessages(prev => [...prev, {
          role: 'model',
          text: cleanText,
          actions: actions.length > 0 ? actions : undefined
        }]);
      } catch {
        setMessages(prev => [...prev, { role: 'model', text: 'Sorry, please call or text directly at (555) 012-3456.' }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <div className={`fixed bottom-24 md:bottom-6 right-0 z-[150] font-sans pointer-events-none px-4 md:px-0 transition-all duration-500 ${isHidden ? 'opacity-0 translate-y-20 pointer-events-none' : 'opacity-100'}`}>
      <div
        className={`relative mx-auto md:mr-6 w-full sm:w-[400px] md:w-[440px] h-[65vh] md:h-[620px] pointer-events-auto origin-bottom md:origin-bottom-right transition-all duration-500 ${isOpen
          ? 'opacity-100 scale-100 translate-y-0 visible'
          : 'opacity-0 scale-75 translate-y-12 pointer-events-none invisible'
          }`}
      >
        <div className="bg-white border border-[#60A5FA]/40 w-full h-full rounded-[28px] md:rounded-[36px] shadow-[0_25px_70px_-15px_rgba(15,23,42,0.2)] flex flex-col overflow-hidden relative">
          <div className="bg-gradient-to-br from-[#38BDF8] to-[#60A5FA] p-5 md:p-6 flex justify-between items-center shrink-0 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-[#0F172A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <span className="block font-black text-[#0F172A] text-xs md:text-sm uppercase tracking-[0.15em]">Quick Quote Helper</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse"></div>
                  <span className="text-[9px] md:text-[10px] text-[#0F172A]/80 uppercase tracking-widest font-bold leading-none">Owner-Operated Handyman</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="relative z-50 w-9 h-9 bg-white/60 hover:bg-white rounded-full flex items-center justify-center text-[#0F172A] transition-all active:scale-90 pointer-events-auto"
              aria-label="Close Chat"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-5 md:p-6 space-y-5 scrollbar-hide bg-[#FFFFFF]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[90%] p-4 md:p-5 rounded-[20px] text-[13px] md:text-[14px] leading-relaxed shadow-sm whitespace-pre-wrap ${msg.role === 'user'
                  ? 'bg-[#38BDF8] text-[#0F172A] rounded-tr-none font-semibold'
                  : 'bg-[#F4F8FB] text-[#1E293B] border border-sky-100 rounded-tl-none'
                  }`}>
                  {msg.role === 'user' ? msg.text : renderFormattedText(msg.text)}
                </div>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3 px-1">
                    {msg.actions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => onAction(action)}
                        className="bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0F172A] border border-[#60A5FA]/40 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all active:scale-95"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#F4F8FB] px-5 py-3.5 rounded-[18px] border border-sky-100">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-bounce [animation-delay:-0.5s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 md:p-5 border-t border-sky-100 bg-[#F4F8FB]">
            <div className="relative flex items-center gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about a repair..."
                className="flex-grow bg-white border border-[#60A5FA]/35 rounded-xl px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#38BDF8] text-[#0F172A] placeholder-slate-400 transition-all font-medium"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={isLoading}
                aria-label="Send message"
                className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] p-3.5 rounded-xl transition-all shadow-sm active:scale-95 shrink-0"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9-7-9-7V19z" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Quote Helper"
        className={`absolute bottom-0 right-4 md:right-6 pointer-events-auto bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] w-14 h-14 md:w-16 md:h-16 rounded-2xl shadow-xl shadow-sky-400/30 flex items-center justify-center transition-all duration-500 border border-[#60A5FA]/40 ${isOpen
          ? 'opacity-0 scale-50 rotate-90 pointer-events-none'
          : 'opacity-100 scale-100 rotate-0 active:scale-90'
          }`}
      >
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>
    </div>
  );
};

export default AIAssistant;
