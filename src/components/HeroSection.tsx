import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  PhoneOff,
  CheckCircle2,
  Flame,
  Sprout,
  Wheat,
  Layers,
  Store,
  Factory,
  Tractor,
} from 'lucide-react';

const SUPPLIERS = [
  { id: 'grocer', label: 'Grocers', sub: 'Produce & Bakery', icon: Store, y: 24 },
  { id: 'processor', label: 'Food Processors', sub: 'Spent Grain & Pulp', icon: Factory, y: 50 },
  { id: 'farm', label: 'Farms', sub: 'Crop Residue', icon: Tractor, y: 76 },
];

const OUTLETS = [
  { id: 'biogas', label: 'Biogas Digester', metric: 'CH₄ -> Grid', icon: Flame, color: 'text-amber-500', y: 18 },
  { id: 'compost', label: 'Composter', metric: 'Soil Amendment', icon: Sprout, color: 'text-emerald-500', y: 40 },
  { id: 'feed', label: 'Animal Feed', metric: 'High-Calorie', icon: Wheat, color: 'text-lime-500', y: 62 },
  { id: 'biochar', label: 'Biochar Kiln', metric: 'Carbon Lock', icon: Layers, color: 'text-teal-400', y: 84 },
];

export const HeroSection: React.FC = () => {
  const [tonnage, setTonnage] = useState(1428);
  const [activePacket, setActivePacket] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTonnage((prev) => prev + Math.floor(Math.random() * 3) + 1);
      setActivePacket((prev) => (prev + 1) % 4);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden telemetry-grid"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/12 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-600/25 dark:border-emerald-400/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-mono text-xs tracking-wider uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Feedstock Matching &amp; Route Infrastructure
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-slate-50 leading-[1.08]">
              Turn Organic Waste Costs Into{' '}
              <span className="text-emerald-600 dark:text-emerald-400">
                Matched Feedstock.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Grocers, food processors, and farms pay to haul organic waste to landfills.
              Biogas plants, composters, and agricultural buyers need that material as feedstock.
              LoopGrid replaces manual phone calls and one-off contracts with automated
              classification, forecasting, pooled routing, and verified diversion credits.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 transition-all"
              >
                See How It Works
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-slate-900/15 dark:border-emerald-500/25 bg-white/80 dark:bg-[#0d1411]/80 text-slate-900 dark:text-slate-100 hover:border-emerald-500/50 transition-all"
              >
                View Pricing Tiers
              </a>
            </div>

            {/* Live Grounded Telemetry Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-900/10 dark:border-emerald-500/15">
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-slate-950 dark:text-emerald-300">
                  {tonnage.toLocaleString()} t
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Monthly Feedstock Matched
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-slate-950 dark:text-slate-100">
                  4 Outlets
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Biogas, Compost, Feed, Biochar
                </div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400">
                  -38%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Pooled Haulage Miles
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Live Matching Telemetry Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white/90 dark:bg-[#0d1411]/95 shadow-2xl shadow-emerald-950/10 dark:shadow-black/50 p-4 sm:p-6 overflow-hidden">
              {/* Top Telemetry Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-900/10 dark:border-emerald-500/15">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs font-medium text-slate-700 dark:text-emerald-300">
                    LOOPGRID // LIVE DISPATCH MATRIX
                  </span>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  DIVERSION: 94.2%
                </span>
              </div>

              {/* Matching Visual Grid */}
              <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-4 items-center min-h-[300px]">
                {/* SVG Animated Flow Lines (visible on sm+) */}
                <svg
                  className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 600 300"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {/* Supplier to Core paths */}
                  {[60, 150, 240].map((sy, idx) => (
                    <g key={`sup-${idx}`}>
                      <path
                        d={`M 165 ${sy} C 230 ${sy}, 240 150, 285 150`}
                        fill="none"
                        stroke="currentColor"
                        className="text-emerald-500/25 dark:text-emerald-400/25"
                        strokeWidth="2"
                      />
                      <motion.circle
                        r="4"
                        fill="#10B981"
                        animate={{
                          cx: [165, 225, 285],
                          cy: [sy, (sy + 150) / 2, 150],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: idx * 0.65,
                          ease: 'easeInOut',
                        }}
                      />
                    </g>
                  ))}

                  {/* Core to Outlet paths */}
                  {[42, 114, 186, 258].map((oy, idx) => (
                    <g key={`out-${idx}`}>
                      <path
                        d={`M 315 150 C 360 150, 370 ${oy}, 430 ${oy}`}
                        fill="none"
                        stroke="currentColor"
                        className={
                          activePacket === idx
                            ? 'text-amber-500/60 dark:text-amber-400/70'
                            : 'text-emerald-500/25 dark:text-emerald-400/25'
                        }
                        strokeWidth={activePacket === idx ? '2.5' : '2'}
                      />
                      <motion.circle
                        r="4"
                        fill={activePacket === idx ? '#F59E0B' : '#34D399'}
                        animate={{
                          cx: [315, 372, 430],
                          cy: [150, (150 + oy) / 2, oy],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2.0,
                          repeat: Infinity,
                          delay: idx * 0.5,
                          ease: 'easeInOut',
                        }}
                      />
                    </g>
                  ))}
                </svg>

                {/* Column 1: Suppliers */}
                <div className="space-y-3 relative z-10">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Supply Nodes
                  </div>
                  {SUPPLIERS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div
                        key={s.id}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {s.label}
                          </div>
                          <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {s.sub}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Column 2: Matching Core */}
                <div className="flex flex-col items-center justify-center relative z-10 py-2">
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 0 0 rgba(16, 185, 129, 0.25)',
                        '0 0 0 14px rgba(16, 185, 129, 0)',
                      ],
                    }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="w-28 h-28 rounded-2xl border border-emerald-500/40 bg-emerald-950/90 text-white flex flex-col items-center justify-center p-3 text-center shadow-lg"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                      Matching
                    </span>
                    <span className="font-display text-sm font-bold mt-0.5">
                      LoopGrid Core
                    </span>
                    <span className="font-mono text-[10px] text-amber-400 mt-1">
                      CV + Route AI
                    </span>
                  </motion.div>
                </div>

                {/* Column 3: Outlets */}
                <div className="space-y-2.5 relative z-10">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                    Verified Outlets
                  </div>
                  {OUTLETS.map((o, idx) => {
                    const Icon = o.icon;
                    const isHighlighted = activePacket === idx;
                    return (
                      <div
                        key={o.id}
                        className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all ${
                          isHighlighted
                            ? 'border-amber-500/50 bg-amber-500/10 dark:bg-amber-500/10'
                            : 'border-slate-900/10 dark:border-emerald-500/15 bg-slate-50 dark:bg-[#131d19]'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg bg-slate-900/5 dark:bg-black/30 ${o.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {o.label}
                          </div>
                          <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {o.metric}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Problem vs Solution Strip */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 dark:bg-rose-950/15 p-6">
            <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-400 font-mono text-xs uppercase tracking-wider mb-2">
              <PhoneOff className="w-4 h-4" />
              The Status Quo
            </div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Manual phone calls, one-off contracts, and landfill methane.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Food suppliers pay tipping fees to haul organic material away, while digesters
              and composters scramble to source consistent feedstock. Without a shared matching
              layer, high-value biomass ends up in landfills generating methane.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 p-6">
            <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 font-mono text-xs uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4" />
              The LoopGrid Layer
            </div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Automated feedstock-to-energy &amp; agriculture matching.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Software-first infrastructure that classifies waste via computer vision, forecasts
              supply per location, pools truck routes, routes streams to optimal outlets, and
              outputs audit-ready carbon and landfill-diversion credits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
