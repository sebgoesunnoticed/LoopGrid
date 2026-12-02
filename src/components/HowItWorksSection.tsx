import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  TrendingUp,
  Route,
  GitMerge,
  FileCheck2,
  Play,
  Pause,
  Flame,
  Sprout,
  Wheat,
  Layers,
  Check,
} from 'lucide-react';

interface Stage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
  icon: React.ElementType;
}

const STAGES: Stage[] = [
  {
    id: 'cv-scan',
    step: '01',
    title: 'Computer Vision Scan & Weigh',
    shortTitle: 'CV Classification',
    summary: 'Phone photo or bin-mounted camera classifies and weighs waste in seconds.',
    detail:
      'Computer vision models identify feedstock type, moisture profile, and contamination level directly from a mobile photo or bin-mounted camera—estimating weight without manual data entry.',
    metricLabel: 'Classification Accuracy',
    metricValue: '97.4%',
    icon: Camera,
  },
  {
    id: 'forecast',
    step: '02',
    title: 'Supplier Volume Forecasting',
    shortTitle: 'Volume Forecast',
    summary: 'Predictive models forecast organic waste volume per supplier site.',
    detail:
      'Historical throughput, seasonal produce cycles, and store volume feed into per-supplier forecasting models so offtakers know exact feedstock availability 7 to 14 days ahead.',
    metricLabel: 'Forecast Horizon',
    metricValue: '14 Days',
    icon: TrendingUp,
  },
  {
    id: 'routing',
    step: '03',
    title: 'Route Optimization & Pooling',
    shortTitle: 'Route Pooling',
    summary: 'Algorithms pool nearby pickups onto shared, capacity-matched truck routes.',
    detail:
      'Instead of half-empty one-off hauls, LoopGrid clusters compatible organic streams across grocers, processors, and farms into single optimized truck loops.',
    metricLabel: 'Deadhead Reduction',
    metricValue: '-38% Miles',
    icon: Route,
  },
  {
    id: 'matching',
    step: '04',
    title: 'Smart Outlet Matching',
    shortTitle: 'Outlet Match',
    summary: 'Every load is routed to the highest-value biological or energy outlet.',
    detail:
      'High-moisture food waste flows to anaerobic digesters for biogas; fibrous trim goes to industrial composters; clean surplus feeds livestock; woody residue converts to biochar.',
    metricLabel: 'Active Outlet Types',
    metricValue: '4 Verticals',
    icon: GitMerge,
  },
  {
    id: 'credits',
    step: '05',
    title: 'Verified Carbon & Diversion Reports',
    shortTitle: 'Credit Ledger',
    summary: 'Auto-generated audit reports verify landfill diversion and methane avoidance.',
    detail:
      'Every matched ton generates a timestamped chain-of-custody record, calculating avoided landfill methane and issuing verified carbon and diversion credit documentation.',
    metricLabel: 'Audit Export',
    metricValue: '1-Click',
    icon: FileCheck2,
  },
];

export const HowItWorksSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeStage = STAGES[activeIndex];

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 border-t border-slate-900/10 dark:border-emerald-500/15 bg-slate-100/60 dark:bg-[#090f0c]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">
              Pipeline Architecture
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              How LoopGrid Matches Waste to Feedstock
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg">
              Click any stage or let the pipeline auto-play to inspect how raw organic waste
              moves from bin scan to verified carbon credit.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-xl border border-slate-900/15 dark:border-emerald-500/25 bg-white dark:bg-[#0d1411] text-xs font-mono font-medium text-slate-800 dark:text-emerald-300 hover:border-emerald-500/50 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-500" />
                AUTO-PLAY: ON
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-500" />
                AUTO-PLAY: PAUSED
              </>
            )}
          </button>
        </div>

        {/* Interactive Pipeline Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: 5 Stage Selector Cards */}
          <div className="lg:col-span-5 space-y-3">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                    isActive
                      ? 'border-emerald-500/60 bg-white dark:bg-[#101a16] shadow-lg shadow-emerald-950/10'
                      : 'border-slate-900/10 dark:border-emerald-500/10 bg-white/60 dark:bg-[#0d1411]/60 hover:bg-white dark:hover:bg-[#0d1411]'
                  }`}
                >
                  {isActive && isPlaying && (
                    <motion.div
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 5.2, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
                    />
                  )}
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`p-2.5 rounded-xl shrink-0 ${
                        isActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900/5 dark:bg-emerald-500/10 text-slate-600 dark:text-emerald-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                          STAGE {stage.step}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {stage.metricValue}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-slate-950 dark:text-slate-100 mt-0.5">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {stage.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Heavy Explanatory Animated Visual Stage */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white dark:bg-[#0d1411] shadow-2xl shadow-emerald-950/10 dark:shadow-black/50 overflow-hidden">
              {/* Simulator Header */}
              <div className="px-5 py-3.5 border-b border-slate-900/10 dark:border-emerald-500/15 flex items-center justify-between bg-slate-50 dark:bg-[#111b17]">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {activeStage.step} / 05
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {activeStage.title}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                  {activeStage.metricLabel}: <strong className="text-emerald-600 dark:text-emerald-400">{activeStage.metricValue}</strong>
                </span>
              </div>

              {/* Animated Visual Viewport */}
              <div className="p-5 sm:p-7 min-h-[360px] flex flex-col justify-between telemetry-dots relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col justify-center"
                  >
                    {activeStage.id === 'cv-scan' && <StageCVScan />}
                    {activeStage.id === 'forecast' && <StageForecast />}
                    {activeStage.id === 'routing' && <StageRouting />}
                    {activeStage.id === 'matching' && <StageMatching />}
                    {activeStage.id === 'credits' && <StageCredits />}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Technical Explanation */}
                <div className="mt-6 pt-4 border-t border-slate-900/10 dark:border-emerald-500/15">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeStage.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------------- STAGE 1: CV SCAN & WEIGH ---------------- */
