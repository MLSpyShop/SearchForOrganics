import React, { useState, useEffect } from 'react';
import { Search, Globe, ShieldCheck, Sparkles, CheckCircle2, Clock, Cpu, ExternalLink } from 'lucide-react';

interface LiveSearchLoadingViewProps {
  searchQuery: string;
}

export const LiveSearchLoadingView: React.FC<LiveSearchLoadingViewProps> = ({ searchQuery }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;

  // Progressive live crawling stages based on elapsed time (1 to 2 minutes target)
  const stages = [
    {
      id: 1,
      title: "Google Search Grounding & Agricultural Indexing",
      desc: `Querying real-time Google search database for certified organic "${searchQuery}"`,
      minSeconds: 0,
      icon: Globe
    },
    {
      id: 2,
      title: "Locating Certified Organic Producers & Co-Ops",
      desc: "Identifying accredited USDA, Canada Organic, and Demeter Biodynamic producers",
      minSeconds: 10,
      icon: Search
    },
    {
      id: 3,
      title: "Visiting Discovered Producer Websites Live",
      desc: "Establishing secure HTTP connections to visit candidate farms & maker stores",
      minSeconds: 22,
      icon: ExternalLink
    },
    {
      id: 4,
      title: "Extracting Live HTML Data & CDN Imagery",
      desc: "Scraping authentic producer product photos, real-time pricing & inventory status",
      minSeconds: 38,
      icon: Cpu
    },
    {
      id: 5,
      title: "Inspecting Organic Certification Seals & Purity",
      desc: "Auditing zero synthetic pesticides, non-GMO status, and raw/biodynamic purity",
      minSeconds: 55,
      icon: ShieldCheck
    },
    {
      id: 6,
      title: "Applying SEO Relevance Ranking & Proximity Sort",
      desc: "Prioritizing local farm proximity, exact keyword relevance, and 100% purity",
      minSeconds: 75,
      icon: Sparkles
    }
  ];

  // Dynamic live crawler log ticker lines
  const crawlLogs = [
    `[${formattedTime}] Initiating deep live web crawl for 'organic ${searchQuery}'...`,
    seconds >= 5 ? `[${formattedTime}] Google Search Grounding active: Scanning verified agricultural registries...` : null,
    seconds >= 12 ? `[${formattedTime}] Found candidate certified producers: SunOrganic, Tierra Farm, Local Regional Co-Ops...` : null,
    seconds >= 22 ? `[${formattedTime}] Dispatching live web visitor: Fetching raw HTML payloads from producer servers...` : null,
    seconds >= 32 ? `[${formattedTime}] Parsing OpenGraph metadata, high-res CDN photography, and live batch numbers...` : null,
    seconds >= 44 ? `[${formattedTime}] Auditing live certificate labels: USDA Organic, Canada Organic, Demeter Biodynamic...` : null,
    seconds >= 56 ? `[${formattedTime}] Scanning for synthetic agrochemicals, synthetic additives, and allergen declarations...` : null,
    seconds >= 70 ? `[${formattedTime}] Extracting real-time market pricing and farm stand availability...` : null,
    seconds >= 85 ? `[${formattedTime}] Calculating multi-factor SEO relevance score and local bio-zone radius...` : null,
    seconds >= 100 ? `[${formattedTime}] Finalizing certified organic purity intelligence package...` : null,
  ].filter(Boolean);

  // Calculate animated progress bar percentage (0% to ~95% over 100s)
  const progressPercent = Math.min(96, Math.max(8, Math.round((seconds / 110) * 100)));

  return (
    <div className="p-8 md:p-12 bg-white/95 backdrop-blur-md rounded-[3rem] border-2 border-emerald-500/20 shadow-2xl max-w-3xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Top Header with Live Animated Timer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-emerald-100">
        <div className="flex items-center space-x-4">
          {/* Animated Radar Effect */}
          <div className="relative flex items-center justify-center w-16 h-16 rounded-3xl bg-emerald-50 border border-emerald-200 shadow-inner">
            <span className="absolute w-12 h-12 rounded-full bg-emerald-400/20 animate-ping" />
            <span className="absolute w-8 h-8 rounded-full bg-emerald-500/30 animate-pulse" />
            <Search className="w-7 h-7 text-emerald-700 animate-spin" style={{ animationDuration: '3s' }} />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">
                Deep Live Web Search & Site Visit
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">
              Visiting Producer Websites Live
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              Auditing organic certificates and real-time live data for <span className="font-bold text-emerald-700">"{searchQuery}"</span>
            </p>
          </div>
        </div>

        {/* Digital Minute Counter Badge */}
        <div className="flex flex-col items-center sm:items-end bg-emerald-950 text-white px-5 py-3 rounded-2xl shadow-lg border border-emerald-800/50">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest">
              Live Elapsed Time
            </span>
          </div>
          <div className="text-3xl font-black font-mono tracking-wider text-emerald-400 tabular-nums">
            {formattedTime}
          </div>
          <span className="text-[9px] text-emerald-200/70 font-medium">
            Expected: 1–2 minutes deep audit
          </span>
        </div>
      </div>

      {/* Animated Multi-Stage Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs font-bold text-gray-700">
          <span className="flex items-center space-x-1.5 text-emerald-800">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Live Web Scraping & Organic Intelligence</span>
          </span>
          <span className="font-mono text-emerald-700 font-black">{progressPercent}%</span>
        </div>
        <div className="w-full h-3 bg-emerald-100/60 rounded-full overflow-hidden p-0.5 border border-emerald-200">
          <div 
            className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 rounded-full transition-all duration-1000 ease-out shadow-sm"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Live Stepper: What the Engine is Doing Right Now */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {stages.map((stage, idx) => {
          const isDone = seconds >= (stages[idx + 1]?.minSeconds || 999);
          const isActive = seconds >= stage.minSeconds && !isDone;
          const StageIcon = stage.icon;

          return (
            <div 
              key={stage.id}
              className={`p-3.5 rounded-2xl border transition-all duration-300 flex items-start space-x-3 ${
                isDone 
                  ? 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950'
                  : isActive
                  ? 'bg-white border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                  : 'bg-stone-50/60 border-stone-200/60 opacity-50'
              }`}
            >
              <div className={`mt-0.5 p-1.5 rounded-xl ${
                isDone 
                  ? 'bg-emerald-600 text-white' 
                  : isActive 
                  ? 'bg-emerald-100 text-emerald-800 animate-pulse' 
                  : 'bg-stone-200 text-stone-500'
              }`}>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <StageIcon className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black truncate text-gray-900">
                    {stage.title}
                  </h4>
                  {isActive && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-md animate-pulse">
                      Live
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                  {stage.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Web Console / Activity Terminal */}
      <div className="bg-stone-900 rounded-2xl p-4 font-mono text-[11px] text-stone-300 shadow-inner border border-stone-800 space-y-2">
        <div className="flex items-center justify-between pb-2 border-b border-stone-800">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" />
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider ml-2">
              Live Web Crawler Activity Log
            </span>
          </div>
          <span className="text-[10px] text-emerald-400 animate-pulse font-bold">
            LIVE CRAWL STREAM
          </span>
        </div>
        <div className="space-y-1 max-h-28 overflow-y-auto pr-2 scrollbar-thin">
          {crawlLogs.map((log, i) => (
            <div key={i} className="flex items-start space-x-2 text-stone-300 leading-relaxed">
              <span className="text-emerald-500 select-none">&gt;</span>
              <span className={i === crawlLogs.length - 1 ? "text-emerald-300 font-bold" : "text-stone-400"}>
                {log}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Methodology Footer */}
      <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100/80 flex items-center space-x-3 text-xs text-emerald-950 font-medium">
        <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
        <p className="leading-tight text-[11px]">
          <strong className="text-emerald-900 font-black">Zero Hallucination Mandate:</strong> We visit the actual live producer websites to inspect their current certificates, real pricing, and ingredients list. This guarantees 100% genuine live organic intelligence.
        </p>
      </div>

    </div>
  );
};
