// Hero section for About page

import React from 'react';

const AboutHero = () => {
  return (
    <header
      className="relative w-full overflow-hidden min-h-[520px] md:min-h-[640px] flex items-center justify-center bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9')" }}
    >
      {/* Semi-transparent overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/30 pointer-events-none"></div>
      {/* Background Image Overlay (optional, now hidden for white bg) */}
      {/* <img
        loading="lazy"
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
        alt="About Us background"
        className="object-cover absolute inset-0 w-full h-full opacity-20 scale-105 transition-transform duration-1000"
      /> */}
      <section className="relative w-full max-w-7xl mx-auto px-0 md:px-0 py-8 md:py-12 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 z-10 min-h-[520px] md:min-h-[640px]">
        {/* Left: Text */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center text-left max-w-xl pl-6 md:pl-12 animate-slide-in-left mt-32">
          {/* Badge */}
          {/* <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider bg-blue-100 text-blue-900 rounded-full animate-fade-in delay-100">
            Who We Are
          </span> */}
          <div className="flex items-center mb-6">
            {/* Accent Bar */}
            <span className="inline-block w-1.5 h-10 bg-yellow-500 rounded-full mr-4 animate-fade-in delay-200" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight animate-slide-in-left">
              About Curnance
            </h1>
          </div>
          <p className="text-lg md:text-xl font-semibold text-yellow-400 mt-4 mb-6 animate-fade-in delay-300">
            Powering a borderless financial ecosystem for Africa and beyond
          </p>
          <p className="text-base md:text-lg text-slate-100 mt-4 mb-8 animate-fade-in delay-400">
            We're building the future of African finance—borderless, instant, and inclusive for all. Discover our mission, vision, and the team driving change.
          </p>
          {/* <button className="mt-2 px-7 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-all duration-200 text-base animate-pop-in delay-500">
            Learn More
          </button> */}
        </div>
        {/* Right: One large, straight image, justified bottom right on desktop, centered on mobile, with soft shadow/gradient */}
        <div className="w-full md:w-1/2 relative min-h-[220px] md:min-h-[320px] lg:min-h-[400px]">
          {/* Soft shadow/gradient for depth */}
          <div className="absolute bottom-0 right-0 w-[80%] h-10 bg-gradient-to-t from-blue-100/40 to-transparent rounded-b-2xl blur-sm z-0" />
          <div className="absolute left-0 right-0 bottom-0 flex justify-center items-end z-10">
            <img
              src="/images/app-download.png"
              alt="Curnance App Mockup"
              className="w-auto h-[180px] xs:h-[220px] sm:h-[260px] md:h-[260px] lg:h-[320px] xl:h-[360px] object-contain"
              style={{ minWidth: 120 }}
            />
          </div>
        </div>
      </section>
      {/* Decorative Gradient Circles (optional, hidden for white bg) */}
      {/* <div className="absolute top-8 left-8 w-20 h-20 bg-white/10 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-8 right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float delay-500" /> */}
    </header>
  );
};

export default AboutHero;