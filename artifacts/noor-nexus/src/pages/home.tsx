import React, { useState, useEffect } from "react";

const TERMINAL_LINES = [
  "> System: Sovereign OS v1.0 | NOOR-1 Core Active",
  "> SECRAD Quantum Seal: ENGAGED",
  "> Latency: 98.7 ns (Deterministic) | Jitter: <5ms",
  "> Power Draw: 0.31W | Thermal Delta: +2.4°C",
  "> RISC-V Optimized | 16.8 µW/MHz/DMIPS",
  "> Target: TEKNOFEST 1.000.000 TL Accelerator",
  "> Status: SOVEREIGN CORE ONLINE",
];

function LiveTelemetry({ lang }: { lang: "EN" | "TR" }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (visibleLines < TERMINAL_LINES.length) {
      const t = setTimeout(() => setVisibleLines((v) => v + 1), 400);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines(0);
        setFlash(true);
        setTimeout(() => setFlash(false), 200);
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [visibleLines]);

  return (
    <div
      className={`font-mono text-xs sm:text-sm bg-black/70 border border-primary/40 rounded-sm transition-opacity ${flash ? "opacity-30" : "opacity-100"}`}
      style={{ backdropFilter: "blur(8px)" }}
    >
      <div className="flex items-center gap-2 border-b border-primary/30 px-4 py-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
        <span className="text-primary text-[10px] tracking-widest uppercase">
          Live Telemetry // NOOR-1 Core
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2">
        {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
          <div
            key={i}
            className={`border-b border-primary/10 pb-1 last:border-0 ${
              i === 5 ? "text-green-400" : "text-primary/90"
            }`}
          >
            {line}
          </div>
        ))}
        {visibleLines < TERMINAL_LINES.length && (
          <div className="flex items-center gap-1 text-primary/70">
            <span>{TERMINAL_LINES[visibleLines]}</span>
            <span className="w-2 h-4 bg-primary/80 animate-pulse ml-1 inline-block"></span>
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
      latencyLabel: "LATENCY",
      latencyDesc: "Deterministic execution",
      powerLabel: "POWER",
      powerDesc: "10x edge GPU efficiency",
      effLabel: "EFFICIENCY",
      effDesc: "RISC-V optimized core",
      m1Date: "2026",
      m1Title: "TRL-6 & Incorporation",
      m1Desc: "1,000,000 TL TEKNOFEST Accelerator Investment. RISC-V field validation.",
      m2Date: "2029",
      m2Title: "Hybrid Photonic Edge",
      m2Desc: "CPO-based acceleration, +30% UAV operational range.",
      core: "NOOR-1 CORE",
      coreDesc: "Sovereign Edge OS\nRISC-V / Bare-metal",
      secrad: "SECRAD SHIELD",
      secradDesc: "AES-256 GCM\nQuantum Resistance",
      ebabil: "EBABIL SWARM",
      ebabilDesc: "Decentralized Mesh\nUAV Synchronization",
      footerAlign: "Strategic Research Alignment",
      footerClass: "© 2026 NOOR NEXUS — SOVEREIGN CORE — BEYOND SILICON",
      partner1: "GAZI UNIVERSITY PHOTONICS CENTER",
      partner2: "DOMESTIC GERMANIUM (ASELSAN RQ)",
      partner3: "TEKNOFEST ACCELERATOR",
    },
    TR: {
      sovereign: "EGEMEN UÇ ZEKASI",
      beyond: "BEYOND SILICON",
      tagline: "Yakıt yakmıyoruz; ışığı titreştiriyoruz.",
      arch: "SİSTEM MİMARİSİ",
      milestones: "HEDEF KİLOMETRE TAŞLARI",
      status: "DURUM: TRL-4 ONAYLI",
      alignment: "Stratejik Araştırma Uyumu",
      latencyLabel: "GECİKME",
      latencyDesc: "Deterministik yürütme",
      powerLabel: "GÜÇ",
      powerDesc: "10x uç GPU verimliliği",
      effLabel: "VERİMLİLİK",
      effDesc: "RISC-V optimize çekirdek",
      m1Date: "2026",
      m1Title: "TRL-6 & Şirketleşme",
      m1Desc: "1.000.000 TL TEKNOFEST Hızlandırıcı Yatırımı. RISC-V saha doğrulaması.",
      m2Date: "2029",
      m2Title: "Hibrit Fotonik Uç",
      m2Desc: "CPO tabanlı hızlandırma, İHA operasyonel menzilinde %30 artış.",
      core: "NOOR-1 ÇEKİRDEK",
      coreDesc: "Egemen Uç İşletim Sistemi\nRISC-V / Bare-metal",
      secrad: "SECRAD KALKANI",
      secradDesc: "AES-256 GCM Motoru\nKuantum Direnci",
      ebabil: "EBABİL SÜRÜSÜ",
      ebabilDesc: "Merkeziyetsiz Mesh\nİHA Senkronizasyonu",
      footerAlign: "Stratejik Araştırma Uyumu",
      footerClass: "© 2026 NOOR NEXUS — EGEMEN ÇEKİRDEK — SİLİKONUN ÖTESİNDE",
      partner1: "GAZİ ÜNİVERSİTESİ FOTONİK MERKEZİ",
      partner2: "YERLİ GERMANYUM (ASELSAN RQ)",
      partner3: "TEKNOFEST HIZLANDIRICI",
    },
  };

  const c = t[lang];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,240,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.04) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Scanline sweep */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-screen overflow-hidden">
        <div
          className="w-full animate-scanline"
          style={{
            height: "120px",
            background:
              "linear-gradient(0deg, rgba(0,240,255,0) 0%, rgba(0,240,255,0.07) 50%, rgba(0,240,255,0) 100%)",
          }}
        />
      </div>

      {/* === HEADER === */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/70 border-b border-primary/20 px-6 md:px-12 py-4 flex items-center justify-between"
        style={{ backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-3">
          <img
            src="/noor-nexus-logo.jpeg"
            alt="NOOR NEXUS"
            className="w-10 h-10 object-contain rounded-sm"
            style={{ filter: "drop-shadow(0 0 8px rgba(0,240,255,0.6))" }}
          />
          <div className="font-heading font-black text-xl md:text-2xl tracking-widest glow-text">
            NOOR<span className="text-primary">NEXUS</span>
          </div>
          <div className="hidden md:flex items-center gap-2 border border-primary/50 bg-primary/10 px-3 py-1 text-[11px] font-mono text-primary ml-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-cyan"></span>
            {c.status}
          </div>
        </div>

        <div className="flex gap-0 font-mono text-xs border border-primary/40 overflow-hidden bg-black/60">
          <button
            onClick={() => setLang("EN")}
            className={`px-4 py-2 transition-colors font-bold tracking-widest ${lang === "EN" ? "bg-primary text-black" : "text-primary/60 hover:text-primary"}`}
          >
            EN
          </button>
          <div className="w-px bg-primary/30" />
          <button
            onClick={() => setLang("TR")}
            className={`px-4 py-2 transition-colors font-bold tracking-widest ${lang === "TR" ? "bg-primary text-black" : "text-primary/60 hover:text-primary"}`}
          >
            TR
          </button>
        </div>
      </header>

      {/* === MAIN CONTENT === */}
      <div className="relative z-10 pt-24 pb-0">

        {/* HERO */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-16 flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <div className="font-mono text-primary tracking-[0.3em] text-xs md:text-sm uppercase">
              /// {c.sovereign}
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-black tracking-tighter leading-[0.88] text-white glow-text-blue">
              {c.beyond}
            </h1>
            <p className="text-lg md:text-xl text-primary/80 mt-2 border-l-2 border-primary pl-4 max-w-2xl">
              {c.tagline}
            </p>
          </div>

          {/* Live Telemetry Panel */}
          <div className="max-w-3xl">
            <LiveTelemetry lang={lang} />
          </div>

          {/* HUD Video Player */}
          <div className="relative w-full aspect-video md:aspect-[21/9] bg-black/50 border border-primary/30 shadow-[0_0_40px_rgba(0,240,255,0.12)] hud-corner hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br">
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/80 px-3 py-1 border border-red-500/60 text-red-500 font-mono text-[10px]">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              REC // LIVE
            </div>
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen"
              style={{ filter: "contrast(1.2) saturate(1.4)" }}
            >
              <source src="/4_5985701620409703610.MP4" type="video/mp4" />
            </video>
            {/* Crosshair overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative w-[180px] h-[180px] border border-primary/20 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-primary/60 rounded-full"></div>
                <div className="absolute w-[280px] h-px bg-primary/15"></div>
                <div className="absolute w-px h-[280px] bg-primary/15"></div>
              </div>
            </div>
            {/* No video placeholder text */}
            <div className="absolute inset-0 flex items-end justify-center pb-6 pointer-events-none">
              <div className="font-mono text-primary/30 text-xs tracking-widest">NO VIDEO FEED DETECTED</div>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            <div className="bg-black/50 border border-primary/20 rounded-sm p-6 text-center hover:border-primary transition-colors group"
              style={{ backdropFilter: "blur(4px)" }}>
              <div className="text-primary text-sm mb-3 tracking-widest">{c.latencyLabel}</div>
              <div className="text-white font-black mb-1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                98.7<span className="text-primary text-2xl">ns</span>
              </div>
              <div className="text-gray-500 text-xs mt-2">{c.latencyDesc}</div>
            </div>
            <div className="bg-black/50 border border-primary/20 rounded-sm p-6 text-center hover:border-primary transition-colors group"
              style={{ backdropFilter: "blur(4px)" }}>
              <div className="text-primary text-sm mb-3 tracking-widest">{c.powerLabel}</div>
              <div className="text-white font-black mb-1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                0.31<span className="text-primary text-2xl">W</span>
              </div>
              <div className="text-gray-500 text-xs mt-2">{c.powerDesc}</div>
            </div>
            <div className="bg-black/50 border border-primary/20 rounded-sm p-6 text-center hover:border-primary transition-colors group"
              style={{ backdropFilter: "blur(4px)" }}>
              <div className="text-primary text-sm mb-3 tracking-widest">{c.effLabel}</div>
              <div className="text-white font-black mb-1" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                16.8<span className="text-primary text-xl">µW/MHz</span>
              </div>
              <div className="text-gray-500 text-xs mt-2">{c.effDesc}</div>
            </div>
          </div>
        </section>

        {/* SYSTEM ARCHITECTURE */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-12 text-center tracking-widest">
            {c.arch}
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 relative">
            <div className="hidden md:block absolute top-1/2 left-[16%] right-[16%] h-px bg-primary/20 z-0" />

            <div className="z-10 w-full md:w-72 bg-black border border-primary/30 border-l-4 border-l-primary p-6 hover:border-primary transition-colors shadow-[0_0_20px_rgba(0,240,255,0.08)]">
              <div className="font-mono text-primary/60 text-[10px] mb-2 tracking-widest">NODE_01</div>
              <div className="font-heading font-bold text-lg text-white mb-2">{c.core}</div>
              <div className="text-gray-400 text-xs whitespace-pre-line">{c.coreDesc}</div>
            </div>

            <div className="z-10 text-primary text-xl animate-pulse-cyan hidden md:block">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </div>

            <div className="z-10 w-full md:w-72 bg-black border border-blue-500/30 border-t-4 border-t-blue-500 p-6 hover:border-blue-400 transition-colors shadow-[0_0_20px_rgba(0,68,255,0.1)]">
              <div className="font-mono text-blue-400/60 text-[10px] mb-2 tracking-widest">NODE_02</div>
              <div className="font-heading font-bold text-lg text-white mb-2 text-blue-300">{c.secrad}</div>
              <div className="text-gray-400 text-xs whitespace-pre-line">{c.secradDesc}</div>
            </div>

            <div className="z-10 text-primary text-xl animate-pulse-cyan hidden md:block">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </div>

            <div className="z-10 w-full md:w-72 bg-black border border-primary/30 border-r-4 border-r-primary p-6 hover:border-primary transition-colors shadow-[0_0_20px_rgba(0,240,255,0.08)]">
              <div className="font-mono text-primary/60 text-[10px] mb-2 tracking-widest">NODE_03</div>
              <div className="font-heading font-bold text-lg text-white mb-2">{c.ebabil}</div>
              <div className="text-gray-400 text-xs whitespace-pre-line">{c.ebabilDesc}</div>
            </div>
          </div>
        </section>

        {/* MILESTONES */}
        <section className="bg-black border-t border-white/5 py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-12 text-center tracking-widest">
              {c.milestones}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="border-l-2 border-primary pl-6">
                <div className="font-mono text-primary text-sm mb-1 tracking-widest">{c.m1Date}</div>
                <div className="text-xl font-heading font-bold text-white mb-2">{c.m1Title}</div>
                <div className="text-gray-400 text-sm">{c.m1Desc}</div>
              </div>
              <div className="border-l-2 border-gray-700 pl-6">
                <div className="font-mono text-gray-500 text-sm mb-1 tracking-widest">{c.m2Date}</div>
                <div className="text-xl font-heading font-bold text-white/70 mb-2">{c.m2Title}</div>
                <div className="text-gray-500 text-sm">{c.m2Desc}</div>
              </div>
            </div>
          </div>
        </section>

        {/* STRATEGIC PARTNERS FOOTER */}
        <section className="border-t border-primary/20 py-6 bg-black/80 text-center">
          <div className="font-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-3">
            {c.footerAlign}
          </div>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 font-bold text-[11px] md:text-xs text-gray-400">
            <span>{c.partner1}</span>
            <span className="text-primary">|</span>
            <span>{c.partner2}</span>
            <span className="text-primary">|</span>
            <span>{c.partner3}</span>
          </div>
        </section>

        <footer className="bg-black py-5 text-center">
          <div className="font-mono text-[10px] text-gray-600 tracking-widest">
            {c.footerClass}
          </div>
        </footer>

      </div>
    </div>
  );
}
