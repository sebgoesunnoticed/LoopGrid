import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';

interface Tier {
  name: string;
  badge?: string;
  price: string;
  perTon: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

const TIERS: Tier[] = [
  {
    name: 'Starter',
    price: '$149',
    perTon: '+ $12 / ton matched',
    description: 'For single-site grocers, commercial kitchens, and independent farms.',
    features: [
      'Mobile phone CV waste classification & weight estimation',
      'Automated matching to local digesters & composters',
      'Monthly landfill-diversion summary report',
      'Standard pickup scheduling & chain-of-custody logs',
    ],
    cta: 'Start with Starter',
  },
  {
    name: 'Growth',
    badge: 'Most Popular',
    price: '$499',
    perTon: '+ $8 / ton matched',
    description: 'For multi-site food processors, regional grocers, and commercial farms.',
    features: [
      'Bin-mounted camera integration & real-time telemetry',
      '14-day supplier volume forecasting models',
      'Automated multi-stop truck route pooling',
      'Outlet optimization across biogas, compost, feed & biochar',
      'Verified carbon & landfill-diversion credit reporting',
    ],
    cta: 'Choose Growth',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    perTon: 'Volume per-ton + credit share',
    description: 'For regional waste networks, large agri-processors, and biogas operators.',
    features: [
      'Unlimited sites, cameras & fleet integrations',
      'Custom ERP, weigh-scale & telemetry API access',
      'Multi-region regulatory & compliance reporting',
      'Dedicated carbon credit monetization & registry sync',
      'Dedicated operations & logistics onboarding',
    ],
    cta: 'Contact Sales',
  },
];

export const PricingSection: React.FC = () => {
  return (
    <section
      id="pricing"
      className="py-20 lg:py-28 border-t border-slate-900/10 dark:border-emerald-500/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">
            Transparent Pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            Software + Per-Ton Matching
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-base sm:text-lg">
            Aligned with your diversion volume: a predictable platform fee, a lower per-ton
            matching fee as you scale, and shared upside on verified carbon credits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                tier.highlighted
                  ? 'border-emerald-500 bg-white dark:bg-[#0f1915] shadow-2xl shadow-emerald-950/15 dark:shadow-emerald-950/40'
                  : 'border-slate-900/10 dark:border-emerald-500/15 bg-white/80 dark:bg-[#0d1411]/80'
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-emerald-600 text-white shadow">
                  {tier.badge}
                </span>
              )}

              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                  {tier.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 min-h-[40px]">
                  {tier.description}
                </p>

                <div className="mt-6 pb-6 border-b border-slate-900/10 dark:border-emerald-500/15">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold text-slate-950 dark:text-white">
                      {tier.price}
                    </span>
                    {tier.price !== 'Custom' && (
                      <span className="text-sm text-slate-500 dark:text-slate-400">/ month</span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400 mt-1.5 font-medium">
                    {tier.perTon}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20'
                    : 'border border-slate-900/15 dark:border-emerald-500/25 bg-slate-50 dark:bg-[#131d19] text-slate-900 dark:text-slate-100 hover:border-emerald-500/50'
                }`}
              >
                {tier.cta}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
