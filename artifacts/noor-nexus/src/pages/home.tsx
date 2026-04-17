import React, { useState, useEffect, useRef } from "react";

const TERMINAL_LINES = [
  "> System: Sovereign OS v1.0 | NOOR-1 Core Active",
  "> SECRAD Quantum Seal: ENGAGED",
  "> Latency: 98.7 ns (Deterministic) | Jitter: <5ms",
  "> Power Draw: 0.31W | Thermal Delta: +2.4°C",
  "> RISC-V Optimized | 16.8 µW/MHz/DMIPS",
  "> Target: TEKNOFEST 1.000.000 TL Accelerator",
  "> Status: SOVEREIGN CORE ONLINE",
];

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, "0");
      const m = String(now.getUTCMinutes()).padStart(2, "0");
      const s = String(now.getUTCSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s} UTC`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function LiveTelemetry() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (visibleLines < TERMINAL_LINES.length) {
      const t = setTimeout(() => setVisibleLines((v) => v + 1), 380);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines(0);
        setFlash(true);
        setTimeout(() => setFlash(false), 150);
      }, 4500);
      return () => clearTimeout(t);
    }
  }, [visibleLines]);

  return (
    <div
      className={`font-mono text-xs sm:text-sm bg-black/70 border border-primary/40 transition-opacity duration-150 ${flash ? "opacity-20" : "opacity-100"}`}
      style={{ backdropFilter: "blur(8px)" }}
    >
      <div className="flex items-center gap-2 border-b border-primary/30 px-4 py-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
        <span className="text-primary text-[10px] tracking-widest uppercase">
          Live Telemetry // NOOR-1 Core
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2 min-h-[180px]">
        {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
          <div
            key={i}
            className={`border-b border-primary/10 pb-1 last:border-0 ${i === 5 ? "text-green-400" : "text-primary/90"}`}
          >
            {line}
          </div>
        ))}
        {visibleLines < TERMINAL_LINES.length && (
          <div className="flex items-center text-primary/80">
            <span>{TERMINAL_LINES[visibleLines]}</span>
            <span className="w-2 h-[14px] bg-primary/80 animate-pulse ml-1 inline-block flex-shrink-0"></span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<"EN" | "TR">("EN");
  const clock = useClock();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const t = {
    EN: {
      sovereign: "SOVEREIGN EDGE AI",
      headline1: "NOOR",
      headline2: "NEXUS",
      sub: "Deterministic. Lightweight. Sovereign.",
      tagline: "98.7 ns edge AI for next-gen autonomous systems.",
      cta1: "EXPLORE TECHNOLOGY",
      cta2: "Join Mission",
      status: "TRL-4 REPORT",
      sysId: "System_ID: NN-2026 // Sovereign_OS v4.0",
      nav: ["HOME", "TECH", "ROADMAP", "CONTACT"],
      arch: "SYSTEM ARCHITECTURE",
      milestones: "TARGET MILESTONES",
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
      partner1: "GAZI UNIVERSITY PHOTONICS CENTER",
      partner2: "DOMESTIC GERMANIUM (ASELSAN RQ)",
      partner3: "TEKNOFEST ACCELERATOR",
      footerCopy: "© 2026 NOOR NEXUS — SOVEREIGN CORE — BEYOND SILICON",
      contactTitle: "CONTACT",
      contactSub: "Strategic inquiries and defense partnerships.",
      contactCta: "INITIATE SECURE CHANNEL",
    },
    TR: {
      sovereign: "EGEMEN UÇ YAPAY ZEKASI",
      headline1: "NOOR",
      headline2: "NEXUS",
      sub: "Deterministik. Hafif. Egemen.",
      tagline: "Yeni nesil otonom sistemler için 98.7 ns uç yapay zekası.",
      cta1: "TEKNOLOJİYİ KEŞFET",
      cta2: "Misyona Katıl",
      status: "TRL-4 RAPORU",
      sysId: "Sistem_KN: NN-2026 // Egemen_İS v4.0",
      nav: ["ANA SAYFA", "TEKNİK", "YOL HARİTASI", "İLETİŞİM"],
      arch: "SİSTEM MİMARİSİ",
      milestones: "HEDEF KİLOMETRE TAŞLARI",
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
      m2Desc: "CPO tabanlı hızlandırma, İHA menzilinde %30 artış.",
      core: "NOOR-1 ÇEKİRDEK",
      coreDesc: "Egemen Uç İşletim Sistemi\nRISC-V / Bare-metal",
      secrad: "SECRAD KALKANI",
      secradDesc: "AES-256 GCM Motoru\nKuantum Direnci",
      ebabil: "EBABİL SÜRÜSÜ",
      ebabilDesc: "Merkeziyetsiz Mesh\nİHA Senkronizasyonu",
      partner1: "GAZİ ÜNİVERSİTESİ FOTONİK MERKEZİ",
      partner2: "YERLİ GERMANYUM (ASELSAN RQ)",
      partner3: "TEKNOFEST HIZLANDIRICI",
      footerCopy: "© 2026 NOOR NEXUS — EGEMEN ÇEKİRDEK — SİLİKONUN ÖTESİNDE",
      contactTitle: "İLETİŞİM",
      contactSub: "Stratejik sorgular ve savunma ortaklıkları.",
      contactCta: "GÜVENLİ KANAL BAŞLAT",
    },
  };

  const c = t[lang];
  const navIds = ["home", "tech", "roadmap", "contact"];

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

      {/* Scanline */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden mix-blend-screen">
        <div
          className="w-full animate-scanline"
          style={{
            height: "120px",
            background: "linear-gradient(0deg, rgba(0,240,255,0) 0%, rgba(0,240,255,0.06) 50%, rgba(0,240,255,0) 100%)",
          }}
        />
      </div>

      {/* ===== NAVIGATION ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 border-b border-primary/20 px-4 md:px-8 py-0"
        style={{ background: "rgba(5,7,10,0.85)", backdropFilter: "blur(16px)" }}
      >
        <div className="max-w-screen-xl mx-auto flex items-center h-14 gap-4">

          {/* Logo + system ID */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/noor-nexus-logo.jpeg"
              alt="NOOR NEXUS"
              className="w-8 h-8 object-contain"
              style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.7))" }}
            />
            <span className="font-heading font-black text-lg tracking-widest glow-text">
              NOOR<span className="text-primary">NEXUS</span>
            </span>
            <span className="hidden lg:block font-mono text-[10px] text-primary/40 border-l border-primary/20 pl-3 ml-1">
              {c.sysId}
            </span>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {c.nav.map((label, i) => (
              <button
                key={i}
                onClick={() => scrollTo(navIds[i])}
                className="font-mono text-[11px] font-bold tracking-widest text-primary/60 hover:text-primary px-3 py-1 transition-colors hover:bg-primary/10"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Clock */}
          <div className="hidden lg:flex items-center font-mono text-[11px] text-primary/50 border border-primary/20 px-3 py-1 bg-black/40">
            {clock}
          </div>

          {/* Lang toggle */}
          <div className="flex gap-0 font-mono text-xs border border-primary/40 overflow-hidden bg-black/60">
            <button
              onClick={() => setLang("EN")}
              className={`px-3 py-1.5 transition-colors font-bold tracking-widest ${lang === "EN" ? "bg-primary text-black" : "text-primary/60 hover:text-primary"}`}
            >
              EN
            </button>
            <div className="w-px bg-primary/30" />
            <button
              onClick={() => setLang("TR")}
              className={`px-3 py-1.5 transition-colors font-bold tracking-widest ${lang === "TR" ? "bg-primary text-black" : "text-primary/60 hover:text-primary"}`}
            >
              TR
            </button>
          </div>

          {/* TRL badge */}
          <button
            onClick={() => scrollTo("tech")}
            className="hidden sm:flex items-center font-mono text-[10px] font-bold tracking-wider text-primary border border-primary px-3 py-1.5 hover:bg-primary hover:text-black transition-colors"
          >
            {c.status}
          </button>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 border border-primary/40 bg-primary/5 font-mono text-[11px] text-primary tracking-[0.35em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            {c.sovereign}
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          </div>

          {/* Main headline */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <h1
              className="font-heading font-black uppercase tracking-tighter leading-none text-white glow-text-blue"
              style={{ fontSize: "clamp(5rem, 16vw, 14rem)" }}
            >
              {c.headline1}
            </h1>
            <h1
              className="font-heading font-black uppercase tracking-tighter leading-none text-primary glow-text"
              style={{ fontSize: "clamp(5rem, 16vw, 14rem)" }}
            >
              {c.headline2}
            </h1>
          </div>

          {/* Taglines */}
          <div className="flex flex-col gap-1">
            <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide">{c.sub}</p>
            <p className="text-base md:text-lg text-primary/70 font-mono">{c.tagline}</p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <button
              onClick={() => scrollTo("tech")}
              className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-black transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
              style={{ background: "#00F0FF" }}
            >
              {c.cta1}
            </button>
            <button
              onClick={() => scrollTo("roadmap")}
              className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-primary border border-primary hover:bg-primary hover:text-black transition-all"
            >
              {c.cta2}
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <div className="w-px h-12 bg-primary"></div>
          <div className="font-mono text-[10px] text-primary tracking-widest">SCROLL</div>
        </div>
      </section>

      {/* ===== TECH SECTION ===== */}
      <section id="tech" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">

        {/* Live Telemetry */}
        <div className="mb-16 max-w-3xl mx-auto">
          <LiveTelemetry />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
          {[
            { label: c.latencyLabel, value: "98.7", unit: "ns", desc: c.latencyDesc },
            { label: c.powerLabel, value: "0.31", unit: "W", desc: c.powerDesc },
            { label: c.effLabel, value: "16.8", unit: "µW/MHz", desc: c.effDesc },
          ].map((m, i) => (
            <div
              key={i}
              className="bg-black/50 border border-primary/20 p-6 text-center hover:border-primary transition-all hover:-translate-y-1 group"
              style={{ backdropFilter: "blur(4px)", borderRadius: "2px" }}
            >
              <div className="text-primary text-sm mb-3 tracking-widest">{m.label}</div>
              <div className="text-white font-black leading-none mb-1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                {m.value}
                <span className="text-primary" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)" }}>{m.unit}</span>
              </div>
              <div className="text-gray-500 text-xs mt-3">{m.desc}</div>
            </div>
          ))}
        </div>

        {/* Architecture */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary text-center tracking-widest mb-12">
            {c.arch}
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-primary/20 z-0" />

            {[
              { label: c.core, desc: c.coreDesc, node: "NODE_01", color: "border-l-primary", accent: "text-primary" },
              { label: c.secrad, desc: c.secradDesc, node: "NODE_02", color: "border-t-blue-500", accent: "text-blue-300" },
              { label: c.ebabil, desc: c.ebabilDesc, node: "NODE_03", color: "border-r-primary", accent: "text-primary" },
            ].map((node, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <div className="z-10 text-primary animate-pulse-cyan hidden md:block">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                )}
                <div className={`z-10 w-full md:w-64 bg-black border border-primary/25 p-6 hover:border-primary/60 transition-all ${node.color} ${i === 0 ? "border-l-4" : i === 1 ? "border-t-4" : "border-r-4"}`}>
                  <div className="font-mono text-[10px] text-primary/40 mb-2 tracking-widest">{node.node}</div>
                  <div className={`font-heading font-bold text-lg mb-2 ${node.accent}`}>{node.label}</div>
                  <div className="text-gray-400 text-xs whitespace-pre-line">{node.desc}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROADMAP ===== */}
      <section id="roadmap" className="py-20 bg-black/60 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white text-center tracking-widest mb-12">
            {c.milestones}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="border-l-2 border-primary pl-6">
              <div className="font-mono text-primary text-sm mb-1 tracking-widest">{c.m1Date}</div>
              <div className="text-xl font-heading font-bold text-white mb-2">{c.m1Title}</div>
              <div className="text-gray-400 text-sm leading-relaxed">{c.m1Desc}</div>
            </div>
            <div className="border-l-2 border-gray-700 pl-6">
              <div className="font-mono text-gray-500 text-sm mb-1 tracking-widest">{c.m2Date}</div>
              <div className="text-xl font-heading font-bold text-white/60 mb-2">{c.m2Title}</div>
              <div className="text-gray-500 text-sm leading-relaxed">{c.m2Desc}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-20 px-6 md:px-12 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-4">
          {c.contactTitle}
        </h2>
        <p className="text-primary/70 font-mono text-sm mb-8">{c.contactSub}</p>
        <a
          href="mailto:contact@noornexus.com"
          className="inline-block font-mono font-bold text-xs tracking-[0.3em] uppercase px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-black transition-all"
        >
          {c.contactCta}
        </a>
      </section>

      {/* ===== STRATEGIC PARTNERS ===== */}
      <section className="border-t border-primary/20 py-6 bg-black/80 text-center">
        <div className="font-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-3">
          {c.alignment}
        </div>
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 font-bold text-[11px] text-gray-400">
          <span>{c.partner1}</span>
          <span className="text-primary">|</span>
          <span>{c.partner2}</span>
          <span className="text-primary">|</span>
          <span>{c.partner3}</span>
        </div>
      </section>

      <footer className="bg-black py-5 text-center">
        <div className="font-mono text-[10px] text-gray-600 tracking-widest">{c.footerCopy}</div>
      </footer>
    </div>
  );
}
