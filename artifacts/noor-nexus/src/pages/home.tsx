import React, { useState, useEffect, useRef } from "react";
import crystalLogo from "@assets/IMG_6261_1776516338506.jpeg";
import noorLogo from "@assets/IMG_6261_1776456189076.jpeg";
import manifestoVideo from "@assets/gemini_generated_video_021475F5_1776628630969.mov";

const VIDEO_SRC = manifestoVideo;

const BOOT_LINES: Record<"EN"|"TR", string[]> = {
  EN: [
    "> System: Sovereign OS v1.0 | NOOR-1 Core Active",
    "> SECRAD Quantum Seal: ENGAGED",
    "> Latency: 98.7 ns (Deterministic) | Jitter: <5ms",
    "> Power Draw: 0.31W | Thermal Delta: +2.4°C",
    "> RISC-V Optimized | 16.8 µW/MHz/DMIPS",
    "> Target: TEKNOFEST 1.000.000 TL Accelerator",
    "> Connection to Gazi Univ Photonics: STABLE",
    "> Sovereign Core: ONLINE",
  ],
  TR: [
    "> Sistem: Sovereign OS v1.0 | NOOR-1 Çekirdek Aktif",
    "> SECRAD Kuantum Mührü: DEVREYE ALINDI",
    "> Gecikme: 98.7 ns (Deterministik) | Sapma: <5ms",
    "> Güç Tüketimi: 0.31W | Isıl Artış: +2.4°C",
    "> RISC-V Optimize | 16.8 µW/MHz/DMIPS",
    "> Hedef: TEKNOFEST 1.000.000 TL Hızlandırıcı",
    "> Gazi Üni. Fotonik Bağlantısı: KARARLI",
    "> Egemen Çekirdek: ÇEVRİMİÇİ",
  ],
};

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setTime(`${String(n.getUTCHours()).padStart(2,"0")}:${String(n.getUTCMinutes()).padStart(2,"0")}:${String(n.getUTCSeconds()).padStart(2,"0")} UTC`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function BootTerminal({ lang }: { lang: "EN" | "TR" }) {
  const [lines, setLines] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const idx = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Reset on language change
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setLines([]);
    setDone(false);
    idx.current = 0;

    function next() {
      const msgs = BOOT_LINES[lang];
      if (idx.current < msgs.length) {
        const line = msgs[idx.current];
        setLines(prev => [...prev, line]);
        idx.current++;
        timeoutRef.current = setTimeout(next, Math.random() * 500 + 300);
      } else {
        setDone(true);
      }
    }
    timeoutRef.current = setTimeout(next, 600);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [lang]);

  return (
    <div className="bg-[#0A0D14] border border-primary/30 p-4 font-mono text-xs shadow-2xl h-full min-h-[240px]">
      <div className="flex gap-2 mb-3 border-b border-primary/20 pb-2 items-center">
        <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
        <span className="text-gray-500 ml-2 text-[11px]">noor@nexus-terminal:~</span>
      </div>
      <div className="text-primary flex flex-col gap-1">
        {lines.map((l, i) => (
          <div key={`${lang}-${i}`} className={l.includes("ONLINE") || l.includes("ÇEVRİMİÇİ") ? "text-green-400" : "text-primary/90"}>{l}</div>
        ))}
        {!done && (
          <div className="flex items-center gap-1">
            <span className="w-2 h-3 bg-primary/80 animate-pulse inline-block"></span>
          </div>
        )}
        {done && <div className="animate-pulse text-primary/50">_ </div>}
      </div>
    </div>
  );
}

