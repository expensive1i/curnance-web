import { CountryCardProps } from '@/app/types';
import * as React from 'react';

export const CountryCard: React.FC<CountryCardProps> = ({ icon, name }) => {
  return (
    <div className="flex overflow-hidden flex-col flex-1 items-center px-9 py-7 whitespace-nowrap bg-white rounded-lg max-md:px-8">
      <img loading="lazy" src={icon} alt={`${name} flag`} className="object-contain aspect-square w-[50px]" />
      <div className="mt-3 text-md">{name}</div>
    </div>
  );
};