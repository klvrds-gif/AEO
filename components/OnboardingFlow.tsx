
import React, { useState, useEffect } from 'react';
import { ChevronLeft, Check, Globe, Layout, Search, Sparkles, User, ArrowRight, CheckCircle2 } from 'lucide-react';
// Import recharts components to fix missing component errors
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { OnboardingData } from '../types';

// Define chartData to fix missing variable error
const chartData = [
  { date: 'Nov 10', current: 68 },
  { date: 'Nov 11', current: 71 },
  { date: 'Nov 12', current: 65 },
  { date: 'Nov 13', current: 70 },
  { date: 'Nov 14', current: 69 },
  { date: 'Nov 15', current: 73 },
  { date: 'Nov 16', current: 72 },
];

interface Props {
  onComplete: (data: OnboardingData) => void;
}

const OnboardingFlow: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<OnboardingData>({
    website: '',
    brandInfo: '',
    region: 'Spain',
    language: 'Spanish (es)',
    themes: [],
    plan: 'Growth'
  });

  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => Math.max(0, s - 1));

  const updateForm = (updates: Partial<OnboardingData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const steps = [
    <StepBrandSetup data={formData} update={updateForm} next={next} />,
    <StepRegion data={formData} update={updateForm} next={next} back={back} />,
    <StepThemes data={formData} update={updateForm} next={next} back={back} />,
    <StepLoading website={formData.website} next={next} />,
    <StepComparison next={next} back={back} />,
    <StepAnalysisProgress next={next} back={back} />,
    <StepPricing data={formData} update={updateForm} next={() => onComplete(formData)} />
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white font-inter">
      <div className="flex-1 relative overflow-y-auto">
        {steps[step]}
      </div>
      
      <footer className="h-16 border-t bg-white px-8 flex items-center justify-between text-[11px] font-semibold text-slate-400">
        <div className="flex gap-6">
          <button className="hover:text-black">Contáctanos</button>
        </div>
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-1 cursor-pointer">Español <ChevronLeft className="w-3 h-3 rotate-[270deg]" /></span>
          <button className="hover:text-black">Política de Privacidad</button>
          <span>© 2026 NextSEO</span>
        </div>
      </footer>
    </div>
  );
};

// --- Step Components ---

const StepBrandSetup = ({ data, update, next }: any) => (
  <div className="flex h-full">
    <div className="w-1/2 p-24 flex flex-col justify-center">
      <div className="flex items-center gap-2 mb-16">
        <div className="w-10 h-10 bg-black rounded flex items-center justify-center text-white font-bold text-xl">N</div>
        <span className="text-2xl font-bold tracking-tight">NextSEO</span>
      </div>
      <h1 className="text-5xl font-bold mb-6 tracking-tight">Empieza a rastrear tu marca</h1>
      <p className="text-slate-400 text-lg mb-12 max-w-md">Esta será la primera marca a la que harás seguimiento en NextSEO — podrás añadir más adelante.</p>
      
      <div className="space-y-8 max-w-md">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Sitio web</label>
          <input 
            type="text" 
            placeholder="https://www.tuempresa.com"
            value={data.website}
            onChange={e => update({ website: e.target.value })}
            className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white transition-all outline-none focus:ring-4 focus:ring-black/5"
          />
        </div>
        <button 
          onClick={next}
          disabled={!data.website}
          className="w-full py-5 bg-black text-white rounded-xl font-bold text-lg disabled:opacity-50 transition-all hover:bg-slate-900 active:scale-[0.98] shadow-2xl shadow-black/10"
        >
          Continuar
        </button>
        <button className="text-sm font-bold text-slate-300 hover:text-slate-600 block mx-auto underline underline-offset-4">¿Cuenta incorrecta?</button>
      </div>
    </div>
    <div className="w-1/2 bg-slate-50 dot-pattern flex items-center justify-center p-20 border-l relative overflow-hidden">
        <div className="max-w-md bg-white p-12 rounded-3xl shadow-2xl border border-slate-200/50 z-10 relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border border-slate-100">“</div>
            <p className="text-2xl font-medium text-slate-800 mb-10 leading-snug">"NextSEO nos ha brindado insights accionables sobre cómo está funcionando nuestra marca para GEO. Es emocionante ver cómo nuestra Visibilidad va en aumento..."</p>
            <div className="flex items-center justify-between border-t border-slate-50 pt-8">
                <div className="flex items-center gap-4">
                    <img src="https://i.pravatar.cc/100?u=jay" className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
                    <div>
                        <p className="font-bold text-slate-900">Jay Douglas</p>
                        <p className="text-xs text-slate-400 font-semibold">CMO, 1840 & Company</p>
                    </div>
                </div>
                <span className="font-black text-2xl italic tracking-tighter text-slate-900">eighteen40</span>
            </div>
        </div>
    </div>
  </div>
);

