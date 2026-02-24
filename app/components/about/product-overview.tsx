// Product Overview section for About page

import React from 'react';
import CheckDoubleLineIcon from 'remixicon-react/CheckDoubleLineIcon';

const personal = [
  'Instantly send and receive cross-border and local payments',
  'Pay tuition, rent, salaries, and bills in seconds',
  'Access smart loans and manage multiple wallet-based accounts',
  'Use stablecoins to lower the cost of international transactions',
  'Onboard to financial services without needing a bank visit',
  'Access AI-driven credit scoring and multi-currency support'
];

const business = [
  'Institutional collections (e.g., student fees)',
  'Embedded finance APIs for businesses',
  'Treasury and payroll tools',
  'Smart wallets for corporates and cooperatives',
  'Financial dashboards and analytics',
  'Blockchain-backed transparency for all transactions'
];

const ProductOverview = () => {
  return (
    <section className="flex flex-col items-center pt-10 pb-16 w-full max-w-7xl mx-auto max-md:pt-6 max-md:pb-8 max-md:px-4 animate-fade-in">
      <div className="flex flex-col w-full gap-16 md:gap-24">
        {/* General Section Title */}
        <div className="mt-8 mb-8 text-left w-full max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900">What Curnance Offers</h2>
          <p className="mt-2 text-base md:text-lg text-slate-500 max-w-2xl">Discover our suite of financial solutions designed for both individuals and businesses—empowering you to manage, move, and grow your money with confidence.</p>
        </div>
        {/* For Individuals - Modern, Clean, Professional */}
        <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-10 w-full py-8 md:py-16">
          {/* Image Left */}
          <div className="flex-1 flex justify-center md:justify-start relative animate-fade-in">
            {/* Subtle pattern background using .pattern-bg utility */}
            <div className="pattern-bg absolute inset-0 w-full h-full z-0 pointer-events-none select-none opacity-100 rounded-2xl" />
            <img src="/images/debit-img1.png" alt="For Individuals" className="w-full max-w-[420px] h-[420px] md:h-[520px] object-contain relative z-10" style={{boxShadow: 'none', background: 'none'}} />
          </div>
          {/* Content Right */}
          <div className="flex-1 flex flex-col justify-center items-start animate-fade-in-up">
            {/* Badge and Description for Individuals */}
            <div className="mb-2 animate-fade-in">
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">For Individuals</span>
            </div>
            <div className="mb-2 animate-fade-in delay-75">
              <span className="text-sm text-slate-500">Personal finance tools for everyday needs</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 animate-slide-in-left">Empower Your Everyday Finances</h3>
            <p className="text-lg text-slate-600 mb-10 max-w-xl animate-fade-in delay-100">Experience seamless payments, smart savings, and instant access to financial tools—built for your lifestyle, wherever you are.</p>
            <ul className="flex flex-col gap-7 w-full">
              <li className="flex items-start gap-5 animate-fade-in-up delay-200">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <span className="font-semibold text-blue-900 text-lg">Instantly send and receive cross-border and local payments</span>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-250">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <span className="font-semibold text-blue-900 text-lg">Pay tuition, rent, salaries, and bills in seconds</span>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-300">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <span className="font-semibold text-blue-900 text-lg">Access smart loans and manage multiple wallet-based accounts</span>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-350">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <span className="font-semibold text-blue-900 text-lg">Use stablecoins to lower the cost of international transactions</span>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-400">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <span className="font-semibold text-blue-900 text-lg">Onboard to financial services without needing a bank visit</span>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-450">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <span className="font-semibold text-blue-900 text-lg">Access AI-driven credit scoring and multi-currency support</span>
              </li>
            </ul>
          </div>
        </div>
        {/* For Businesses - Modern, Clean, Professional */}
        <div className="flex flex-col md:flex-row-reverse items-center md:items-center gap-6 md:gap-10 w-full py-8 md:py-16">
          {/* Image Right */}
          <div className="flex-1 flex justify-center md:justify-end relative animate-fade-in">
            {/* Subtle pattern background using .pattern-bg utility */}
            <div className="pattern-bg absolute inset-0 w-full h-full z-0 pointer-events-none select-none opacity-100 rounded-2xl" />
            <img src="/images/lady.png" alt="For Businesses" className="w-full max-w-[420px] h-[520px] md:h-[600px] object-contain relative z-10" style={{boxShadow: 'none', background: 'none'}} />
          </div>
          {/* Content Left */}
          <div className="flex-1 flex flex-col justify-center items-start animate-fade-in-up">
            {/* Badge and Description for Businesses */}
            <div className="mb-2 animate-fade-in">
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">For Businesses</span>
            </div>
            <div className="mb-2 animate-fade-in delay-75">
              <span className="text-sm text-slate-500">Business banking and payment solutions</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 animate-slide-in-left">Business Banking, Reimagined</h3>
            <p className="text-lg text-slate-600 mb-10 max-w-xl animate-fade-in delay-100">Unlock powerful tools for your business or institution—manage payments, payroll, analytics, and more with seamless, secure, and scalable solutions.</p>
            <ul className="flex flex-col gap-7 w-full mb-8">
              <li className="flex items-start gap-5 animate-fade-in-up delay-200">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-blue-900 text-lg">Institutional collections (e.g., student fees)</span>
                  <p className="text-slate-600 text-base mt-1">Collect payments efficiently from students, clients, or partners with automated tools.</p>
                </div>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-250">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-blue-900 text-lg">Embedded finance APIs for businesses</span>
                  <p className="text-slate-600 text-base mt-1">Integrate financial services directly into your products with robust APIs.</p>
                </div>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-300">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-blue-900 text-lg">Treasury and payroll tools</span>
                  <p className="text-slate-600 text-base mt-1">Automate payroll, manage cash flow, and simplify treasury operations.</p>
                </div>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-350">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-blue-900 text-lg">Smart wallets for corporates and cooperatives</span>
                  <p className="text-slate-600 text-base mt-1">Empower your organization with secure, multi-user wallets and advanced controls.</p>
                </div>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-400">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-blue-900 text-lg">Financial dashboards and analytics</span>
                  <p className="text-slate-600 text-base mt-1">Gain real-time insights into your business performance and make data-driven decisions.</p>
                </div>
              </li>
              <li className="flex items-start gap-5 animate-fade-in-up delay-450">
                <CheckDoubleLineIcon className="text-black text-2xl mt-1 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-blue-900 text-lg">Blockchain-backed transparency for all transactions</span>
                  <p className="text-slate-600 text-base mt-1">Ensure trust and security with transparent, blockchain-powered transaction records.</p>
                </div>
              </li>
            </ul>
            {/* <button className="mt-4 px-7 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-all duration-200 text-base animate-pop-in delay-500 flex items-center gap-2">
              Learn More <span className="text-lg">→</span>
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductOverview; 