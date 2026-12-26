"use client";

import { motion } from "framer-motion";

const DiscoverySvg = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
    <circle cx="21" cy="21" r="12" fill="#cdebf7" stroke="#1e293b" strokeWidth="2.2" />
    <circle cx="21" cy="21" r="6" fill="#fef3c7" stroke="#d69f10" strokeWidth="2" />
    <circle cx="21" cy="21" r="2.2" fill="#d69f10" />
    <path d="M30 30L40 40" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M34 34L39 39" stroke="#e5ad19" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M9 11L11 7L13 11L17 13L13 15L11 19L9 15L5 13L9 11Z" fill="#e5ad19" />
  </svg>
);

const DesignSvg = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
    <rect x="7" y="9" width="28" height="24" rx="4" fill="#cdebf7" stroke="#1e293b" strokeWidth="2.2" />
    <path d="M7 16H35" stroke="#1e293b" strokeWidth="2" />
    <circle cx="11.5" cy="12.5" r="1.3" fill="#d69f10" />
    <circle cx="16" cy="12.5" r="1.3" fill="#1e293b" />
    <rect x="12" y="20" width="10" height="8" rx="2" fill="#fef3c7" stroke="#d69f10" strokeWidth="1.8" />
    <path d="M27 38L39 20L43 23L31 41L25 43L27 38Z" fill="#e5ad19" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const DevelopmentSvg = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
    <rect x="6" y="9" width="36" height="30" rx="5" fill="#1e293b" />
    <rect x="8" y="16" width="32" height="21" rx="3" fill="#0f172a" />
    <circle cx="11.5" cy="12.5" r="1.4" fill="#ef4444" />
    <circle cx="16" cy="12.5" r="1.4" fill="#e5ad19" />
    <circle cx="20.5" cy="12.5" r="1.4" fill="#22c55e" />
    <path d="M18 22L13 26.5L18 31" stroke="#cdebf7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 22L35 26.5L30 31" stroke="#cdebf7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M25.5 20.5L22.5 32.5" stroke="#e5ad19" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const TestingSvg = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
    <path
      d="M24 6L39 12V23C39 32.5 32.5 39.5 24 42C15.5 39.5 9 32.5 9 23V12L24 6Z"
      fill="#cdebf7"
      stroke="#1e293b"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="9" fill="#fef3c7" stroke="#d69f10" strokeWidth="2" />
    <path d="M19.5 24L22.5 27L28.5 20.5" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LaunchSvg = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
    <path
      d="M29 7C35 7 40 12 40 18C40 25 32 32 25 34L14 23C16 16 23 7 29 7Z"
      fill="#cdebf7"
      stroke="#1e293b"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <circle cx="29" cy="18" r="3.5" fill="#e5ad19" stroke="#1e293b" strokeWidth="1.8" />
    <path d="M14 23L8 25L12 31L18 29" fill="#fef3c7" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <path d="M25 34L23 40L17 36L19 30" fill="#fef3c7" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
    <path d="M12 35L7 41M15 39L11 43" stroke="#e5ad19" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const SupportSvg = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
    <path
      d="M11 24V22C11 14.8 16.8 9 24 9C31.2 9 37 14.8 37 22V24"
      stroke="#1e293b"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <rect x="7" y="21" width="7" height="12" rx="3.5" fill="#e5ad19" stroke="#1e293b" strokeWidth="2" />
    <rect x="34" y="21" width="7" height="12" rx="3.5" fill="#e5ad19" stroke="#1e293b" strokeWidth="2" />
    <path d="M37 33C37 37.5 32 40 26 40H23" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="20" y="38" width="6" height="4" rx="2" fill="#cdebf7" stroke="#1e293b" strokeWidth="1.8" />
    <path
      d="M24 28.5C24 28.5 18.5 25 18.5 21.2C18.5 19.3 20 18 21.7 18C22.8 18 23.6 18.6 24 19.4C24.4 18.6 25.2 18 26.3 18C28 18 29.5 19.3 29.5 21.2C29.5 25 24 28.5 24 28.5Z"
      fill="#ef4444"
    />
  </svg>
);

export default function Process() {
  const steps = [
    { name: "Discovery", SvgIcon: DiscoverySvg },
    { name: "Design", SvgIcon: DesignSvg },
    { name: "Development", SvgIcon: DevelopmentSvg },
    { name: "Testing", SvgIcon: TestingSvg },
    { name: "Launch", SvgIcon: LaunchSvg },
    { name: "Support", SvgIcon: SupportSvg },
  ];

  return (
    <div className="space-y-8 bg-white/80 border border-slate-200/60 p-6 md:p-8 rounded-3xl backdrop-blur-md shadow-xs h-full text-left">
      <div className="flex flex-col items-start">
        <h3 className="font-display font-black text-xl text-slate-900 tracking-wide uppercase">
          Development <span className="text-[#d69f10]">Process</span>
        </h3>
        <p className="text-[10px] text-slate-500 font-bold tracking-widest mt-1 uppercase">
          How I Bring Your Ideas To Life
        </p>
      </div>

      {/* Process Steps Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2">
        {steps.map((step, idx) => {
          const SvgIcon = step.SvgIcon;
          return (
            <div key={idx} className="flex flex-col items-center text-center group">
              {/* Circle container */}
              <div className="relative">
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center group-hover:border-[#d69f10]/50 group-hover:bg-white transition-all shadow-xs"
                  whileHover={{ scale: 1.06, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <SvgIcon />
                </motion.div>

                {/* Step number badge */}
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#e5ad19] border border-white text-[9px] font-black text-slate-950 rounded-full flex items-center justify-center font-mono shadow-xs">
                  {idx + 1}
                </div>
              </div>

              {/* Step name */}
              <div className="mt-3">
                <span className="font-display font-black text-xs text-slate-800 group-hover:text-[#d69f10] transition-colors uppercase tracking-wide">
                  {step.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
