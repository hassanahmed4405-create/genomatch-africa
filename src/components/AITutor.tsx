import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Brain, 
  History, 
  Copy, 
  Image as ImageIcon,
  ArrowLeft,
  Trash2,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
// @ts-ignore
import { toPng } from 'html-to-image';

// --- Types ---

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

interface AITutorProps {
  currentResult: {
    riskLevel: string;
    scdPercentage: number;
    advice: string;
  } | null;
}

// --- Constants ---

const SUGGESTED_QUESTIONS = [
  "What does my AS + AS result mean?",
  "How can we prevent sickle cell in our children?",
  "What are the symptoms of SCD?",
  "Can someone with AS marry someone with AA?",
  "Tell me about treatments available in Nigeria"
];

const DISCLAIMER = `\n\n*This is educational information only. Please consult a doctor or genetic counselor for personal medical advice.*`;

// --- Logic ---

const getSimulatedResponse = (input: string, currentResult: any): string => {
  const query = input.toLowerCase();
  let response = "";

  if (query.includes("as + as") || query.includes("as and as") || query.includes("as + ss")) {
    response = "When both parents are carriers (AS), there is a 25% chance of each child having Sickle Cell Disease (SS). If one is AS and the other is SS, the risk increases to 50% for SS and 50% for AS. This is why testing and counseling are so important for Nigerian families.";
  } else if (query.includes("prevent") || query.includes("avoid")) {
    response = `The most effective way to prevent SCD is for couples to know their genotypes before marriage. 

Key steps:
- Get tested at a certified lab
- Consult a genetic counselor early
- Discuss prenatal testing if already expecting
- Raise awareness in your community`;
  } else if (query.includes("symptoms") || query.includes("signs") || query.includes("crisis")) {
    response = `SCD symptoms can vary but often include:
- Episodes of severe pain (crises)
- Frequent infections (especially in children)
- Fatigue and anemia
- Jaundice (yellowing of eyes)
- Swelling in hands and feet

Early management helps children live full, healthy lives.`;
  } else if (query.includes("as marry aa") || query.includes("as + aa") || query.includes("can as marry aa")) {
    response = "Yes, a person with the AS trait can safely marry someone with the AA genotype. None of their children will have the disease (SS). There is a 50% chance each child will be AA and a 50% chance they will be AS (trait).";
  } else if (query.includes("treatment") || query.includes("nigeria") || query.includes("care")) {
    response = `In Nigeria, management is improving rapidly. Common treatments include:
- Daily folic acid and hydration
- Hydroxyurea to reduce crises
- Vaccines to prevent infections
- Bone marrow transplants (now available in some advanced centers)

Many hospitals across Lagos, Abuja, and other states have dedicated SCD clinics.`;
  } else if (query.includes("as mean") || query.includes("what is as")) {
    response = "AS means you carry the sickle cell trait. You are generally healthy and do not have the disease, but you can pass the 'S' gene to your children. Knowing this helps you make informed choices for your future family.";
  } else if (query.includes("genotype") || query.includes("result") || query.includes("my result")) {
    if (currentResult) {
      response = `Based on your result of ${currentResult.riskLevel} (${currentResult.scdPercentage}% risk), the priority is ${currentResult.advice.toLowerCase()}. Would you like to know more about what these genotypes mean for your future children?`;
    } else {
      response = "I can help explain any genotype combination! Please select your genotypes in the checker or ask me about specific ones like AA, AS, or SS.";
    }
  } else {
    response = "I'm here to help you understand Sickle Cell Disease and genetics in our African context. I can answer questions about inheritance, management, crises, and how to support loved ones. What would you like to explore?";
  }

  return response + DISCLAIMER;
};

// --- Component ---

