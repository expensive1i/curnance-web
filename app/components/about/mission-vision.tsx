// Mission & Vision section for About page

import React from 'react';
import EyeLineIcon from 'remixicon-react/EyeLineIcon';
import Rocket2LineIcon from 'remixicon-react/Rocket2LineIcon';

const MissionVision = () => {
  return (
    <section className="flex flex-col items-center pt-10 pb-16 w-full max-w-7xl mx-auto max-md:pt-6 max-md:pb-8 max-md:px-4 animate-fade-in">
      <div className="flex flex-col w-full">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 mt-0">
          <div className="flex flex-col p-0 md:p-0 animate-fade-in">
            <div className="flex items-center mb-4">
              <EyeLineIcon className="text-blue-700 text-3xl mr-3" />
              <h2 className="text-2xl font-semibold text-blue-700">Vision</h2>
            </div>
            <p className="text-slate-700 leading-relaxed">
              To power a borderless financial ecosystem where individuals, businesses, and institutions across Africa and beyond can move money, access services, and build wealth — instantly, intelligently, and inclusively.
            </p>
          </div>
          <div className="flex flex-col p-0 md:p-0 animate-fade-in delay-200">
            <div className="flex items-center mb-4">
              <Rocket2LineIcon className="text-blue-700 text-3xl mr-3" />
              <h2 className="text-2xl font-semibold text-blue-700">Mission</h2>
            </div>
            <p className="text-slate-700 leading-relaxed">
              To democratize access to financial services across Africa by building a smart, secure, and borderless wallet platform that powers instant payments, inclusive banking, and intelligent financial tools for individuals, businesses, and institutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision; 