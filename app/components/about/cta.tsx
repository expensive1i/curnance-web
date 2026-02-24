// CTA section for About page

import React from 'react';

const AboutCTA = () => {
  return (
    <section className="flex relative flex-col items-center w-[75%] max-w-[75%] mx-auto max-md:pb-16 my-20 animate-fade-in rounded-2xl overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900">
      <div className="w-full relative py-16 px-4 flex justify-center items-center">
        <div className="text-center max-w-lg animate-slide-up">
          <h2 className="text-3xl font-semibold text-white drop-shadow-lg">Join the Financial Revolution</h2>
          <p className="mt-4 text-base text-blue-100">
            Experience borderless, instant, and intelligent financial services designed for Africa and beyond
          </p>
          <button className="mt-8 px-6 py-3 bg-white w-[180px] h-[50px] text-blue-700 font-medium rounded-lg hover:bg-blue-100 transition-all duration-200 shadow-lg animate-bounce">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA; 