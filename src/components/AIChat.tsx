import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  User, 
  History, 
  Trash2, 
  Brain,
  Download,
  Copy,
  Check,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
// @ts-ignore
import { toPng } from 'html-to-image';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: number;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: number;
}

interface AIChatProps {
  result: any;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  language: 'en' | 'yo' | 'ha' | 'ig';
  t: any;
}

const SCD_KNOWLEDGE_BASE = {
  AA: "AA is the normal genotype. You have no sickle cell genes. If your partner is AA, all children will be AA. If AS, children have 50% chance of AA and 50% chance of AS.",
  AS: "AS means you are a carrier of the sickle cell trait. You are healthy but can pass the 'S' gene. If your partner is AS, there is a 25% chance of a child with SS (Sickle Cell Disease).",
  AC: "AC is a carrier trait, similar to AS but with the 'C' variant. If your partner is AS or AC, there is a risk of SC disease or CC.",
  SS: "SS is Sickle Cell Disease. Individuals with SS often experience 'crises' due to sickle-shaped cells blocking blood flow.",
  SC: "SC is a form of sickle cell disease, usually less severe than SS but still requires medical management.",
  CC: "CC is a rare hemoglobin variant that can cause mild anemia.",
};

const getSimulatedResponse = (input: string, result: any, language: string) => {
  const query = input.toLowerCase();
  
  if (query.includes('genotype') || query.includes('what is')) {
    if (query.includes('aa')) return SCD_KNOWLEDGE_BASE.AA;
    if (query.includes('as')) return SCD_KNOWLEDGE_BASE.AS;
    if (query.includes('ss')) return SCD_KNOWLEDGE_BASE.SS;
  }

  if (query.includes('risk') || query.includes('chance')) {
    if (result) return `Based on your result, the risk level is ${result.riskLevel}. ${result.explanation}`;
    return "Please check compatibility first to see specific risks, or ask me about specific genotypes like 'What is AS?'";
  }

  if (query.includes('marriage') || query.includes('marry')) {
    if (result) return result.advice;
    return "Compatibility for marriage depends on both partners' genotypes. AA can marry anyone. AS should avoid AS, AC, or SS partners.";
  }

  return "I am your SCD Tutor. You can ask me about genotypes (AA, AS, SS), marriage compatibility, or the risk percentages in your current result.";
};

