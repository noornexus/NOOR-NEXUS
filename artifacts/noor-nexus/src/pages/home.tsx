import React, { useState, useEffect, useRef } from "react";
import crystalLogo from "@assets/IMG_6261_1776516338506.jpeg";
import noorLogo from "@assets/IMG_6261_1776456189076.jpeg";
import telemetryVideo from "@assets/gemini_generated_video_021475F5_1776735783944.mov";
import footerVideo from "@assets/2026-03-27_19:31:40_1776735618942.mov";
import missionVideo1 from "@assets/gemini_generated_video_848A0AD6_1776735063574.mov";
import missionVideo2 from "@assets/gemini_generated_video_6609AD20_1776735063575.mov";
import missionVideo3 from "@assets/2865399005429584683_1776735063575.mov";
import manifestoAudioSrc from "@assets/ElevenLabs_2026-04-21T02_55_48_Marcus_-_Robotic,_Deep_and_Smoo_1776740176801.mp3";

const VIDEO_SRC = telemetryVideo;
const MISSION_VIDEOS = [missionVideo1, missionVideo2, missionVideo3];

const MANIFESTO_LINES = [
  "The Silicon Age… is dead.",
  "Mathematics failed. RSA is broken.",
  "The world you knew… is now a fragile relic of a bypassed era.",
  "We do not burn fuel; we vibrate the light.",
  "We do not predict the future; we seal it.",
  "This is not just an operating system.",
  "This is an evolutionary leap.",
  "Deterministic Kernel Architecture. RISC-V Optimized.",
  "Driven by the NOOR-ONE Photonic Engine.",
  "Protected by the SECRAD Quantum Seal.",
  "0.31W Power. 98.7ns Latency. Absolute Immunity.",
  "NOOR NEXUS.",
  "Beyond Silicon.",
  "Deep-Tech Sovereign Intelligence.",
  "The Age of Noor.",
];