const TRANSLATIONS = {
  EN: {
    sysId: "System_ID: NN-2026 // Sovereign_OS v4.0",
    navLinks: ["HOME", "TECH", "ECOSYSTEM", "ROADMAP", "CONTACT"],
    status: "TRL-4 VALIDATED",
    badge: "SOVEREIGN EDGE AI",
    headline1: "NOOR", headline2: "NEXUS",
    sub: "Deterministic. Lightweight. Sovereign.",
    tagline: "98.7 ns edge AI for next-gen autonomous systems.",
    cta1: "EXPLORE TECHNOLOGY", cta2: "JOIN MISSION",
    beyondSilicon: "BEYOND SILICON",
    manifesto: "We do not burn fuel; we vibrate the light.",
    lat: "LATENCY", latDesc: "Deterministic execution",
    pwr: "ACTIVE POWER", pwrDesc: "10× edge GPU efficiency",
    eff: "EFFICIENCY", effDesc: "RISC-V Optimized (UP201/301)",
    techTitle: "THE NOOR-1 CORE",
    techSub: "Hardware-agnostic, deterministic RTOS + hybrid photonic roadmap",
    n1t: "Sovereign OS", n1d: "100% indigenous real-time kernel. ITAR/EAR-exempt, runs on any RISC-V/ARM/COTS hardware.", n1f: "98.7 ns deterministic latency",
    n2t: "NOOR-1 Edge", n2d: "Co-Packaged Optics (CPO) hybrid accelerator. +30% UAV range on same battery.", n2f: "2027–2030 roadmap",
    n3t: "SECRAD Shield", n3d: "Quantum-resistant hybrid security (classical + post-quantum). Hardware accelerated AES-256.", n3f: "NIST ML-KEM ready",
    compTitle: "COMPETITIVE EDGE",
    c1: "1/5 BOM COST", c1s: "vs NVIDIA Jetson solutions",
    c2: "35% EFFICIENCY GAIN", c2s: "From existing silicon via software optimisation",
    c3: "ITAR/EAR EXEMPT", c3s: "100% indigenous IP, no export restrictions",
    arch: "SYSTEM ARCHITECTURE",
    core: "NOOR-1 CORE", coreDesc: "Sovereign Edge OS\nRISC-V / Bare-metal",
    secrad: "SECRAD SHIELD", secradDesc: "AES-256 GCM Engine\nQuantum Resistance",
    ebabil: "EBABIL SWARM", ebabilDesc: "Decentralized Mesh\nUAV Synchronization",
    teknofestLabel: "TEKNOFEST 2026: 1,000,000 TL Accelerator Target",
    teknofestSub: "TRL-4 validated \u2192 TRL-6 field tests with RISC-V",
    roadTitle: "TARGET MILESTONES", roadSub: "From TRL-4+ to global leadership",
    m1y: "2026", m1t: "TRL-6 & Incorporation", m1d: "1,000,000 TL TEKNOFEST Accelerator Investment. RISC-V field validation.",
    ecosystemTitle: "SOVEREIGN ECOSYSTEM",
    ecosystemSub: "One Core. Six Dominance Domains.",
    ecosystemItems: [
      { icon: "🛰️", title: "NOOR-SAT", desc: "Celestial quantum-secure satellite operations running on bare-metal RISC-V." },
      { icon: "🛸", title: "EBABIL-AI", desc: "Decentralized mesh intelligence for autonomous UAV swarms with zero single point of failure." },
      { icon: "🌊", title: "KAYI-SU V3", desc: "Underwater autonomy using QUTSAL energy recovery algorithms for extended deep-sea missions." },
      { icon: "🛡️", title: "SECRAD SHIELD", desc: "Hardware-backed quantum-resistant hybrid cryptography for critical edge systems." },
      { icon: "⛓️", title: "NOOR-LEDGER", desc: "Sovereign financial fabric sealed with SECRAD quantum-resistant settlement logic." },
      { icon: "🧬", title: "NOOR-HEAL", desc: "Edge-AI biological defense layer for rapid anomaly detection and autonomous response." },
    ],
    m2y: "2029", m2t: "Hybrid Photonic Edge", m2d: "CPO-based NOOR-1 Edge acceleration utilizing domestic Germanium infrastructure and increasing UAV operational range by 30%.",
    m3y: "2035+", m3t: "NOOR-1 Quantum Core", m3d: "All-optical computing, zero-thermal signature, quantum mesh.",
    contactTitle: "JOIN THE SOVEREIGN MISSION",
    contactSub: "Embedded (TinyML), RF, mechanical engineers, and strategic investors — let's build the photonic future together.",
    teamCta: "APPLY FOR TEAM", investCta: "INVESTOR RELATIONS",
    alignment: "Strategic Research Alignment",
    p1: "GAZI UNIVERSITY PHOTONICS CENTER", p2: "DOMESTIC GERMANIUM (ASELSAN RQ)", p3: "TEKNOFEST ACCELERATOR",
    footer: "CLASSIFIED LEVEL 1 // NOOR NEXUS SOVEREIGN INTELLIGENCE // 2026",
  },
  TR: {
    sysId: "Sistem_KN: NN-2026 // Egemen_İS v4.0",
    navLinks: ["ANA SAYFA", "TEKNİK", "EKOSİSTEM", "YOL HARİTASI", "İLETİŞİM"],
    status: "TRL-4 ONAYLI",
    badge: "EGEMEN UÇ YAPAY ZEKASI",
    headline1: "NOOR", headline2: "NEXUS",
    sub: "Deterministik. Hafif. Egemen.",
    tagline: "Yeni nesil otonom sistemler için 98.7 ns uç yapay zekası.",
    cta1: "TEKNOLOJİYİ KEŞFET", cta2: "MİSYONA KATIL",
    beyondSilicon: "SİLİKONUN ÖTESİNDE",
    manifesto: "Yakıt yakmıyoruz; ışığı titreştiriyoruz.",
    lat: "GECİKME", latDesc: "Deterministik yürütme",
    pwr: "AKTİF GÜÇ", pwrDesc: "Uç GPU'ya 10× daha verimli",
    eff: "VERİMLİLİK", effDesc: "RISC-V Optimize (UP201/301)",
    techTitle: "NOOR-1 ÇEKİRDEK",
    techSub: "Donanım-bağımsız, deterministik RTOS + hibrit fotonik yol haritası",
    n1t: "Egemen İşletim Sistemi", n1d: "Tamamen yerli gerçek zamanlı çekirdek. ITAR/EAR muafiyeti, her RISC-V/ARM/COTS donanımda çalışır.", n1f: "98.7 ns deterministik gecikme",
    n2t: "NOOR-1 Uç", n2d: "Birleşik Paketlenmiş Optik (CPO) hibrit hızlandırıcı. Aynı pille +%30 İHA menzili.", n2f: "2027–2030 yol haritası",
    n3t: "SECRAD Kalkanı", n3d: "Kuantum dirençli hibrit güvenlik. Donanım hızlandırmalı AES-256.", n3f: "NIST ML-KEM hazır",
    compTitle: "REKABETÇİ ÜSTÜNLÜK",
    c1: "1/5 MALZEME MALİYETİ", c1s: "NVIDIA Jetson çözümlerine kıyasla",
    c2: "%35 VERİMLİLİK ARTIŞI", c2s: "Yazılım optimizasyonu ile mevcut silikon üzerinde",
    c3: "ITAR/EAR MUAFİYETİ", c3s: "Tamamen yerli fikri mülkiyet, ihracat kısıtı yok",
    arch: "SİSTEM MİMARİSİ",
    core: "NOOR-1 ÇEKİRDEK", coreDesc: "Egemen Uç İşletim Sistemi\nRISC-V / Bare-metal",
    secrad: "SECRAD KALKANI", secradDesc: "AES-256 GCM Motoru\nKuantum Direnci",
    ebabil: "EBABİL SÜRÜSÜ", ebabilDesc: "Merkeziyetsiz Mesh\nİHA Senkronizasyonu",
    teknofestLabel: "TEKNOFEST 2026: 1.000.000 TL Hızlandırma Hedefi",
    teknofestSub: "TRL-4 onaylı \u2192 RISC-V ile TRL-6 saha testleri",
    roadTitle: "HEDEF KİLOMETRE TAŞLARI", roadSub: "TRL-4+'dan küresel liderliğe",
    m1y: "2026", m1t: "TRL-6 & Şirketleşme", m1d: "1.000.000 TL TEKNOFEST Hızlandırma Yatırımı. RISC-V saha validasyonu.",
    ecosystemTitle: "EGEMEN EKOSİSTEM",
    ecosystemSub: "Tek çekirdek. Altı hakimiyet alanı.",
    ecosystemItems: [
      { icon: "🛰️", title: "NOOR-SAT", desc: "Bare-metal RISC-V üzerinde çalışan kuantum-güvenli model uydu operasyonları." },
      { icon: "🛸", title: "EBABIL-AI", desc: "Otonom İHA sürüleri için merkeziyetsiz ağ zekası ve sıfır tek nokta hata riski." },
      { icon: "🌊", title: "KAYI-SU V3", desc: "Uzun süreli derin deniz görevleri için QUTSAL enerji geri kazanımlı su altı otonomisi." },
      { icon: "🛡️", title: "SECRAD SHIELD", desc: "Kritik uç sistemler için donanım destekli kuantum-dirençli hibrit kriptografi." },
      { icon: "⛓️", title: "NOOR-LEDGER", desc: "SECRAD kuantum-dirençli mutabakat mantığıyla mühürlenmiş egemen finansal ağ." },
      { icon: "🧬", title: "NOOR-HEAL", desc: "Hızlı anomali tespiti ve otonom müdahale için Edge-AI biyolojik savunma katmanı." },
    ],
    m2y: "2029", m2t: "Hibrit Fotonik Uç", m2d: "Yerli Germanyum altyapısı ile CPO tabanlı NOOR-1 Edge fotonik hızlandırma ve İHA operasyonel menzilinde %30 artış.",
    m3y: "2035+", m3t: "NOOR-1 Kuantum Çekirdeği", m3d: "Tam optik hesaplama, sıfır termal imza, kuantum ağı.",
    contactTitle: "EGEMEN MİSYONA KATIL",
    contactSub: "Gömülü (TinyML), RF, mekanik mühendisler ve stratejik yatırımcılar — fotonik geleceği birlikte inşa edelim.",
    teamCta: "EKİBE BAŞVUR", investCta: "YATIRIMCI İLİŞKİLERİ",
    alignment: "Stratejik Araştırma Uyumu",
    p1: "GAZİ ÜNİVERSİTESİ FOTONİK MERKEZİ", p2: "YERLİ GERMANYUM (ASELSAN RQ)", p3: "TEKNOFEST HIZLANDIRICI",
    footer: "GİZLİLİK SEVİYESİ 1 // NOOR NEXUS EGEMEN ZEKA // 2026",
  },
};

