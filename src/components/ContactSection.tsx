import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 border-t border-slate-900/10 dark:border-emerald-500/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Only 1 Business Email and 1 Phone Number */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">
                Contact Us
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                Connect With Our Team
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mt-3 text-base">
                Whether you generate organic waste or operate a biogas, compost, feed, or
                biochar facility, reach out directly.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href="mailto:chizi@loopdridai.site"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white dark:bg-[#0d1411] hover:border-emerald-500/50 transition-colors"
              >
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Business Email
                  </div>
                  <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    chizi@loopdridai.site
                  </div>
                </div>
              </a>

              <a
                href="tel:+2348145009663"
                className="flex items-center gap-4 p-4 rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white dark:bg-[#0d1411] hover:border-emerald-500/50 transition-colors"
              >
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Phone Number
                  </div>
                  <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    +2348145009663
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-900/10 dark:border-emerald-500/20 bg-white dark:bg-[#0d1411] p-6 sm:p-8 shadow-xl shadow-emerald-950/5">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    Message Received
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                    Thank you for reaching out. We will follow up via email or phone shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 font-mono text-xs text-emerald-600 dark:text-emerald-400 underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-900/15 dark:border-emerald-500/20 bg-slate-50 dark:bg-[#131d19] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                      >
                        Organization Type
                      </label>
                      <select
                        id="contact-org"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-900/15 dark:border-emerald-500/20 bg-slate-50 dark:bg-[#131d19] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                      >
                        <option>Grocer / Food Processor</option>
                        <option>Farm / Agricultural Producer</option>
                        <option>Biogas / Anaerobic Digester</option>
                        <option>Composter / Biochar / Feed</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-900/15 dark:border-emerald-500/20 bg-slate-50 dark:bg-[#131d19] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Feedstock or Facility Details
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      placeholder="Share your weekly organic volume, facility type, or region..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-900/15 dark:border-emerald-500/20 bg-slate-50 dark:bg-[#131d19] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 transition-colors cursor-pointer"
                  >
                    Send Inquiry
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
