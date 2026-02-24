import React from 'react';
import Link from 'next/link';

const ActionSection: React.FC<{ onRegisterClick?: () => void }> = ({ onRegisterClick }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 bg-blue-900 flex items-center justify-center min-h-[300px] rounded-r-3xl my-12 border-l-4 border-white">
      <div className="max-w-xl w-full text-white text-center py-12">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3 leading-tight">
          Register Your NIN Quickly & Securely
        </h2>
        <p className="text-base md:text-lg font-normal mb-8">
          Start your National Identity Number (NIN) registration in minutes. Fast, official, and stress-free for Nigerians in South Africa.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            className="bg-white text-blue-900 font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-blue-50 transition-all duration-200 text-base md:text-lg"
            onClick={onRegisterClick}
          >
            Start NIN Registration
          </button>
          <a
            href="https://apps.apple.com/dz/app/curnance/id6476458034"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-black hover:bg-gray-900 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-200 text-base md:text-lg"
            style={{ minWidth: '200px' }}
          >
            <svg className="w-6 h-6" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g>
                <path d="M325.3 234.3L104.6 13.6C97.2 6.2 86.1 4.7 77.1 10.7L343.6 277.2L325.3 234.3Z" fill="#FFD400"/>
                <path d="M77.1 501.3C86.1 507.3 97.2 505.8 104.6 498.4L325.3 277.7L343.6 234.8L77.1 501.3Z" fill="#FF3333"/>
                <path d="M343.6 234.8L325.3 277.7L434.9 387.3C441.9 394.3 454.1 389.7 454.1 379.2V132.8C454.1 122.3 441.9 117.7 434.9 124.7L343.6 234.8Z" fill="#48FF48"/>
                <path d="M77.1 10.7C70.1 15.7 66.1 24.1 66.1 32.8V479.2C66.1 487.9 70.1 496.3 77.1 501.3L343.6 234.8L77.1 10.7Z" fill="#00C3FF"/>
              </g>
            </svg>
            <span className="flex flex-col items-start leading-tight">
              <span className="text-xs font-normal text-gray-300">GET IT ON</span>
              <span className="text-base font-bold text-white -mt-1">Google Play</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ActionSection;