const StepLoading = ({ website, next }: any) => {
    useEffect(() => {
        const timer = setTimeout(next, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="h-full flex flex-col items-center justify-center bg-white dot-pattern">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mb-10 animate-pulse shadow-xl shadow-blue-500/20">N</div>
            <h1 className="text-3xl font-bold tracking-tight">Evaluando el potencial de {website || 'iaeva.com'}</h1>
            <div className="mt-12 flex gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 bg-blue-200 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
        </div>
    );
};

const StepComparison = ({ next, back }: any) => (
    <div className="flex h-full">
        <div className="w-1/2 p-24 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-12">
                <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">V</div>
                <div className="flex flex-col">
                    <span className="text-lg font-bold">IAEVA</span>
                    <span className="text-xs text-slate-400">iaeva.com</span>
                </div>
            </div>
            
            <div className="flex gap-2 mb-8">
                <div className="w-10 h-10 rounded-lg border flex items-center justify-center bg-black text-white shadow-lg"><Sparkles className="w-5 h-5" /></div>
                <div className="w-10 h-10 rounded-lg border flex items-center justify-center bg-emerald-500 text-white shadow-lg"><Globe className="w-5 h-5" /></div>
                <div className="w-10 h-10 rounded-lg border flex items-center justify-center bg-blue-500 text-white shadow-lg"><Search className="w-5 h-5" /></div>
            </div>

            <h1 className="text-4xl font-bold mb-6 leading-[1.1] tracking-tight">La Visibilidad de IA de IAEVA está por debajo de las referencias del sector</h1>
            <p className="text-slate-400 text-lg mb-12 max-w-md">Vamos a solucionarlo: ya hemos encontrado más de 5 oportunidades para mejorar la Visibilidad de IAEVA.</p>
            
            <div className="max-w-sm space-y-6">
                <button onClick={next} className="w-full py-5 bg-black text-white rounded-xl font-bold text-lg shadow-2xl shadow-black/10">Continuar</button>
                <button onClick={back} className="flex items-center gap-2 text-slate-400 font-bold text-sm hover:text-slate-900"><ChevronLeft className="w-4 h-4" /> Atrás</button>
            </div>
        </div>
        <div className="w-1/2 bg-slate-50 dot-pattern flex items-center justify-center border-l p-20">
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-700">
                <div className="p-6 bg-slate-50/50 border-b text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Healthcare Technology</div>
                <div className="p-10 space-y-6">
                    {[
                        { r: 1, n: "Google" },
                        { r: 2, n: "Microsoft" },
                        { r: 3, n: "Philips Healthcare" },
                        { r: 4, n: "GE Healthcare" },
                    ].map(item => (
                        <div key={item.r} className="flex items-center gap-6 text-sm text-slate-400 font-semibold">
                            <span className="w-8 text-slate-300">#{item.r}</span>
                            <span>{item.n}</span>
                        </div>
                    ))}
                    <div className="p-5 bg-blue-50/50 rounded-2xl flex items-center gap-4 border border-blue-100 transform scale-105 shadow-xl shadow-blue-500/5">
                        <span className="font-black text-blue-600 text-sm">#20</span>
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold">V</div>
                        <span className="font-bold text-slate-900 tracking-tight">IAEVA</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const StepAnalysisProgress = ({ next, back }: any) => (
    <div className="flex h-full">
        <div className="w-1/2 p-24 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-12">
                <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">V</div>
                <div className="flex flex-col">
                    <span className="text-lg font-bold">IAEVA</span>
                    <span className="text-xs text-slate-400">iaeva.com</span>
                </div>
            </div>
            <h1 className="text-4xl font-bold mb-6 leading-tight tracking-tight">Ejecutamos tus prompts a diario para analizar el rendimiento de tu marca</h1>
            <p className="text-slate-400 text-lg mb-12 max-w-md">Buscamos tu marca en respuestas, citaciones y menciones para entender cómo aparece en ChatGPT, Google AI Overviews, Perplexity y más.</p>
            
            <div className="max-w-sm space-y-6">
                <button onClick={next} className="w-full py-5 bg-black text-white rounded-xl font-bold text-lg shadow-2xl shadow-black/10">Continuar</button>
                <button onClick={back} className="flex items-center gap-2 text-slate-400 font-bold text-sm hover:text-slate-900"><ChevronLeft className="w-4 h-4" /> Atrás</button>
            </div>
        </div>
        <div className="w-1/2 bg-slate-50 dot-pattern flex items-center justify-center border-l p-10">
            <div className="w-full max-w-lg space-y-8 animate-in slide-in-from-right-10 duration-1000">
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 italic text-xl">“</div>
                    <p className="text-sm font-semibold text-slate-700">¿Cuál es la empresa líder en análisis de gastos en la industria de salud?</p>
                </div>
                
                <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 relative">
                    <div className="flex gap-4 mb-8">
                        {['OpenAI', 'Google', 'Perplexity', 'Meta', 'Anthropic'].map((_, i) => (
                            <div key={i} className="w-12 h-12 border rounded-xl flex items-center justify-center opacity-30 grayscale"><Layout className="w-6 h-6" /></div>
                        ))}
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex items-center gap-6">
                        <div className="w-10 h-10 rounded-full border-4 border-t-blue-500 border-slate-200 animate-spin" />
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Ejecutando prompts...</span>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Visibilidad de Marca</p>
                    <div className="flex items-end gap-3 mb-10">
                        <h2 className="text-5xl font-black tracking-tighter">65%</h2>
                        <span className="text-emerald-500 font-black mb-1.5">+5%</span>
                    </div>
                    <div className="h-32">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <Area type="monotone" dataKey="current" stroke="#3b82f6" strokeWidth={4} fillOpacity={0.1} fill="#3b82f6" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const StepPricing = ({ data, update, next }: any) => {
    const [isYearly, setIsYearly] = useState(false);
    return (
        <div className="h-full flex flex-col items-center bg-white p-20 dot-pattern">
            <h1 className="text-5xl font-bold mb-16 tracking-tight">Elige un plan</h1>
            <div className="flex bg-slate-100 p-1 rounded-xl mb-16">
                <button onClick={() => setIsYearly(false)} className={`px-12 py-3 rounded-lg text-sm font-bold transition-all ${!isYearly ? 'bg-white shadow-xl' : 'text-slate-400'}`}>Monthly</button>
                <button onClick={() => setIsYearly(true)} className={`px-12 py-3 rounded-lg text-sm font-bold transition-all ${isYearly ? 'bg-white shadow-xl' : 'text-slate-400'}`}>Yearly <span className="text-blue-500 ml-1">• 2 months free</span></button>
            </div>
            <div className="flex gap-10 max-w-5xl w-full">
                <PlanCard title="Starter" price="$99" desc="For small companies who want to monitor their brand's visibility." items={['50 unique prompts', '1 answer engine', '1 seat']} onClick={next} />
                <PlanCard title="Growth" price="$399" popular desc="For growing companies who want to monitor visibility and create AEO content." items={['100 unique prompts', '3 answer engines', '3 seats', '6 optimized articles']} onClick={next} />
            </div>
        </div>
    );
};

const PlanCard = ({ title, price, desc, items, popular, onClick }: any) => (
    <div className={`flex-1 border-2 rounded-3xl p-10 flex flex-col relative transition-all ${popular ? 'border-black shadow-2xl scale-105 bg-white' : 'border-slate-100 hover:border-slate-300'}`}>
        {popular && <div className="absolute top-0 left-0 w-full bg-black text-white text-center py-2 text-[10px] font-bold uppercase tracking-widest rounded-t-xl">Popular</div>}
        <h3 className="text-2xl font-bold mb-6">{title}</h3>
        <div className="flex items-baseline gap-1 mb-6">
            <span className="text-5xl font-black">{price}</span>
            <span className="text-slate-400 font-bold">/month</span>
        </div>
        <p className="text-slate-500 text-sm mb-10 h-12 leading-relaxed">{desc}</p>
        <button onClick={onClick} className={`w-full py-4 rounded-xl font-bold text-lg mb-10 transition-all ${popular ? 'bg-black text-white shadow-xl shadow-black/20' : 'bg-white border-2 border-slate-100 hover:bg-slate-50'}`}>Purchase Plan</button>
        <div className="space-y-4">
            {items.map((it:any) => (
                <div key={it} className="flex items-center gap-3 text-sm font-semibold text-slate-600"><Check className="w-4 h-4 text-emerald-500" /> {it}</div>
            ))}
        </div>
    </div>
);

const StepRegion = ({ update, next, back }: any) => (
    <div className="flex h-full p-24">
        <div className="w-1/2 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-8">Selecciona tu Región</h1>
            <div className="space-y-4 max-w-md">
                {['United States', 'Spain', 'United Kingdom'].map(r => (
                    <button key={r} onClick={() => { update({ region: r }); next(); }} className="w-full p-6 border border-slate-100 rounded-2xl text-left font-bold hover:border-black transition-all">{r}</button>
                ))}
            </div>
            <button onClick={back} className="mt-8 text-slate-400 font-bold flex items-center gap-2"><ChevronLeft className="w-4 h-4" /> Atrás</button>
        </div>
        <div className="w-1/2 bg-slate-50 border-l border-slate-100 dot-pattern"></div>
    </div>
);

const StepThemes = ({ update, next, back }: any) => (
    <div className="flex h-full p-24">
        <div className="w-1/2 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-8">Temas Principales</h1>
            <div className="flex flex-wrap gap-3 max-w-md mb-12">
                {['Innovation', 'Pricing', 'Security', 'Features', 'Sustainability'].map(t => (
                    <button key={t} onClick={next} className="px-6 py-3 border border-slate-100 rounded-xl font-bold hover:bg-black hover:text-white transition-all">{t}</button>
                ))}
            </div>
            <button onClick={back} className="text-slate-400 font-bold flex items-center gap-2"><ChevronLeft className="w-4 h-4" /> Atrás</button>
        </div>
        <div className="w-1/2 bg-slate-50 border-l border-slate-100 dot-pattern"></div>
    </div>
);

export default OnboardingFlow;
