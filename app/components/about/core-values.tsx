import React from 'react';
import LightbulbLineIcon from 'remixicon-react/LightbulbLineIcon';
import EarthLineIcon from 'remixicon-react/EarthLineIcon';
import UserStarLineIcon from 'remixicon-react/UserStarLineIcon';
import ShieldCheckLineIcon from 'remixicon-react/ShieldCheckLineIcon';
import Message2LineIcon from 'remixicon-react/Message2LineIcon';
import TeamLineIcon from 'remixicon-react/TeamLineIcon';
import FlashlightLineIcon from 'remixicon-react/FlashlightLineIcon';

const values = [
  {
    icon: <LightbulbLineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'Radical Simplicity',
    description: 'We remove complexity from finance, replacing friction with flow.'
  },
  {
    icon: <EarthLineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'Borderless Thinking',
    description: 'We challenge limitations — across countries, currencies, and conventions.'
  },
  {
    icon: <UserStarLineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'User Empowerment',
    description: 'We design to put power in the hands of everyday people and businesses.'
  },
  {
    icon: <ShieldCheckLineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'Trust by Design',
    description: 'Security, transparency, and accountability are at the core of every product we build.'
  },
  {
    icon: <Message2LineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'Smart Innovation',
    description: 'We use emerging technologies like blockchain and AI to solve real problems, not just hype.'
  },
  {
    icon: <TeamLineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'Inclusion First',
    description: 'From the unbanked to the global trader, everyone deserves a seat at the financial table.'
  },
  {
    icon: <FlashlightLineIcon className="text-blue-700 text-3xl mb-4" />,
    title: 'Execution Excellence',
    description: 'We deliver. Fast. Efficiently. Relentlessly.'
  }
];

const CoreValues = () => {
  return (
    <section className="flex flex-col items-center py-20 w-full bg-white max-md:py-12 animate-fade-in relative overflow-hidden">
      {/* Decorative map image on the right, flush to the edge */}
      <div className="hidden md:block absolute right-0 top-0 bottom-0 h-full w-[50vw] pointer-events-none select-none z-0">
        <img
          src="/images/mapimg.png"
          alt="Map background"
          className="absolute right-0 top-0 h-full w-full max-w-none object-cover opacity-5 mix-blend-multiply"
          style={{ minWidth: '480px' }}
        />
      </div>
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Title & Description */}
        <div className="mb-8 mt-8 text-left w-full max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900">Guided by Principles, Driven by Purpose</h2>
          <p className="mt-2 text-base md:text-lg text-slate-500 max-w-2xl">Our unwavering values shape every decision, product, and partnership—ensuring we build a borderless, inclusive, and empowering financial ecosystem for Africa and beyond.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-14 mt-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="flex flex-col items-start p-7 bg-slate-50 rounded-2xl animate-fade-in"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {value.icon}
              <h3 className="text-lg font-semibold text-blue-900 mb-2 mt-1">{value.title}</h3>
              <p className="text-slate-600 text-base leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