const StageCVScan: React.FC = () => (
  <div className="grid sm:grid-cols-5 gap-5 items-center">
    <div className="sm:col-span-3 relative rounded-xl border border-emerald-500/30 bg-[#070d0a] p-4 h-56 overflow-hidden">
      {/* Camera HUD corners */}
      <div className="flex justify-between font-mono text-[10px] text-emerald-400/80 mb-2">
        <span>CAM-BIN-04 // 1080P</span>
        <span className="text-amber-400">WEIGHT: 246.0 KG</span>
      </div>

      {/* Bounding Box 1 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute left-5 top-12 w-36 h-24 border-2 border-emerald-400 rounded-md bg-emerald-500/10 p-1.5"
      >
        <span className="inline-block bg-emerald-500 text-[#070d0a] font-mono text-[9px] font-bold px-1 rounded">
          PRODUCE TRIM 94%
        </span>
        <div className="font-mono text-[10px] text-emerald-200 mt-1">184.0 kg</div>
      </motion.div>

      {/* Bounding Box 2 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45 }}
        className="absolute right-5 bottom-8 w-32 h-20 border-2 border-amber-400 rounded-md bg-amber-500/10 p-1.5"
      >
        <span className="inline-block bg-amber-400 text-[#070d0a] font-mono text-[9px] font-bold px-1 rounded">
          BAKERY 98%
        </span>
        <div className="font-mono text-[10px] text-amber-200 mt-1">62.0 kg</div>
      </motion.div>

      {/* Scanning Laser */}
      <motion.div
        animate={{ y: [0, 185, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399]"
      />
    </div>

    <div className="sm:col-span-2 space-y-2.5">
      <div className="p-3 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]">
        <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">DETECTED STREAM</div>
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">Produce + Bakery</div>
      </div>
      <div className="p-3 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]">
        <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">CONTAMINATION</div>
        <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">0.4% (Pass)</div>
      </div>
      <div className="p-3 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]">
        <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">MOISTURE EST.</div>
        <div className="text-sm font-semibold text-amber-600 dark:text-amber-400">68% Wet Mass</div>
      </div>
    </div>
  </div>
);

/* ---------------- STAGE 2: VOLUME FORECASTING ---------------- */
const StageForecast: React.FC = () => (
  <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
        14-DAY FEEDSTOCK OUTPUT FORECAST (METRIC TONS)
      </span>
      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
        PEAK PICKUP: DAY 9 (4.8 t)
      </span>
    </div>

    <div className="rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#070d0a] p-4">
      <svg viewBox="0 0 440 160" className="w-full h-44 overflow-visible">
        {/* Horizontal grid */}
        {[30, 70, 110, 145].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="440"
            y2={y}
            stroke="currentColor"
            className="text-slate-300 dark:text-emerald-500/15"
            strokeDasharray="4 4"
          />
        ))}

        {/* Confidence Band */}
        <motion.path
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          d="M 20 120 L 90 105 L 160 112 L 230 80 L 300 48 L 370 65 L 420 55 L 420 85 L 370 92 L 300 76 L 230 104 L 160 130 L 90 122 L 20 134 Z"
          fill="rgba(16, 185, 129, 0.14)"
        />

        {/* Forecast Line */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          d="M 20 127 L 90 113 L 160 121 L 230 92 L 300 62 L 370 78 L 420 70"
          fill="none"
          stroke="#10B981"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Peak Node */}
        <motion.circle
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.9 }}
          cx="300"
          cy="62"
          r="6"
          fill="#F59E0B"
          stroke="#070d0a"
          strokeWidth="2"
        />
      </svg>
      <div className="flex justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-1">
        <span>DAY 1</span>
        <span>DAY 5</span>
        <span className="text-amber-500 font-bold">DAY 9 (DISPATCH)</span>
        <span>DAY 14</span>
      </div>
    </div>
  </div>
);

