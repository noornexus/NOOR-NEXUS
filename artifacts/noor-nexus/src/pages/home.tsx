import React, { useState, useEffect, useRef } from "react";

const TERMINAL_LINES = [
  "[BOOT] NOOR-1 CORE v4.2.1 initialized",
  "[SYS] Deterministic scheduler active: 98.7ns",
  "[NET] EBABIL mesh nodes: 247 synchronized",
  "[SEC] SECRAD AES-256: encryption active",
  "[PWR] Active consumption: 0.31W — optimal",
  "[SWARM] UAV formation lock: 99.8% integrity",
  "[LATENCY] Edge inference: < 100ns confirmed",
  "[STATUS] ALL SYSTEMS NOMINAL"
];

function LiveTerminal() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    if (isWaiting) {
      const timeout = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setIsWaiting(false);
      }, 3000);
      return () => clearTimeout(timeout);
    }

    if (currentLineIndex < TERMINAL_LINES.length) {
      const currentLine = TERMINAL_LINES[currentLineIndex];
      
      if (currentCharIndex < currentLine.length) {
        const timeout = setTimeout(() => {
          setCurrentCharIndex(prev => prev + 1);
        }, Math.random() * 30 + 10);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setDisplayedLines(prev => [...prev, currentLine]);
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, 150);
        return () => clearTimeout(timeout);
      }
    } else {
      setIsWaiting(true);
    }
  }, [currentLineIndex, currentCharIndex, isWaiting]);

  const currentTypingLine = currentLineIndex < TERMINAL_LINES.length 
    ? TERMINAL_LINES[currentLineIndex].substring(0, currentCharIndex)
    : "";

  return (
    <div className="font-mono text-xs sm:text-sm p-4 bg-black/60 border border-primary/30 relative overflow-hidden h-full min-h-[200px]">
      <div className="absolute top-0 left-0 w-full h-1 bg-primary/20"></div>
      <div className="text-primary/70 mb-2 border-b border-primary/20 pb-1">TERMINAL // UPLINK SECURE</div>
      <div className="flex flex-col gap-1 text-primary">
        {displayedLines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        {!isWaiting && (
          <div className="flex">
            <span>{currentTypingLine}</span>
            <span className="w-2 h-4 bg-primary ml-1 animate-pulse"></span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<"EN" | "TR">("EN");

  const t = {
    EN: {
      sovereign: "SOVEREIGN EDGE INTELLIGENCE",
      beyond: "BEYOND SILICON",
      tagline: "We do not burn fuel; we vibrate the light.",
      arch: "SYSTEM ARCHITECTURE",
      milestones: "TARGET MILESTONES",
      status: "STATUS: TRL-4 VALIDATED",
      alignment: "Strategic Research Alignment",
      latency: "LATENCY_DELTA",
      latencyDesc: "Deterministic execution",
      power: "ACTIVE_POWER",
      powerDesc: "10x edge GPU efficiency",
      efficiency: "CORE_EFFICIENCY",
      efficiencyDesc: "RISC-V Optimized Core",
      m1Date: "2026",
      m1Title: "TRL-6 & Incorporation",
      m1Desc: "1,000,000 TL TEKNOFEST Accelerator Investment. RISC-V field validation.",
      m2Date: "2029",
      m2Title: "Hybrid Photonic Edge",
      m2Desc: "CPO-based acceleration, increasing UAV operational range by 30%.",
      footerAlign: "GAZI UNIVERSITY PHOTONICS CENTER | DOMESTIC GERMANIUM (ASELSAN RQ)",
      footerClass: "CLASSIFIED LEVEL 1 // NOOR NEXUS SOVEREIGN INTELLIGENCE // 2026",
      core: "NOOR-1 CORE",
      coreDesc: "Sovereign Edge OS, RISC-V / Bare-metal",
      secrad: "SECRAD SHIELD",
      secradDesc: "AES-256 GCM Engine, Quantum Resistance",
      ebabil: "EBABIL SWARM",
      ebabilDesc: "Decentralized Mesh, UAV Synchronization"
    },
    TR: {
      sovereign: "EGEMEN UÇ ZEKASI",
      beyond: "BEYOND SILICON",
      tagline: "Yakıt yakmıyoruz; ışığı titreştiriyoruz.",
      arch: "SİSTEM MİMARİSİ",
      milestones: "HEDEF KİLOMETRE TAŞLARI",
      status: "DURUM: TRL-4 ONAYLI",
      alignment: "Stratejik Araştırma Uyumu",
      latency: "GECİKME_DELTASI",
      latencyDesc: "Deterministik yürütme",
      power: "AKTİF_GÜÇ",
      powerDesc: "10x uç GPU verimliliği",
      efficiency: "ÇEKİRDEK_VERİMLİLİĞİ",
      efficiencyDesc: "RISC-V Optimize Çekirdek",
      m1Date: "2026",
      m1Title: "TRL-6 & Şirketleşme",
      m1Desc: "1.000.000 TL TEKNOFEST Hızlandırıcı Yatırımı. RISC-V saha doğrulaması.",
      m2Date: "2029",
      m2Title: "Hibrit Fotonik Uç",
      m2Desc: "CPO tabanlı hızlandırma, İHA operasyonel menzilinde %30 artış.",
      footerAlign: "GAZİ ÜNİVERSİTESİ FOTONİK MERKEZİ | YERLİ GERMANYUM (ASELSAN RQ)",
      footerClass: "GİZLİLİK SEVİYESİ 1 // NOOR NEXUS EGEMEN ZEKA // 2026",
      core: "NOOR-1 ÇEKİRDEK",
      coreDesc: "Egemen Uç İS, RISC-V / Bare-metal",
      secrad: "SECRAD KALKANI",
      secradDesc: "AES-256 GCM Motoru, Kuantum Direnci",
      ebabil: "EBABİL SÜRÜSÜ",
      ebabilDesc: "Merkeziyetsiz Mesh, İHA Senkronizasyonu"
    }
  };

  const curr = t[lang];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0 opacity-40"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-[20vh] w-full animate-scanline pointer-events-none z-50 mix-blend-screen"></div>
      
      {/* Content wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex flex-col gap-16 md:gap-24">
        
        {/* Header */}
        <header className="flex justify-between items-center border-b border-primary/20 pb-4">
          <div className="flex items-center gap-4">
            <div className="font-heading font-bold text-xl tracking-widest glow-text">NOOR NEXUS</div>
            <div className="hidden md:flex items-center gap-2 border border-primary/50 bg-primary/10 px-3 py-1 text-xs font-mono text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-cyan"></span>
              {curr.status}
            </div>
          </div>
          
          <div className="flex gap-2 font-mono text-sm border border-primary/30 p-1 bg-black/40">
            <button 
              onClick={() => setLang("EN")} 
              className={`px-3 py-1 transition-colors ${lang === "EN" ? "bg-primary text-background font-bold" : "text-primary/70 hover:text-primary"}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLang("TR")} 
              className={`px-3 py-1 transition-colors ${lang === "TR" ? "bg-primary text-background font-bold" : "text-primary/70 hover:text-primary"}`}
            >
              TR
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <div className="font-mono text-primary tracking-widest text-sm uppercase">
              /// {curr.sovereign}
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter text-white glow-text-blue">
              {curr.beyond}
            </h1>
            <p className="text-xl md:text-2xl text-primary/80 font-light mt-2 border-l-2 border-primary pl-4">
              {curr.tagline}
            </p>
          </div>

          <div className="relative w-full aspect-video md:aspect-[21/9] hud-corner hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br bg-black/50 border border-primary/30 shadow-[0_0_30px_rgba(0,240,255,0.15)] mt-8">
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/60 px-3 py-1 border border-destructive/50 text-destructive font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-destructive animate-pulse"></span>
              REC // LIVE
            </div>
            
            {/* Video Player */}
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen filter contrast-125 saturate-150"
              poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect width='100%25' height='100%25' fill='%23030508'/%3E%3Ctext x='50%25' y='50%25' font-family='monospace' font-size='20' fill='%2300f0ff' text-anchor='middle' dominant-baseline='middle'%3ENO VIDEO FEED DETECTED%3C/text%3E%3C/svg%3E"
            >
              <source src="4_5985701620409703610.MP4" type="video/mp4" />
            </video>
            
            {/* HUD Overlays */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-primary/20 rounded-full pointer-events-none flex items-center justify-center">
              <div className="w-2 h-2 bg-primary/50"></div>
              <div className="absolute w-[300px] h-[1px] bg-primary/20"></div>
              <div className="absolute w-[1px] h-[300px] bg-primary/20"></div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
          <div className="border border-primary/20 bg-primary/5 p-6 hover:bg-primary/10 transition-colors group">
            <div className="text-primary/60 text-xs mb-2">{curr.latency}</div>
            <div className="text-4xl font-bold text-white mb-2 hover-glitch transition-all">98.7 ns</div>
            <div className="text-sm text-primary/80">{curr.latencyDesc}</div>
          </div>
          <div className="border border-primary/20 bg-primary/5 p-6 hover:bg-primary/10 transition-colors group">
            <div className="text-primary/60 text-xs mb-2">{curr.power}</div>
            <div className="text-4xl font-bold text-white mb-2 hover-glitch transition-all">0.31 W</div>
            <div className="text-sm text-primary/80">{curr.powerDesc}</div>
          </div>
          <div className="border border-primary/20 bg-primary/5 p-6 hover:bg-primary/10 transition-colors group">
            <div className="text-primary/60 text-xs mb-2">{curr.efficiency}</div>
            <div className="text-4xl font-bold text-white mb-2 hover-glitch transition-all">16.8 µW/MHz</div>
            <div className="text-sm text-primary/80">{curr.efficiencyDesc}</div>
          </div>
        </section>

        {/* System Architecture */}
        <section className="flex flex-col gap-8">
          <h2 className="text-2xl font-heading font-bold text-white border-b border-primary/30 pb-4 inline-block w-fit pr-12">
            {curr.arch} <span className="text-primary ml-2">///</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 py-8 relative">
            {/* Connecting lines for desktop */}
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-px bg-primary/30 z-0"></div>
            
            <div className="z-10 bg-black border-l-4 border-primary p-6 w-full md:w-1/3 min-h-[160px] shadow-[0_0_15px_rgba(0,240,255,0.1)] flex flex-col justify-center">
              <div className="font-mono text-primary text-xs mb-2">NODE_01</div>
              <div className="font-heading font-bold text-xl text-white mb-2">{curr.core}</div>
              <div className="text-sm text-primary/70">{curr.coreDesc}</div>
            </div>
            
            <div className="z-10 hidden md:flex items-center justify-center text-primary animate-pulse-cyan">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>
            
            <div className="z-10 bg-black border-t-4 border-secondary p-6 w-full md:w-1/3 min-h-[160px] shadow-[0_0_15px_rgba(0,68,255,0.2)] flex flex-col justify-center">
              <div className="font-mono text-secondary text-xs mb-2">NODE_02</div>
              <div className="font-heading font-bold text-xl text-white mb-2 glow-text-blue">{curr.secrad}</div>
              <div className="text-sm text-secondary/70">{curr.secradDesc}</div>
            </div>

            <div className="z-10 hidden md:flex items-center justify-center text-primary animate-pulse-cyan">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </div>

            <div className="z-10 bg-black border-r-4 border-primary p-6 w-full md:w-1/3 min-h-[160px] shadow-[0_0_15px_rgba(0,240,255,0.1)] flex flex-col justify-center">
              <div className="font-mono text-primary text-xs mb-2">NODE_03</div>
              <div className="font-heading font-bold text-xl text-white mb-2">{curr.ebabil}</div>
              <div className="text-sm text-primary/70">{curr.ebabilDesc}</div>
            </div>
          </div>
        </section>

        {/* Milestones & Terminal */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-8">
            <h2 className="text-2xl font-heading font-bold text-white border-b border-primary/30 pb-4 inline-block w-fit pr-12">
              {curr.milestones} <span className="text-primary ml-2">///</span>
            </h2>
            
            <div className="flex flex-col gap-8 relative before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-primary/20">
              
              <div className="relative pl-8">
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-black border-2 border-primary shadow-[0_0_10px_rgba(0,240,255,0.5)] z-10"></div>
                <div className="font-mono text-primary font-bold mb-1">{curr.m1Date}</div>
                <div className="text-xl font-heading font-bold text-white mb-2">{curr.m1Title}</div>
                <div className="text-primary/70">{curr.m1Desc}</div>
              </div>
              
              <div className="relative pl-8">
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-black border-2 border-primary/50 z-10"></div>
                <div className="font-mono text-primary/70 font-bold mb-1">{curr.m2Date}</div>
                <div className="text-xl font-heading font-bold text-white/80 mb-2">{curr.m2Title}</div>
                <div className="text-primary/50">{curr.m2Desc}</div>
              </div>
              
            </div>
          </div>

          <div className="h-[400px]">
            <LiveTerminal />
          </div>
        </section>

        {/* Footers */}
        <footer className="mt-12 flex flex-col gap-4 border-t border-primary/30 pt-8 pb-12">
          <div className="font-mono text-xs text-primary/60 uppercase tracking-widest">
            {curr.alignment}:
          </div>
          <div className="bg-primary/10 border border-primary/20 p-4 font-mono text-sm text-primary text-center">
            {curr.footerAlign}
          </div>
          <div className="text-center font-mono text-[10px] text-primary/40 mt-8 tracking-widest">
            {curr.footerClass}
          </div>
        </footer>

      </div>
    </div>
  );
}
