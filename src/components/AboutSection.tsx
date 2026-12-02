import React from 'react';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 border-t border-slate-900/10 dark:border-emerald-500/15 bg-slate-100/60 dark:bg-[#090f0c]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">
            About Us
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            Building the Feedstock Matching Layer
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white dark:bg-[#0d1411] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-xs uppercase tracking-wider mb-4">
                <Target className="w-3.5 h-3.5" />
                Our Mission
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-slate-50 mb-4">
                Keep organic carbon out of landfills and inside productive energy &amp; soil loops.
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                LoopGrid provides software-driven classification, volume forecasting, route
                pooling, and outlet matching for organic waste streams. By connecting grocers,
                food processors, and farms directly with anaerobic digesters, composters,
                animal feed producers, and biochar facilities, our objective is to eliminate
                avoidable landfill methane while turning disposal expenses into reliable,
                verified feedstock supply.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-900/10 dark:border-emerald-500/15 grid grid-cols-2 gap-4">
              <div>
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">CORE FOCUS</div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  Feedstock-to-Energy &amp; Agri Logistics
                </div>
              </div>
              <div>
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">VERIFICATION</div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  Auditable Carbon &amp; Diversion Credits
                </div>
              </div>
            </div>
          </motion.div>

          {/* Single Founder & CEO Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6 rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white dark:bg-[#0d1411] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-5">
                Leadership
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-start">
                {/* Founder Portrait */}
                <div className="w-32 h-40 sm:w-36 sm:h-44 rounded-xl overflow-hidden border border-slate-900/15 dark:border-emerald-500/30 bg-slate-100 dark:bg-[#131d19] shrink-0 shadow-md">
                  <img
                    src="/founder-chizi.jpg"
                    alt="Chizi, Founder & CEO of LoopGrid"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Founder Bio */}
                <div className="space-y-2.5 flex-1">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                      Chizi
                    </h3>
                    <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      Founder &amp; CEO
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Chizi founded LoopGrid to solve a coordination gap she saw firsthand
                    across food supply chains and energy producers: grocers, processors,
                    and farms pay to haul away organic material while biogas plants and
                    agricultural buyers struggle to secure consistent feedstock. With a
                    focus on applied computer vision, demand forecasting, and practical
                    route logistics, she leads LoopGrid&apos;s mission to turn regional
                    organic waste into verified, circular feedstock supply.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
