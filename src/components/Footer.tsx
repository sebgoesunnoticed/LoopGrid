import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-900/10 dark:border-emerald-500/15 bg-white dark:bg-[#070b09] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <a href="#home" className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</a>
          <a href="#how-it-works" className="hover:text-emerald-600 dark:hover:text-emerald-400">How It Works</a>
          <a href="#pricing" className="hover:text-emerald-600 dark:hover:text-emerald-400">Pricing</a>
          <a href="#about" className="hover:text-emerald-600 dark:hover:text-emerald-400">About Us</a>
          <a href="#contact" className="hover:text-emerald-600 dark:hover:text-emerald-400">Contact</a>
        </nav>

        <div className="font-mono text-xs text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} LoopGrid
        </div>
      </div>
    </footer>
  );
};
