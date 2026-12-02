import React from 'react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showWordmark = true }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#0A110E" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="12"
          stroke="#10B981"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <path
          d="M20 20C20 16.6863 22.6863 14 26 14H42C45.3137 14 48 16.6863 48 20V28"
          stroke="#10B981"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M44 44C44 47.3137 41.3137 50 38 50H22C18.6863 50 16 47.3137 16 44V36"
          stroke="#34D399"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M44 24L48 29L52 24"
          stroke="#10B981"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 40L16 35L20 40"
          stroke="#34D399"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="5" fill="#F59E0B" />
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Loop<span className="text-emerald-600 dark:text-emerald-400">Grid</span>
        </span>
      )}
    </div>
  );
};
