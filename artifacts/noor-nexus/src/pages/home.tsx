import React, { useState, useEffect, useRef } from "react";
import noorLogo from "@assets/IMG_6261_1776456189076.jpeg";
import heroVideo from "@assets/2026-03-27_19:31:40_1776731639813.mov";
import telemetryVideo from "@assets/gemini_generated_video_6609AD20_1776731639813.mov";
import engineVideo from "@assets/gemini_generated_video_848A0AD6_1776731639813.mov";
import footerVideo from "@assets/2865399005429584683_1776731639813.mov";

const MANIFESTO_LINES = [
  "The Silicon Age… is dead.",
  "Mathematics failed. RSA is broken.",
  "The world you knew… is now a fragile relic of a bypassed era.",
  "We do not burn fuel; we vibrate the light.",
  "We do not predict the future; we seal it.",
  "This is not just an operating system.",
  "This is an evolutionary leap.",
  "Deterministic Kernel Architecture. RISC-V Optimized.",
  "Driven by the NOOR‑ONE Photonic Engine.",
  "Protected by the SECRAD Quantum Seal.",
  "0.31W Power. 98.7ns Latency. Absolute Immunity.",
  "NOOR NEXUS. Beyond Silicon.",
  "Deep-Tech Sovereign Intelligence. The Age of Noor.",
];