const BOOT_LINES: Record<"EN"|"TR", string[]> = {
  EN: [
    "> System: Sovereign OS v1.0 | NOOR-1 Core Active",
    "> SECRAD Quantum Seal: ENGAGED",
    "> Latency: 98.7 ns (Deterministic) | Jitter: <5ms",
    "> Power Draw: 0.31W | Thermal Delta: +2.4°C",
    "> RISC-V Optimized | 16.8 µW/MHz/DMIPS",
    "> NOOR PARS: ONLINE | EOD & Terrain AI",
    "> NOOR-EW 'SHIELD': ONLINE | Spectrum Dominance",
    "> Target: TEKNOFEST 1.000.000 TL Accelerator",
    "> Sovereign Core: ONLINE",
  ],
  TR: [
    "> Sistem: Sovereign OS v1.0 | NOOR-1 Çekirdek Aktif",
    "> SECRAD Kuantum Mührü: DEVREYE ALINDI",
    "> Gecikme: 98.7 ns (Deterministik) | Sapma: <5ms",
    "> Güç Tüketimi: 0.31W | Isıl Artış: +2.4°C",
    "> RISC-V Optimize | 16.8 µW/MHz/DMIPS",
    "> NOOR PARS: ÇEVRİMİÇİ | EOD & Arazi Zekası",
    "> NOOR-EW 'SHIELD': ÇEVRİMİÇİ | Spektrum Egemenliği",
    "> Hedef: TEKNOFEST 1.000.000 TL Hızlandırıcı",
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
    status: "TRL-4+ VALIDATED",
    badge: "SOVEREIGN EDGE INTELLIGENCE",
    headline1: "NOOR", headline2: "NEXUS",
    sub: "Deterministic. Lightweight. Sovereign.",
    tagline: "98.7 ns edge AI for next-gen autonomous systems.",
    cta1: "EXPLORE TECHNOLOGY", cta2: "JOIN MISSION",
    beyondSilicon: "BEYOND SILICON",
    manifesto: "We do not burn fuel; we vibrate the light.",
    mediaTitle: "MISSION MEDIA",
    mediaSub: "Three live assets from the final NOOR NEXUS briefing package.",
    mediaItems: [
      { label: "NOOR COMMAND", desc: "Sovereign command atmosphere for investor and jury presentation." },
      { label: "AXION VECTOR", desc: "Autonomous mobility vision powered by NOOR-1 deterministic control." },
      { label: "ECOSYSTEM FIELD", desc: "Twelve-domain expansion narrative for TEKNOFEST 2026 outreach." },
    ],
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
    axiomTitle: "NOOR AXIOM",
    axiomSub: "Software buys time. Photonics wins performance.",
    axiomTodayTitle: "TODAY: TRL-4+",
    axiomToday: "ITAR/EAR-exempt Sovereign OS delivers 1/5 BOM cost, 1/10 power consumption and 98.7 ns deterministic response on existing COTS hardware.",
    axiomTomorrowTitle: "TOMORROW: 2027–2030",
    axiomTomorrow: "License revenue seeds NOOR-1 Edge: a CPO hybrid photonic accelerator using domestic Germanium infrastructure for +30% UAV range.",
    axiomFutureTitle: "FUTURE: 2030+",
    axiomFuture: "NOOR-1 Quantum Core processes data with photons, not electrons, protected by SECRAD quantum-resistant security.",
    m1y: "2026", m1t: "TRL-6 & Incorporation", m1d: "1,000,000 TL TEKNOFEST Accelerator. RISC-V field validation, NOOR AXION wind-tunnel plan with ITU Trisonic Lab, and first B2B pilot licensing.",
    ecosystemTitle: "SOVEREIGN ECOSYSTEM",
    ecosystemSub: "One Core. Twelve Domains. Total Dominance.",
    ecosystemItems: [
      { icon: "🧠", title: "NOOR-FATH AI", spec: "Cognitive Sovereign // Neural Conquest", desc: "Sovereign cognitive core of the entire NOOR stack. Universal-IQ engine — the conqueror of intelligence, processing context at deterministic edge speed." },
      { icon: "🚁", title: "NOOR-AIR", spec: "VTOL // Urban Taxi // Autonomous Logistics", desc: "Autonomous VTOL urban air taxi and logistics robot. Silicon-agnostic flight control with 98.7ns deterministic response — zero human pilot dependency." },
      { icon: "🤖", title: "NOOR PARS", spec: "Quadruped // 98.7ns // EOD", desc: "Quadrupedal autonomous sentry. Real-time terrain adaptation and explosive ordnance disposal (EOD) intelligence powered by 98.7ns deterministic edge compute." },
      { icon: "📡", title: 'NOOR-EW "SHIELD"', spec: "Elec. Warfare // ns-class // AI-Driven", desc: "AI-driven Electronic Warfare. Sovereign signal dominance and stand-off jamming in contested electromagnetic environments — processed at the edge in nanoseconds." },
      { icon: "🛰️", title: "NOOR-SAT", spec: "Quantum Sentinel", desc: "Celestial quantum-secure satellite operations running on bare-metal RISC-V." },
      { icon: "🛸", title: "EBABIL-AI", spec: "Swarm Sentience", desc: "Decentralized mesh intelligence for autonomous UAV swarms with zero single point of failure." },
      { icon: "🌊", title: "KAYI-SU V3", spec: "Maritime Dominance", desc: "Underwater autonomy using Q-UTS (Quasi-Ultra Transient Standby) energy recovery algorithms for extended deep-sea missions." },
      { icon: "🦾", title: "NOOR CEZERİ", spec: "Humanoid Intelligence", desc: "Full-body humanoid AI platform with advanced bipedal locomotion and sovereign-edge neural processing." },
      { icon: "📱", title: "NOOR PHONE", spec: "Sovereign Mobile", desc: "Quantum-sealed mobile device running on the indigenous NOOR OS stack — zero cloud dependency, maximum privacy." },
      { icon: "🚄", title: "NOOR LINER", spec: "Hyperloop // 1200+ km/h // <10ms", desc: "Sub-vacuum maglev transport stabilized by deterministic low-latency control and TÜBİTAK RUTE pre-feasibility path." },
      { icon: "⛓️", title: "NOOR-LEDGER", spec: "Sovereign Finance", desc: "Sovereign financial fabric sealed with SECRAD quantum-resistant settlement logic." },
      { icon: "🧬", title: "NOOR-HEAL", spec: "Bio-Defense", desc: "Edge-AI biological defense layer for rapid anomaly detection and autonomous response in under 10 seconds." },
    ],
    m2y: "2029", m2t: "Hybrid Photonic Edge", m2d: "CPO-based NOOR-1 Edge acceleration utilizing domestic Germanium infrastructure, +30% UAV range target, and NOORLINER sub-scale operational demo.",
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
    status: "TRL-4+ ONAYLI",
    badge: "EGEMEN UÇ ZEKASI",
    headline1: "NOOR", headline2: "NEXUS",
    sub: "Deterministik. Hafif. Egemen.",
    tagline: "Yeni nesil otonom sistemler için 98.7 ns uç yapay zekası.",
    cta1: "TEKNOLOJİYİ KEŞFET", cta2: "MİSYONA KATIL",
    beyondSilicon: "SİLİKONUN ÖTESİNDE",
    manifesto: "Yakıt yakmıyoruz; ışığı titreştiriyoruz.",
    mediaTitle: "GÖREV MEDYASI",
    mediaSub: "Nihai NOOR NEXUS brifing paketinden üç canlı medya varlığı.",
    mediaItems: [
      { label: "NOOR KOMUTA", desc: "Yatırımcı ve jüri sunumu için egemen komuta atmosferi." },
      { label: "AXION VEKTÖRÜ", desc: "NOOR-1 deterministik kontrolüyle desteklenen otonom mobilite vizyonu." },
      { label: "EKOSİSTEM SAHASI", desc: "TEKNOFEST 2026 iletişimi için on iki alanlı genişleme anlatısı." },
    ],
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
    axiomTitle: "NOOR AXIOM",
    axiomSub: "Yazılım zaman kazandırır. Fotonik performans kazandırır.",
    axiomTodayTitle: "BUGÜN: TRL-4+",
    axiomToday: "ITAR/EAR muaf Sovereign OS, mevcut COTS donanımlarda 1/5 BOM maliyeti, 1/10 güç tüketimi ve 98.7 ns deterministik tepki sunar.",
    axiomTomorrowTitle: "YARIN: 2027–2030",
    axiomTomorrow: "Lisans gelirleri NOOR-1 Edge'i tohumlar: yerli Germanyum altyapısıyla CPO tabanlı hibrit fotonik hızlandırıcı ve +%30 İHA menzili.",
    axiomFutureTitle: "GELECEK: 2030+",
    axiomFuture: "NOOR-1 Quantum Core veriyi elektronla değil fotonla işler; SECRAD kuantum-dirençli güvenlik mimarisiyle korunur.",
    m1y: "2026", m1t: "TRL-6 & Şirketleşme", m1d: "1.000.000 TL TEKNOFEST Hızlandırma. RISC-V saha validasyonu, İTÜ Trisonik Lab ile NOOR AXION rüzgar tüneli planı ve ilk B2B pilot lisanslama.",
    ecosystemTitle: "EGEMEN EKOSİSTEM",
    ecosystemSub: "Tek Çekirdek. On İki Alan. Mutlak Egemenlik.",
    ecosystemItems: [
      { icon: "🧠", title: "NOOR-FATH AI", spec: "Bilişsel Egemen // Nöral Fetih", desc: "Tüm NOOR yığınının egemen bilişsel çekirdeği. Evrensel-IQ motoru — zekanın fatihi FATH, bağlamı deterministik uç hızında işler." },
      { icon: "🚁", title: "NOOR-AIR", spec: "VTOL // Uçan Taksi // Otonom Lojistik", desc: "Otonom VTOL kentsel uçan taksi ve lojistik robotu. 98.7ns deterministik tepki ile silikon-bağımsız uçuş kontrolü — sıfır insan pilot bağımlılığı." },
      { icon: "🤖", title: "NOOR PARS", spec: "Quadruped // 98.7ns // EOD", desc: "Dört ayaklı otonom nöbetçi. 98.7ns deterministik uç bilişim ile gerçek zamanlı arazi adaptasyonu ve patlayıcı madde imha (EOD) zekası." },
      { icon: "📡", title: 'NOOR-EW "SHIELD"', spec: "Elek. Harp // ns-sınıf // YZ-Güdümlü", desc: "Yapay Zeka tabanlı Elektronik Harp. Çekişmeli elektromanyetik ortamlarda egemen sinyal dominansı ve stand-off karıştırma — nanosaniyeler içinde uçta işleme." },
      { icon: "🛰️", title: "NOOR-SAT", spec: "Quantum Sentinel", desc: "Bare-metal RISC-V üzerinde çalışan kuantum-güvenli model uydu operasyonları." },
      { icon: "🛸", title: "EBABIL-AI", spec: "Swarm Sentience", desc: "Otonom İHA sürüleri için merkeziyetsiz ağ zekası ve sıfır tek nokta hata riski." },
      { icon: "🌊", title: "KAYI-SU V3", spec: "Maritime Dominance", desc: "Uzun süreli derin deniz görevleri için Q-UTS (Quasi-Ultra Transient Standby) enerji geri kazanımlı su altı otonomisi." },
      { icon: "🦾", title: "NOOR CEZERİ", spec: "Humanoid Intelligence", desc: "Gelişmiş iki ayaklı hareket ve egemen uç nöral işleme ile tam vücut insansı YZ platformu." },
      { icon: "📱", title: "NOOR PHONE", spec: "Sovereign Mobile", desc: "Yerli NOOR İS yığını üzerinde çalışan kuantum mühürlü mobil cihaz — sıfır bulut bağımlılığı, maksimum gizlilik." },
      { icon: "🚄", title: "NOOR LINER", spec: "Hyperloop // 1200+ km/s // <10ms", desc: "Deterministik düşük gecikmeli kontrol ve TÜBİTAK RUTE ön fizibilite yolu ile vakum altı maglev ulaşım." },
      { icon: "⛓️", title: "NOOR-LEDGER", spec: "Sovereign Finance", desc: "SECRAD kuantum-dirençli mutabakat mantığıyla mühürlenmiş egemen finansal ağ." },
      { icon: "🧬", title: "NOOR-HEAL", spec: "Bio-Defense", desc: "Hızlı anomali tespiti ve 10 saniye içinde otonom müdahale için Edge-AI biyolojik savunma katmanı." },
    ],
    m2y: "2029", m2t: "Hibrit Fotonik Uç", m2d: "Yerli Germanyum altyapısı ile CPO tabanlı NOOR-1 Edge fotonik hızlandırma, %30 İHA menzili hedefi ve NOORLINER alt-ölçek operasyonel demo.",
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

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let W = canvas.parentElement?.clientWidth || 800;
    let H = canvas.parentElement?.clientHeight || 700;

    const resize = () => {
      W = canvas.parentElement?.clientWidth || 800;
      H = canvas.parentElement?.clientHeight || 700;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / W,
        y: (e.clientY - rect.top) / H,
      };
    };
    canvas.addEventListener("mousemove", onMouseMove);

    type P = { x: number; y: number; z: number; vx: number; vy: number; vz: number; size: number; baseX: number; baseY: number; baseZ: number; };
    const N = 320;
    const particles: P[] = [];

    for (let i = 0; i < N; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.cbrt(Math.random()) * 0.42;
      const bx = Math.sin(phi) * Math.cos(theta) * r;
      const by = Math.sin(phi) * Math.sin(theta) * r * 0.6;
      const bz = Math.cos(phi) * r;
      particles.push({
        x: bx, y: by, z: bz,
        baseX: bx, baseY: by, baseZ: bz,
        vx: (Math.random() - 0.5) * 0.00025,
        vy: (Math.random() - 0.5) * 0.00025,
        vz: (Math.random() - 0.5) * 0.00025,
        size: Math.random() * 1.6 + 0.5,
      });
    }

    let t = 0;

    const render = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.003;

      const mx = (mouseRef.current.x - 0.5) * 0.08;
      const my = (mouseRef.current.y - 0.5) * 0.05;
      const rotY = t * 0.18 + mx;
      const rotX = my;

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const cx = W * 0.6;
      const cy = H * 0.5;
      const scale = Math.min(W, H) * 0.52;

      const projected: { sx: number; sy: number; rz: number; alpha: number; size: number; p: P }[] = [];

      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.z += p.vz;
        const bound = 0.5;
        if (Math.abs(p.x) > bound) { p.vx *= -1; p.x = Math.sign(p.x) * bound; }
        if (Math.abs(p.y) > bound) { p.vy *= -1; p.y = Math.sign(p.y) * bound; }
        if (Math.abs(p.z) > bound) { p.vz *= -1; p.z = Math.sign(p.z) * bound; }

        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const persp = 1 / (1.6 + z2 * 0.6);
        const sx = cx + x1 * scale * persp;
        const sy = cy + y1 * scale * persp;
        const depth = (z2 + 0.5);
        const alpha = Math.max(0.05, Math.min(0.95, depth * 0.75 + 0.15));
        projected.push({ sx, sy, rz: z2, alpha, size: p.size * persp * 1.8, p });
      }

      projected.sort((a, b) => a.rz - b.rz);

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i], b = projected[j];
          const dx = a.sx - b.sx, dy = a.sy - b.sy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 55) {
            const lineAlpha = (1 - d / 55) * 0.12 * a.alpha;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(0,240,255,${lineAlpha})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
          if (j > i + 60) break;
        }
      }

      for (const { sx, sy, alpha, size } of projected) {
        const glow = size * 4;
        const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, glow);
        g.addColorStop(0, `rgba(0,240,255,${alpha * 0.55})`);
        g.addColorStop(0.35, `rgba(0,200,240,${alpha * 0.18})`);
        g.addColorStop(1, `rgba(0,240,255,0)`);
        ctx.beginPath();
        ctx.arc(sx, sy, glow, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.5, size * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,248,255,${alpha * 0.95})`;
        ctx.fill();
      }

      animFrame = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.9 }}
    />
  );
}

export default function Home() {
  const [lang, setLang] = useState<"EN" | "TR">("EN");
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, visible: false });
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clock = useClock();
  const c = TRANSLATIONS[lang];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 56;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleMenuNav = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollTo(id), 280);
  };

  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [menuOpen]);

  // Auto-play manifesto MP3 on page load / first interaction
  useEffect(() => {
    const audio = new Audio(manifestoAudioSrc);
    audio.loop = false;
    audio.volume = 0.72;
    audioRef.current = audio;

    const tryPlay = () => {
      audio.play().then(() => setAudioPlaying(true)).catch(() => {});
    };

    tryPlay();

    const handleInteraction = () => {
      if (audio.paused) {
        tryPlay();
      }
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };

    document.addEventListener("click", handleInteraction);
    document.addEventListener("keydown", handleInteraction);
    document.addEventListener("touchstart", handleInteraction);

    audio.onended = () => setAudioPlaying(false);

    return () => {
      audio.pause();
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };
  }, []);

  const toggleAudioMute = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().then(() => setAudioPlaying(true)).catch(() => {});
      setAudioMuted(false);
    } else {
      audioRef.current.pause();
      setAudioPlaying(false);
      setAudioMuted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#030508] text-[#e0e4f0] relative overflow-x-hidden" onMouseMove={(e) => setSpotlight({ x: e.clientX, y: e.clientY, visible: true })} onMouseLeave={() => setSpotlight(prev => ({ ...prev, visible: false }))}>

      <div className="mouse-spotlight" style={{ left: spotlight.x, top: spotlight.y, opacity: spotlight.visible ? 0.65 : 0 }} />
      <div className="tech-rings">
        <div className="tech-ring tech-ring-1" />
        <div className="tech-ring tech-ring-2" />
        <div className="tech-ring tech-ring-3" />
      </div>
      <div className="fixed inset-0 pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(rgba(0,240,255,0.04) 1px, transparent 1px),linear-gradient(90deg, rgba(0,240,255,0.04) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden mix-blend-screen">
        <div className="w-full animate-scanline" style={{ height: "120px", background: "linear-gradient(0deg, rgba(0,240,255,0) 0%, rgba(0,240,255,0.06) 50%, rgba(0,240,255,0) 100%)" }} />
      </div>

      {/* ══════════ AUDIO CONTROL ══════════ */}
      <button
        onClick={toggleAudioMute}
        className="fixed bottom-6 left-6 z-[999] flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase px-4 py-3 transition-all"
        style={{
          background: audioPlaying ? "rgba(0,240,255,0.12)" : "rgba(3,5,10,0.95)",
          border: "1px solid",
          borderColor: audioPlaying ? "#00F0FF" : "rgba(0,240,255,0.3)",
          color: audioPlaying ? "#00F0FF" : "rgba(0,240,255,0.5)",
          boxShadow: audioPlaying ? "0 0 20px rgba(0,240,255,0.2)" : "none",
        }}
        title={audioPlaying ? "Pause Manifesto" : "Play Manifesto"}
      >
        <span style={{ fontSize: "14px" }}>{audioPlaying ? "⏸" : "▶"}</span>
        <span>{audioPlaying ? "MANIFESTO" : "PLAY"}</span>
        {audioPlaying && (
          <span className="flex gap-[2px] items-end" style={{ height: "12px" }}>
            {[0.4, 0.7, 0.5, 0.6, 0.45].map((d, i) => (
              <span key={i} className="inline-block w-[3px] bg-current animate-bounce" style={{ animationDuration: `${d}s`, height: `${6 + i * 2}px` }} />
            ))}
          </span>
        )}
      </button>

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

      {/* ══════════ MOBILE MENU OVERLAY ══════════ */}
      <div
        className={`nx-menu-overlay${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      >
        <div className="relative z-10 flex flex-col items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {c.navLinks.map((label, i) => (
            <button
              key={i}
              data-num={`0${i + 1}`}
              className="nx-menu-link"
              style={{ animationDelay: `${0.08 + i * 0.07}s` }}
              onClick={() => handleMenuNav(NAV_IDS[i])}
            >
              {label}
            </button>
          ))}
          <div className="nx-menu-tag">{c.sysId}</div>
        </div>
      </div>

      {/* ══════════ NAV ══════════ */}
      <nav className="fixed top-0 left-0 right-0 z-[70] border-b border-primary/20 px-4 md:px-8 h-14 flex items-center" style={{ background: "rgba(5,7,10,0.90)", backdropFilter: "blur(16px)" }}>
        <div className="max-w-screen-xl mx-auto flex items-center w-full gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src={noorLogo} alt="N" className="w-8 h-8 object-contain" style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.7))" }} />
            <span className="font-heading font-black text-lg tracking-widest" style={{ textShadow: "0 0 12px rgba(0,240,255,0.4)" }}>
              NOOR<span style={{ color: "#00F0FF" }}>NEXUS</span>
            </span>
            <span className="hidden xl:block font-mono text-[10px] text-primary/40 border-l border-primary/20 pl-3 ml-1">{c.sysId}</span>
          </div>

          {/* Hamburger (mobile + tablet) */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className={`nx-burger md:hidden ml-1${menuOpen ? " open" : ""}`}
          >
            <span className="nx-burger-bars">
              <span /><span /><span />
            </span>
          </button>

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
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-14">
        <ParticleField />
        {/* Perspective floor grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "linear-gradient(rgba(0,240,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.07) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.15) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.15) 100%)",
        }} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-12 flex flex-col md:flex-row items-center md:items-center gap-8">
          {/* Left: text */}
          <div className="flex flex-col items-start gap-5 md:w-1/2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-primary/40 bg-primary/5 font-mono text-[10px] tracking-[0.35em] uppercase" style={{ color: "#00F0FF" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            {c.badge}
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          </div>
          <div className="flex flex-col gap-0">
            <h1 className="font-heading font-black uppercase tracking-tighter leading-none text-white" style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", textShadow: "0 0 14px rgba(0,240,255,0.35), 0 0 48px rgba(0,240,255,0.15)" }}>{c.headline1}</h1>
            <h1 className="font-heading font-black uppercase tracking-tighter leading-none" style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", color: "#00F0FF", textShadow: "0 0 12px rgba(0,240,255,0.7), 0 0 50px rgba(0,240,255,0.35)" }}>{c.headline2}</h1>
          </div>
          <p className="text-lg md:text-xl text-white/85 font-light tracking-wide max-w-md">{c.sub}</p>
          {/* Brand vibrating-light symbol — "we vibrate the light" */}
          <svg className="nx-vibrate-symbol" viewBox="0 0 360 64" preserveAspectRatio="none" aria-hidden="true">
            <circle className="ring ring-1" cx="32" cy="32" r="10" />
            <circle className="ring ring-2" cx="32" cy="32" r="10" />
            <circle className="ring ring-3" cx="32" cy="32" r="10" />
            <circle className="core" cx="32" cy="32" r="3.5" />
            <path className="wave" d="M0,32 Q30,12 60,32 T120,32 T180,32 T240,32 T300,32 T360,32" />
          </svg>
          <p className="text-sm font-mono max-w-sm" style={{ color: "rgba(0,240,255,0.65)" }}>{c.tagline}</p>
          <div className="flex flex-col sm:flex-row items-start gap-4 mt-1">
            <button onClick={() => scrollTo("tech")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-black transition-all" style={{ background: "#00F0FF" }} onMouseEnter={e => e.currentTarget.style.boxShadow="0 0 30px rgba(0,240,255,0.5)"} onMouseLeave={e => e.currentTarget.style.boxShadow="none"}>
              {c.cta1}
            </button>
            <button onClick={() => scrollTo("contact")} className="font-mono font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 border transition-all" style={{ color: "#00F0FF", borderColor: "#00F0FF" }} onMouseEnter={e => { e.currentTarget.style.background="#00F0FF"; e.currentTarget.style.color="#000"; }} onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#00F0FF"; }}>
              {c.cta2}
            </button>
          </div>
          </div>
          {/* Right: empty — particle field fills this space */}
          <div className="hidden md:block md:w-1/2" />
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-35">
          <div className="w-px h-10 bg-primary"></div>
          <div className="font-mono text-[9px] text-primary tracking-widest">SCROLL</div>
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

      <section className="py-20 px-6 border-t border-primary/10 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-5xl font-black tracking-tighter text-white mb-3 glow-text">{c.mediaTitle}</h2>
            <p className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase" style={{ color: "rgba(0,240,255,0.65)" }}>{c.mediaSub}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MISSION_VIDEOS.map((video, i) => (
              <div key={video} className="mission-video-card border border-primary/20 bg-[#05070d]/90 p-3 hover:border-primary/70 transition-all">
                <div className="relative overflow-hidden bg-black" style={{ aspectRatio: "16/9" }}>
                  <video src={video} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-90" />
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(0,240,255,0.08), transparent 45%, rgba(0,0,0,0.35))" }} />
                  <div className="absolute top-3 left-3 font-mono text-[9px] bg-black/80 border border-primary/40 px-2 py-1 tracking-[0.25em]" style={{ color: "#00F0FF" }}>REC // 0{i + 1}</div>
                </div>
                <div className="p-4">
                  <div className="font-heading text-lg font-bold text-white tracking-widest">{c.mediaItems[i].label}</div>
                  <p className="text-gray-400 text-xs leading-relaxed mt-2">{c.mediaItems[i].desc}</p>
                </div>
              </div>
            ))}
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

      <section className="py-20 px-6 md:px-12 border-t border-primary/10 relative overflow-hidden">
        <div className="absolute -right-40 top-10 w-[520px] h-[520px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
            <div>
              <div className="font-mono text-[11px] tracking-[0.35em] uppercase mb-4" style={{ color: "#00F0FF" }}>ZERO TRUST // ZERO LATENCY</div>
              <h2 className="font-heading text-4xl md:text-6xl font-black text-white tracking-tighter glow-text">{c.axiomTitle}</h2>
              <p className="font-mono text-sm mt-4 leading-relaxed" style={{ color: "rgba(0,240,255,0.72)" }}>{c.axiomSub}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: c.axiomTodayTitle, body: c.axiomToday },
                { title: c.axiomTomorrowTitle, body: c.axiomTomorrow },
                { title: c.axiomFutureTitle, body: c.axiomFuture },
              ].map((item) => (
                <div key={item.title} className="glow-box border border-primary/20 bg-black/55 p-6">
                  <div className="font-heading text-lg font-bold text-white mb-3">{item.title}</div>
                  <p className="text-gray-400 text-xs leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.ecosystemItems.map((item, i) => {
              const isFeatured = i < 2;
              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden border bg-black/60 p-7 md:p-8 transition-all duration-500 cursor-default ${isFeatured ? "lg:col-span-1 border-primary/50" : "border-primary/15"}`}
                  style={{
                    boxShadow: isFeatured ? "0 0 50px rgba(0,240,255,0.18), inset 0 0 30px rgba(0,240,255,0.03)" : "0 0 20px rgba(0,240,255,0.05)",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.4s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 80px rgba(0,240,255,0.35), inset 0 0 40px rgba(0,240,255,0.06)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "#00F0FF";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px) scale(1.01)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = isFeatured ? "0 0 50px rgba(0,240,255,0.18), inset 0 0 30px rgba(0,240,255,0.03)" : "0 0 20px rgba(0,240,255,0.05)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = isFeatured ? "rgba(0,240,255,0.5)" : "rgba(0,240,255,0.15)";
                    (e.currentTarget as HTMLDivElement).style.transform = "none";
                  }}
                >
                  {/* Background grid accent */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(circle at 20% 30%, rgba(0,240,255,0.06) 0%, transparent 70%)" }} />

                  {/* Domain number */}
                  <div className="absolute top-4 right-4 font-mono text-[9px] tracking-[0.3em] opacity-30 group-hover:opacity-60 transition-opacity"
                    style={{ color: "#00F0FF" }}>
                    DOM-{String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Status dot */}
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: isFeatured ? "#00F0FF" : "rgba(0,240,255,0.5)", boxShadow: isFeatured ? "0 0 8px #00F0FF" : "none" }} />
                    <span className="font-mono text-[8px] tracking-[0.35em] uppercase" style={{ color: isFeatured ? "#00F0FF" : "rgba(0,240,255,0.45)" }}>
                      {isFeatured ? "ACTIVE // ONLINE" : "STANDBY"}
                    </span>
                  </div>

                  <div className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 origin-left">
                    <span className="soft-emoji">{item.icon}</span>
                  </div>
                  <h3 className="font-heading text-lg font-black text-white mb-2 tracking-wider group-hover:text-cyan-100 transition-colors">{item.title}</h3>
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] mb-4 pb-3 border-b border-primary/10" style={{ color: "#00F0FF" }}>{item.spec}</div>
                  <p className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{item.desc}</p>

                  {/* Bottom scan line */}
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(90deg, transparent, #00F0FF, transparent)" }} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ GLOBAL STRATEGIC IMPACT ══════════ */}
      <section className="py-16 border-t border-primary/20 bg-primary/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-heading text-xl md:text-2xl font-bold text-white mb-10 tracking-[0.2em] uppercase" style={{ color: "#00F0FF" }}>
            {lang === "EN" ? "Global Strategic Impact" : "Küresel Stratejik Etki"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "100%", unit: "", label: lang === "EN" ? "ITAR/EAR Free" : "ITAR/EAR Muaf" },
              { value: "1/5", unit: "", label: lang === "EN" ? "BOM Cost" : "BOM Maliyeti" },
              { value: "+30%", unit: "", label: lang === "EN" ? "Mission Range" : "Görev Menzili" },
              { value: "Zero", unit: "", label: lang === "EN" ? "Cloud Dependency" : "Bulut Bağımlılığı" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="font-heading font-black text-4xl md:text-5xl" style={{ color: "#00F0FF", textShadow: "0 0 20px rgba(0,240,255,0.5)" }}>
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{stat.label}</div>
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

      {/* ══════════ FOOTER WITH CLOSING VIDEO ══════════ */}
      <footer className="bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <video
            src={footerVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-xl"
            style={{ display: "block", border: "1px solid rgba(0,240,255,0.15)", boxShadow: "0 0 40px rgba(0,240,255,0.08)" }}
          />
        </div>
        <div className="py-6 text-center bg-black">
          <div className="font-mono text-[10px] text-gray-500 tracking-widest">{c.footer}</div>
        </div>
      </footer>
    </div>
  );
}
