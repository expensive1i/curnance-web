// Company Background section for About page

import React from 'react';
import CheckDoubleLineIcon from 'remixicon-react/CheckDoubleLineIcon';

const checklist = [
  'Africa-first, borderless by design',
  'Blockchain-enabled, wallet-native',
  'Built for both individuals and institutions',
  'Relentlessly focused on removing the pain of payments'
];

const CompanyBackground = () => {
  return (
    <section className="w-full py-20 max-md:py-12 flex items-center justify-center bg-[#f1fffc] animate-fade-in relative overflow-hidden">
      {/* Subtle pattern background using .pattern-bg utility on the main section */}
      <div className="pattern-bg absolute inset-0 w-full h-full z-0 pointer-events-none select-none opacity-90" />
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-10 md:gap-20 items-start">
          {/* Left: Heading + Checklist */}
          <div className="flex-1 flex flex-col justify-start md:justify-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-8 animate-slide-in-left delay-150">
              Company Background
            </h2>
            <div className="flex flex-col gap-5 md:gap-6">
              {checklist.map((item, idx) => (
                <div className="flex items-start gap-3 animate-slide-in-up" style={{ animationDelay: `${200 + idx * 80}ms` }} key={idx}>
                  <CheckDoubleLineIcon className="text-blue-600 text-2xl mt-1 flex-shrink-0" />
                  <span className="text-slate-800 font-semibold text-base md:text-lg leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right: Story Text */}
          <div className="flex-1 flex flex-col justify-center bg-white rounded-3xl p-8 md:p-12 animate-fade-in delay-200">
            <p className="text-lg md:text-xl text-slate-700 mb-6 font-medium">
              Curnance was born from a simple but urgent insight:
              <span className="font-bold"> Finance in Africa is broken for too many — and too slow for too long.</span>
            </p>
            <p className="text-slate-700 mb-6 leading-relaxed">
              Traditional banks serve the few, international payments are expensive, and accessing loans is near impossible for most people — especially young, underserved, or informal sector workers. Businesses, too, face complex hurdles managing cash flows, collecting payments, or scaling across borders.
            </p>
            <p className="text-slate-700 mb-6 leading-relaxed">
              Curnance was founded to fix this.
            </p>
            <p className="text-slate-700 mb-0 leading-relaxed">
              Built by a team of technologists, economists, and Pan-African visionaries, we designed Curnance to be more than a neobank.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyBackground; 