const BOOT_LINES: Record<"EN" | "TR", string[]> = {
  EN: [
    "> System: Sovereign OS v1.0 | NOOR-1 Core Active",
    "> SECRAD Quantum Seal: ENGAGED",
    "> Latency: 98.7 ns (Deterministic) | Jitter: <5ms",
    "> Power Draw: 0.31W | Thermal Delta: +2.4°C",
    "> RISC-V Optimized | 16.8 µW/MHz/DMIPS",
    "> Target: TEKNOFEST 1.000.000 TL Accelerator",
    "> Gazi Uni. Photonics Link: STABLE",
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
      setTime(
        `${String(n.getUTCHours()).padStart(2, "0")}:${String(n.getUTCMinutes()).padStart(2, "0")}:${String(n.getUTCSeconds()).padStart(2, "0")} UTC`
      );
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
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setLines([]);
    setDone(false);
    idx.current = 0;
    function next() {
      const msgs = BOOT_LINES[lang];
      if (idx.current < msgs.length) {
        const line = msgs[idx.current];
        setLines((prev) => [...prev, line]);
        idx.current++;
        timeoutRef.current = setTimeout(next, Math.random() * 500 + 300);
      } else {
        setDone(true);
      }
    }
    timeoutRef.current = setTimeout(next, 600);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [lang]);

  return (
    <div className="bg-[#0A0D14] border border-cyan-500/30 p-4 font-mono text-xs shadow-2xl min-h-[220px]">
      <div className="flex gap-2 mb-3 border-b border-cyan-500/20 pb-2 items-center">
        <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
        <span className="text-gray-500 ml-2 text-[11px]">noor@nexus-terminal:~</span>
      </div>
      <div className="text-cyan-400 flex flex-col gap-1">
        {lines.map((l, i) => (
          <div key={`${lang}-${i}`} className={l.includes("ONLINE") || l.includes("ÇEVRİMİÇİ") || l.includes("STABLE") || l.includes("KARARLI") ? "text-green-400" : "text-cyan-400/90"}>{l}</div>
        ))}
        {!done && (
          <div className="flex items-center gap-1">
            <span className="w-2 h-3 bg-cyan-400/80 animate-pulse inline-block"></span>
          </div>
        )}
        {done && <div className="animate-pulse text-cyan-400/40">AES-256 GCM ENCRYPTED // MISSION READY _</div>}
      </div>
    </div>
  );
}

const ECOSYSTEM_ITEMS: Record<"EN" | "TR", Array<{ icon: string; title: string; spec: string; desc: string; accent?: string }>> = {
  EN: [
    { icon: "🛰️", title: "NOOR-SAT", spec: "Quantum Sentinel", desc: "100 krad radiation hardened. Quantum-secure satellite operations on bare-metal RISC-V." },
    { icon: "🛸", title: "EBABIL-AI", spec: "Swarm Sentience", desc: "Deterministic swarm sentience. Zero single-point failure in contested skies." },
    { icon: "🌊", title: "KAYI-SU V3", spec: "Maritime Dominance", desc: "Maritime dominance. Deep-sea UUV autonomy with QUTSAL energy recovery." },
    { icon: "🤖", title: "NOOR PARS", spec: "Quadruped // 98.7ns", desc: "Quadruped AI sentry. 98.7ns kinematic control loop for terrain adaptation & EOD.", accent: "cyan" },
    { icon: "🦾", title: "NOOR CEZERİ", spec: "Humanoid Intelligence", desc: "The evolution of robotics. Islamic-DeepTech origin. Kinematic edge intelligence.", accent: "blue" },
    { icon: "📱", title: "NOOR PHONE", spec: "Sovereign Mobile OS", desc: "Non-monolithic Mobile OS. Hardware-level SECRAD seal. 100% indigenous.", accent: "white" },
    { icon: "🚄", title: "NOOR LINER", spec: "Hyperloop // 1,200 km/h", desc: "1,200 km/h vacuum tube transport. Deterministic low-latency control." },
    { icon: "🚕", title: "NOOR TAXI", spec: "Level 5 Autonomy", desc: "Sultan Shield safety integration. 50ms emergency response. Sovereign L5 autonomy." },
    { icon: "🛡️", title: "SECRAD SEAL", spec: "Quantum Isolation", desc: "Quantum-resistant hybrid cryptographic seal. Hardware accelerated AES-256 GCM." },
    { icon: "🧬", title: "NOOR-HEAL", spec: "Bio-Defense", desc: "DNA anomaly detection in <10s. Edge-AI biological defense layer." },
  ],
  TR: [
    { icon: "🛰️", title: "NOOR-SAT", spec: "Kuantum Gözcü", desc: "100 krad radyasyon dayanımlı. Bare-metal RISC-V üzerinde kuantum-güvenli uydu operasyonları." },
    { icon: "🛸", title: "EBABIL-AI", spec: "Sürü Bilinci", desc: "Deterministik sürü bilinci. Çekişmeli gökyüzünde sıfır tek nokta hata riski." },
    { icon: "🌊", title: "KAYI-SU V3", spec: "Deniz Hakimiyeti", desc: "Deniz hakimiyeti. QUTSAL enerji geri kazanımı ile derin deniz UUV otonomisi." },
    { icon: "🤖", title: "NOOR PARS", spec: "Dört Ayaklı // 98.7ns", desc: "Otonom robot köpek. Arazi adaptasyonu ve EOD için 98.7ns kinematik kontrol döngüsü.", accent: "cyan" },
    { icon: "🦾", title: "NOOR CEZERİ", spec: "İnsansı Zeka", desc: "Robotiğin evrimi. İslami-DeepTech kökeni. Kinematik uç zekası.", accent: "blue" },
    { icon: "📱", title: "NOOR PHONE", spec: "Egemen Mobil İS", desc: "Monolitik olmayan Mobil İS. Donanım seviyesinde SECRAD mührü. %100 yerli.", accent: "white" },
    { icon: "🚄", title: "NOOR LINER", spec: "Hyperloop // 1.200 km/s", desc: "1.200 km/s vakum tüp ulaşım. Deterministik düşük gecikmeli kontrol." },
    { icon: "🚕", title: "NOOR TAXI", spec: "Seviye 5 Otonomi", desc: "Sultan Kalkanı güvenlik entegrasyonu. 50ms acil müdahale. Egemen L5 otonomi." },
    { icon: "🛡️", title: "SECRAD MÜHÜR", spec: "Kuantum İzolasyon", desc: "Kuantum-dirençli hibrit kriptografik mühür. Donanım hızlandırmalı AES-256 GCM." },
    { icon: "🧬", title: "NOOR-HEAL", spec: "Biyolojik Savunma", desc: "<10s içinde DNA anomali tespiti. Edge-AI biyolojik savunma katmanı." },
  ],
};

const TRANSLATIONS = {
  EN: {
    badge: "SOVEREIGN EDGE AI PROTOCOL",
    headline: "BEYOND SILICON",
    manifesto: '"We do not burn fuel; we vibrate the light."',
    navLinks: ["HOME", "ECOSYSTEM", "TECH", "ROADMAP", "CONTACT"],
    manifestoBtn: "MANIFESTO",
    cta1: "EXPLORE TECHNOLOGY",
    cta2: "JOIN MISSION",
    metricTitle: "NOOR-1 CORE TELEMETRY",
    lat: "LATENCY", latVal: "98.7ns", latDesc: "Deterministic execution\n*FPGA bare-metal ±5ns",
    pwr: "ACTIVE POWER", pwrVal: "0.31W", pwrDesc: "10× more efficient than edge GPU",
    eff: "EFFICIENCY", effVal: "16.8µW/MHz", effDesc: "RISC-V Optimized (UP201/301)",
    sov: "SOVEREIGNTY", sovVal: "ITAR-FREE", sovDesc: "100% Indigenous IP",
    telTitle: "Deterministic Execution",
    telDesc: "The NOOR-ONE kernel operates at 98.7ns latency, eliminating jitter and heat. It is the heartbeat of the post-silicon era.",
    ecosystemTitle: "SOVEREIGN ECOSYSTEM",
    ecosystemSub: "1 CORE. 10 DOMAINS. ABSOLUTE SUPREMACY.",
    engineTitle: "NOOR-ONE Engine",
    engineSub: "PROVABLY SOVEREIGN HARDWARE",
    roadTitle: "TARGET MILESTONES",
    roadSub: "From TRL-4+ to global leadership",
    m1y: "2026", m1t: "TRL-6 & Incorporation", m1d: "1,000,000 TL TEKNOFEST Accelerator. RISC-V field validation, NOOR AXION wind-tunnel plan with ITU Trisonic Lab, and first B2B pilot licensing.",
    m2y: "2029", m2t: "Hybrid Photonic Edge", m2d: "CPO-based NOOR-1 Edge photonic acceleration with domestic Germanium infrastructure, +30% UAV range target, and NOORLINER sub-scale demo.",
    m3y: "2035+", m3t: "NOOR-1 Quantum Core", m3d: "All-optical computing, zero-thermal signature, quantum mesh network.",
    contactTitle: "JOIN THE SOVEREIGN MISSION",
    contactSub: "Embedded (TinyML), RF, mechanical engineers and strategic investors — let's build the photonic future together.",
    teamCta: "APPLY FOR TEAM",
    investCta: "INVESTOR RELATIONS",
    footer: "NOOR NEXUS SOVEREIGN INTELLIGENCE // 2026",
    teknofestLabel: "TEKNOFEST 2026: 1,000,000 TL Accelerator Target",
    teknofestSub: "TRL-4 validated → TRL-6 field tests with RISC-V",
    p1: "GAZI UNIVERSITY PHOTONICS CENTER",
    p2: "DOMESTIC GERMANIUM (ASELSAN RQ)",
  },
  TR: {
    badge: "EGEMEN UÇ YAPAY ZEKA PROTOKOLİ",
    headline: "SİLİKONUN ÖTESİNDE",
    manifesto: '"Yakıt yakmıyoruz; ışığı titreştiriyoruz."',
    navLinks: ["ANA SAYFA", "EKOSİSTEM", "TEKNİK", "YOL HARİTASI", "İLETİŞİM"],
    manifestoBtn: "MANİFESTO",
    cta1: "TEKNOLOJİYİ KEŞFET",
    cta2: "MİSYONA KATIL",
    metricTitle: "NOOR-1 ÇEKİRDEK TELEMETRY",
    lat: "GECİKME", latVal: "98.7ns", latDesc: "Deterministik yürütme\n*FPGA bare-metal ±5ns",
    pwr: "AKTİF GÜÇ", pwrVal: "0.31W", pwrDesc: "Uç GPU'ya 10× daha verimli",
    eff: "VERİMLİLİK", effVal: "16.8µW/MHz", effDesc: "RISC-V Optimize (UP201/301)",
    sov: "EGEMENLİK", sovVal: "ITAR-FREE", sovDesc: "%100 Yerli Fikri Mülkiyet",
    telTitle: "Deterministik Yürütme",
    telDesc: "NOOR-ONE çekirdeği 98.7ns gecikme ile çalışır, titreşim ve ısıyı ortadan kaldırır. Post-silikon çağın kalp atışıdır.",
    ecosystemTitle: "EGEMEN EKOSİSTEM",
    ecosystemSub: "TEK ÇEKİRDEK. ON ALAN. MUTLAK EGEMENLİK.",
    engineTitle: "NOOR-ONE Motor",
    engineSub: "KANITLANMIŞ EGEMEN DONANIM",
    roadTitle: "HEDEF KİLOMETRE TAŞLARI",
    roadSub: "TRL-4+'dan küresel liderliğe",
    m1y: "2026", m1t: "TRL-6 & Şirketleşme", m1d: "1.000.000 TL TEKNOFEST Hızlandırma. RISC-V saha validasyonu, İTÜ Trisonik Lab ile NOOR AXION rüzgar tüneli planı ve ilk B2B pilot lisanslama.",
    m2y: "2029", m2t: "Hibrit Fotonik Uç", m2d: "Yerli Germanyum altyapısıyla CPO tabanlı NOOR-1 Edge fotonik hızlandırma, %30 İHA menzili hedefi ve NOORLINER alt-ölçek demo.",
    m3y: "2035+", m3t: "NOOR-1 Kuantum Çekirdeği", m3d: "Tam optik hesaplama, sıfır termal imza, kuantum ağı.",
    contactTitle: "EGEMEN MİSYONA KATIL",
    contactSub: "Gömülü (TinyML), RF, mekanik mühendisler ve stratejik yatırımcılar — fotonik geleceği birlikte inşa edelim.",
    teamCta: "EKİBE BAŞVUR",
    investCta: "YATIRIMCI İLİŞKİLERİ",
    footer: "NOOR NEXUS EGEMEN ZEKA // 2026",
    teknofestLabel: "TEKNOFEST 2026: 1.000.000 TL Hızlandırma Hedefi",
    teknofestSub: "TRL-4 onaylı → RISC-V ile TRL-6 saha testleri",
    p1: "GAZİ ÜNİVERSİTESİ FOTONİK MERKEZİ",
    p2: "YERLİ GERMANYUM (ASELSAN RQ)",
  },
};

const NAV_IDS = ["home", "ecosystem", "tech", "roadmap", "contact"];

export default function Home() {
  const [lang, setLang] = useState<"EN" | "TR">("EN");
  const [entryDone, setEntryDone] = useState(false);
  const [showManifesto, setShowManifesto] = useState(false);
  const [manifestoLine, setManifestoLine] = useState("");
  const [manifestoIdx, setManifestoIdx] = useState(0);
  const [abortVisible, setAbortVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const clock = useClock();
  const c = TRANSLATIONS[lang];
  const speechRef = useRef<boolean>(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  function startManifesto() {
    setShowManifesto(true);
    setManifestoIdx(0);
    setManifestoLine("");
    setAbortVisible(false);
    speechRef.current = true;
    speakSequence(0);
  }

  function speakSequence(i: number) {
    if (!speechRef.current) return;
    if (i >= MANIFESTO_LINES.length) {
      setAbortVisible(true);
      setTimeout(() => {
        if (speechRef.current) closeManifesto();
      }, 5000);
      return;
    }
    const line = MANIFESTO_LINES[i];
    setManifestoLine(line);
    setManifestoIdx(i);

    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(line);
      u.lang = "en-US";
      u.rate = 0.82;
      u.pitch = 0.7;
      window.speechSynthesis.speak(u);
    }

    const delay = 3000 + line.length * 35;
    setTimeout(() => {
      if (speechRef.current) speakSequence(i + 1);
    }, delay);
  }

  function closeManifesto() {
    speechRef.current = false;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setShowManifesto(false);
    setManifestoLine("");
    setManifestoIdx(0);
    setAbortVisible(false);
  }

  function initSystem() {
    setEntryDone(true);
    setTimeout(() => startManifesto(), 600);
  }

  return (
    <div className="min-h-screen text-[#e0e4f0] relative overflow-x-hidden cursor-crosshair" style={{ background: "#010204" }}>

      {/* Grid BG */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px),linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      {/* Scanline */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div style={{ width: "100%", height: "150px", background: "linear-gradient(0deg, rgba(0,240,255,0) 0%, rgba(0,240,255,0.08) 50%, rgba(0,240,255,0) 100%)", opacity: 0.3, position: "absolute", animation: "scanline 6s linear infinite", bottom: "100%", left: 0 }} />
      </div>

      <style>{`
        @keyframes scanline { 0% { bottom: 100%; } 100% { bottom: -150px; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes glowPulse { 0%,100% { text-shadow: 0 0 20px rgba(0,240,255,0.5); } 50% { text-shadow: 0 0 50px rgba(0,240,255,0.9); } }
        .glow-text { animation: glowPulse 3s ease-in-out infinite; }
        .fade-in { animation: fadeInUp 0.8s ease forwards; }
        .waveform { display: flex; align-items: flex-end; justify-content: center; gap: 3px; height: 30px; }
        .waveform span { width: 4px; background: #00F0FF; border-radius: 2px; animation: wave 1.5s ease-in-out infinite; }
        @keyframes wave { 0%,100% { transform: scaleY(0.4); } 50% { transform: scaleY(1); } }
      `}</style>

      {/* ══════════ ENTRY GUARD ══════════ */}
      {!entryDone && (
        <div className="fixed inset-0 z-[500] flex flex-col justify-center items-center" style={{ background: "#010204" }}>
          <div className="font-mono text-5xl font-black text-white mb-12 tracking-tighter" style={{ textShadow: "0 0 30px rgba(0,240,255,0.7)" }}>
            NOOR<span style={{ color: "#00F0FF" }}>NEXUS</span>
          </div>
          <button
            onClick={initSystem}
            className="group relative overflow-hidden transition-all"
            style={{ padding: "24px 64px", background: "transparent", border: "2px solid rgba(0,240,255,0.5)" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "#00F0FF")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(0,240,255,0.5)")}
          >
            <div className="absolute inset-0 transition-all" style={{ background: "rgba(0,240,255,0.08)" }} />
            <span className="relative font-mono text-sm font-bold tracking-[0.6em]" style={{ color: "#00F0FF" }}>INITIATE SYSTEM</span>
          </button>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-widest animate-pulse" style={{ color: "rgba(0,240,255,0.3)" }}>
            Sovereign Encryption Level 1 Active // TRL-4 Validated
          </p>
        </div>
      )}

      {/* ══════════ MANIFESTO MODAL ══════════ */}
      {showManifesto && (
        <div className="fixed inset-0 z-[200] flex flex-col justify-center items-center p-8 text-center" style={{ background: "rgba(0,0,0,0.98)", backdropFilter: "blur(40px)" }}>
          <div className="max-w-4xl w-full">
            <h2 className="font-mono text-cyan-400 text-xs tracking-[1em] mb-16 uppercase animate-pulse">
              Incoming Transmission // Future Revealed
            </h2>
            <p className="font-mono text-3xl md:text-5xl text-white italic font-light leading-tight mb-16 fade-in" style={{ minHeight: "250px", textShadow: "0 0 20px rgba(0,240,255,0.4)", transition: "all 0.5s" }}>
              {manifestoLine}
            </p>
            <div className="waveform mb-16">
              {[0.4, 0.7, 0.5, 0.8, 0.6].map((d, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.1}s`, animationDuration: `${d + 0.3}s` }} />
              ))}
            </div>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={closeManifesto}
                className="font-mono text-[10px] px-10 py-4 uppercase tracking-widest transition-all"
                style={{ border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#ef4444"; }}
              >
                Abort Broadcast
              </button>
            </div>
            {abortVisible && (
              <p className="mt-6 font-mono text-xs text-cyan-400/40 animate-pulse">Transmission complete. Closing in 5s...</p>
            )}
          </div>
        </div>
      )}

      {/* ══════════ NAVIGATION ══════════ */}
      <nav className="fixed w-full z-40 border-b px-6 md:px-10 py-4 flex justify-between items-center" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(20px)", borderColor: "rgba(0,240,255,0.15)" }}>
        <div className="flex items-center gap-3">
          <img src={noorLogo} alt="N" className="w-8 h-8 object-contain rounded" style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.7))" }} />
          <span className="font-mono text-xl font-black tracking-tighter text-white">
            NOOR<span style={{ color: "#00F0FF" }}>NEXUS</span>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {c.navLinks.map((label, i) => (
            <button key={i} onClick={() => scrollTo(NAV_IDS[i])} className="font-mono text-[11px] font-bold tracking-widest transition-colors" style={{ color: "rgba(0,240,255,0.6)" }} onMouseEnter={e => (e.currentTarget.style.color = "#00F0FF")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(0,240,255,0.6)")}>
              {label}
            </button>
          ))}
          <button
            onClick={startManifesto}
            className="font-mono text-[11px] px-5 py-2 transition-all"
            style={{ color: "#00F0FF", border: "1px solid rgba(0,240,255,0.3)", borderRadius: "9999px" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,240,255,0.1)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            {c.manifestoBtn}
          </button>
          <div className="font-mono text-[11px] border border-cyan-500/20 px-3 py-1 bg-black/40" style={{ color: "rgba(0,240,255,0.5)" }}>{clock}</div>
          <div className="flex">
            <button onClick={() => setLang("EN")} className="font-mono text-xs font-bold px-3 py-2 transition-all" style={{ background: lang === "EN" ? "#00F0FF" : "rgba(3,5,10,0.95)", color: lang === "EN" ? "#000" : "rgba(0,240,255,0.6)", border: "2px solid #00F0FF", borderRight: "1px solid rgba(0,240,255,0.3)" }}>EN</button>
            <button onClick={() => setLang("TR")} className="font-mono text-xs font-bold px-3 py-2 transition-all" style={{ background: lang === "TR" ? "#00F0FF" : "rgba(3,5,10,0.95)", color: lang === "TR" ? "#000" : "rgba(0,240,255,0.6)", border: "2px solid #00F0FF", borderLeft: "1px solid rgba(0,240,255,0.3)" }}>TR</button>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed top-[64px] left-0 right-0 z-30 border-b border-cyan-500/20 p-6 font-mono flex flex-col gap-4 text-center" style={{ background: "rgba(0,0,0,0.96)" }}>
          {c.navLinks.map((label, i) => (
            <button key={i} onClick={() => scrollTo(NAV_IDS[i])} className="text-white py-2 text-sm tracking-widest hover:text-cyan-400 transition-colors">{label}</button>
          ))}
          <button onClick={() => { startManifesto(); setMenuOpen(false); }} className="text-cyan-400 py-2 text-sm tracking-widest animate-pulse">{c.manifestoBtn}</button>
          <div className="flex justify-center gap-2 mt-2">
            <button onClick={() => setLang("EN")} className="font-mono text-xs font-bold px-4 py-2 transition-all" style={{ background: lang === "EN" ? "#00F0FF" : "transparent", color: lang === "EN" ? "#000" : "rgba(0,240,255,0.7)", border: "1px solid #00F0FF" }}>EN</button>
            <button onClick={() => setLang("TR")} className="font-mono text-xs font-bold px-4 py-2 transition-all" style={{ background: lang === "TR" ? "#00F0FF" : "transparent", color: lang === "TR" ? "#000" : "rgba(0,240,255,0.7)", border: "1px solid #00F0FF" }}>TR</button>
          </div>
        </div>
      )}

      {/* ══════════ HERO ══════════ */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 pb-20 relative">
        <div className="max-w-6xl relative z-10 w-full">
          <div className="mb-8 px-6 py-2 inline-block font-mono text-[10px] tracking-[0.4em] uppercase" style={{ border: "1px solid rgba(0,240,255,0.3)", background: "rgba(0,240,255,0.05)", color: "#00F0FF", borderRadius: "9999px" }}>
            {c.badge}
          </div>
          <h1 className="font-black uppercase tracking-tighter leading-none mb-10" style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)", background: "linear-gradient(180deg, #fff 0%, #6be8ff 60%, #00F0FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {c.headline}
          </h1>

          <div className="w-full max-w-5xl mx-auto mb-14" style={{ position: "relative", padding: "4px", background: "linear-gradient(135deg, #00F0FF, #0066FF, #00F0FF)", borderRadius: "2rem", boxShadow: "0 0 80px rgba(0,240,255,0.2)" }}>
            <div style={{ position: "absolute", top: "-14px", left: "30px", background: "#010204", color: "#00F0FF", fontFamily: "monospace", fontSize: "11px", padding: "4px 20px", border: "1.5px solid #00F0FF", borderRadius: "30px", zIndex: 10 }}>
              ⬤ REC ● LIVE
            </div>
            <video src={heroVideo} autoPlay loop muted playsInline className="w-full h-auto" style={{ borderRadius: "calc(2rem - 4px)", display: "block" }} />
          </div>

          <p className="font-mono text-2xl md:text-3xl text-cyan-300 font-light italic tracking-wide glow-text">
            {c.manifesto}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button onClick={() => scrollTo("tech")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-black transition-all" style={{ background: "#00F0FF" }} onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 30px rgba(0,240,255,0.5)")} onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}>
              {c.cta1}
            </button>
            <button onClick={() => scrollTo("contact")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 transition-all" style={{ color: "#00F0FF", border: "2px solid #00F0FF" }} onMouseEnter={e => { e.currentTarget.style.background = "#00F0FF"; e.currentTarget.style.color = "#000"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#00F0FF"; }}>
              {c.cta2}
            </button>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <div className="w-px h-10 bg-cyan-400"></div>
          <div className="font-mono text-[10px] text-cyan-400 tracking-widest">SCROLL</div>
        </div>
      </section>

      {/* ══════════ METRICS STRIP ══════════ */}
      <section className="py-12 border-t border-b border-cyan-900/30" style={{ background: "rgba(0,0,0,0.6)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center font-mono text-cyan-400 text-xs tracking-[0.5em] mb-10 uppercase">{c.metricTitle}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: c.lat, val: c.latVal, desc: c.latDesc },
              { label: c.pwr, val: c.pwrVal, desc: c.pwrDesc },
              { label: c.eff, val: c.effVal, desc: c.effDesc },
              { label: c.sov, val: c.sovVal, desc: c.sovDesc },
            ].map((m, i) => (
              <div key={i} className="p-6 text-center" style={{ background: "rgba(10,15,25,0.6)", border: "1px solid rgba(0,240,255,0.2)", backdropFilter: "blur(8px)" }}>
                <div className="font-mono text-cyan-400 text-[10px] tracking-[0.3em] mb-2">{m.label}</div>
                <div className="font-black text-white text-4xl md:text-5xl mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{m.val}</div>
                <div className="waveform mb-2">
                  {[0.4, 0.7, 0.5, 0.8].map((d, j) => (
                    <span key={j} style={{ animationDelay: `${j * 0.15}s`, animationDuration: `${d + 0.3}s` }} />
                  ))}
                </div>
                <div className="font-mono text-[10px] text-gray-500 whitespace-pre-line">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ SOVEREIGN ECOSYSTEM (10 DOMAINS) ══════════ */}
      <section id="ecosystem" className="py-24 border-t border-cyan-900/20">
        <div className="max-w-[1800px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-black uppercase tracking-tighter mb-4" style={{ fontSize: "clamp(2rem, 6vw, 4rem)", color: "#fff", fontFamily: "Space Grotesk, sans-serif", textShadow: "0 0 30px rgba(0,240,255,0.3)" }}>
              {c.ecosystemTitle}
            </h2>
            <p className="font-mono text-cyan-500 text-sm tracking-[0.6em]">{c.ecosystemSub}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {ECOSYSTEM_ITEMS[lang].map((item, i) => (
              <div key={i} className="p-6 group transition-all duration-300 cursor-pointer" style={{
                background: "rgba(10,15,25,0.7)",
                backdropFilter: "blur(20px)",
                border: item.accent === "cyan" ? "1px solid rgba(0,240,255,0.4)" : item.accent === "blue" ? "1px solid rgba(59,130,246,0.4)" : item.accent === "white" ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(0,240,255,0.2)",
                boxShadow: "0 0 20px rgba(0,240,255,0.05)",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-10px) scale(1.02)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 0 50px rgba(0,240,255,0.25)"; (e.currentTarget as HTMLElement).style.borderColor = "#00F0FF"; }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,240,255,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = item.accent === "cyan" ? "rgba(0,240,255,0.4)" : item.accent === "blue" ? "rgba(59,130,246,0.4)" : item.accent === "white" ? "rgba(255,255,255,0.2)" : "rgba(0,240,255,0.2)";
                }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-mono font-bold text-xs tracking-widest uppercase mb-2" style={{ color: item.accent === "cyan" ? "#00F0FF" : item.accent === "blue" ? "#60a5fa" : "#fff" }}>
                  {item.title}
                </h3>
                <div className="font-mono text-[9px] text-cyan-500/70 mb-3 tracking-wider">{item.spec}</div>
                <p className="text-[10px] text-gray-500 font-mono leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CORE TELEMETRY + VIDEO ══════════ */}
      <section id="tech" className="py-24 px-6 border-t border-cyan-900/20" style={{ background: "rgba(0,0,0,0.5)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="font-black uppercase tracking-tighter text-white" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "Space Grotesk, sans-serif" }}>
              {c.telTitle}<br /><span style={{ color: "#00F0FF" }}>NOOR-ONE</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">{c.telDesc}</p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6" style={{ background: "rgba(0,240,255,0.03)", border: "1px solid rgba(0,240,255,0.2)" }}>
                <div className="text-cyan-400 font-bold text-3xl mb-1">0.31W</div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-[0.2em]">Active Core Power</div>
              </div>
              <div className="p-6" style={{ background: "rgba(0,240,255,0.03)", border: "1px solid rgba(0,240,255,0.2)" }}>
                <div className="text-cyan-400 font-bold text-3xl mb-1">16.8µW</div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-[0.2em]">Efficiency / MHz</div>
              </div>
              <div className="p-6" style={{ background: "rgba(0,240,255,0.03)", border: "1px solid rgba(0,240,255,0.2)" }}>
                <div className="text-cyan-400 font-bold text-3xl mb-1">98.7ns</div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-[0.2em]">Deterministic Latency</div>
              </div>
              <div className="p-6" style={{ background: "rgba(0,240,255,0.03)", border: "1px solid rgba(0,240,255,0.2)" }}>
                <div className="text-cyan-400 font-bold text-3xl mb-1">ITAR<span className="text-xl">-FREE</span></div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-[0.2em]">Indigenous IP</div>
              </div>
            </div>
            <BootTerminal lang={lang} />
          </div>
          <video src={telemetryVideo} autoPlay loop muted playsInline className="w-full" style={{ borderRadius: "1.5rem", border: "1px solid rgba(0,240,255,0.15)", boxShadow: "0 0 80px rgba(0,240,255,0.1)" }} />
        </div>
      </section>

      {/* ══════════ NOOR-ONE ENGINE VIDEO ══════════ */}
      <section className="py-24 border-t border-cyan-900/20" style={{ background: "#000" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <video src={engineVideo} autoPlay loop muted playsInline className="w-full mb-12" style={{ borderRadius: "50%", border: "4px solid rgba(0,240,255,0.2)", boxShadow: "0 0 100px rgba(0,240,255,0.2)" }} />
          <h2 className="font-black uppercase tracking-tighter text-white mb-3" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontFamily: "Space Grotesk, sans-serif" }}>
            {c.engineTitle}
          </h2>
          <p className="font-mono text-cyan-400 text-xs tracking-[0.5em]">{c.engineSub}</p>
        </div>
      </section>

      {/* ══════════ ROADMAP ══════════ */}
      <section id="roadmap" className="py-24 px-6 border-t border-cyan-900/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-black uppercase tracking-tighter text-white mb-3" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "Space Grotesk, sans-serif" }}>
              {c.roadTitle}
            </h2>
            <p className="font-mono text-cyan-400 text-xs tracking-[0.4em]">{c.roadSub}</p>
          </div>

          <div className="mb-12 p-6 text-center" style={{ background: "rgba(0,240,255,0.05)", border: "1px solid rgba(0,240,255,0.3)" }}>
            <div className="font-mono text-[10px] text-cyan-400 tracking-[0.4em] mb-2 uppercase">{c.teknofestLabel}</div>
            <div className="font-mono text-xs text-gray-500">{c.teknofestSub}</div>
            <div className="flex justify-center gap-6 mt-4 flex-wrap">
              <span className="font-mono text-[10px] text-cyan-500/70">{c.p1}</span>
              <span className="font-mono text-[10px] text-cyan-500/70">|</span>
              <span className="font-mono text-[10px] text-cyan-500/70">{c.p2}</span>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { year: c.m1y, title: c.m1t, desc: c.m1d },
              { year: c.m2y, title: c.m2t, desc: c.m2d },
              { year: c.m3y, title: c.m3t, desc: c.m3d },
            ].map((m, i) => (
              <div key={i} className="flex gap-6 items-start p-6" style={{ background: "rgba(10,15,25,0.6)", border: "1px solid rgba(0,240,255,0.15)", backdropFilter: "blur(8px)" }}>
                <div className="font-black text-2xl flex-shrink-0" style={{ color: "#00F0FF", fontFamily: "Space Grotesk, sans-serif" }}>{m.year}</div>
                <div>
                  <div className="font-mono font-bold text-white text-sm tracking-wider mb-2">{m.title}</div>
                  <div className="text-gray-400 text-sm leading-relaxed">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" className="py-24 px-6 border-t border-cyan-900/20" style={{ background: "rgba(0,0,0,0.6)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-black uppercase tracking-tighter text-white mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontFamily: "Space Grotesk, sans-serif" }}>
            {c.contactTitle}
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed font-light mb-10">{c.contactSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="mailto:team@noornexus.com" className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-black transition-all block" style={{ background: "#00F0FF" }} onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 30px rgba(0,240,255,0.5)")} onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}>
              {c.teamCta}
            </a>
            <a href="mailto:invest@noornexus.com" className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 transition-all block" style={{ color: "#00F0FF", border: "2px solid #00F0FF" }} onMouseEnter={e => { e.currentTarget.style.background = "#00F0FF"; e.currentTarget.style.color = "#000"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#00F0FF"; }}>
              {c.investCta}
            </a>
          </div>
          <div className="font-mono text-[11px] text-gray-600 space-y-1">
            <p>contact@noornexus.com · invest@noornexus.com · telemetry.noornexus.space</p>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER with video BG ══════════ */}
      <footer className="py-16 border-t border-white/5 text-center relative overflow-hidden" style={{ background: "#000" }}>
        <video src={footerVideo} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover pointer-events-none" style={{ opacity: 0.15 }} />
        <div className="relative z-10">
          <div className="font-mono text-xl font-black text-white mb-3">NOOR<span style={{ color: "#00F0FF" }}>NEXUS</span></div>
          <p className="font-mono text-[10px] text-gray-600 uppercase tracking-[0.8em]">{c.footer}</p>
          <p className="font-mono text-[9px] text-gray-700 mt-2 tracking-widest">BEYOND SILICON // ZERO TRUST // ZERO LATENCY</p>
        </div>
      </footer>
    </div>
  );
}
