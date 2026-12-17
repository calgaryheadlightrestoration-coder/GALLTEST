import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Wrench } from 'lucide-react';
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
      text: "Hi there! Have a quick question?\n\nAsk me about **drywall patching, TV mounting, furniture assembly, door repairs**, or how to request a free quote.",
      actions: [
        { label: "See Services", type: "scroll", value: "services" },
        { label: "Get a Free Quote", type: "open_form", value: "quote" }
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
        return <strong key={index} className="font-bold text-[#0F172A]">{part.slice(2, -2)}</strong>;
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
        text: cleanText || 'Sorry, I had trouble answering that. Feel free to call or text (555) 012-3456.',
        actions: actions.length > 0 ? actions : undefined
      }]);
    } catch {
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

  return (
    <div className={`fixed bottom-20 md:bottom-6 right-0 z-[150] pointer-events-none px-4 md:px-0 transition-all duration-300 ${isHidden ? 'opacity-0 translate-y-12 pointer-events-none' : 'opacity-100'}`}>
      <div
        className={`relative mx-auto md:mr-6 w-full sm:w-[380px] h-[60vh] md:h-[540px] pointer-events-auto origin-bottom-right transition-all duration-300 ${isOpen
          ? 'opacity-100 scale-100 translate-y-0 visible'
          : 'opacity-0 scale-90 translate-y-8 pointer-events-none invisible'
          }`}
      >
        <div className="bg-white border border-sky-200 w-full h-full rounded-3xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-[#E0F2FE] border-b border-sky-200 px-5 py-4 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#38BDF8] rounded-xl flex items-center justify-center text-[#0F172A]">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-display font-bold text-[#0F172A] text-sm">Quick Help</span>
                <span className="text-[11px] text-[#0284C7] font-semibold">Owner-Operated Handyman</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-[#0F172A] transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-5 space-y-4 bg-[#FFFFFF]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[88%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === 'user'
                  ? 'bg-[#38BDF8] text-[#0F172A] rounded-tr-sm font-medium'
                  : 'bg-[#F4F8FB] text-[#1E293B] border border-sky-100 rounded-tl-sm'
                  }`}>
                  {msg.role === 'user' ? msg.text : renderFormattedText(msg.text)}
                </div>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    {msg.actions.map((action, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => { setIsOpen(false); onAction(action); }}
                        className="bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0F172A] border border-[#60A5FA]/40 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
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
                <div className="bg-[#F4F8FB] px-4 py-3 rounded-2xl border border-sky-100 text-xs text-slate-500">
                  Typing...
                </div>
              </div>
            )}
          </div>

          <div className="p-3.5 border-t border-sky-100 bg-[#F4F8FB]">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask a question..."
                className="flex-grow bg-white border border-sky-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8] text-[#0F172A] placeholder-slate-400"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={isLoading}
                aria-label="Send message"
                className="bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] p-2.5 rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Ask a Quick Question"
        className={`absolute bottom-0 right-4 md:right-6 pointer-events-auto bg-[#38BDF8] hover:bg-[#60A5FA] text-[#0F172A] px-4 py-3.5 rounded-2xl shadow-lg shadow-sky-400/25 flex items-center gap-2 font-bold text-sm transition-all duration-300 border border-[#60A5FA]/40 cursor-pointer ${isOpen
          ? 'opacity-0 scale-75 pointer-events-none'
          : 'opacity-100 scale-100'
          }`}
      >
        <MessageSquare className="w-5 h-5" />
        <span className="hidden sm:inline">Quick Question?</span>
      </button>
    </div>
  );
};

export default AIAssistant;