/* ---------------- STAGE 3: ROUTE OPTIMIZATION POOLING ---------------- */
const StageRouting: React.FC = () => (
  <div className="grid sm:grid-cols-3 gap-4 items-center">
    <div className="sm:col-span-2 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-[#070d0a] p-4 relative h-52">
      <div className="font-mono text-[10px] text-emerald-400 mb-1">
        POOLED LOOP // TRUCK #LG-04
      </div>
      <svg viewBox="0 0 320 160" className="w-full h-40">
        {/* Pooled Route Path */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3 }}
          d="M 35 125 L 95 45 L 205 35 L 275 110 L 35 125"
          fill="none"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />

        {/* Moving Truck Dot */}
        <motion.circle
          r="6"
          fill="#F59E0B"
          animate={{
            cx: [35, 95, 205, 275, 35],
            cy: [125, 45, 35, 110, 125],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        />

        {/* Nodes */}
        {[
          { x: 35, y: 125, label: 'Depot' },
          { x: 95, y: 45, label: 'Grocer A' },
          { x: 205, y: 35, label: 'Mill B' },
          { x: 275, y: 110, label: 'Digester' },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="5" fill="#34D399" />
            <text
              x={n.x}
              y={n.y + 15}
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[9px]"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>

    <div className="space-y-2.5">
      <div className="p-3 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]">
        <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">PAYLOAD FILL</div>
        <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">96%</div>
      </div>
      <div className="p-3 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]">
        <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">MILES SAVED</div>
        <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">-38%</div>
      </div>
    </div>
  </div>
);

/* ---------------- STAGE 4: SMART OUTLET MATCHING ---------------- */
const StageMatching: React.FC = () => {
  const matches = [
    { stream: 'High-Moisture Produce', outlet: 'Anaerobic Digester', score: '98% Match', icon: Flame, color: 'text-amber-500' },
    { stream: 'Fibrous Crop Residue', outlet: 'Industrial Composter', score: '95% Match', icon: Sprout, color: 'text-emerald-500' },
    { stream: 'Clean Bakery Surplus', outlet: 'Animal Feed', score: '99% Match', icon: Wheat, color: 'text-lime-500' },
    { stream: 'Dry Woody Biomass', outlet: 'Biochar Kiln', score: '93% Match', icon: Layers, color: 'text-teal-400' },
  ];

  return (
    <div className="space-y-2.5">
      {matches.map((m, idx) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.outlet}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.12 }}
            className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className={`p-2 rounded-lg bg-slate-900/5 dark:bg-black/30 ${m.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                  {m.stream}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {m.outlet}
                </div>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 shrink-0">
              {m.score}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

/* ---------------- STAGE 5: VERIFIED CARBON & DIVERSION CREDITS ---------------- */
const StageCredits: React.FC = () => (
  <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/90 text-slate-100 p-5 space-y-4">
    <div className="flex items-center justify-between">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
          Verified Diversion Certificate
        </div>
        <div className="font-display text-xl font-bold mt-0.5">
          14.8 tCO₂e Methane Avoided
        </div>
      </div>
      <div className="h-10 w-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
        <Check className="w-5 h-5" />
      </div>
    </div>

    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-emerald-500/20 font-mono text-xs">
      <div>
        <div className="text-slate-400 text-[10px]">MASS DIVERTED</div>
        <div className="font-semibold text-white mt-0.5">18.4 Tons</div>
      </div>
      <div>
        <div className="text-slate-400 text-[10px]">OUTLET</div>
        <div className="font-semibold text-amber-300 mt-0.5">Biogas #12</div>
      </div>
      <div>
        <div className="text-slate-400 text-[10px]">LEDGER STATUS</div>
        <div className="font-semibold text-emerald-300 mt-0.5">Audit Ready</div>
      </div>
    </div>
  </div>
);