const NAV_IDS = ["home", "tech", "ecosystem", "roadmap", "contact"];

export default function Home() {
  const [lang, setLang] = useState<"EN" | "TR">("EN");
  const clock = useClock();
  const c = TRANSLATIONS[lang];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#030508] text-[#e0e4f0] relative overflow-x-hidden">

      {/* Grid bg */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(rgba(0,240,255,0.04) 1px, transparent 1px),linear-gradient(90deg, rgba(0,240,255,0.04) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
      {/* Scanline */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden mix-blend-screen">
        <div className="w-full animate-scanline" style={{ height: "120px", background: "linear-gradient(0deg, rgba(0,240,255,0) 0%, rgba(0,240,255,0.06) 50%, rgba(0,240,255,0) 100%)" }} />
      </div>

      {/* ══════════ FIXED LANG TOGGLE (always visible) ══════════ */}
      <div className="fixed bottom-6 right-6 z-[999] flex gap-0 shadow-2xl" style={{ boxShadow: "0 0 30px rgba(0,240,255,0.25)" }}>
        <button
          onClick={() => setLang("EN")}
          className="font-mono font-black text-sm tracking-widest px-5 py-3 transition-all border-r-0"
          style={{
            background: lang === "EN" ? "#00F0FF" : "rgba(3,5,10,0.95)",
            color: lang === "EN" ? "#000" : "rgba(0,240,255,0.7)",
            border: "2px solid #00F0FF",
            borderRight: "1px solid rgba(0,240,255,0.3)",
          }}
        >EN</button>
        <button
          onClick={() => setLang("TR")}
          className="font-mono font-black text-sm tracking-widest px-5 py-3 transition-all"
          style={{
            background: lang === "TR" ? "#00F0FF" : "rgba(3,5,10,0.95)",
            color: lang === "TR" ? "#000" : "rgba(0,240,255,0.7)",
            border: "2px solid #00F0FF",
            borderLeft: "1px solid rgba(0,240,255,0.3)",
          }}
        >TR</button>
      </div>

      {/* ══════════ NAV ══════════ */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-primary/20 px-4 md:px-8 h-14 flex items-center" style={{ background: "rgba(5,7,10,0.90)", backdropFilter: "blur(16px)" }}>
        <div className="max-w-screen-xl mx-auto flex items-center w-full gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src={noorLogo} alt="N" className="w-8 h-8 object-contain" style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.7))" }} />
            <span className="font-heading font-black text-lg tracking-widest" style={{ textShadow: "0 0 12px rgba(0,240,255,0.4)" }}>
              NOOR<span style={{ color: "#00F0FF" }}>NEXUS</span>
            </span>
            <span className="hidden xl:block font-mono text-[10px] text-primary/40 border-l border-primary/20 pl-3 ml-1">{c.sysId}</span>
          </div>
          <div className="flex-1" />
          {/* Nav links */}
          <div className="hidden md:flex items-center">
            {c.navLinks.map((label, i) => (
              <button key={i} onClick={() => scrollTo(NAV_IDS[i])} className="font-mono text-[11px] font-bold tracking-widest px-3 py-1 transition-colors" style={{ color: "rgba(0,240,255,0.6)" }} onMouseEnter={e => (e.currentTarget.style.color = "#00F0FF")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(0,240,255,0.6)")}>
                {label}
              </button>
            ))}
          </div>
          {/* Clock */}
          <div className="hidden lg:flex font-mono text-[11px] border border-primary/20 px-3 py-1 bg-black/40" style={{ color: "rgba(0,240,255,0.5)" }}>{clock}</div>
          {/* EN/TR TOGGLE */}
          <div className="flex items-center border border-primary/50 overflow-hidden bg-black/70 font-mono text-xs font-bold">
            <button
              onClick={() => setLang("EN")}
              className="px-3 py-2 tracking-widest transition-all"
              style={{ background: lang === "EN" ? "#00F0FF" : "transparent", color: lang === "EN" ? "#000" : "rgba(0,240,255,0.6)" }}
            >EN</button>
            <div className="w-px h-full bg-primary/30" />
            <button
              onClick={() => setLang("TR")}
              className="px-3 py-2 tracking-widest transition-all"
              style={{ background: lang === "TR" ? "#00F0FF" : "transparent", color: lang === "TR" ? "#000" : "rgba(0,240,255,0.6)" }}
            >TR</button>
          </div>
          <button onClick={() => scrollTo("tech")} className="hidden sm:flex font-mono text-[10px] font-bold tracking-wider border px-3 py-1.5 transition-all" style={{ color: "#00F0FF", borderColor: "#00F0FF" }} onMouseEnter={e => { e.currentTarget.style.background="#00F0FF"; e.currentTarget.style.color="#000"; }} onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#00F0FF"; }}>
            {c.status}
          </button>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-14">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 border border-primary/40 bg-primary/5 font-mono text-[11px] tracking-[0.35em] uppercase" style={{ color: "#00F0FF" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            {c.badge}
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <h1 className="font-heading font-black uppercase tracking-tighter leading-none text-white" style={{ fontSize: "clamp(4rem, 14vw, 12rem)", textShadow: "0 0 10px rgba(0,68,255,0.5), 0 0 30px rgba(0,68,255,0.3)" }}>{c.headline1}</h1>
            <h1 className="font-heading font-black uppercase tracking-tighter leading-none" style={{ fontSize: "clamp(4rem, 14vw, 12rem)", color: "#00F0FF", textShadow: "0 0 10px rgba(0,240,255,0.6), 0 0 30px rgba(0,240,255,0.3)" }}>{c.headline2}</h1>
          </div>
          <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide">{c.sub}</p>
          <p className="text-base md:text-lg font-mono" style={{ color: "rgba(0,240,255,0.7)" }}>{c.tagline}</p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <button onClick={() => scrollTo("tech")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-black transition-all" style={{ background: "#00F0FF" }} onMouseEnter={e => e.currentTarget.style.boxShadow="0 0 30px rgba(0,240,255,0.5)"} onMouseLeave={e => e.currentTarget.style.boxShadow="none"}>
              {c.cta1}
            </button>
            <button onClick={() => scrollTo("contact")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 border transition-all" style={{ color: "#00F0FF", borderColor: "#00F0FF" }} onMouseEnter={e => { e.currentTarget.style.background="#00F0FF"; e.currentTarget.style.color="#000"; }} onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#00F0FF"; }}>
              {c.cta2}
            </button>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <div className="w-px h-12 bg-primary"></div>
          <div className="font-mono text-[10px] text-primary tracking-widest">SCROLL</div>
        </div>
      </section>

      {/* ══════════ VIDEO / BEYOND SILICON ══════════ */}
      <section className="py-20 px-6 border-t border-primary/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: text + terminal */}
          <div className="flex flex-col gap-6">
            <h2
              className="font-heading font-black uppercase tracking-tighter leading-none"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)", background: "linear-gradient(90deg,#fff 0%,#b2f5ff 50%,#00F0FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
            >{c.beyondSilicon}</h2>
            <p className="text-xl md:text-2xl text-gray-300 font-light border-l-2 pl-4" style={{ borderColor: "#00F0FF", textShadow: "0 0 20px rgba(0,240,255,0.3)" }}>
              {c.manifesto}
            </p>
            <BootTerminal lang={lang} />
            {/* AES status badge */}
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest border border-primary/30 bg-black/60 px-4 py-2 w-fit" style={{ color: "#00F0FF", backdropFilter: "blur(4px)" }}>
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              {lang === "EN" ? "AES-256 GCM ENCRYPTED // MISSION READY" : "AES-256 GCM ŞİFRELİ // GÖREVE HAZIR"}
            </div>
          </div>

          {/* RIGHT: video HUD */}
          <div className="video-hud shadow-2xl" style={{ boxShadow: "0 0 60px rgba(0,240,255,0.15)" }}>
            <div className="bg-black overflow-hidden relative" style={{ aspectRatio: "16/9" }}>
              <div className="absolute top-3 left-4 z-20 font-mono text-[9px] bg-black/90 px-3 py-1 border border-primary/50" style={{ color: "#00F0FF", letterSpacing: "3px" }}>
                ◢ NOOR-1 CORE TELEMETRY ◣
              </div>
              <video
                src={VIDEO_SRC}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                style={{ display: "block" }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* ══════════ METRICS ══════════ */}
      <section className="border-t border-b border-primary/20 bg-black/40">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y-0 md:divide-x divide-primary/15">
          {[
            { label: c.lat, value: "98.7", unit: "ns", desc: c.latDesc },
            { label: c.pwr, value: "0.31", unit: "W", desc: c.pwrDesc },
            { label: c.eff, value: "16.8", unit: "µW/MHz", desc: c.effDesc },
            { label: lang === "EN" ? "SOVEREIGNTY" : "EGEMENLİK", value: "ITAR", unit: "-FREE", desc: lang === "EN" ? "100% indigenous IP" : "%100 Yerli Fikri Mülkiyet" },
          ].map((m, i) => (
            <div key={i} className="p-6 md:p-8 text-center font-mono cursor-default hover:bg-primary/5 transition-colors border border-primary/10">
              <div className="text-xs mb-3 tracking-widest" style={{ color: "#00F0FF" }}>{m.label}</div>
              <div className="text-white font-black leading-none mb-1" style={{ fontSize: i === 3 ? "clamp(1.5rem, 3vw, 2.5rem)" : "clamp(2rem, 4vw, 3.5rem)" }}>
                {m.value}<span style={{ color: "#00F0FF", fontSize: "clamp(0.75rem, 1.5vw, 1.2rem)" }}>{m.unit}</span>
              </div>
              <div className="text-gray-500 text-xs mt-2">{m.desc}</div>
              {i === 0 && <div className="font-mono text-[9px] text-gray-600 mt-1">*FPGA bare-metal ±5ns</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ TECH ══════════ */}
      <section id="tech" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-2">{c.techTitle}</h2>
          <p className="font-mono text-sm" style={{ color: "rgba(0,240,255,0.55)" }}>{c.techSub}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { t: c.n1t, d: c.n1d, f: c.n1f, accent: "#00F0FF", border: "border-t-4 border-t-primary" },
            { t: c.n2t, d: c.n2d, f: c.n2f, accent: "#93c5fd", border: "border-t-4 border-t-blue-400" },
            { t: c.n3t, d: c.n3d, f: c.n3f, accent: "#00F0FF", border: "border-t-4 border-t-primary" },
          ].map((n, i) => (
            <div key={i} className={`bg-black/60 border border-primary/20 ${n.border} p-6 hover:border-primary/50 transition-all`} style={{ backdropFilter: "blur(4px)" }}>
              <div className="font-heading font-bold text-lg mb-3" style={{ color: n.accent }}>{n.t}</div>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{n.d}</p>
              <div className="flex items-center gap-2 font-mono text-xs border-t border-primary/15 pt-3" style={{ color: "rgba(0,240,255,0.65)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>{n.f}
              </div>
            </div>
          ))}
        </div>

        {/* TEKNOFEST Highlight Card */}
        <div className="mb-10 p-6 md:p-8" style={{ background: "linear-gradient(90deg, rgba(0,240,255,0.07) 0%, rgba(0,102,255,0.07) 100%)", borderLeft: "5px solid #00F0FF" }}>
          <div className="font-heading font-bold text-xl text-white mb-1">{c.teknofestLabel}</div>
          <div className="font-mono text-sm mb-3" style={{ color: "#aaccff" }}>{c.teknofestSub}</div>
          <div className="border-t border-primary/20 pt-3 flex flex-wrap gap-4">
            <div className="font-mono text-[10px] tracking-widest flex items-center gap-2" style={{ color: "#00F0FF" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
              {c.p1}
            </div>
            <div className="font-mono text-[10px] tracking-widest flex items-center gap-2" style={{ color: "#aaccff" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
              {c.p2}
            </div>
          </div>
        </div>

        {/* Competitive Edge */}
        <div className="mb-16">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-center tracking-widest mb-8" style={{ color: "#00F0FF" }}>{c.compTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[{ s: c.c1, sub: c.c1s }, { s: c.c2, sub: c.c2s }, { s: c.c3, sub: c.c3s }].map((item, i) => (
              <div key={i} className="border border-primary/20 bg-black/40 p-6 text-center hover:border-primary transition-colors">
                <div className="font-heading font-black text-white text-lg mb-2" style={{ textShadow: "0 0 10px rgba(0,240,255,0.4)" }}>{item.s}</div>
                <div className="font-mono text-xs text-gray-400">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* System Architecture */}
        <div>
          <h2 className="text-xl md:text-2xl font-heading font-bold text-center tracking-widest mb-10" style={{ color: "#00F0FF" }}>{c.arch}</h2>
          <div className="flex flex-col md:flex-row items-center justify-center">
            {[
              { l: c.core, d: c.coreDesc, accent: "#00F0FF", border: "4px solid transparent", borderLeft: "4px solid #00F0FF", bg: "#000" },
              null,
              { l: c.secrad, d: c.secradDesc, accent: "#93c5fd", border: "4px solid transparent", borderTop: "4px solid #3b82f6", bg: "rgba(0,240,255,0.04)" },
              null,
              { l: c.ebabil, d: c.ebabilDesc, accent: "#00F0FF", border: "4px solid transparent", borderRight: "4px solid #00F0FF", bg: "#000" },
            ].map((node, i) => {
              if (!node) return (
                <React.Fragment key={i}>
                  <div className="hidden md:block text-2xl mx-4 animate-pulse" style={{ color: "#00F0FF" }}>&#8594;</div>
                  <div className="md:hidden text-2xl my-2 animate-pulse" style={{ color: "#00F0FF" }}>&#8595;</div>
                </React.Fragment>
              );
              return (
                <div key={i} className="w-full md:w-52 p-6 text-center font-mono border border-primary/20 hover:border-primary/50 transition-all" style={{ background: node.bg, borderLeftColor: node.borderLeft ? "#00F0FF" : undefined, borderTopColor: node.borderTop ? "#3b82f6" : undefined, borderRightColor: node.borderRight ? "#00F0FF" : undefined }}>
                  <div className="font-heading font-bold text-base mb-2" style={{ color: node.accent }}>{node.l}</div>
                  <div className="text-gray-400 text-xs whitespace-pre-line">{node.d}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="ecosystem" className="py-24 px-6 md:px-12 border-t border-primary/10 bg-[#03050A]/80 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 w-[650px] h-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl md:text-5xl font-black tracking-tighter text-white mb-4 glow-text">{c.ecosystemTitle}</h2>
            <div className="h-1 w-24 mx-auto mb-5" style={{ background: "#00F0FF" }} />
            <p className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase" style={{ color: "#00F0FF" }}>{c.ecosystemSub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.ecosystemItems.map((item, i) => (
              <div key={item.title} className={`group border border-primary/15 bg-black/50 p-7 md:p-8 hover:border-primary/60 transition-all ${i === 4 ? "lg:col-span-2" : ""}`} style={{ boxShadow: "0 0 25px rgba(0,240,255,0.08)", backdropFilter: "blur(5px)" }}>
                <div className="text-4xl mb-5 grayscale group-hover:grayscale-0 transition-transform group-hover:scale-110 origin-left">{item.icon}</div>
                <h3 className="font-heading text-xl font-bold text-white mb-3 tracking-wider">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ROADMAP ══════════ */}
      <section id="roadmap" className="py-20 bg-black border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-2">{c.roadTitle}</h2>
            <p className="font-mono text-sm" style={{ color: "rgba(0,240,255,0.55)" }}>{c.roadSub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Timeline */}
            <div className="space-y-8 border-l border-primary/20 pl-6">
              {[
                { y: c.m1y, t: c.m1t, d: c.m1d, active: true },
                { y: c.m2y, t: c.m2t, d: c.m2d, active: false },
                { y: c.m3y, t: c.m3t, d: c.m3d, active: false },
              ].map((m, i) => (
                <div key={i} className="relative">
                  <div className={`absolute -left-[29px] top-1 w-3 h-3 rounded-full ${m.active ? "bg-primary" : "bg-gray-800 border border-gray-700"}`} style={m.active ? { boxShadow: "0 0 10px rgba(0,240,255,0.6)" } : {}} />
                  <div className="font-mono text-xs mb-1 tracking-widest" style={{ color: m.active ? "#00F0FF" : "#4b5563" }}>{m.y}</div>
                  <h3 className="font-heading text-xl font-bold mb-1" style={{ color: m.active ? "rgba(0,240,255,0.9)" : "#6b7280" }}>{m.t}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: m.active ? "#9ca3af" : "#4b5563" }}>{m.d}</p>
                </div>
              ))}
            </div>
            {/* Boot Terminal */}
            <BootTerminal lang={lang} />
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" className="py-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-widest mb-4">{c.contactTitle}</h2>
          <p className="font-mono text-sm mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: "rgba(0,240,255,0.65)" }}>{c.contactSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="mailto:team@noornexus.com" className="inline-block font-mono font-bold text-xs tracking-[0.3em] uppercase px-8 py-4 text-black transition-all" style={{ background: "#00F0FF" }}>{c.teamCta}</a>
            <a href="mailto:invest@noornexus.com" className="inline-block font-mono font-bold text-xs tracking-[0.3em] uppercase px-8 py-4 border transition-all" style={{ color: "#00F0FF", borderColor: "#00F0FF" }} onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background="#00F0FF"; (e.currentTarget as HTMLAnchorElement).style.color="#000"; }} onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background="transparent"; (e.currentTarget as HTMLAnchorElement).style.color="#00F0FF"; }}>
              {c.investCta}
            </a>
          </div>
          <div className="font-mono text-[11px] text-gray-600 flex flex-wrap justify-center gap-3">
            <span>contact@noornexus.com</span><span style={{ color: "rgba(0,240,255,0.2)" }}>·</span>
            <span>invest@noornexus.com</span><span style={{ color: "rgba(0,240,255,0.2)" }}>·</span>
            <span>telemetry.noornexus.space</span>
          </div>
        </div>
      </section>

      {/* ══════════ PARTNERS ══════════ */}
      <section className="border-t border-primary/20 py-8 bg-black/80 text-center">
        <div className="font-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-4">{c.alignment}</div>
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-8 font-bold text-sm text-gray-400">
          <span>{c.p1}</span><span style={{ color: "#00F0FF" }}>|</span>
          <span>{c.p2}</span><span style={{ color: "#00F0FF" }}>|</span>
          <span>{c.p3}</span>
        </div>
      </section>
      <footer className="bg-black py-6 border-t border-white/5 text-center">
        <div className="font-mono text-[10px] text-gray-600 tracking-widest">{c.footer}</div>
      </footer>
    </div>
  );
}
