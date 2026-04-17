import React, { useState, useEffect } from "react";
import noorLogo from "@assets/IMG_6261_1776456189076.jpeg";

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
        <span className="text-primary text-[10px] tracking-widest uppercase">Live Telemetry // NOOR-1 Core</span>
      </div>
      <div className="p-4 flex flex-col gap-2 min-h-[180px]">
        {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={`border-b border-primary/10 pb-1 last:border-0 ${i === 5 ? "text-green-400" : "text-primary/90"}`}>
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
      techTitle: "THE NOOR-1 CORE",
      techSub: "Hardware-agnostic, deterministic RTOS + hybrid photonic roadmap",
      node1Title: "Sovereign OS",
      node1Desc: "100% indigenous real-time kernel. ITAR/EAR-exempt, runs on any RISC-V/ARM/COTS hardware.",
      node1Feat: "98.7 ns deterministic latency",
      node2Title: "NOOR-1 Edge",
      node2Desc: "Co-Packaged Optics (CPO) hybrid accelerator. +30% UAV range on same battery.",
      node2Feat: "2027–2030 roadmap",
      node3Title: "SECRAD Shield",
      node3Desc: "Quantum-resistant hybrid security (classical + post-quantum). Hardware accelerated AES-256.",
      node3Feat: "NIST ML-KEM ready",
      compTitle: "COMPETITIVE EDGE",
      comp1: "1/5 BOM COST",
      comp1sub: "Compared to NVIDIA Jetson solutions",
      comp2: "35% EFFICIENCY GAIN",
      comp2sub: "From existing silicon via software optimisation",
      comp3: "ITAR/EAR EXEMPT",
      comp3sub: "100% indigenous IP, no export restrictions",
      arch: "SYSTEM ARCHITECTURE",
      milestones: "SOVEREIGN ROADMAP",
      milestoneSub: "From TRL-4+ to global leadership",
      m1Date: "2026",
      m1Label: "Phase 1",
      m1Title: "TRL-6 & Incorporation",
      m1Desc: "TEKNOFEST Acceleration Program: 1,000,000 TL investment, RISC-V field validation, incorporation.",
      m2Date: "2029",
      m2Label: "Phase 2",
      m2Title: "Hybrid Photonic Edge",
      m2Desc: "CPO-based NOOR-1 Edge, +30% UAV range, first pilot deployments.",
      m3Date: "2035+",
      m3Label: "Phase 3",
      m3Title: "NOOR-1 Quantum Core",
      m3Desc: "All-optical computing, zero-thermal signature, quantum mesh.",
      latencyLabel: "LATENCY_DELTA",
      latencyDesc: "Deterministic Inference Latency",
      latencyNote: "FPGA lab measurement, ±5 ns tolerance",
      powerLabel: "ACTIVE_POWER",
      powerDesc: "Active Power Consumption",
      powerNote: "10x more efficient than typical edge GPUs",
      effLabel: "CORE_EFFICIENCY",
      effDesc: "Record efficiency on RISC-V (UP201/301)",
      effNote: "SiFive/Upbeat collaboration",
      contactTitle: "JOIN THE SOVEREIGN MISSION",
      contactSub: "Embedded (TinyML), RF, mechanical engineers, and strategic investors — let's build the photonic future together.",
      teamCta: "APPLY FOR TEAM",
      investCta: "INVESTOR RELATIONS",
      alignment: "Strategic Research Alignment",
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
      techTitle: "NOOR-1 ÇEKİRDEK",
      techSub: "Donanım-bağımsız, deterministik RTOS + hibrit fotonik yol haritası",
      node1Title: "Egemen İşletim Sistemi",
      node1Desc: "Tamamen yerli gerçek zamanlı çekirdek. ITAR/EAR muafiyeti, her RISC-V/ARM/COTS donanımda çalışır.",
      node1Feat: "98.7 ns deterministik gecikme",
      node2Title: "NOOR-1 Uç",
      node2Desc: "Birleşik Paketlenmiş Optik (CPO) hibrit hızlandırıcı. Aynı pille +%30 İHA menzili.",
      node2Feat: "2027–2030 yol haritası",
      node3Title: "SECRAD Kalkanı",
      node3Desc: "Kuantum dirençli hibrit güvenlik. Donanım hızlandırmalı AES-256.",
      node3Feat: "NIST ML-KEM hazır",
      compTitle: "REKABETÇİ ÜSTÜNLÜK",
      comp1: "1/5 MALZEME MALİYETİ",
      comp1sub: "NVIDIA Jetson çözümlerine kıyasla",
      comp2: "%35 VERİMLİLİK ARTIŞI",
      comp2sub: "Yazılım optimizasyonu ile mevcut silikon üzerinde",
      comp3: "ITAR/EAR MUAFİYETİ",
      comp3sub: "Tamamen yerli fikri mülkiyet, ihracat kısıtı yok",
      arch: "SİSTEM MİMARİSİ",
      milestones: "EGEMEN YOL HARİTASI",
      milestoneSub: "TRL-4+'dan küresel liderliğe",
      m1Date: "2026",
      m1Label: "Aşama 1",
      m1Title: "TRL-6 & Şirketleşme",
      m1Desc: "TEKNOFEST Hızlandırma Programı: 1.000.000 TL yatırım, RISC-V saha doğrulaması, şirketleşme.",
      m2Date: "2029",
      m2Label: "Aşama 2",
      m2Title: "Hibrit Fotonik Uç",
      m2Desc: "CPO tabanlı NOOR-1 Uç, +%30 İHA menzili, ilk pilot konuşlanmalar.",
      m3Date: "2035+",
      m3Label: "Aşama 3",
      m3Title: "NOOR-1 Kuantum Çekirdeği",
      m3Desc: "Tam optik hesaplama, sıfır termal imza, kuantum ağı.",
      latencyLabel: "GECİKME_DELTASI",
      latencyDesc: "Deterministik Çıkarım Gecikmesi",
      latencyNote: "FPGA lab ölçümü, ±5 ns tolerans",
      powerLabel: "AKTİF_GÜÇ",
      powerDesc: "Aktif Güç Tüketimi",
      powerNote: "Tipik uç GPU'lardan 10x daha verimli",
      effLabel: "ÇEKİRDEK_VERİMLİLİĞİ",
      effDesc: "RISC-V üzerinde rekor verimlilik (UP201/301)",
      effNote: "SiFive/Upbeat iş birliği",
      contactTitle: "EGEMEN MISYONA KATIL",
      contactSub: "Gömülü (TinyML), RF, mekanik mühendisler ve stratejik yatırımcılar — fotonik geleceği birlikte inşa edelim.",
      teamCta: "EKİBE BAŞVUR",
      investCta: "YATIRIMCI İLİŞKİLERİ",
      alignment: "Stratejik Araştırma Uyumu",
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

      {/* ===== NAV ===== */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 border-b border-primary/20 px-4 md:px-8 py-0"
        style={{ background: "rgba(5,7,10,0.88)", backdropFilter: "blur(16px)" }}
      >
        <div className="max-w-screen-xl mx-auto flex items-center h-14 gap-3">
          <div className="flex items-center gap-3 flex-shrink-0">
            <img src={noorLogo} alt="NOOR NEXUS" className="w-8 h-8 object-contain" style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.7))" }} />
            <span className="font-heading font-black text-lg tracking-widest glow-text">NOOR<span className="text-primary">NEXUS</span></span>
            <span className="hidden lg:block font-mono text-[10px] text-primary/40 border-l border-primary/20 pl-3 ml-1">{c.sysId}</span>
          </div>
          <div className="flex-1" />
          <div className="hidden md:flex items-center gap-0">
            {c.nav.map((label, i) => (
              <button key={i} onClick={() => scrollTo(navIds[i])} className="font-mono text-[11px] font-bold tracking-widest text-primary/60 hover:text-primary px-3 py-1 transition-colors hover:bg-primary/10">
                {label}
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center font-mono text-[11px] text-primary/50 border border-primary/20 px-3 py-1 bg-black/40">{clock}</div>
          <div className="flex gap-0 font-mono text-xs border border-primary/40 overflow-hidden bg-black/60">
            <button onClick={() => setLang("EN")} className={`px-3 py-1.5 transition-colors font-bold tracking-widest ${lang === "EN" ? "bg-primary text-black" : "text-primary/60 hover:text-primary"}`}>EN</button>
            <div className="w-px bg-primary/30" />
            <button onClick={() => setLang("TR")} className={`px-3 py-1.5 transition-colors font-bold tracking-widest ${lang === "TR" ? "bg-primary text-black" : "text-primary/60 hover:text-primary"}`}>TR</button>
          </div>
          <button onClick={() => scrollTo("tech")} className="hidden sm:flex items-center font-mono text-[10px] font-bold tracking-wider text-primary border border-primary px-3 py-1.5 hover:bg-primary hover:text-black transition-colors">
            {c.status}
          </button>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 border border-primary/40 bg-primary/5 font-mono text-[11px] text-primary tracking-[0.35em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            {c.sovereign}
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <h1 className="font-heading font-black uppercase tracking-tighter leading-none text-white glow-text-blue" style={{ fontSize: "clamp(5rem, 16vw, 14rem)" }}>{c.headline1}</h1>
            <h1 className="font-heading font-black uppercase tracking-tighter leading-none text-primary glow-text" style={{ fontSize: "clamp(5rem, 16vw, 14rem)" }}>{c.headline2}</h1>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide">{c.sub}</p>
            <p className="text-base md:text-lg text-primary/70 font-mono">{c.tagline}</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <button onClick={() => scrollTo("tech")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-black transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]" style={{ background: "#00F0FF" }}>{c.cta1}</button>
            <button onClick={() => scrollTo("contact")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-primary border border-primary hover:bg-primary hover:text-black transition-all">{c.cta2}</button>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <div className="w-px h-12 bg-primary"></div>
          <div className="font-mono text-[10px] text-primary tracking-widest">SCROLL</div>
        </div>
      </section>

      {/* ===== METRICS STRIP ===== */}
      <section className="border-t border-b border-primary/20 bg-black/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-primary/15">
          {[
            { label: c.latencyLabel, value: "98.7", unit: "ns", desc: c.latencyDesc, note: c.latencyNote },
            { label: c.powerLabel, value: "0.31", unit: "W", desc: c.powerDesc, note: c.powerNote },
            { label: c.effLabel, value: "16.8", unit: "µW/MHz", desc: c.effDesc, note: c.effNote },
          ].map((m, i) => (
            <div key={i} className="p-8 text-center font-mono group cursor-default hover:bg-primary/5 transition-colors">
              <div className="text-primary text-xs mb-3 tracking-widest">{m.label}</div>
              <div className="text-white font-black leading-none mb-1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                {m.value}<span className="text-primary" style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)" }}>{m.unit}</span>
              </div>
              <div className="text-gray-400 text-xs mt-2">{m.desc}</div>
              <div className="text-gray-600 text-[10px] mt-1 italic">{m.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TECH: NOOR-1 CORE ===== */}
      <section id="tech" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-2">{c.techTitle}</h2>
          <p className="font-mono text-sm text-primary/60">{c.techSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { title: c.node1Title, desc: c.node1Desc, feat: c.node1Feat, color: "border-t-primary", accent: "text-primary" },
            { title: c.node2Title, desc: c.node2Desc, feat: c.node2Feat, color: "border-t-blue-500", accent: "text-blue-300" },
            { title: c.node3Title, desc: c.node3Desc, feat: c.node3Feat, color: "border-t-primary", accent: "text-primary" },
          ].map((node, i) => (
            <div key={i} className={`bg-black/60 border border-primary/20 border-t-4 ${node.color} p-6 hover:border-primary/50 transition-all`} style={{ backdropFilter: "blur(4px)" }}>
              <div className={`font-heading font-bold text-lg mb-3 ${node.accent}`}>{node.title}</div>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{node.desc}</p>
              <div className="flex items-center gap-2 font-mono text-xs text-primary/70 border-t border-primary/15 pt-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
                {node.feat}
              </div>
            </div>
          ))}
        </div>

        {/* Live Telemetry */}
        <div className="max-w-3xl mx-auto mb-16">
          <LiveTelemetry />
        </div>

        {/* Competitive Edge */}
        <div className="mb-4">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-primary text-center tracking-widest mb-8">{c.compTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { stat: c.comp1, sub: c.comp1sub },
              { stat: c.comp2, sub: c.comp2sub },
              { stat: c.comp3, sub: c.comp3sub },
            ].map((item, i) => (
              <div key={i} className="border border-primary/20 bg-black/40 p-6 text-center hover:border-primary transition-colors">
                <div className="font-heading font-black text-white text-lg mb-2 glow-text">{item.stat}</div>
                <div className="font-mono text-xs text-gray-400">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* System Architecture */}
        <div className="mt-16">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-primary text-center tracking-widest mb-10">{c.arch}</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-primary/20 z-0" />
            {[
              { label: c.core, desc: c.coreDesc, node: "NODE_01", border: "border-l-4 border-l-primary", accent: "text-primary" },
              { label: c.secrad, desc: c.secradDesc, node: "NODE_02", border: "border-t-4 border-t-blue-500", accent: "text-blue-300" },
              { label: c.ebabil, desc: c.ebabilDesc, node: "NODE_03", border: "border-r-4 border-r-primary", accent: "text-primary" },
            ].map((node, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <div className="z-10 text-primary animate-pulse-cyan hidden md:block">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </div>
                )}
                <div className={`z-10 w-full md:w-64 bg-black border border-primary/25 p-6 hover:border-primary/60 transition-all ${node.border}`} style={{ boxShadow: "0 0 20px rgba(0,240,255,0.06)" }}>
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
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-2">{c.milestones}</h2>
            <p className="font-mono text-sm text-primary/60">{c.milestoneSub}</p>
          </div>

          <div className="relative flex flex-col gap-0">
            <div className="hidden md:block absolute left-[7px] top-4 bottom-4 w-[2px] bg-primary/20" />
            {[
              { date: c.m1Date, label: c.m1Label, title: c.m1Title, desc: c.m1Desc, active: true },
              { date: c.m2Date, label: c.m2Label, title: c.m2Title, desc: c.m2Desc, active: false },
              { date: c.m3Date, label: c.m3Label, title: c.m3Title, desc: c.m3Desc, active: false },
            ].map((m, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row gap-4 md:gap-8 py-8 border-b border-white/5 last:border-0 ${i > 0 ? "pl-0 md:pl-2" : ""}`}>
                <div className="hidden md:flex items-start pt-1">
                  <div className={`w-4 h-4 rounded-full flex-shrink-0 ${m.active ? "bg-primary shadow-[0_0_10px_rgba(0,240,255,0.5)]" : "bg-gray-800 border border-gray-700"}`} />
                </div>
                <div className="md:pl-4 flex-1">
                  <div className={`font-mono text-xs mb-1 tracking-widest ${m.active ? "text-primary" : "text-gray-500"}`}>
                    {m.label} — {m.date}
                  </div>
                  <div className={`text-xl font-heading font-bold mb-2 ${m.active ? "text-white" : "text-white/50"}`}>{m.title}</div>
                  <div className={`text-sm leading-relaxed ${m.active ? "text-gray-400" : "text-gray-600"}`}>{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-4">{c.contactTitle}</h2>
          <p className="text-primary/70 font-mono text-sm mb-10 max-w-xl mx-auto leading-relaxed">{c.contactSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="mailto:team@noornexus.com" className="inline-block font-mono font-bold text-xs tracking-[0.3em] uppercase px-8 py-4 text-black transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]" style={{ background: "#00F0FF" }}>
              {c.teamCta}
            </a>
            <a href="mailto:invest@noornexus.com" className="inline-block font-mono font-bold text-xs tracking-[0.3em] uppercase px-8 py-4 border border-primary text-primary hover:bg-primary hover:text-black transition-all">
              {c.investCta}
            </a>
          </div>
          <div className="font-mono text-[11px] text-gray-600 flex flex-wrap justify-center gap-4">
            <span>contact@noornexus.com</span>
            <span className="text-primary/30">·</span>
            <span>invest@noornexus.com</span>
            <span className="text-primary/30">·</span>
            <span>telemetry.noornexus.space</span>
          </div>
        </div>
      </section>

      {/* ===== PARTNERS FOOTER ===== */}
      <section className="border-t border-primary/20 py-6 bg-black/80 text-center">
        <div className="font-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-3">{c.alignment}</div>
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