export const AIChat: React.FC<AIChatProps> = ({ result, isOpen, setIsOpen, language, t }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [view, setView] = useState<'chat' | 'history'>('chat');
  const [copied, setCopied] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('genomatch_chats_v4');
    if (saved) {
      try {
        setSessions(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load chats');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('genomatch_chats_v4', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [sessions, isTyping, view, isOpen]);

  const currentSession = sessions.find(s => s.id === currentSessionId) || null;

  const startNewSession = () => {
    const newId = Date.now().toString();
    const newSession: ChatSession = {
      id: newId,
      title: 'New Conversation',
      messages: [],
      lastUpdated: Date.now()
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newId);
    setView('chat');
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    let activeId = currentSessionId;
    let currentSessions = [...sessions];

    if (!activeId) {
      activeId = Date.now().toString();
      const newSession: ChatSession = {
        id: activeId,
        title: text.slice(0, 30) + (text.length > 30 ? '...' : ''),
        messages: [],
        lastUpdated: Date.now()
      };
      currentSessions = [newSession, ...currentSessions];
      setSessions(currentSessions);
      setCurrentSessionId(activeId);
    }

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, timestamp: Date.now() };
    const updatedSessions = currentSessions.map(s => {
      if (s.id === activeId) {
        return {
          ...s,
          messages: [...s.messages, userMsg],
          lastUpdated: Date.now(),
          title: s.messages.length === 0 ? text.slice(0, 30) + (text.length > 30 ? '...' : '') : s.title
        };
      }
      return s;
    });

    setSessions(updatedSessions);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = getSimulatedResponse(text, result, language);
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', text: aiResponse, timestamp: Date.now() };
      
      setSessions(prev => prev.map(s => {
        if (s.id === activeId) {
          return { ...s, messages: [...s.messages, aiMsg], lastUpdated: Date.now() };
        }
        return s;
      }));
      setIsTyping(false);
    }, 800);
  };

  const handleCopy = () => {
    if (!currentSession) return;
    const text = currentSession.messages.map(m => `${m.role === 'ai' ? 'AI' : 'You'}: ${m.text}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!chatContainerRef.current) return;
    try {
      const dataUrl = await toPng(chatContainerRef.current, { backgroundColor: '#ffffff', quality: 0.95 });
      const link = document.createElement('a');
      link.download = `GenoMatch-Chat-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Download failed', err);
    }
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) setCurrentSessionId(null);
  };

  const onClose = () => setIsOpen(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end justify-center sm:items-center sm:p-4"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col h-[85vh] sm:h-[600px] overflow-hidden">
            {/* Header */}
            <div className="p-4 bg-primary text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                {view === 'history' ? (
                  <button onClick={() => setView('chat')} className="p-1 hover:bg-white/20 rounded-lg">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                ) : (
                  <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                    <Brain className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-sm leading-tight">GenoMatch Tutor</h3>
                  <p className="text-[10px] opacity-80">{view === 'history' ? t.history : 'AI Assistant'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {view === 'chat' && (
                  <button onClick={() => setView('history')} className="p-2 hover:bg-white/20 rounded-lg">
                    <History className="w-5 h-5" />
                  </button>
                )}
                <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden flex flex-col bg-slate-50 dark:bg-slate-950/40">
              {view === 'chat' ? (
                <>
                  <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                    {!currentSession || currentSession.messages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center p-8 text-slate-400">
                        <Brain className="w-12 h-12 opacity-10 mb-4" />
                        <p className="text-sm font-medium">{t.startChat}?</p>
                        <button onClick={startNewSession} className="mt-4 px-6 py-2 bg-primary text-white rounded-full text-sm font-bold shadow-lg shadow-primary/20">
                          {t.startChat}
                        </button>
                      </div>
                    ) : (
                      currentSession.messages.map(m => (
                        <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] p-3 rounded-2xl ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm rounded-tl-none border border-slate-100 dark:border-slate-700'}`}>
                            <p className="text-sm whitespace-pre-wrap leading-relaxed">{m.text}</p>
                            <span className="text-[9px] mt-1 block opacity-40 text-right">{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                      ))
                    )}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce delay-150" />
                          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce delay-300" />
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {currentSession && currentSession.messages.length > 0 && (
                    <div className="px-4 py-2 flex gap-2 border-t border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
                      <button onClick={handleCopy} className="text-[10px] flex items-center gap-1 text-slate-500 hover:text-primary transition-colors">
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied' : 'Copy Text'}
                      </button>
                      <button onClick={handleDownload} className="text-[10px] flex items-center gap-1 text-slate-500 hover:text-primary transition-colors">
                        <Download className="w-3 h-3" />
                        Save Image
                      </button>
                    </div>
                  )}

                  <div className="p-3 bg-white dark:bg-slate-900 border-t dark:border-slate-800">
                    <form 
                      onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                      className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700"
                    >
                      <input 
                        value={input} onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your question..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm p-2 text-slate-900 dark:text-white"
                      />
                      <button 
                        disabled={!input.trim() || isTyping}
                        className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:grayscale transition-all active:scale-90"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 overflow-y-auto p-4">
                  {sessions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 opacity-40">
                      <History className="w-12 h-12 mb-2" />
                      <p className="text-sm">No history yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {sessions.map(session => (
                        <div 
                          key={session.id}
                          onClick={() => { setCurrentSessionId(session.id); setView('chat'); }}
                          className={`p-4 rounded-2xl border cursor-pointer transition-all ${currentSessionId === session.id ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-primary/20'}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-bold text-sm truncate pr-4">{session.title}</h4>
                            <button onClick={(e) => deleteSession(session.id, e)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span>{session.messages.length} messages</span>
                            <span>{new Date(session.lastUpdated).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