export const AITutor: React.FC<AITutorProps> = ({ currentResult }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<'chat' | 'history'>('chat');
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('genomatch_chats_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSessions(parsed);
        if (parsed.length > 0) setCurrentSessionId(parsed[0].id);
      } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('genomatch_chats_v2', JSON.stringify(sessions));
    }
  }, [sessions]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [sessions, isTyping, view]);

  const currentSession = sessions.find(s => s.id === currentSessionId) || null;

  const startNewSession = () => {
    const newId = Date.now().toString();
    const newSession: ChatSession = {
      id: newId,
      title: `Session ${new Date().toLocaleDateString()}`,
      messages: [
        { id: '1', role: 'ai', text: "Hello! I'm your GenoMatch AI Tutor. I'm here to support you with friendly, accurate information about Sickle Cell Disease and your genetics. How can I help you today?", timestamp: Date.now() }
      ],
      lastUpdated: Date.now()
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newId);
    setView('chat');
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    let activeSession = currentSession;
    if (!activeSession) {
      const newId = Date.now().toString();
      activeSession = {
        id: newId,
        title: text.slice(0, 30) + (text.length > 30 ? '...' : ''),
        messages: [],
        lastUpdated: Date.now()
      };
      setSessions([activeSession, ...sessions]);
      setCurrentSessionId(newId);
    }

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, timestamp: Date.now() };
    const withUser = { ...activeSession, messages: [...activeSession.messages, userMsg], lastUpdated: Date.now() };
    setSessions(prev => prev.map(s => s.id === withUser.id ? withUser : s));
    
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = getSimulatedResponse(text, currentResult);
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', text: aiResponse, timestamp: Date.now() };
      const final = { ...withUser, messages: [...withUser.messages, aiMsg], lastUpdated: Date.now() };
      setSessions(prev => prev.map(s => s.id === final.id ? final : s));
      setIsTyping(false);
    }, 1000);
  };

  const handleCopy = () => {
    if (!currentSession) return;
    const text = currentSession.messages.map(m => `${m.role === 'ai' ? 'AI' : 'You'}: ${m.text}`).join('\n\n');
    navigator.clipboard.writeText(text);
    toast.success('Conversation copied');
  };

  const handleShareImage = async () => {
    if (!chatContainerRef.current) return;
    try {
      const dataUrl = await toPng(chatContainerRef.current, { backgroundColor: '#ffffff', quality: 0.95 });
      const link = document.createElement('a');
      link.download = `GenoMatch-Tutor-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      toast.success('Chat summary saved as image');
    } catch (err) { toast.error('Failed to create image'); }
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) setCurrentSessionId(null);
    toast.success('Session deleted');
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
      >
        <Brain className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end justify-center sm:items-center sm:p-4"
          >
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col h-[85vh] sm:h-[600px] overflow-hidden">
              <div className="p-4 bg-primary text-white flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  {view === 'history' && <button onClick={() => setView('chat')} className="p-1 hover:bg-white/10 rounded-full"><ArrowLeft className="w-5 h-5" /></button>}
                  <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center"><Brain className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-bold text-sm">Ask AI Tutor</h3>
                    <p className="text-[10px] opacity-80">SCD Specialist</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setView(v => v === 'history' ? 'chat' : 'history')} className="p-2 hover:bg-white/10 rounded-lg"><History className="w-5 h-5" /></button>
                  <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg"><X className="w-5 h-5" /></button>
                </div>
              </div>

              <div className="flex-1 overflow-hidden flex flex-col bg-slate-50 dark:bg-slate-950/40">
                {view === 'chat' ? (
                  <>
                    <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                      {!currentSession ? (
                        <div className="flex flex-col items-center justify-center h-full text-center p-8 text-slate-400">
                          <Brain className="w-12 h-12 opacity-10 mb-4" />
                          <p className="text-sm font-medium">Hello! Ready to learn about SCD?</p>
                          <button onClick={startNewSession} className="mt-4 px-6 py-2 bg-primary text-white rounded-full text-sm font-bold">Start Chat</button>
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
                      {isTyping && <div className="flex justify-start"><div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1"><span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" /><span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce delay-150" /><span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce delay-300" /></div></div>}
                      <div ref={chatEndRef} />
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-900 border-t dark:border-slate-800">
                      {currentSession && currentSession.messages.length < 3 && (
                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
                          {SUGGESTED_QUESTIONS.map((q, i) => <button key={i} onClick={() => handleSend(q)} className="whitespace-nowrap px-3 py-1.5 bg-primary/5 border border-primary/10 rounded-full text-[10px] font-bold text-primary">{q}</button>)}
                        </div>
                      )}
                      <div className="flex items-center gap-2 mb-3 px-1">
                        <button onClick={handleCopy} disabled={!currentSession} className="p-1.5 text-slate-400 hover:text-primary transition-colors disabled:opacity-20"><Copy className="w-4 h-4" /></button>
                        <button onClick={handleShareImage} disabled={!currentSession} className="p-1.5 text-slate-400 hover:text-primary transition-colors disabled:opacity-20"><ImageIcon className="w-4 h-4" /></button>
                        <div className="flex-1" />
                        <button onClick={startNewSession} className="text-[10px] font-bold text-primary flex items-center gap-1"><Plus className="w-3 h-3" /> New Session</button>
                      </div>
                      <div className="flex gap-2">
                        <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend(input)} placeholder="Ask anything about SCD..." className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                        <button onClick={() => handleSend(input)} disabled={!input.trim() || isTyping} className="bg-primary text-white p-3 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all"><Send className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Chat History</h4>
                    {sessions.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-48 text-slate-300"><History className="w-12 h-12 opacity-10 mb-2" /><p className="text-sm">No history yet</p></div>
                    ) : (
                      sessions.map(s => (
                        <div key={s.id} onClick={() => { setCurrentSessionId(s.id); setView('chat'); }} className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${currentSessionId === s.id ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/10' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'}`}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400"><MessageCircle className="w-5 h-5" /></div>
                            <div>
                              <p className="text-sm font-bold text-slate-700 dark:text-slate-200 truncate max-w-[180px]">{s.title}</p>
                              <p className="text-[10px] text-slate-400">{new Date(s.lastUpdated).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <button onClick={e => deleteSession(s.id, e)} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
