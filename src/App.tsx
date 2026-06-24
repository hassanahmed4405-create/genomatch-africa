import React, { useState, useRef, useEffect } from 'react';
import { 
  Heart, 
  Info, 
  MessageCircle, 
  Share2, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowRight,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Plus,
  X,
  Globe,
  Bot,
  Brain,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';
// @ts-ignore
import { toPng } from 'html-to-image';
import { AIChat } from './components/AIChat';

// --- Types & Constants ---

type Language = 'en' | 'yo' | 'ha' | 'ig';

type Genotype = 'AA' | 'AS' | 'AC' | 'SS' | 'SC' | 'CC';

interface Result {
  riskLevel: 'Safe' | 'Caution' | 'High Risk';
  scdPercentage: number;
  explanation: string;
  advice: string;
  possibilities: { genotype: string; chance: number }[];
}

const genotypes: Genotype[] = ['AA', 'AS', 'AC', 'SS', 'SC', 'CC'];

const genotypeColors: Record<string, string> = {
  AA: 'bg-green-100 text-green-800 border-green-200',
  AS: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  AC: 'bg-orange-100 text-orange-800 border-orange-200',
  SS: 'bg-red-100 text-red-800 border-red-200',
  SC: 'bg-red-100 text-red-800 border-red-200',
  CC: 'bg-orange-100 text-orange-800 border-orange-200',
};

const translations: Record<Language, any> = {
  en: {
    title: "GenoMatch Africa",
    subtitle: "Check Compatibility",
    desc: "Select genotypes to see the risk level of having children with Sickle Cell Disease.",
    check: "Check Compatibility",
    results: "Results",
    risk: "SCD Risk",
    advice: "Practical Advice",
    learn: "Learn More",
    history: "Chat History",
    startChat: "Start Chat",
    askAI: "Ask AI Tutor",
    disclaimer: "Medical Disclaimer",
    yourGenotype: "Your Genotype",
    partnerGenotype: "Partner's Genotype",
    explanation: "Explanation",
    possibilities: "Possible Child Genotypes",
    medicalWarning: "This is an educational tool only. It is not a substitute for professional medical advice, diagnosis, or treatment.",
    copy: "2024 GenoMatch Africa. Supporting SCD awareness in Nigeria."
  },
  yo: {
    title: "GenoMatch Africa",
    subtitle: "Ṣayẹwo Ibamu",
    desc: "Yan awọn iru ẹjẹ rẹ lati wo ipele ewu ti nini awọn ọmọde ti o ni Arun Sẹẹli (SCD).",
    check: "Ṣayẹwo Ibamu",
    results: "Awọn abajade",
    risk: "Ewu SCD",
    advice: "Imọran to wulo",
    learn: "Kọ ẹkọ diẹ sii",
    history: "Itan Ifọrọwerọ",
    startChat: "Bẹrẹ Ifọrọwerọ",
    askAI: "Beere lọwọ Olukọni AI",
    disclaimer: "Ikọsilẹ Iṣoogun",
    yourGenotype: "Iru Ẹjẹ Rẹ",
    partnerGenotype: "Iru Ẹjẹ Alabaṣepọ rẹ",
    explanation: "Alaye",
    possibilities: "Iru Ẹjẹ Ọmọ Ti O Le Ni",
    medicalWarning: "Eyi jẹ irinṣẹ eto-ẹkọ nikan. Kii ṣe aropo fun imọran iṣoogun ọjọgbọn, ayẹwo, tabi itọju.",
    copy: "2024 GenoMatch Africa. Atilẹyin fun imọ SCD ni Nigeria."
  },
  ha: {
    title: "GenoMatch Africa",
    subtitle: "Duba Dacewa",
    desc: "Zaɓi nau'ikan jini don ganin matakin haɗarin samun yara masu cutar Sickle Cell (SCD).",
    check: "Duba Dacewa",
    results: "Sakamako",
    risk: "Hatsarin SCD",
    advice: "Hanyoyin Nasiha",
    learn: "Koyi Karin Bayani",
    history: "Tarihin Hira",
    startChat: "Fara Hira",
    askAI: "Tambayi Malamin AI",
    disclaimer: "Bayanin Lafiya",
    yourGenotype: "Nau'in Jinin Ka",
    partnerGenotype: "Nau'in Jinin Abokin Zaman Ka",
    explanation: "Bayani",
    possibilities: "Nau'ikan Jinin Yara Da Za A Iya Samu",
    medicalWarning: "Wannan kayan aikin ilimi ne kawai. Ba madadin shawarar likita ba ne, ganewar asali, ko magani.",
    copy: "2024 GenoMatch Africa. Tallafawa wayar da kan SCD a Najeriya."
  },
  ig: {
    title: "GenoMatch Africa",
    subtitle: "Lelee Ndakọrita",
    desc: "Họrọ ụdị ọbara gị iji hụ ọkwa ihe ize ndụ nke inwe ụmụ nwere ọrịa Sickle Cell (SCD).",
    check: "Lelee Ndakọrita",
    results: "Nsonaazụ",
    risk: "Iheizeenụ SCD",
    advice: "Ndụmọdụ Bara Uru",
    learn: "Mụtakwuo Ihe",
    history: "Akụkọ Mkparịta ụka",
    startChat: "Malite Mkparịta ụka",
    askAI: "Jụọ Onye Ozizi AI",
    disclaimer: "Nkwupụta Ahụike",
    yourGenotype: "Ụdị ọbara gị",
    partnerGenotype: "Ụdị ọbara onye mmekọ gị",
    explanation: "Nkọwa",
    possibilities: "Ụdị ọbara nwa nwere ike inwe",
    medicalWarning: "Nke a bụ naanị ngwá ọrụ nkuzi. Ọ bụghị ihe na-anọchi anya ndụmọdụ ahụike ọkachamara, nchọpụta, ma ọ bụ ọgwụgwọ.",
    copy: "2024 GenoMatch Africa. Na-akwado mmata SCD na Nigeria."
  }
};

const calculateResult = (g1: Genotype, g2: Genotype): Result => {
  const g1Alleles = g1.split('');
  const g2Alleles = g2.split('');
  
  const results: Record<string, number> = {};
  
  g1Alleles.forEach(a1 => {
    g2Alleles.forEach(a2 => {
      const combo = [a1, a2].sort().join('');
      results[combo] = (results[combo] || 0) + 25;
    });
  });

  const possibilities = Object.entries(results).map(([genotype, chance]) => ({
    genotype,
    chance
  })).sort((a, b) => b.chance - a.chance);

  const scdRisk = (results['SS'] || 0) + (results['SC'] || 0);
  
  let riskLevel: 'Safe' | 'Caution' | 'High Risk' = 'Safe';
  if (scdRisk >= 25) riskLevel = 'High Risk';
  else if ((results['AS'] || 0) > 0 || (results['AC'] || 0) > 0) riskLevel = 'Safe'; // Carriers are safe themselves
  
  // Refined risk assessment
  const isG1Carrier = g1 === 'AS' || g1 === 'AC';
  const isG2Carrier = g2 === 'AS' || g2 === 'AC';
  const isG1Sickle = g1 === 'SS' || g1 === 'SC';
  const isG2Sickle = g2 === 'SS' || g2 === 'SC';

  if ((isG1Carrier && isG2Carrier) || (isG1Carrier && isG2Sickle) || (isG1Sickle && isG2Carrier) || (isG1Sickle && isG2Sickle)) {
    riskLevel = scdRisk > 0 ? 'High Risk' : 'Caution';
  }

  let explanation = '';
  let advice = '';

  if (scdRisk === 0) {
    explanation = "There is a 0% chance of your children having Sickle Cell Disease (SS or SC).";
    advice = "Your partnership is genetically compatible regarding Sickle Cell Disease. Some children may be carriers (AS or AC).";
  } else {
    explanation = `There is a ${scdRisk}% chance of your children having Sickle Cell Disease (SS or SC).`;
    advice = "High risk detected. Consult a medical professional and genetic counselor. Explore options like prenatal diagnosis or IVF with PGT-M.";
  }

  return { riskLevel, scdPercentage: scdRisk, explanation, advice, possibilities };
};

// --- Components ---

const RiskBanner = ({ level, percentage }: { level: string; percentage: number }) => {
  const styles = {
    'Safe': 'bg-green-50 text-green-700 border-green-200',
    'Caution': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'High Risk': 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <div className={`p-4 rounded-2xl border flex items-center justify-between ${styles[level as keyof typeof styles]}`}>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Risk Status</p>
        <p className="text-lg font-black">{level}</p>
      </div>
      <div className="text-right">
        <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">SCD Chance</p>
        <p className="text-2xl font-black">{percentage}%</p>
      </div>
    </div>
  );
};

export default function App() {
  const [genotype1, setGenotype1] = useState<Genotype>('AA');
  const [genotype2, setGenotype2] = useState<Genotype>('AA');
  const [result, setResult] = useState<Result | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const [language, setLanguage] = useState<Language>('en');
  const resultRef = useRef<HTMLDivElement>(null);

  const t = translations[language];

  const handleCheck = () => {
    const res = calculateResult(genotype1, genotype2);
    setResult(res);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleShare = async () => {
    if (!resultRef.current) return;
    try {
      const dataUrl = await toPng(resultRef.current, { backgroundColor: '#f8fafc', quality: 0.95 });
      const link = document.createElement('a');
      link.download = `GenoMatch-${genotype1}-${genotype2}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Result saved as image!");
    } catch (err) {
      toast.error("Failed to generate image");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans pb-24">
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight">{t.title}</h1>
              <p className="text-[9px] text-primary font-bold uppercase tracking-tighter">SCD Awareness Nigeria</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-90"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              {(['en', 'yo', 'ha', 'ig'] as Language[]).map(lang => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all ${language === lang ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-400'}`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-8">
        {/* Hero Section */}
        <section className="text-center mb-8">
          <h2 className="text-3xl font-black mb-2 leading-tight">{t.subtitle}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">{t.desc}</p>
        </section>

        {/* Selection Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 space-y-8">
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 block px-1">{t.yourGenotype}</label>
            <div className="grid grid-cols-3 gap-2">
              {genotypes.map(g => (
                <button
                  key={`g1-${g}`}
                  onClick={() => setGenotype1(g)}
                  className={`py-3 rounded-2xl border-2 font-bold transition-all active:scale-95 ${genotype1 === g ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-400 hover:border-slate-200'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 block px-1">{t.partnerGenotype}</label>
            <div className="grid grid-cols-3 gap-2">
              {genotypes.map(g => (
                <button
                  key={`g2-${g}`}
                  onClick={() => setGenotype2(g)}
                  className={`py-3 rounded-2xl border-2 font-bold transition-all active:scale-95 ${genotype2 === g ? 'border-primary bg-primary/5 text-primary' : 'border-slate-50 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-400 hover:border-slate-200'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleCheck}
            className="w-full bg-primary hover:bg-primary/90 text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 text-lg"
          >
            {t.check}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              ref={resultRef} className="mt-8"
            >
              <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-black text-2xl tracking-tight">{t.results}</h3>
                    <button 
                      onClick={handleShare}
                      className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>

                  <RiskBanner level={result.riskLevel} percentage={result.scdPercentage} />

                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-4 bg-primary/10 text-primary rounded-2xl font-black text-sm hover:bg-primary/20 transition-all active:scale-95 border border-primary/10"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.askAI}
                  </button>

                  <div className="mt-8 space-y-6">
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 px-1">{t.explanation}</h4>
                      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed font-medium">
                        {result.explanation}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 px-1">{t.possibilities}</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.possibilities.map(p => (
                          <div key={p.genotype} className={`px-4 py-3 rounded-2xl border flex items-center gap-3 ${genotypeColors[p.genotype]}`}>
                            <span className="font-black text-base">{p.genotype}</span>
                            <div className="w-px h-4 bg-current opacity-20" />
                            <span className="text-xs font-bold">{p.chance}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 bg-primary/5 rounded-3xl border border-primary/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-10"><ShieldCheck className="w-12 h-12" /></div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">{t.advice}</h4>
                      <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed font-semibold pr-8">
                        {result.advice}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Education Section */}
        <section className="mt-16 space-y-6">
          <div className="flex items-center gap-2 px-1">
            <Bot className="w-6 h-6 text-primary" />
            <h3 className="font-black text-xl tracking-tight">{t.learn}</h3>
          </div>
          
          <div className="grid gap-4">
            {[
              { 
                title: "What is SCD?", 
                text: "Sickle Cell Disease is a genetic blood disorder common in Africa where red blood cells become C-shaped (sickle) and block blood flow.",
                icon: <Brain className="w-5 h-5 text-purple-500" />
              },
              { 
                title: "AA vs AS vs SS", 
                text: "AA is normal, AS is the carrier trait (healthy), and SS is the disease state. AC and SC are variants.",
                icon: <Info className="w-5 h-5 text-blue-500" />
              }
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex gap-4 items-start">
                <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">{item.icon}</div>
                <div>
                  <h4 className="font-black text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 px-4 py-2 rounded-full border border-amber-100 dark:border-amber-900/30">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-500">{t.disclaimer}</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto font-medium">
            {t.medicalWarning}
          </p>
          <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest opacity-60">
              {t.copy}
            </p>
          </div>
        </footer>
      </main>

      {/* AI Chat Drawer Button (Floating) */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-2xl shadow-primary/40 flex items-center justify-center transition-all active:scale-90 z-40 group"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        <div className="absolute -top-2 -right-2 bg-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-slate-50 dark:border-slate-950">AI</div>
      </button>

      <AIChat result={result} isOpen={isChatOpen} setIsOpen={setIsChatOpen} language={language} t={t} />
    </div>
  );
}
